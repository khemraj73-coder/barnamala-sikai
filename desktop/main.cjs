// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Khemraj Bhattarai
const { app, BrowserWindow, dialog, shell } = require("electron");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = "127.0.0.1";
const PORT = 41735;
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
  ".ico": "image/x-icon"
};

let server;
let mainWindow;

function startLocalServer() {
  return new Promise((resolve, reject) => {
    server = http.createServer((req, res) => {
      if (req.headers.host !== HOST + ":" + PORT) {
        res.writeHead(403).end("Forbidden");
        return;
      }
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { Allow: "GET, HEAD" }).end();
        return;
      }
      let pathname;
      try {
        pathname = decodeURIComponent(new URL(req.url, "http://" + HOST + ":" + PORT).pathname);
      } catch {
        res.writeHead(400).end("Bad request");
        return;
      }
      if (pathname === "/") pathname = "/index.html";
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
          "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
          "Content-Length": stat.size,
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer",
          "Cache-Control": "no-cache"
        });
        if (req.method === "HEAD") res.end();
        else fs.createReadStream(file).pipe(res);
      });
    });
    server.once("error", reject);
    server.listen(PORT, HOST, () => {
      server.removeListener("error", reject);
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
    backgroundColor: "#fff2d9",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  });

  const localOrigin = "http://" + HOST + ":" + PORT;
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
