package ru.borizzzru.englishquestkids;

import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.activity.ComponentActivity;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.JavaScriptReplyProxy;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewClientCompat;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.util.Collections;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Loads only bundled, offline course assets. Internet is used by the native update manager. */
public final class MainActivity extends ComponentActivity {
    private static final String LOCAL_ORIGIN = "https://appassets.androidplatform.net";
    private static final String START_PAGE = LOCAL_ORIGIN + "/assets/www/index.html";

    private final ExecutorService network = Executors.newSingleThreadExecutor();
    private UpdateManager updater;
    private WebView webView;
    private boolean disposed, bridgeAvailable, updateBusy, backPending;
    private UpdateManager.Release selectedRelease;

    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        updater = new UpdateManager(this);
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(Color.rgb(234, 246, 244));
        webView = new WebView(this);
        frame.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(frame);
        ViewCompat.setOnApplyWindowInsetsListener(frame, (v, insets) -> {
            Insets i = insets.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        ViewCompat.requestApplyInsets(frame);
        WindowInsetsControllerCompat bars = new WindowInsetsControllerCompat(getWindow(), frame);
        bars.setAppearanceLightStatusBars(true);
        bars.setAppearanceLightNavigationBars(true);

        WebSettings w = webView.getSettings();
        w.setJavaScriptEnabled(true);
        w.setDomStorageEnabled(true);
        w.setAllowFileAccess(false);
        w.setAllowContentAccess(false);
        w.setAllowFileAccessFromFileURLs(false);
        w.setAllowUniversalAccessFromFileURLs(false);
        w.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        w.setJavaScriptCanOpenWindowsAutomatically(false);
        w.setSupportMultipleWindows(false);
        w.setSupportZoom(false);
        // All bundled audio plays locally; no network WebView requests are permitted below.
        w.setMediaPlaybackRequiresUserGesture(false);
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
        WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        webView.setWebViewClient(new WebViewClientCompat() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (isLocalAsset(uri)) {
                    WebResourceResponse local = loader.shouldInterceptRequest(uri);
                    return local != null ? local : blocked("Missing bundled asset", 404);
                }
                // Embedded data/blob media are not network resources.
                if ("data".equals(uri.getScheme()) || "blob".equals(uri.getScheme())) return null;
                return blocked("External resource blocked", 403);
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !isLocalAsset(request.getUrl());
            }
        });

        bridgeAvailable = WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER);
        if (bridgeAvailable) {
            WebViewCompat.addWebMessageListener(webView, "EQNative", Collections.singleton(LOCAL_ORIGIN),
                    (view, message, origin, isMainFrame, reply) -> {
                        if (!isMainFrame || !LOCAL_ORIGIN.equals(origin.toString())) return;
                        String raw;
                        try { raw = message.getData(); } catch (Exception e) { return; }
                        if (raw == null || raw.length() > 4096) return;
                        handleMessage(raw, reply);
                    });
        } else {
            Toast.makeText(this, "Для обновлений установите актуальный Android System WebView. Игры работают офлайн.",
                    Toast.LENGTH_LONG).show();
        }

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() {
                if (disposed || webView == null || backPending) return;
                backPending = true;
                webView.evaluateJavascript(
                        "(function(){try{return !!(window.eqNativeBack && window.eqNativeBack())}catch(e){return false}})()",
                        result -> {
                            backPending = false;
                            if (!disposed && !"true".equals(result)) finish();
                        });
            }
        });
        webView.loadUrl(START_PAGE);
    }

    private static boolean isLocalAsset(@NonNull Uri uri) {
        String p = uri.getPath();
        return "https".equals(uri.getScheme())
                && "appassets.androidplatform.net".equals(uri.getHost())
                && uri.getUserInfo() == null && (uri.getPort() == -1 || uri.getPort() == 443)
                && p != null && p.startsWith("/assets/www/")
                && !p.contains("..") && !p.contains("\\");
    }

    private static WebResourceResponse blocked(String message, int code) {
        String reason = code == 404 ? "Not Found" : "Forbidden";
        return new WebResourceResponse("text/plain", "UTF-8", code, reason,
                Collections.emptyMap(), new ByteArrayInputStream(message.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
    }

    private void handleMessage(String raw, JavaScriptReplyProxy reply) {
        JSONObject request;
        try { request = new JSONObject(raw); } catch (JSONException e) { return; }
        String id = request.optString("id", "");
        String action = request.optString("action", "");
        if (id.length() > 128 || id.isEmpty()) return;
        switch (action) {
            case "getInfo":
                JSONObject info = response(id, action, "info", null);
                put(info, "versionName", BuildConfig.VERSION_NAME);
                put(info, "versionCode", BuildConfig.VERSION_CODE);
                put(info, "packageName", getPackageName());
                put(info, "channel", UpdateManager.RELEASE_REPO);
                put(info, "isDebug", BuildConfig.DEBUG);
                put(info, "updateSupported", bridgeAvailable && !BuildConfig.DEBUG);
                send(reply, info);
                break;
            case "checkUpdates":
                checkUpdates(id, reply, request.opt("force") instanceof Boolean && request.optBoolean("force"));
                break;
            case "openRelease":
                openRelease(id, reply);
                break;
            default:
                send(reply, response(id, action, "error", "Неизвестная команда."));
        }
    }

    private void checkUpdates(String id, JavaScriptReplyProxy reply, boolean force) {
        String action = "checkUpdates";
        if (BuildConfig.DEBUG) {
            send(reply, response(id, action, "unavailable",
                    "Это тестовая сборка. Обновления подписанного релиза в ней отключены."));
            return;
        }
        if (updateBusy) {
            send(reply, response(id, action, "error", "Операция обновления уже выполняется."));
            return;
        }
        updateBusy = true;
        send(reply, response(id, action, "checking", "Проверяем обновления…"));
        network.execute(() -> {
            UpdateManager.CheckResult result = updater.check(force);
            runOnUiThread(() -> {
                updateBusy = false;
                if (disposed) return;
                selectedRelease = result.release;
                JSONObject out = response(id, action, result.state, result.message);
                addRelease(out, result.release);
                send(reply, out);
            });
        });
    }

    /** Opens a verified release page only. The app never downloads or installs an APK. */
    private void openRelease(String id, JavaScriptReplyProxy reply) {
        String action = "openRelease";
        if (BuildConfig.DEBUG || updateBusy || selectedRelease == null
                || selectedRelease.code <= BuildConfig.VERSION_CODE) {
            send(reply, response(id, action, "error", "Сначала проверьте наличие новой версии."));
            return;
        }
        final UpdateManager.Release chosen = selectedRelease;
        new AlertDialog.Builder(this)
                .setTitle("Новая версия " + chosen.name)
                .setMessage("Открыть официальный выпуск на GitHub? Здесь можно посмотреть сведения о версии и скачать APK через браузер. Приложение само ничего не устанавливает.")
                .setNegativeButton("Отмена", (d, w) -> send(reply, response(id, action,
                        "available", "Доступно обновление " + chosen.name + ".")))
                .setOnCancelListener(d -> send(reply, response(id, action,
                        "available", "Доступно обновление " + chosen.name + ".")))
                .setPositiveButton("Открыть GitHub", (d, w) -> {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(chosen.releaseUrl()))
                                .addCategory(Intent.CATEGORY_BROWSABLE));
                        send(reply, response(id, action, "available",
                                "Открыта официальная страница выпуска " + chosen.name + "."));
                    } catch (ActivityNotFoundException e) {
                        send(reply, response(id, action, "available", "Не удалось открыть браузер."));
                    }
                }).show();
    }

    private void addRelease(JSONObject json, UpdateManager.Release release) {
        if (release == null) return;
        put(json, "versionName", release.name);
        put(json, "versionCode", release.code);
        put(json, "size", release.bytes);
    }

    private static JSONObject response(String id, String action, String state, String message) {
        JSONObject r = new JSONObject();
        put(r, "id", id == null ? "" : id);
        put(r, "action", action);
        put(r, "state", state);
        if (message != null) put(r, "message", message);
        return r;
    }

    private static void put(JSONObject obj, String name, Object val) {
        try { obj.put(name, val); } catch (JSONException ignored) {}
    }

    private void send(JavaScriptReplyProxy reply, JSONObject message) {
        if (reply == null) return;
        runOnUiThread(() -> {
            if (disposed) return;
            try { reply.postMessage(message.toString()); } catch (RuntimeException ignored) {}
        });
    }

    @Override protected void onDestroy() {
        disposed = true;
        network.shutdownNow();
        if (webView != null) {
            try {
                if (bridgeAvailable) WebViewCompat.removeWebMessageListener(webView, "EQNative");
                webView.stopLoading();
                ViewGroup parent = (ViewGroup) webView.getParent();
                if (parent != null) parent.removeView(webView);
                webView.destroy();
            } catch (Exception ignored) {}
            webView = null;
        }
        super.onDestroy();
    }
}
