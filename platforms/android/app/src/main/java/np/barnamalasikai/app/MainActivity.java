// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
package np.barnamalasikai.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

public final class MainActivity extends Activity {
    // The bundled PWA is served from a fixed local HTTPS origin so module
    // scripts, fetch(), localStorage and the service worker behave exactly as
    // they do on the hosted site — entirely without network access.
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String APP_ORIGIN = "https://" + APP_HOST;
    private static final String HOME_URL = APP_ORIGIN + "/index.html";

    private static final Map<String, String> MIME_TYPES = new HashMap<>();
    static {
        MIME_TYPES.put("html", "text/html");
        MIME_TYPES.put("js", "text/javascript");
        MIME_TYPES.put("mjs", "text/javascript");
        MIME_TYPES.put("css", "text/css");
        MIME_TYPES.put("json", "application/json");
        MIME_TYPES.put("webmanifest", "application/manifest+json");
        MIME_TYPES.put("svg", "image/svg+xml");
        MIME_TYPES.put("png", "image/png");
        MIME_TYPES.put("jpg", "image/jpeg");
        MIME_TYPES.put("jpeg", "image/jpeg");
        MIME_TYPES.put("webp", "image/webp");
        MIME_TYPES.put("wav", "audio/wav");
        MIME_TYPES.put("ttf", "font/ttf");
        MIME_TYPES.put("woff2", "font/woff2");
        MIME_TYPES.put("ico", "image/x-icon");
        MIME_TYPES.put("txt", "text/plain");
    }

    // Set when the renderer crashed and the activity restarts itself; the new
    // instance must load the home URL instead of an empty saved WebView state.
    private static boolean pendingRendererRecovery = false;

    private WebView webView;
    private LinearLayout errorView;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        boolean recovering = pendingRendererRecovery;
        pendingRendererRecovery = false;

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        ProgressBar progress = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        root.addView(progress, new LinearLayout.LayoutParams(-1, 4));

        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportMultipleWindows(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        webView.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (isAppUrl(uri)) return false;
                if ("https".equals(uri.getScheme())) {
                    // Off-site links open in the system browser, never inside
                    // the child-facing app window.
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (RuntimeException ignored) {
                        // No browser installed: swallow instead of crashing.
                    }
                    return true;
                }
                return true; // cleartext http and every other scheme stay blocked
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return serveLocalAsset(request);
            }
            @Override public void onPageStarted(WebView view, String url, Bitmap favicon) {
                progress.setVisibility(View.VISIBLE);
            }
            @Override public void onPageFinished(WebView view, String url) {
                progress.setVisibility(View.GONE);
            }
            @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) showError();
            }
            @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                // Recover from a renderer crash instead of leaving a blank
                // window behind: rebuild the activity with a fresh WebView.
                pendingRendererRecovery = true;
                if (webView != null) {
                    webView.destroy();
                    webView = null;
                }
                recreate();
                return true;
            }
        });
        root.addView(webView, new LinearLayout.LayoutParams(-1, 0, 1));

        errorView = new LinearLayout(this);
        errorView.setOrientation(LinearLayout.VERTICAL);
        errorView.setPadding(32, 48, 32, 32);
        TextView message = new TextView(this);
        message.setText(R.string.load_error);
        message.setTextSize(18);
        errorView.addView(message);
        Button retry = new Button(this);
        retry.setText(R.string.retry);
        retry.setOnClickListener(v -> {
            if (webView == null) return;
            errorView.setVisibility(View.GONE);
            webView.setVisibility(View.VISIBLE);
            webView.loadUrl(HOME_URL);
        });
        errorView.addView(retry);
        root.addView(errorView);
        errorView.setVisibility(View.GONE);

        setContentView(root);
        if (state == null || recovering) webView.loadUrl(HOME_URL);
        else webView.restoreState(state);
    }

    private static boolean isAppUrl(Uri uri) {
        return APP_ORIGIN.equals(uri.getScheme() + "://" + uri.getHost())
                && (uri.getPort() == -1 || uri.getPort() == 443);
    }

    // Serves the packaged PWA from the APK assets for the app origin and
    // refuses every other request, guaranteeing zero outbound network traffic.
    private WebResourceResponse serveLocalAsset(WebResourceRequest request) {
        Uri uri = request.getUrl();
        if (!isAppUrl(uri)) return statusResponse(403, "Forbidden");
        String method = request.getMethod();
        if (!"GET".equals(method) && !"HEAD".equals(method)) {
            return statusResponse(405, "Method Not Allowed");
        }
        String path = normalizePath(uri.getPath());
        if (path == null) return statusResponse(404, "Not Found");
        String mime = MIME_TYPES.get(extensionOf(path));
        if (mime == null) return statusResponse(404, "Not Found");
        try {
            InputStream data = getAssets().open(path);
            boolean textual = mime.startsWith("text/")
                    || "application/json".equals(mime)
                    || "application/manifest+json".equals(mime)
                    || "image/svg+xml".equals(mime);
            return new WebResourceResponse(mime, textual ? "UTF-8" : null, data);
        } catch (IOException missing) {
            return statusResponse(404, "Not Found");
        }
    }

    // Maps "/" to index.html and rejects traversal; the decoded path from
    // android.net.Uri may still contain "." or ".." segments.
    private static String normalizePath(String rawPath) {
        String path = rawPath == null ? "" : rawPath;
        if (path.endsWith("/")) path += "index.html";
        while (path.startsWith("/")) path = path.substring(1);
        if (path.isEmpty()) path = "index.html";
        for (String segment : path.split("/")) {
            if (segment.isEmpty() || ".".equals(segment) || "..".equals(segment)) return null;
        }
        return path;
    }

    private static String extensionOf(String path) {
        int dot = path.lastIndexOf('.');
        if (dot < 0 || dot == path.length() - 1) return "";
        return path.substring(dot + 1).toLowerCase(java.util.Locale.ROOT);
    }

    private static WebResourceResponse statusResponse(int code, String reason) {
        return new WebResourceResponse(
                "text/plain",
                "UTF-8",
                code,
                reason,
                new HashMap<String, String>(),
                new ByteArrayInputStream(new byte[0]));
    }

    private void showError() {
        if (webView == null) return;
        webView.setVisibility(View.GONE);
        errorView.setVisibility(View.VISIBLE);
    }

    @Override protected void onSaveInstanceState(Bundle out) {
        if (webView != null) webView.saveState(out);
        super.onSaveInstanceState(out);
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }
}
