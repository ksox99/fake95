// Desktop shell: opens the page in its own window on Windows and Linux.
const { app, BrowserWindow, Menu, ipcMain, session } = require('electron');
const path = require('node:path');

if (process.platform === 'linux') app.commandLine.appendSwitch('ozone-platform-hint', 'auto');
app.commandLine.appendSwitch('disable-component-update');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function open() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 640, minHeight: 480,
    backgroundColor: '#000000', title: 'Porthole 95', autoHideMenuBar: true, fullscreen: !process.argv.includes('--windowed'),
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, sandbox: true, spellcheck: false },
  });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e, url) => { if (url !== win.webContents.getURL()) e.preventDefault(); });
  win.webContents.on('before-input-event', (e, k) => {
    if (k.type !== 'keyDown') return;
    if (k.key === 'F11' || (k.alt && k.key === 'Enter')) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
}

Menu.setApplicationMenu(null);
ipcMain.on('quit', () => app.quit());
app.whenReady().then(() => {
  // stay offline: no spelling dictionaries fetched in the background
  session.defaultSession.setSpellCheckerLanguages([]);
  session.defaultSession.setSpellCheckerEnabled(false);
  open();
});
app.on('window-all-closed', () => app.quit());
