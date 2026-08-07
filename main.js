const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    title: "H5P Universal Studio",
    autoHideMenuBar: true, // Üstteki Varsayılan Dosya/Düzen menüsünü gizler
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Vite'in ürettiği index.html dosyasını pencereye yükler
  win.loadFile(path.join(__dirname, 'dist/index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});