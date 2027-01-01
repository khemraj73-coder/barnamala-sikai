// Copyright (c) 2026 Khemraj Bhattarai. All rights reserved.
const { app, BrowserWindow, dialog, shell } = require("electron");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = "127.0.0.1";
const ROOT = app.getAppPath();
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".wav": "audio/wav",
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};
// Keep in sync with the Content-Security-Policy meta tags in index.html and
// privacy.html: the app ships no third-party code, so everything is 'self'.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self' https://api.github.com",
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'"
].join("; ");
const SECURITY_HEADERS = {
  "Content-Security-Policy": CSP,
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), display-capture=()",
  "Cache-Control": "no-cache"
};

let server;
let mainWindow;
let localOrigin;

// A single installed copy owns the loopback server; a second launch just
// focuses the existing window.
const hasSingleInstanceLock = app.requestSingleInstanceLock();
if (!hasSingleInstanceLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function startLocalServer() {
  return new Promise((resolve, reject) => {
    server = http.createServer((req, res) => {
      if (req.headers.host !== HOST + ":" + server.address().port) {
        res.writeHead(403).end("Forbidden");
        return;
      }
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" }).end();
        return;
      }
      let pathname;
      try {
        pathname = decodeURIComponent(new URL(req.url, "http://" + req.headers.host).pathname);
      } catch {
        res.writeHead(400).end("Bad request");
        return;
      }
      if (pathname === "/" || pathname.endsWith("/")) pathname += "index.html";
      const file = path.resolve(ROOT, "." + pathname);
      if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
        res.writeHead(403).end("Forbidden");
        return;
      }
      fs.stat(file, (statError, stat) => {
        if (statError || !stat.isFile()) {
          res.writeHead(404, { "Cache-Control": "no-store" }).end("Not found");
          return;
        }
        res.writeHead(200, {
          ...SECURITY_HEADERS,
          "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
          "Content-Length": stat.size
        });
        if (req.method === "HEAD") res.end();
        else fs.createReadStream(file).pipe(res);
      });
    });
    server.once("error", reject);
    // Port 0 asks the OS for a free loopback port so parallel copies or
    // port conflicts can never block startup.
    server.listen(0, HOST, () => {
      server.removeListener("error", reject);
      localOrigin = "http://" + HOST + ":" + server.address().port;
      resolve();
    });
  });
}

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1180,
    height: 820,
    minWidth: 760,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#fbf7f1",
    icon: path.join(ROOT, "build", "icon.png"),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      spellcheck: false
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\//i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(localOrigin + "/") && url !== localOrigin) event.preventDefault();
  });
  mainWindow.on("closed", () => { mainWindow = null; });
  await mainWindow.loadURL(localOrigin + "/");
  mainWindow.show();
}

app.whenReady().then(async () => {
  if (!hasSingleInstanceLock) return;
  try {
    await startLocalServer();
    await createWindow();
  } catch (error) {
    dialog.showErrorBox(
      "Barnamala Sikai could not start",
      "The local app could not start. Please close any other copy and try again.\n\n" + error.message
    );
    app.quit();
  }
});

app.on("before-quit", () => {
  if (server) server.close();
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0 && server) createWindow();
});
