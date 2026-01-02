const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
    const PrimaryDisplay = screen.getPrimaryDisplay();
    const { width, height } = PrimaryDisplay.workAreaSize;

    MainWindow = new BrowserWindow({
        width: 300,
        height: height,
        x: width - 300,
        y: 0,
        frame: false,
        transparent: true,
        alwaysOnTop: true,
        resizable: false,
        skipTaskbar: true,
        webPreferences: {
            PreLoad: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    const StartUrl = process.env.ELECTRON_START_URL || `file://${path.join(__dirname, '../dist/index.html')}`;
    MainWindow.loadURL(StartUrl);

    ipcMain.on('set-ignore-mouse-events', (event, ignore, options) => {
        const win = BrowserWindow.fromWebContents(event.sender);
        win.setIgnoreMouseEvents(ignore, options);
    });

    app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') { app.quit(); }
    });
}