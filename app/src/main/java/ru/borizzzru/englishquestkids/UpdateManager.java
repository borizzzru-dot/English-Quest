package ru.borizzzru.englishquestkids;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;

import androidx.core.content.pm.PackageInfoCompat;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Locale;
import java.util.Objects;
import java.util.Set;
import java.util.HashSet;
import java.util.Collections;

/** Only downloads a newer signed package from an exact public release in the project's own repository. */
final class UpdateManager {
    // Change this constant before the first release only if the final owner/repository slug differs.
    static final String RELEASE_REPO = "borizzzru-dot/English-Quest";
    static final String RELEASE_ROOT = "https://github.com/" + RELEASE_REPO + "/releases";
    private static final String RELEASE_API = "https://api.github.com/repos/" + RELEASE_REPO + "/releases/latest";
    private static final String APK_ASSET = "english-quest-kids.apk";
    private static final String MANIFEST_ASSET = "update.json";
    private static final long MAX_APK_BYTES = 100L * 1024 * 1024;
    private static final long POLL_MS = 12L * 60 * 60 * 1000;
    private static final Set<String> TRUSTED_HOSTS = Collections.unmodifiableSet(new HashSet<>(Arrays.asList(
            "api.github.com", "github.com", "release-assets.githubusercontent.com", "objects.githubusercontent.com")));
    private static final String EXPECTED_PACKAGE = "ru.borizzzru.englishquestkids";

    private final Context context;
    private final SharedPreferences prefs;

    UpdateManager(Context context) {
        this.context = context.getApplicationContext();
        prefs = this.context.getSharedPreferences("eq_updates", Context.MODE_PRIVATE);
    }

    static final class Release {
        final long code, bytes;
        final String name, hash, certHash;

        Release(long code, String name, long bytes, String hash, String certHash) {
            require(code > 0 && code <= Integer.MAX_VALUE, "Некорректный versionCode.");
            require(name != null && name.matches("[0-9]{1,6}\\.[0-9]{1,6}\\.[0-9]{1,6}"), "Некорректная версия.");
            require(bytes > 0 && bytes <= MAX_APK_BYTES, "Некорректный размер APK.");
            require(hash != null && hash.matches("[a-f0-9]{64}"), "Некорректная контрольная сумма APK.");
            require(certHash != null && certHash.matches("[a-f0-9]{64}"), "Некорректный сертификат.");
            this.code = code; this.name = name; this.bytes = bytes; this.hash = hash; this.certHash = certHash;
        }

        String apkUrl() { return RELEASE_ROOT + "/download/v" + name + "/" + APK_ASSET; }

        @Override public boolean equals(Object other) {
            if (!(other instanceof Release)) return false;
            Release x = (Release) other;
            return code == x.code && bytes == x.bytes && name.equals(x.name)
                    && hash.equals(x.hash) && certHash.equals(x.certHash);
        }
        @Override public int hashCode() { return Objects.hash(code, name, bytes, hash, certHash); }
    }

    static final class CheckResult {
        final String state, message;
        final Release release;
        CheckResult(String state, String message, Release release) {
            this.state = state; this.message = message; this.release = release;
        }
    }

    interface Progress { void report(int percent); }

    CheckResult check(boolean force) {
        long age = System.currentTimeMillis() - prefs.getLong("time", 0L);
        if (!force && age >= 0 && age < POLL_MS) return cached();
        // Cache the attempt, including failures, to avoid repeated unattended requests.
        prefs.edit().putLong("time", System.currentTimeMillis()).apply();
        CheckResult result;
        try {
            JSONObject index = readJson(RELEASE_API, 128 * 1024);
            String tag = validateIndex(index);
            JSONObject manifestAsset = exactAsset(index, tag, MANIFEST_ASSET);
            JSONObject apkAsset = exactAsset(index, tag, APK_ASSET);
            long jsonBytes = manifestAsset.getLong("size");
            require(jsonBytes > 0 && jsonBytes <= 8192, "Некорректный размер манифеста.");
            JSONObject manifest = readJson(manifestAsset.getString("browser_download_url"), 8192);
            Release release = parseRelease(tag, apkAsset, manifest);
            String[] installed = certificateFingerprints(packageInfo(context.getPackageName()));
            require(installed.length == 1 && release.certHash.equals(installed[0]),
                    "Сертификат выпуска не совпадает с установленным приложением.");
            result = resultFor(release);
        } catch (MissingRelease e) {
            result = new CheckResult("unavailable", "Опубликованный стабильный релиз пока не найден.", null);
        } catch (RateLimited e) {
            result = new CheckResult("unavailable", "GitHub временно ограничил запросы. Повторите позже.", null);
        } catch (JSONException | IllegalArgumentException e) {
            result = new CheckResult("unavailable", "Релиз неполон или не прошёл проверку безопасности.", null);
        } catch (Exception e) {
            result = new CheckResult("offline", "Не удалось проверить обновления. Проверьте интернет.", null);
        }
        persist(result);
        return result;
    }

    private CheckResult resultFor(Release release) {
        if (release.code > BuildConfig.VERSION_CODE)
            return new CheckResult("available", "Доступно обновление " + release.name + ".", release);
        return new CheckResult("current", "Установлена актуальная версия.", null);
    }

    private CheckResult cached() {
        String state = prefs.getString("state", "unavailable");
        String message = prefs.getString("message", "Проверка ещё не выполнялась.");
        if ("available".equals(state)) {
            try {
                Release release = new Release(prefs.getLong("code", 0), prefs.getString("name", null),
                        prefs.getLong("bytes", 0), prefs.getString("hash", null), prefs.getString("cert", null));
                return resultFor(release);
            } catch (IllegalArgumentException e) {
                return new CheckResult("unavailable", "Проверьте обновления вручную.", null);
            }
        }
        return new CheckResult(state, message, null);
    }

    private void persist(CheckResult result) {
        SharedPreferences.Editor e = prefs.edit().putString("state", result.state).putString("message", result.message);
        if (result.release == null) {
            e.remove("code").remove("name").remove("bytes").remove("hash").remove("cert");
        } else {
            Release r = result.release;
            e.putLong("code", r.code).putString("name", r.name).putLong("bytes", r.bytes)
                    .putString("hash", r.hash).putString("cert", r.certHash);
        }
        e.apply();
    }

    static String validateIndex(JSONObject index) throws JSONException {
        require(index.opt("draft") instanceof Boolean && !index.getBoolean("draft")
                        && index.opt("prerelease") instanceof Boolean && !index.getBoolean("prerelease"),
                "Не стабильный релиз.");
        String tag = index.getString("tag_name");
        require(tag.matches("v[0-9]{1,6}\\.[0-9]{1,6}\\.[0-9]{1,6}"), "Некорректный тег.");
        return tag;
    }

    static JSONObject exactAsset(JSONObject index, String tag, String name) throws JSONException {
        JSONArray assets = index.getJSONArray("assets");
        JSONObject found = null;
        String expected = RELEASE_ROOT + "/download/" + tag + "/" + name;
        for (int i = 0; i < assets.length(); i++) {
            JSONObject item = assets.getJSONObject(i);
            if (!name.equals(item.optString("name"))) continue;
            require(found == null, "Дубликат файла выпуска.");
            require("uploaded".equals(item.optString("state")) && expected.equals(item.getString("browser_download_url")),
                    "Неожиданный адрес файла выпуска.");
            require(item.opt("size") instanceof Number && item.getLong("size") > 0, "Некорректный размер.");
            found = item;
        }
        require(found != null, "Файл выпуска отсутствует.");
        return found;
    }

    static Release parseRelease(String tag, JSONObject apkAsset, JSONObject manifest) throws JSONException {
        require(EXPECTED_PACKAGE.equals(manifest.getString("packageName")), "Другой пакет.");
        String name = manifest.getString("versionName");
        require(("v" + name).equals(tag), "Тег не соответствует манифесту.");
        require(manifest.opt("versionCode") instanceof Number && manifest.opt("size") instanceof Number,
                "Неверные поля манифеста.");
        long code = manifest.getLong("versionCode"), bytes = manifest.getLong("size");
        require(bytes == apkAsset.getLong("size"), "Размеры APK не совпадают.");
        String hash = manifest.getString("sha256"), cert = manifest.getString("certificateSha256");
        String digest = apkAsset.optString("digest", "");
        if (!digest.isEmpty() && !"null".equals(digest))
            require(("sha256:" + hash).equals(digest.toLowerCase(Locale.ROOT)), "Контрольные суммы не совпадают.");
        return new Release(code, name, bytes, hash, cert);
    }

    File download(Release r, Progress progress) throws Exception {
        require(!BuildConfig.DEBUG && EXPECTED_PACKAGE.equals(context.getPackageName()), "Неверный канал обновлений.");
        require(r.code > BuildConfig.VERSION_CODE, "APK не новее установленного.");
        File directory = new File(context.getFilesDir(), "updates");
        if (!directory.isDirectory() && !directory.mkdirs()) throw new IOException("Cannot create update directory");
        File partial = File.createTempFile("download-", ".apk", directory);
        File apk = new File(directory, APK_ASSET);
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try {
            HttpURLConnection response = connect(r.apkUrl());
            try {
                if (response.getResponseCode() != 200) throw new IOException("APK unavailable");
                long declared = response.getContentLengthLong();
                if (declared >= 0 && declared != r.bytes) throw new IOException("Unexpected declared APK size");
                try (InputStream input = response.getInputStream(); FileOutputStream output = new FileOutputStream(partial)) {
                    byte[] buffer = new byte[32 * 1024];
                    long total = 0; int oldPercent = -1; int n;
                    while ((n = input.read(buffer)) != -1) {
                        if (Thread.currentThread().isInterrupted()) throw new IOException("Cancelled");
                        total += n;
                        if (total > r.bytes) throw new IOException("APK too large");
                        output.write(buffer, 0, n); md.update(buffer, 0, n);
                        int percent = (int) (total * 100 / r.bytes);
                        if (percent != oldPercent) { oldPercent = percent; progress.report(percent); }
                    }
                    if (total != r.bytes) throw new IOException("Incomplete APK");
                }
            } finally { response.disconnect(); }
            if (!r.hash.equals(hex(md.digest()))) throw new IOException("APK checksum mismatch");

            PackageInfo target = archiveInfo(partial);
            if (target == null || !context.getPackageName().equals(target.packageName)
                    || PackageInfoCompat.getLongVersionCode(target) != r.code || !r.name.equals(target.versionName))
                throw new IOException("APK package/version mismatch");
            String[] candidate = certificateFingerprints(target);
            String[] installed = certificateFingerprints(packageInfo(context.getPackageName()));
            // This release channel uses a single stable signing key. Android itself also
            // enforces package signature compatibility when the user confirms installation.
            if (candidate.length != 1 || !Arrays.equals(candidate, installed) || !r.certHash.equals(candidate[0]))
                throw new IOException("APK signing certificate does not match");
            Files.move(partial.toPath(), apk.toPath(), StandardCopyOption.REPLACE_EXISTING);
            return apk;
        } finally {
            partial.delete();
        }
    }

    @SuppressWarnings("deprecation")
    private PackageInfo packageInfo(String name) throws PackageManager.NameNotFoundException {
        return context.getPackageManager().getPackageInfo(name,
                Build.VERSION.SDK_INT >= 28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES);
    }

    @SuppressWarnings("deprecation")
    private PackageInfo archiveInfo(File file) {
        return context.getPackageManager().getPackageArchiveInfo(file.getAbsolutePath(),
                Build.VERSION.SDK_INT >= 28 ? PackageManager.GET_SIGNING_CERTIFICATES : PackageManager.GET_SIGNATURES);
    }

    @SuppressWarnings("deprecation")
    private static String[] certificateFingerprints(PackageInfo info) throws Exception {
        Signature[] signatures;
        if (Build.VERSION.SDK_INT >= 28) {
            if (info.signingInfo == null) return new String[0];
            signatures = info.signingInfo.getApkContentsSigners();
        } else signatures = info.signatures;
        if (signatures == null || signatures.length == 0) return new String[0];
        String[] out = new String[signatures.length];
        for (int i = 0; i < signatures.length; i++)
            out[i] = hex(MessageDigest.getInstance("SHA-256").digest(signatures[i].toByteArray()));
        Arrays.sort(out);
        return out;
    }

    private static JSONObject readJson(String url, int maxBytes) throws IOException, JSONException {
        HttpURLConnection h = connect(url);
        try {
            int code = h.getResponseCode();
            if (code == 404) throw new MissingRelease();
            if (code == 403 || code == 429) throw new RateLimited();
            if (code != 200) throw new IOException("Manifest unavailable");
            try (InputStream in = h.getInputStream(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                byte[] b = new byte[4096]; int n;
                while ((n = in.read(b)) != -1) {
                    if (out.size() + n > maxBytes) throw new IOException("Oversize JSON");
                    out.write(b, 0, n);
                }
                return new JSONObject(new String(out.toByteArray(), StandardCharsets.UTF_8));
            }
        } finally { h.disconnect(); }
    }

    private static HttpURLConnection connect(String address) throws IOException {
        URL url = new URL(address);
        for (int redirects = 0; redirects < 6; redirects++) {
            if (!"https".equals(url.getProtocol()) || !TRUSTED_HOSTS.contains(url.getHost())
                    || url.getUserInfo() != null || !(url.getPort() == -1 || url.getPort() == 443))
                throw new IOException("Unexpected update host");
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(8000);
            conn.setReadTimeout(15000);
            conn.setUseCaches(false);
            conn.setRequestProperty("User-Agent", "EnglishQuestKids/" + BuildConfig.VERSION_NAME);
            conn.setRequestProperty("Accept", url.getHost().equals("api.github.com") ? "application/vnd.github+json" : "*/*");
            int code;
            try { code = conn.getResponseCode(); }
            catch (IOException e) { conn.disconnect(); throw e; }
            if (code != 301 && code != 302 && code != 303 && code != 307 && code != 308) return conn;
            String location = conn.getHeaderField("Location");
            conn.disconnect();
            if (location == null) throw new IOException("Missing redirect");
            url = new URL(url, location);
        }
        throw new IOException("Too many redirects");
    }

    private static String hex(byte[] bytes) {
        StringBuilder out = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) out.append(String.format(Locale.ROOT, "%02x", b & 255));
        return out.toString();
    }

    private static void require(boolean value, String message) {
        if (!value) throw new IllegalArgumentException(message);
    }
    private static final class MissingRelease extends IOException {}
    private static final class RateLimited extends IOException {}
}
