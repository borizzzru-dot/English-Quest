package ru.borizzzru.englishquestkids;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Test;
import static org.junit.Assert.*;

public class UpdateManagerTest {
    private static final String HASH = "a".repeat(64);
    private static final String CERT = "b".repeat(64);

    private JSONObject asset(String name, long size) throws Exception {
        JSONObject a = new JSONObject().put("name", name).put("state", "uploaded").put("size", size);
        a.put("browser_download_url", UpdateManager.RELEASE_ROOT + "/download/v1.1.0/" + name);
        return a;
    }
    private JSONObject manifest() throws Exception {
        return new JSONObject().put("packageName","ru.borizzzru.englishquestkids")
                .put("versionName", "1.1.0").put("versionCode", 2).put("size", 100)
                .put("sha256", HASH).put("certificateSha256", CERT);
    }
    private JSONObject index(JSONObject asset) throws Exception {
        return new JSONObject().put("tag_name","v1.1.0").put("draft",false).put("prerelease",false)
                .put("assets",new JSONArray().put(asset));
    }

    @Test public void acceptsExactPublicAsset() throws Exception {
        JSONObject i = index(asset("english-quest-kids.apk", 100).put("digest","sha256:"+HASH));
        String tag = UpdateManager.validateIndex(i);
        UpdateManager.Release r = UpdateManager.parseRelease(tag,
                UpdateManager.exactAsset(i,tag,"english-quest-kids.apk"), manifest());
        assertEquals(2, r.code);
        assertEquals("1.1.0", r.name);
        assertEquals(UpdateManager.RELEASE_ROOT+"/download/v1.1.0/english-quest-kids.apk",r.apkUrl());
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsExternalAsset() throws Exception {
        JSONObject a=asset("english-quest-kids.apk", 100).put("browser_download_url","https://example.com/x.apk");
        UpdateManager.exactAsset(index(a),"v1.1.0","english-quest-kids.apk");
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsPrerelease() throws Exception {
        UpdateManager.validateIndex(index(asset("english-quest-kids.apk",100)).put("prerelease",true));
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsWrongPackage() throws Exception {
        UpdateManager.parseRelease("v1.1.0",asset("english-quest-kids.apk",100),manifest().put("packageName","other"));
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsWrongHash() throws Exception {
        UpdateManager.parseRelease("v1.1.0",asset("english-quest-kids.apk",100).put("digest","sha256:"+CERT),manifest());
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsWrongSize() throws Exception {
        UpdateManager.parseRelease("v1.1.0",asset("english-quest-kids.apk",101),manifest());
    }

    @Test(expected = IllegalArgumentException.class)
    public void rejectsTagMismatch() throws Exception {
        UpdateManager.parseRelease("v1.2.0",asset("english-quest-kids.apk",100),manifest());
    }
}
