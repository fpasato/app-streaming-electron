const { app, BrowserWindow } = require('electron');

const criarJanela = () => {
    const janela = new BrowserWindow({
        width: 1280,
        height: 800,
        minWidth: 1024,
        minHeight: 768,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    janela.setMenuBarVisibility(false);
    janela.loadFile('index.html');
}

app.whenReady().then(criarJanela);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
