package ru.borizzzru.englishquestkids

import android.content.Context
import android.content.ContentValues
import android.net.Uri
import android.os.Environment
import android.provider.MediaStore
import androidx.annotation.RequiresApi
import android.content.pm.PackageInfo
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.content.pm.PackageInfoCompat
import org.json.JSONException
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.IOException
import java.io.File
import java.io.FileOutputStream
import java.nio.file.Files
import java.nio.file.StandardCopyOption
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import java.util.Locale

/** Verifies and downloads only a newer signed APK from the official GitHub release. */
internal class UpdateManager(context: Context) {
    private val context = context.applicationContext
    private val prefs = this.context.getSharedPreferences("eq_updates", Context.MODE_PRIVATE)

    data class Release(val code: Long, val name: String, val bytes: Long, val hash: String, val certHash: String) {
        init {
            require(code in 1L..Int.MAX_VALUE.toLong()) { "Некорректный versionCode." }
            require(name.matches(VERSION)) { "Некорректная версия." }
            require(bytes in 1L..MAX_APK_BYTES) { "Некорректный размер APK." }
            require(hash.matches(SHA256)) { "Некорректная контрольная сумма APK." }
            require(certHash.matches(SHA256)) { "Некорректный сертификат." }
        }

        fun releaseUrl() = "$RELEASE_ROOT/tag/v$name"
        fun apkUrl() = "$RELEASE_ROOT/download/v$name/$APK_ASSET"
    }

    data class CheckResult(val state: String, val message: String, val release: Release? = null)

    fun check(force: Boolean): CheckResult {
        val age = System.currentTimeMillis() - prefs.getLong("time", 0L)
        if (!force && age >= 0 && age < POLL_MS) return cached()
        // Cache attempts, including failures, to avoid repeated unattended requests.
        prefs.edit().putLong("time", System.currentTimeMillis()).apply()
        val result = try {
            val index = readJson(RELEASE_API, 128 * 1024)
            val tag = validateIndex(index)
            val manifestAsset = exactAsset(index, tag, MANIFEST_ASSET)
            val apkAsset = exactAsset(index, tag, APK_ASSET)
            require(manifestAsset.getLong("size") in 1L..8192L) { "Некорректный размер манифеста." }
            val manifest = readJson(manifestAsset.getString("browser_download_url"), 8192)
            val release = parseRelease(tag, apkAsset, manifest)
            val installed = certificateFingerprints(packageInfo(context.packageName))
            require(installed.size == 1 && release.certHash == installed[0]) {
                "Сертификат выпуска не совпадает с установленным приложением."
            }
            resultFor(release)
        } catch (_: MissingRelease) {
            CheckResult("unavailable", "Опубликованный стабильный релиз пока не найден.")
        } catch (_: RateLimited) {
            CheckResult("unavailable", "GitHub временно ограничил запросы. Повторите позже.")
        } catch (_: JSONException) {
            CheckResult("unavailable", "Релиз неполон или не прошёл проверку безопасности.")
        } catch (_: IllegalArgumentException) {
            CheckResult("unavailable", "Релиз неполон или не прошёл проверку безопасности.")
        } catch (_: Exception) {
            CheckResult("offline", "Не удалось проверить обновления. Проверьте интернет.")
        }
        persist(result)
        return result
    }

    private fun resultFor(release: Release): CheckResult =
        if (release.code > BuildConfig.VERSION_CODE) CheckResult("available", "Доступно обновление ${release.name}.", release)
        else CheckResult("current", "Установлена актуальная версия.")

    fun cachedAvailable(): Release? = cached().release

    fun pruneOldPackages() {
        val folder = File(context.filesDir, "updates")
        folder.listFiles()?.forEach { file ->
            val version = Regex("release-([0-9]+)\\.apk").matchEntire(file.name)?.groupValues?.get(1)?.toLongOrNull()
            if (file.isFile && ((version != null && version <= BuildConfig.VERSION_CODE) ||
                    file.name.startsWith("download-") && file.name.endsWith(".apk"))) file.delete()
        }
    }

    private fun cached(): CheckResult {
        val state = prefs.getString("state", "unavailable") ?: "unavailable"
        val message = prefs.getString("message", "Проверка ещё не выполнялась.") ?: "Проверка ещё не выполнялась."
        if (state == "available") {
            return try {
                val release = Release(prefs.getLong("code", 0), prefs.getString("name", null).orEmpty(),
                    prefs.getLong("bytes", 0), prefs.getString("hash", null).orEmpty(), prefs.getString("cert", null).orEmpty())
                resultFor(release)
            } catch (_: IllegalArgumentException) {
                CheckResult("unavailable", "Проверьте обновления вручную.")
            }
        }
        return CheckResult(state, message)
    }

    private fun persist(result: CheckResult) {
        val e = prefs.edit().putString("state", result.state).putString("message", result.message)
        val release = result.release
        if (release == null) {
            e.remove("code").remove("name").remove("bytes").remove("hash").remove("cert")
        } else {
            e.putLong("code", release.code).putString("name", release.name).putLong("bytes", release.bytes)
                .putString("hash", release.hash).putString("cert", release.certHash)
        }
        e.apply()
    }

    private fun archivePath(release: Release): File =
        File(File(context.filesDir, "updates"), "release-${release.code}.apk")

    /** Returns a ready APK only after rechecking its bytes, package, version and signing certificate. */
    fun readyFile(release: Release): File? {
        val file = archivePath(release)
        if (!file.isFile) return null
        return try {
            verifyArchive(file, release)
            file
        } catch (_: Exception) {
            file.delete()
            null
        }
    }

    /** Explicit user-requested download. Partial files remain private and are always removed on failure. */
    fun download(release: Release, progress: (Int) -> Unit): File {
        require(!BuildConfig.DEBUG && context.packageName == EXPECTED_PACKAGE)
        require(release.code > BuildConfig.VERSION_CODE) { "Версия не новее установленной." }
        readyFile(release)?.let { progress(100); return it }
        val target = archivePath(release)
        val directory = requireNotNull(target.parentFile)
        if (!directory.isDirectory && !directory.mkdirs()) throw IOException("Cannot create update directory")
        val partial = File.createTempFile("download-", ".apk", directory)
        try {
            val connection = connect(release.apkUrl())
            try {
                if (connection.responseCode != 200) throw IOException("APK unavailable")
                val declared = connection.contentLengthLong
                if (declared >= 0 && declared != release.bytes) throw IOException("APK size mismatch")
                connection.inputStream.use { input ->
                    FileOutputStream(partial).use { output ->
                        val buffer = ByteArray(32 * 1024)
                        var total = 0L
                        var previous = -1
                        while (true) {
                            if (Thread.currentThread().isInterrupted) throw IOException("Cancelled")
                            val n = input.read(buffer)
                            if (n == -1) break
                            total += n
                            if (total > release.bytes) throw IOException("APK exceeds declared size")
                            output.write(buffer, 0, n)
                            val percent = (total * 100 / release.bytes).toInt().coerceAtMost(99)
                            if (percent != previous) { progress(percent); previous = percent }
                        }
                        if (total != release.bytes) throw IOException("Incomplete APK")
                        output.fd.sync()
                    }
                }
            } finally { connection.disconnect() }
            verifyArchive(partial, release)
            Files.move(partial.toPath(), target.toPath(), StandardCopyOption.REPLACE_EXISTING)
            // Remove other APKs from our own private update cache only.
            directory.listFiles()?.filter { it != target && it.isFile && it.name.matches(Regex("release-[0-9]+\\.apk")) }
                ?.forEach { it.delete() }
            progress(100)
            return target
        } finally {
            partial.delete()
        }
    }

    fun publicFileName(release: Release) = "English_Quest_v${release.name}.apk"

    /** On Android 10+, save only the verified APK as a visible, user-owned Download. */
    @RequiresApi(29)
    fun exportToDownloads(release: Release): String {
        val file = readyFile(release) ?: throw IOException("Проверенный APK отсутствует.")
        val resolver = context.contentResolver
        val saved = prefs.getString("export_uri", null)
        if (saved != null && prefs.getString("export_hash", null) == release.hash) {
            val uri = Uri.parse(saved)
            // Read only the exact previously created, app-owned Downloads item.
            if (uri.scheme == "content" && uri.authority == "media" && runCatching {
                verifyExportedBytes(uri, release); true
            }.getOrDefault(false)) return displayName(uri, release)
        }
        val values = ContentValues().apply {
            put(MediaStore.MediaColumns.DISPLAY_NAME, publicFileName(release))
            put(MediaStore.MediaColumns.MIME_TYPE, "application/vnd.android.package-archive")
            put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS)
            put(MediaStore.MediaColumns.IS_PENDING, 1)
        }
        val uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)
            ?: throw IOException("Не удалось создать файл в загрузках.")
        try {
            copyVerified(file, uri, release)
            val done = ContentValues().apply { put(MediaStore.MediaColumns.IS_PENDING, 0) }
            if (resolver.update(uri, done, null, null) != 1) throw IOException("Не удалось завершить сохранение.")
            prefs.edit().putString("export_uri", uri.toString()).putString("export_hash", release.hash).apply()
            return displayName(uri, release)
        } catch (e: Exception) {
            runCatching { resolver.delete(uri, null, null) }
            throw e
        }
    }

    /** Storage Access Framework destination chosen by the user; no storage permission is requested. */
    fun exportToDocument(release: Release, uri: Uri): String {
        require(uri.scheme == "content") { "Неожиданный адрес документа." }
        val file = readyFile(release) ?: throw IOException("Проверенный APK отсутствует.")
        copyVerified(file, uri, release)
        return displayName(uri, release)
    }

    private fun displayName(uri: Uri, release: Release): String = runCatching {
        context.contentResolver.query(uri, arrayOf(android.provider.OpenableColumns.DISPLAY_NAME),
            null, null, null)?.use { c -> if (c.moveToFirst()) c.getString(0) else null }
    }.getOrNull()?.takeIf { it.isNotBlank() } ?: publicFileName(release)

    private fun copyVerified(file: File, uri: Uri, release: Release) {
        val resolver = context.contentResolver
        val output = resolver.openOutputStream(uri, "w") ?: throw IOException("Не удалось открыть файл.")
        output.use { out ->
            file.inputStream().use { input ->
                val buffer = ByteArray(32 * 1024)
                var total = 0L
                while (true) {
                    if (Thread.currentThread().isInterrupted) throw IOException("Cancelled")
                    val n = input.read(buffer)
                    if (n == -1) break
                    total += n
                    if (total > release.bytes) throw IOException("Неверный размер.")
                    out.write(buffer, 0, n)
                }
                if (total != release.bytes) throw IOException("Неполный файл.")
                out.flush()
            }
        }
        verifyExportedBytes(uri, release)
    }

    /** Read back the exported bytes so no incomplete or changed copy is announced as ready. */
    private fun verifyExportedBytes(uri: Uri, release: Release) {
        val stream = context.contentResolver.openInputStream(uri) ?: throw IOException("Не удалось прочитать файл.")
        stream.use { input ->
            val digest = MessageDigest.getInstance("SHA-256")
            val buffer = ByteArray(32 * 1024)
            var total = 0L
            while (true) {
                if (Thread.currentThread().isInterrupted) throw IOException("Cancelled")
                val n = input.read(buffer)
                if (n == -1) break
                total += n
                if (total > release.bytes) throw IOException("Неверный размер.")
                digest.update(buffer, 0, n)
            }
            require(total == release.bytes && hex(digest.digest()) == release.hash) { "Сохранённый файл не совпадает с проверенным APK." }
        }
    }

    private fun verifyArchive(file: File, release: Release) {
        require(!BuildConfig.DEBUG && release.code > BuildConfig.VERSION_CODE && context.packageName == EXPECTED_PACKAGE)
        verifyFileDigest(file, release)
        val archive = archiveInfo(file) ?: throw IOException("Не удалось прочитать APK.")
        require(archive.packageName == context.packageName &&
            PackageInfoCompat.getLongVersionCode(archive) == release.code && archive.versionName == release.name) {
            "Несовместимый пакет или версия."
        }
        val candidate = certificateFingerprints(archive)
        val installed = certificateFingerprints(packageInfo(context.packageName))
        require(candidate.size == 1 && candidate == installed && candidate[0] == release.certHash) {
            "Сертификат APK не совпадает."
        }
    }

    @Suppress("DEPRECATION")
    private fun archiveInfo(file: File): PackageInfo? =
        context.packageManager.getPackageArchiveInfo(file.absolutePath,
            if (Build.VERSION.SDK_INT >= 28) PackageManager.GET_SIGNING_CERTIFICATES else PackageManager.GET_SIGNATURES)

    @Suppress("DEPRECATION")
    private fun packageInfo(name: String): PackageInfo =
        context.packageManager.getPackageInfo(name,
            if (Build.VERSION.SDK_INT >= 28) PackageManager.GET_SIGNING_CERTIFICATES else PackageManager.GET_SIGNATURES)

    companion object {
        const val RELEASE_REPO = "borizzzru-dot/English-Quest"
        const val RELEASE_ROOT = "https://github.com/$RELEASE_REPO/releases"
        private const val RELEASE_API = "https://api.github.com/repos/$RELEASE_REPO/releases/latest"
        private const val APK_ASSET = "english-quest-kids.apk"
        private const val MANIFEST_ASSET = "update.json"
        private const val MAX_APK_BYTES = 100L * 1024 * 1024
        private const val POLL_MS = 12L * 60 * 60 * 1000
        private const val EXPECTED_PACKAGE = "ru.borizzzru.englishquestkids"
        private val TRUSTED_HOSTS = setOf("api.github.com", "github.com", "release-assets.githubusercontent.com", "objects.githubusercontent.com")
        private val VERSION = Regex("[0-9]{1,6}\\.[0-9]{1,6}\\.[0-9]{1,6}")
        private val TAG = Regex("v[0-9]{1,6}\\.[0-9]{1,6}\\.[0-9]{1,6}")
        private val SHA256 = Regex("[a-f0-9]{64}")

        fun validateIndex(index: JSONObject): String {
            require(index.opt("draft") is Boolean && !index.getBoolean("draft") &&
                index.opt("prerelease") is Boolean && !index.getBoolean("prerelease")) { "Не стабильный релиз." }
            val tag = index.getString("tag_name")
            require(tag.matches(TAG)) { "Некорректный тег." }
            return tag
        }

        fun exactAsset(index: JSONObject, tag: String, name: String): JSONObject {
            val assets = index.getJSONArray("assets")
            var found: JSONObject? = null
            val expected = "$RELEASE_ROOT/download/$tag/$name"
            for (i in 0 until assets.length()) {
                val item = assets.getJSONObject(i)
                if (item.optString("name") != name) continue
                require(found == null) { "Дубликат файла выпуска." }
                require(item.optString("state") == "uploaded" && item.getString("browser_download_url") == expected) {
                    "Неожиданный адрес файла выпуска."
                }
                require(item.opt("size") is Number && item.getLong("size") > 0) { "Некорректный размер." }
                found = item
            }
            return requireNotNull(found) { "Файл выпуска отсутствует." }
        }

        fun parseRelease(tag: String, apkAsset: JSONObject, manifest: JSONObject): Release {
            require(manifest.getString("packageName") == EXPECTED_PACKAGE) { "Другой пакет." }
            val name = manifest.getString("versionName")
            require("v$name" == tag) { "Тег не соответствует манифесту." }
            require(manifest.opt("versionCode") is Number && manifest.opt("size") is Number) { "Неверные поля манифеста." }
            val code = manifest.getLong("versionCode")
            val bytes = manifest.getLong("size")
            require(bytes == apkAsset.getLong("size")) { "Размеры APK не совпадают." }
            val hash = manifest.getString("sha256")
            val cert = manifest.getString("certificateSha256")
            val digest = apkAsset.optString("digest", "")
            if (digest.isNotEmpty() && digest != "null") {
                require("sha256:$hash" == digest.lowercase(Locale.ROOT)) { "Контрольные суммы не совпадают." }
            }
            return Release(code, name, bytes, hash, cert)
        }

        @Suppress("DEPRECATION")
        private fun certificateFingerprints(info: PackageInfo): List<String> {
            val signatures = if (Build.VERSION.SDK_INT >= 28) info.signingInfo?.apkContentsSigners else info.signatures
            return signatures.orEmpty().map { signature ->
                hex(MessageDigest.getInstance("SHA-256").digest(signature.toByteArray()))
            }.sorted()
        }

        private fun readJson(url: String, maxBytes: Int): JSONObject {
            val h = connect(url)
            try {
                when (h.responseCode) {
                    404 -> throw MissingRelease()
                    403, 429 -> throw RateLimited()
                    200 -> Unit
                    else -> throw IOException("Manifest unavailable")
                }
                h.inputStream.use { input ->
                    val out = ByteArrayOutputStream()
                    val b = ByteArray(4096)
                    var n = input.read(b)
                    while (n != -1) {
                        if (out.size() + n > maxBytes) throw IOException("Oversize JSON")
                        out.write(b, 0, n)
                        n = input.read(b)
                    }
                    return JSONObject(out.toString(Charsets.UTF_8.name()))
                }
            } finally {
                h.disconnect()
            }
        }

        @Suppress("DEPRECATION")
        private fun connect(address: String): HttpURLConnection {
            var url = URL(address)
            repeat(6) {
                if (url.protocol != "https" || url.host !in TRUSTED_HOSTS ||
                    url.userInfo != null || (url.port != -1 && url.port != 443)) {
                    throw IOException("Unexpected update host")
                }
                val conn = (url.openConnection() as HttpURLConnection).apply {
                    instanceFollowRedirects = false
                    connectTimeout = 8000
                    readTimeout = 15000
                    useCaches = false
                    setRequestProperty("User-Agent", "EnglishQuestKids/${BuildConfig.VERSION_NAME}")
                    setRequestProperty("Accept", if (url.host == "api.github.com") "application/vnd.github+json" else "*/*")
                }
                val code = try { conn.responseCode } catch (e: IOException) {
                    conn.disconnect()
                    throw e
                }
                if (code !in setOf(301, 302, 303, 307, 308)) return conn
                val location = conn.getHeaderField("Location")
                conn.disconnect()
                if (location == null) throw IOException("Missing redirect")
                url = URL(url, location)
            }
            throw IOException("Too many redirects")
        }

        /** Tests can exercise the byte integrity check without Android's package manager. */
        internal fun verifyFileDigest(file: File, release: Release) {
            require(file.isFile && file.length() == release.bytes) { "Неверный размер APK." }
            val digest = MessageDigest.getInstance("SHA-256")
            file.inputStream().use { input ->
                val buffer = ByteArray(32 * 1024)
                while (true) {
                    if (Thread.currentThread().isInterrupted) throw IOException("Cancelled")
                    val n = input.read(buffer)
                    if (n == -1) break
                    digest.update(buffer, 0, n)
                }
            }
            require(hex(digest.digest()) == release.hash) { "Контрольная сумма APK не совпадает." }
        }

        private fun hex(bytes: ByteArray): String = bytes.joinToString("") { "%02x".format(Locale.ROOT, it.toInt() and 255) }
    }

    private class MissingRelease : IOException()
    private class RateLimited : IOException()
}
