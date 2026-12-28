package ru.borizzzru.englishquestkids

import android.app.AlertDialog
import android.app.DownloadManager
import android.content.ActivityNotFoundException
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.os.Build
import android.provider.DocumentsContract
import android.view.ViewGroup
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.OnBackPressedCallback
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.JavaScriptReplyProxy
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat
import androidx.webkit.WebViewCompat
import androidx.webkit.WebViewFeature
import org.json.JSONException
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.util.concurrent.Executors

/** Native Kotlin host for the bundled, offline course. Only the update manager accesses the network. */
class MainActivity : ComponentActivity() {
    private val network = Executors.newSingleThreadExecutor()
    private lateinit var updater: UpdateManager
    private var webView: WebView? = null
    private var disposed = false
    private var bridgeAvailable = false
    private var updateBusy = false
    private var backPending = false
    private var selectedRelease: UpdateManager.Release? = null

    private data class PendingExport(val release: UpdateManager.Release, val id: String, val reply: JavaScriptReplyProxy)
    private var pendingExport: PendingExport? = null
    private val createUpdateDocument = registerForActivityResult(
        ActivityResultContracts.CreateDocument("application/vnd.android.package-archive")
    ) { uri ->
        val pending = pendingExport
        pendingExport = null
        if (pending == null) return@registerForActivityResult
        if (uri == null) {
            updateBusy = false
            send(pending.reply, response(pending.id, "exportUpdate", "ready", "Сохранение отменено. APK остаётся проверенным."))
            return@registerForActivityResult
        }
        network.execute {
            try {
                val name = updater.exportToDocument(pending.release, uri)
                runOnUiThread {
                    updateBusy = false
                    if (!disposed) showSavedFile(name, pending.id, pending.reply)
                }
            } catch (_: Exception) {
                // ACTION_CREATE_DOCUMENT created a new destination; remove a failed partial copy only.
                runCatching { DocumentsContract.deleteDocument(contentResolver, uri) }
                runOnUiThread {
                    updateBusy = false
                    if (!disposed) send(pending.reply, response(pending.id, "exportUpdate", "ready",
                        "Не удалось проверить сохранённый файл. Не открывайте неполную копию; попробуйте ещё раз."))
                }
            }
        }
    }


    @Suppress("DEPRECATION")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        updater = UpdateManager(this)
        network.execute { updater.pruneOldPackages() }
        val frame = FrameLayout(this).apply { setBackgroundColor(Color.rgb(250, 247, 234)) }
        val page = WebView(this)
        webView = page
        frame.addView(page, FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT
        ))
        setContentView(frame)
        ViewCompat.setOnApplyWindowInsetsListener(frame) { v, insets ->
            val i = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            v.setPadding(i.left, i.top, i.right, i.bottom)
            WindowInsetsCompat.CONSUMED
        }
        ViewCompat.requestApplyInsets(frame)
        WindowInsetsControllerCompat(window, frame).apply {
            isAppearanceLightStatusBars = true
            isAppearanceLightNavigationBars = true
        }

        page.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            allowFileAccessFromFileURLs = false
            allowUniversalAccessFromFileURLs = false
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            javaScriptCanOpenWindowsAutomatically = false
            setSupportMultipleWindows(false)
            setSupportZoom(false)
            // All bundled audio plays locally; network WebView requests are blocked below.
            mediaPlaybackRequiresUserGesture = false
        }
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)
        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        page.webViewClient = object : WebViewClientCompat() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                val uri = request.url
                if (isLocalAsset(uri)) {
                    return loader.shouldInterceptRequest(uri) ?: blocked("Missing bundled asset", 404)
                }
                // Embedded data/blob media are not network resources.
                if (uri.scheme == "data" || uri.scheme == "blob") return null
                return blocked("External resource blocked", 403)
            }

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                !isLocalAsset(request.url)
        }

        bridgeAvailable = WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)
        if (bridgeAvailable) {
            WebViewCompat.addWebMessageListener(page, "EQNative", setOf(LOCAL_ORIGIN)) { _, message, origin, isMainFrame, reply ->
                if (!isMainFrame || origin.toString() != LOCAL_ORIGIN) return@addWebMessageListener
                val raw = try { message.data } catch (_: Exception) { return@addWebMessageListener }
                if (raw == null || raw.length > 4096) return@addWebMessageListener
                handleMessage(raw, reply)
            }
        } else {
            Toast.makeText(this, "Для обновлений установите актуальный Android System WebView. Игры работают офлайн.",
                Toast.LENGTH_LONG).show()
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                val view = webView ?: return
                if (disposed || backPending) return
                backPending = true
                view.evaluateJavascript(
                    "(function(){try{return !!(window.eqNativeBack && window.eqNativeBack())}catch(e){return false}})()"
                ) { result ->
                    backPending = false
                    if (!disposed && result != "true") finish()
                }
            }
        })
        page.loadUrl(START_PAGE)
    }

    private fun handleMessage(raw: String, reply: JavaScriptReplyProxy) {
        val request = try { JSONObject(raw) } catch (_: JSONException) { return }
        val id = request.optString("id", "")
        val action = request.optString("action", "")
        if (id.length > 128 || id.isEmpty()) return
        when (action) {
            "getInfo" -> {
                val info = response(id, action, "info").apply {
                    safePut("versionName", BuildConfig.VERSION_NAME)
                    safePut("versionCode", BuildConfig.VERSION_CODE)
                    safePut("packageName", packageName)
                    safePut("channel", UpdateManager.RELEASE_REPO)
                    safePut("isDebug", BuildConfig.DEBUG)
                    safePut("updateSupported", bridgeAvailable && !BuildConfig.DEBUG)
                }
                send(reply, info)
                if (!BuildConfig.DEBUG && !updateBusy) {
                    network.execute {
                        val cached = updater.cachedAvailable()
                        val ready = cached?.let { updater.readyFile(it) }
                        runOnUiThread {
                            if (!disposed && !updateBusy && selectedRelease == null && cached != null) {
                                selectedRelease = cached
                                send(reply, if (ready != null)
                                    response(id, "restoreUpdate", "ready", "Обновление ${cached.name} скачано и проверено. Нажмите «Установить через загрузки».")
                                else response(id, "restoreUpdate", "available", "Доступно обновление ${cached.name}."))
                            }
                        }
                    }
                }
            }
            "checkUpdates" -> checkUpdates(id, reply, request.opt("force") is Boolean && request.optBoolean("force"))
            "downloadUpdate" -> downloadUpdate(id, reply)
            "exportUpdate" -> exportUpdate(id, reply)
            "openRelease" -> openRelease(id, reply)
            else -> send(reply, response(id, action, "error", "Неизвестная команда."))
        }
    }

    private fun checkUpdates(id: String, reply: JavaScriptReplyProxy, force: Boolean) {
        val action = "checkUpdates"
        if (BuildConfig.DEBUG) {
            send(reply, response(id, action, "unavailable",
                "Это тестовая сборка. Обновления подписанного релиза в ней отключены."))
            return
        }
        if (updateBusy) {
            send(reply, response(id, action, "error", "Операция обновления уже выполняется."))
            return
        }
        updateBusy = true
        send(reply, response(id, action, "checking", "Проверяем обновления…"))
        network.execute {
            val result = updater.check(force)
            val ready = result.release?.let { updater.readyFile(it) }
            runOnUiThread {
                updateBusy = false
                if (!disposed) {
                    selectedRelease = result.release
                    val out = if (ready != null) response(id, action, "ready", "Обновление ${result.release?.name} скачано и проверено. Нажмите «Установить через загрузки».")
                        else response(id, action, result.state, result.message)
                    result.release?.let { release ->
                        out.safePut("versionName", release.name)
                        out.safePut("versionCode", release.code)
                        out.safePut("size", release.bytes)
                    }
                    send(reply, out)
                }
            }
        }
    }

    /** Downloads only the selected official release following an explicit button press. */
    private fun downloadUpdate(id: String, reply: JavaScriptReplyProxy) {
        val action = "downloadUpdate"
        val chosen = selectedRelease
        if (BuildConfig.DEBUG || updateBusy || chosen == null || chosen.code <= BuildConfig.VERSION_CODE) {
            send(reply, response(id, action, "error", "Сначала проверьте наличие новой версии."))
            return
        }
        updateBusy = true
        send(reply, response(id, action, "downloading", "Загрузка обновления…").apply { safePut("percent", 0) })
        network.execute {
            try {
                val latest = updater.check(true)
                if (latest.state != "available" || latest.release != chosen) {
                    runOnUiThread {
                        updateBusy = false
                        if (!disposed) {
                            selectedRelease = latest.release
                            send(reply, response(id, action, latest.state,
                                "Выпуск изменился или недоступен. " + latest.message))
                        }
                    }
                    return@execute
                }
                updater.download(chosen) { percent ->
                    send(reply, response(id, action, "downloading", "Загрузка и проверка…").apply { safePut("percent", percent) })
                }
                runOnUiThread {
                    updateBusy = false
                    if (!disposed) send(reply, response(id, action, "ready",
                        "Обновление ${chosen.name} скачано и проверено. Нажмите «Установить через загрузки»."))
                }
            } catch (_: Exception) {
                runOnUiThread {
                    updateBusy = false
                    if (!disposed) send(reply, response(id, action, "available",
                        "Не удалось безопасно скачать обновление. Проверьте интернет и повторите попытку."))
                }
            }
        }
    }

    /** A separate tap exports the verified file to Downloads. Only the user opens it in Files. */
    private fun exportUpdate(id: String, reply: JavaScriptReplyProxy) {
        val action = "exportUpdate"
        val chosen = selectedRelease
        if (BuildConfig.DEBUG || updateBusy || chosen == null || chosen.code <= BuildConfig.VERSION_CODE) {
            send(reply, response(id, action, "error", "Сначала скачайте обновление."))
            return
        }
        updateBusy = true
        send(reply, response(id, action, "verifying", "Повторно проверяем APK…"))
        network.execute {
            val file = updater.readyFile(chosen)
            if (file == null) {
                runOnUiThread {
                    updateBusy = false
                    if (!disposed) send(reply, response(id, action, "available",
                        "Файл отсутствует или не прошёл проверку. Скачайте обновление заново."))
                }
                return@execute
            }
            if (Build.VERSION.SDK_INT >= 29) {
                try {
                    val name = updater.exportToDownloads(chosen)
                    runOnUiThread {
                        updateBusy = false
                        if (!disposed) showSavedFile(name, id, reply)
                    }
                    return@execute
                } catch (_: Exception) {
                    // If the system Downloads provider is unavailable, offer the standard Save As dialog.
                }
            }
            runOnUiThread {
                if (!disposed) requestSaveLocation(chosen, id, reply)
            }
        }
    }

    private fun requestSaveLocation(release: UpdateManager.Release, id: String, reply: JavaScriptReplyProxy) {
        pendingExport = PendingExport(release, id, reply)
        send(reply, response(id, "exportUpdate", "verifying", "Выберите папку «Загрузки» для сохранения проверенного APK."))
        try {
            createUpdateDocument.launch(updater.publicFileName(release))
        } catch (_: ActivityNotFoundException) {
            pendingExport = null
            updateBusy = false
            send(reply, response(id, "exportUpdate", "ready", "Не удалось открыть системное сохранение. Можно открыть официальный выпуск GitHub."))
        }
    }

    private fun showSavedFile(name: String, id: String, reply: JavaScriptReplyProxy) {
        val message = "Файл $name сохранён и проверен. Откройте его в системных загрузках и подтвердите установку в Android."
        send(reply, response(id, "exportUpdate", "ready", message))
        try {
            startActivity(Intent(DownloadManager.ACTION_VIEW_DOWNLOADS))
            Toast.makeText(this, "Откройте файл $name", Toast.LENGTH_LONG).show()
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(this, "Откройте приложение «Файлы» и папку, куда сохранили $name.", Toast.LENGTH_LONG).show()
        }
    }

    /** Official GitHub release remains an optional fallback. */
    private fun openRelease(id: String, reply: JavaScriptReplyProxy) {
        val action = "openRelease"
        val chosen = selectedRelease
        if (BuildConfig.DEBUG || updateBusy || chosen == null || chosen.code <= BuildConfig.VERSION_CODE) {
            send(reply, response(id, action, "error", "Сначала проверьте наличие новой версии."))
            return
        }
        val cancelled = "Доступно обновление ${chosen.name}."
        AlertDialog.Builder(this)
            .setTitle("Новая версия ${chosen.name}")
            .setMessage("Открыть официальный выпуск на GitHub? Здесь можно посмотреть сведения о версии и скачать APK через браузер. Приложение само ничего не устанавливает.")
            .setNegativeButton("Отмена") { _, _ -> send(reply, response(id, action, "available", cancelled)) }
            .setOnCancelListener { send(reply, response(id, action, "available", cancelled)) }
            .setPositiveButton("Открыть GitHub") { _, _ ->
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(chosen.releaseUrl())).addCategory(Intent.CATEGORY_BROWSABLE))
                    send(reply, response(id, action, "available", "Открыта официальная страница выпуска ${chosen.name}."))
                } catch (_: ActivityNotFoundException) {
                    send(reply, response(id, action, "available", "Не удалось открыть браузер."))
                }
            }.show()
    }

    private fun send(reply: JavaScriptReplyProxy, message: JSONObject) {
        runOnUiThread {
            if (!disposed) {
                try { reply.postMessage(message.toString()) } catch (_: RuntimeException) {}
            }
        }
    }

    override fun onDestroy() {
        disposed = true
        network.shutdownNow()
        webView?.let { page ->
            try {
                if (bridgeAvailable) WebViewCompat.removeWebMessageListener(page, "EQNative")
                page.stopLoading()
                (page.parent as? ViewGroup)?.removeView(page)
                page.destroy()
            } catch (_: Exception) {}
        }
        webView = null
        super.onDestroy()
    }

    companion object {
        private const val LOCAL_ORIGIN = "https://appassets.androidplatform.net"
        private const val START_PAGE = "$LOCAL_ORIGIN/assets/www/index.html"

        private fun isLocalAsset(uri: Uri): Boolean {
            val path = uri.path ?: return false
            return uri.scheme == "https" && uri.host == "appassets.androidplatform.net" &&
                uri.userInfo == null && (uri.port == -1 || uri.port == 443) &&
                path.startsWith("/assets/www/") && !path.contains("..") && !path.contains("\\")
        }

        private fun blocked(message: String, code: Int): WebResourceResponse = WebResourceResponse(
            "text/plain", "UTF-8", code, if (code == 404) "Not Found" else "Forbidden",
            emptyMap(), ByteArrayInputStream(message.toByteArray(Charsets.UTF_8))
        )

        private fun JSONObject.safePut(name: String, value: Any) {
            try { put(name, value) } catch (_: JSONException) {}
        }

        private fun response(id: String, action: String, state: String, message: String? = null): JSONObject =
            JSONObject().apply {
                safePut("id", id)
                safePut("action", action)
                safePut("state", state)
                message?.let { safePut("message", it) }
            }
    }
}
