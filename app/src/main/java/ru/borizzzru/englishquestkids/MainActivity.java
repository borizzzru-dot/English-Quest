package ru.borizzzru.englishquestkids;

import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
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
import androidx.core.content.FileProvider;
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
import java.io.File;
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
    private File pendingApk;
    private UpdateManager.Release pendingRelease;
    private JavaScriptReplyProxy pendingReply;
    private String pendingId;
    private boolean returningFromInstallSettings;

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
            case "downloadUpdate":
                prepareDownload(id, reply);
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

    private void prepareDownload(String id, JavaScriptReplyProxy reply) {
        String action = "downloadUpdate";
        if (BuildConfig.DEBUG) {
            send(reply, response(id, action, "unavailable", "Тестовая сборка не обновляется релизным APK."));
            return;
        }
        if (updateBusy || selectedRelease == null || selectedRelease.code <= BuildConfig.VERSION_CODE) {
            send(reply, response(id, action, "error", "Сначала проверьте наличие новой версии."));
            return;
        }
        final UpdateManager.Release chosen = selectedRelease;
        updateBusy = true;
        new AlertDialog.Builder(this)
                .setTitle("Обновить приложение")
                .setMessage("Скачать версию " + chosen.name + " из официального GitHub-релиза? Установку нужно будет подтвердить в Android.")
                .setNegativeButton("Отмена", (d, w) -> {
                    updateBusy = false;
                    send(reply, response(id, action, "cancelled", "Загрузка отменена."));
                })
                .setOnCancelListener(d -> {
                    updateBusy = false;
                    send(reply, response(id, action, "cancelled", "Загрузка отменена."));
                })
                .setPositiveButton("Скачать", (d, w) -> {
                    JSONObject start = response(id, action, "downloading", "Загрузка обновления…");
                    put(start, "percent", 0); addRelease(start, chosen); send(reply, start);
                    network.execute(() -> {
                        try {
                            // Re-read the exact current release before downloading.
                            UpdateManager.CheckResult latest = updater.check(true);
                            if (!"available".equals(latest.state) || latest.release == null || !chosen.equals(latest.release))
                                throw new IllegalStateException("Выпуск изменился. Проверьте обновления заново.");
                            File apk = updater.download(chosen, percent -> {
                                JSONObject out = response(id, action, "downloading", "Загрузка обновления…");
                                put(out, "percent", percent);
                                send(reply, out);
                            });
                            runOnUiThread(() -> {
                                updateBusy = false;
                                if (!disposed) askInstall(apk, chosen, id, reply);
                            });
                        } catch (Exception e) {
                            runOnUiThread(() -> {
                                updateBusy = false;
                                send(reply, response(id, action, "error", "Не удалось безопасно скачать обновление. " +
                                        (e instanceof IllegalStateException ? e.getMessage() : "Проверьте интернет или повторите проверку.")));
                            });
                        }
                    });
                }).show();
    }

    private void askInstall(File apk, UpdateManager.Release release, String id, JavaScriptReplyProxy reply) {
        if (!getPackageManager().canRequestPackageInstalls()) {
            pendingApk = apk; pendingRelease = release; pendingReply = reply; pendingId = id;
            new AlertDialog.Builder(this).setTitle("Разрешение Android")
                    .setMessage("Для установки проверенного APK разрешите установку приложений из этого источника. Это решение можно отменить в настройках Android.")
                    .setNegativeButton("Отмена", (d, w) -> cancelPendingInstall())
                    .setOnCancelListener(d -> cancelPendingInstall())
                    .setPositiveButton("Открыть настройки", (d, w) -> {
                        try {
                            returningFromInstallSettings = true;
                            startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                                    Uri.parse("package:" + getPackageName())));
                        } catch (ActivityNotFoundException e) {
                            returningFromInstallSettings = false;
                            cancelPendingInstall();
                        }
                    }).show();
            return;
        }
        promptInstall(apk, release, id, reply);
    }

    private void promptInstall(File apk, UpdateManager.Release release, String id, JavaScriptReplyProxy reply) {
        new AlertDialog.Builder(this).setTitle("Обновление готово")
                .setMessage("APK " + release.name + " проверен. Открыть установщик Android?")
                .setNegativeButton("Позже", (d, w) -> send(reply, response(id, "downloadUpdate", "cancelled", "Установка отложена.")))
                .setOnCancelListener(d -> send(reply, response(id, "downloadUpdate", "cancelled", "Установка отложена.")))
                .setPositiveButton("Установить", (d, w) -> {
                    try {
                        Uri uri = FileProvider.getUriForFile(this, getPackageName() + ".updates", apk);
                        Intent intent = new Intent(Intent.ACTION_VIEW);
                        intent.setDataAndType(uri, "application/vnd.android.package-archive");
                        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(intent);
                        send(reply, response(id, "downloadUpdate", "installPrompt",
                                "Открылся установщик Android. Подтвердите установку или отмените её."));
                    } catch (Exception e) {
                        send(reply, response(id, "downloadUpdate", "error", "Не удалось открыть установщик Android."));
                    }
                }).show();
    }

    private void cancelPendingInstall() {
        send(pendingReply, response(pendingId, "downloadUpdate", "cancelled", "Установка отменена."));
        pendingApk = null; pendingRelease = null; pendingReply = null; pendingId = null;
    }

    @Override protected void onResume() {
        super.onResume();
        if (returningFromInstallSettings && pendingApk != null) {
            returningFromInstallSettings = false;
            File file = pendingApk;
            UpdateManager.Release release = pendingRelease;
            JavaScriptReplyProxy reply = pendingReply;
            String id = pendingId;
            pendingApk = null; pendingRelease = null; pendingReply = null; pendingId = null;
            if (getPackageManager().canRequestPackageInstalls()) {
                promptInstall(file, release, id, reply);
            } else send(reply, response(id, "downloadUpdate", "cancelled", "Разрешение не выдано. Установка отменена."));
        }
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
