package ru.borizzzru.englishquestkids

import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test

class UpdateManagerTest {
    private val hash = "a".repeat(64)
    private val cert = "b".repeat(64)

    private fun asset(name: String, size: Long): JSONObject =
        JSONObject().put("name", name).put("state", "uploaded").put("size", size)
            .put("browser_download_url", "${UpdateManager.RELEASE_ROOT}/download/v1.2.0/$name")

    private fun manifest(): JSONObject = JSONObject().put("packageName", "ru.borizzzru.englishquestkids")
        .put("versionName", "1.2.0").put("versionCode", 4).put("size", 100)
        .put("sha256", hash).put("certificateSha256", cert)

    private fun index(vararg assets: JSONObject): JSONObject = JSONObject().put("tag_name", "v1.2.0")
        .put("draft", false).put("prerelease", false).put("assets", JSONArray(assets.toList()))

    @Test fun acceptsExactPublicAsset() {
        val i = index(asset("english-quest-kids.apk", 100).put("digest", "sha256:$hash"))
        val tag = UpdateManager.validateIndex(i)
        val r = UpdateManager.parseRelease(tag, UpdateManager.exactAsset(i, tag, "english-quest-kids.apk"), manifest())
        assertEquals(4L, r.code)
        assertEquals("1.2.0", r.name)
        assertEquals("${UpdateManager.RELEASE_ROOT}/tag/v1.2.0", r.releaseUrl())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsExternalAsset() {
        val a = asset("english-quest-kids.apk", 100).put("browser_download_url", "https://example.com/x.apk")
        UpdateManager.exactAsset(index(a), "v1.2.0", "english-quest-kids.apk")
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
        UpdateManager.parseRelease("v1.2.0", asset("english-quest-kids.apk", 100), manifest().put("packageName", "other"))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsWrongHash() {
        UpdateManager.parseRelease("v1.2.0", asset("english-quest-kids.apk", 100).put("digest", "sha256:$cert"), manifest())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsWrongSize() {
        UpdateManager.parseRelease("v1.2.0", asset("english-quest-kids.apk", 101), manifest())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsTagMismatch() {
        UpdateManager.parseRelease("v1.3.0", asset("english-quest-kids.apk", 100), manifest())
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsDuplicateAsset() {
        val a = asset("english-quest-kids.apk", 100)
        UpdateManager.exactAsset(index(a, a), "v1.2.0", "english-quest-kids.apk")
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsMalformedCertificate() {
        UpdateManager.parseRelease("v1.2.0", asset("english-quest-kids.apk", 100), manifest().put("certificateSha256", "x"))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsInvalidVersionCode() {
        UpdateManager.parseRelease("v1.2.0", asset("english-quest-kids.apk", 100), manifest().put("versionCode", -1))
    }

    @Test(expected = IllegalArgumentException::class)
    fun rejectsTagWithPath() {
        UpdateManager.validateIndex(index(asset("english-quest-kids.apk", 100)).put("tag_name", "v1.2.0/../../other"))
    }
}
