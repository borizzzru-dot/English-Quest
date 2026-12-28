package ru.borizzzru.englishquestkids

import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test
import java.io.File
import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import org.junit.Assert.assertArrayEquals
import java.security.MessageDigest

class UpdateManagerTest {
    private val hash = "a".repeat(64)
    private val cert = "b".repeat(64)

    private fun asset(name: String, size: Long): JSONObject =
        JSONObject().put("name", name).put("state", "uploaded").put("size", size)
            .put("browser_download_url", "${UpdateManager.RELEASE_ROOT}/download/v1.3.0/$name")

    private fun manifest(): JSONObject = JSONObject().put("packageName", "ru.borizzzru.englishquestkids")
        .put("versionName", "1.3.0").put("versionCode", 7).put("size", 100)
        .put("sha256", hash).put("certificateSha256", cert)

    private fun index(vararg assets: JSONObject): JSONObject = JSONObject().put("tag_name", "v1.3.0")
        .put("draft", false).put("prerelease", false).put("assets", JSONArray(assets.toList()))

    @Test fun acceptsExactPublicAsset() {
        val i = index(asset("english-quest-kids.apk", 100).put("digest", "sha256:$hash"))
        val tag = UpdateManager.validateIndex(i)
        val r = UpdateManager.parseRelease(tag, UpdateManager.exactAsset(i, tag, "english-quest-kids.apk"), manifest())
        assertEquals(7L, r.code)
        assertEquals("1.3.0", r.name)
        assertEquals("${UpdateManager.RELEASE_ROOT}/tag/v1.3.0", r.releaseUrl())
        assertEquals("${UpdateManager.RELEASE_ROOT}/download/v1.3.0/english-quest-kids.apk", r.apkUrl())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsExternalAsset() {
        val a = asset("english-quest-kids.apk", 100).put("browser_download_url", "https://example.com/x.apk")
        UpdateManager.exactAsset(index(a), "v1.3.0", "english-quest-kids.apk")
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsPrerelease() {
        UpdateManager.validateIndex(index(asset("english-quest-kids.apk", 100)).put("prerelease", true))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsDraft() {
        UpdateManager.validateIndex(index(asset("english-quest-kids.apk", 100)).put("draft", true))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsWrongPackage() {
        UpdateManager.parseRelease("v1.3.0", asset("english-quest-kids.apk", 100), manifest().put("packageName", "other"))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsWrongHash() {
        UpdateManager.parseRelease("v1.3.0", asset("english-quest-kids.apk", 100).put("digest", "sha256:$cert"), manifest())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsWrongSize() {
        UpdateManager.parseRelease("v1.3.0", asset("english-quest-kids.apk", 101), manifest())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsTagMismatch() {
        UpdateManager.parseRelease("v1.4.0", asset("english-quest-kids.apk", 100), manifest())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsDuplicateAsset() {
        val a = asset("english-quest-kids.apk", 100)
        UpdateManager.exactAsset(index(a, a), "v1.3.0", "english-quest-kids.apk")
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsMalformedCertificate() {
        UpdateManager.parseRelease("v1.3.0", asset("english-quest-kids.apk", 100), manifest().put("certificateSha256", "x"))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsInvalidVersionCode() {
        UpdateManager.parseRelease("v1.3.0", asset("english-quest-kids.apk", 100), manifest().put("versionCode", -1))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsTagWithPath() {
        UpdateManager.validateIndex(index(asset("english-quest-kids.apk", 100)).put("tag_name", "v1.3.0/../../other"))
    }

    @Test fun acceptsExactDownloadedBytes() {
        val data = "verified APK fixture".toByteArray()
        val checksum = MessageDigest.getInstance("SHA-256").digest(data)
            .joinToString("") { "%02x".format(it.toInt() and 255) }
        val file = File.createTempFile("eq-apk", ".apk")
        try {
            file.writeBytes(data)
            UpdateManager.verifyFileDigest(file, UpdateManager.Release(7, "1.3.0", data.size.toLong(), checksum, cert))
        } finally { file.delete() }
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsTamperedDownloadedBytes() {
        val data = "verified APK fixture".toByteArray()
        val checksum = MessageDigest.getInstance("SHA-256").digest(data)
            .joinToString("") { "%02x".format(it.toInt() and 255) }
        val file = File.createTempFile("eq-apk", ".apk")
        try {
            data[0] = (data[0].toInt() xor 1).toByte()
            file.writeBytes(data)
            UpdateManager.verifyFileDigest(file, UpdateManager.Release(7, "1.3.0", data.size.toLong(), checksum, cert))
        } finally { file.delete() }
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsTruncatedDownloadedBytes() {
        val file = File.createTempFile("eq-apk", ".apk")
        try {
            file.writeText("short")
            UpdateManager.verifyFileDigest(file, UpdateManager.Release(7, "1.3.0", 100, hash, cert))
        } finally { file.delete() }
    }
    @Test fun copiesAuthenticatedBytesIntoInstallSession() {
        val data = "verified update bytes".toByteArray()
        val digest = MessageDigest.getInstance("SHA-256").digest(data)
            .joinToString("") { "%02x".format(it.toInt() and 255) }
        val output = ByteArrayOutputStream()
        val release = UpdateManager.Release(9, "1.3.0", data.size.toLong(), digest, cert)
        UpdateManager.copyAndVerify(ByteArrayInputStream(data), output, release)
        assertArrayEquals(data, output.toByteArray())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsSameSizeTamperedSessionBytes() {
        val release = UpdateManager.Release(9, "1.3.0", 4, hash, cert)
        UpdateManager.copyAndVerify(ByteArrayInputStream("abcd".toByteArray()), ByteArrayOutputStream(), release)
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsOversizedSessionBytes() {
        val release = UpdateManager.Release(9, "1.3.0", 3, hash, cert)
        UpdateManager.copyAndVerify(ByteArrayInputStream("abcd".toByteArray()), ByteArrayOutputStream(), release)
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsTruncatedSessionBytes() {
        val release = UpdateManager.Release(9, "1.3.0", 5, hash, cert)
        UpdateManager.copyAndVerify(ByteArrayInputStream("abcd".toByteArray()), ByteArrayOutputStream(), release)
    }
}
