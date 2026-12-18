import { app, BrowserWindow, dialog, ipcMain, Menu, nativeTheme, net, protocol, session } from "electron";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { openDatabase } from "./database";
import { DesktopService } from "./service";

const home = "studiry://app/";
const assets = new Set(["app.js", "app.css", "study.png", "latin.woff2", "cyrillic.woff2"]);
app.setAppUserModelId("app.studiry.desktop");
app.setName("Studiry");
if (!app.commandLine.hasSwitch("user-data-dir")) {
  const directory = join(process.env.LOCALAPPDATA ?? app.getPath("appData"), "Studiry", "Desktop");
  mkdirSync(directory, { recursive: true });
  app.setPath("userData", directory);
}

protocol.registerSchemesAsPrivileged([{
  scheme: "studiry", privileges: { standard: true, secure: true },
}]);

async function launch() {
  const db = openDatabase(join(app.getPath("userData"), "studiry.sqlite"));
  app.once("will-quit", () => db.close());
  const service = new DesktopService(db);
  protocol.handle("studiry", request => {
    const file = request.url.slice(home.length);
    if (!request.url.startsWith(home) || (file && !assets.has(file))) {
      return new Response(null, { status: 404 });
    }
    return net.fetch(pathToFileURL(join(__dirname, file || "index.html")).href);
  });
  const local = session.defaultSession;
  local.setPermissionCheckHandler((_contents, permission, origin) =>
    permission === "clipboard-sanitized-write" && origin === "studiry://app");
  local.setPermissionRequestHandler((contents, permission, callback) =>
    callback(permission === "clipboard-sanitized-write" && contents.getURL() === home));
  Menu.setApplicationMenu(null);

  const window = new BrowserWindow({
    title: "Studiry", width: 1240, height: 836, minWidth: 380, minHeight: 540,
    backgroundColor: nativeTheme.shouldUseDarkColors ? "#17171f" : "#ffffff",
    show: false,
    webPreferences: {
      preload: join(__dirname, "preload.cjs"),
      sandbox: true, contextIsolation: true, nodeIntegration: false,
      devTools: !app.isPackaged, spellcheck: false,
    },
  });
  app.on("second-instance", () => {
    if (window.isMinimized()) window.restore();
    window.focus();
  });
  window.webContents.on("will-navigate", event => event.preventDefault());
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  ipcMain.handle("studiry:command", (event, input: unknown) => {
    if (event.senderFrame !== window.webContents.mainFrame || event.senderFrame.url !== home) {
      return { ok: false, error: "Нет доступа." };
    }
    return service.request(input);
  });
  window.once("ready-to-show", () => window.show());
  await window.loadURL(home);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("window-all-closed", () => app.quit());
  app.whenReady().then(launch).catch(() => {
    dialog.showErrorBox("Studiry", "Не удалось открыть приложение. Проверьте доступ к папке данных Studiry и повторите запуск.");
    app.quit();
  });
}
