// Desktop shell for FocusCam. The whole app is app.html; this file only opens it in a window.
const { app, BrowserWindow, session, systemPreferences, shell } = require('electron');

// Sound must start without waiting for a click, and timers must keep running behind other windows.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');

async function createWindow() {
  // macOS asks the user once for camera access.
  if (process.platform === 'darwin') {
    try { await systemPreferences.askForMediaAccess('camera'); } catch (e) {}
  }

  // Allow the camera for our own page only; refuse every other permission.
  session.defaultSession.setPermissionRequestHandler((wc, permission, done) => done(permission === 'media'));
  session.defaultSession.setPermissionCheckHandler((wc, permission) => permission === 'media');

  const win = new BrowserWindow({
    width: 1180,
    height: 780,
    minWidth: 380,
    minHeight: 560,
    title: 'FocusCam',
    autoHideMenuBar: true,
    webPreferences: {
      backgroundThrottling: false,   // keep watching while you work in another window
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  // Links open in the normal browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.loadFile('app.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
