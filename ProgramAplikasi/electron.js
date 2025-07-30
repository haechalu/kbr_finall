// electron.js

import { app, BrowserWindow } from 'electron';
import path from 'path';
import isDev from 'electron-is-dev';

// __dirname dan __filename tidak tersedia secara default di ES modules
// Kita bisa mendapatkannya dengan cara ini:
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function createWindow() {
  // Buat jendela browser utama.
  const mainWindow = new BrowserWindow({
    width: 1200, // Lebar jendela
    height: 800, // Tinggi jendela
    minWidth: 800, // Lebar minimum
    minHeight: 600, // Tinggi minimum
    show: false, // Jangan tampilkan jendela sampai siap
    webPreferences: {
      // Perhatian: nodeIntegration dan contextIsolation terkait keamanan.
      // Untuk pengembangan awal, ini mungkin disederhanakan, tapi untuk produksi harus diamankan.
      nodeIntegration: true,     // Izinkan Node.js API di renderer process (hati-hati dengan ini)
      contextIsolation: false,   // Nonaktifkan isolasi konteks (untuk kemudahan pengembangan, disarankan true untuk produksi)
      enableRemoteModule: true,  // Mengaktifkan modul remote (deprecated, tapi mungkin diperlukan oleh library lama)
      // Jika Anda ingin mengimplementasikan preload script, tambahkan di sini:
      // preload: path.join(__dirname, 'preload.js'),
    },
    icon: path.join(__dirname, 'public', 'favicon.ico'), // Ganti dengan path ikon Anda
  });

  // Tentukan URL yang akan dimuat
  // Di mode pengembangan, muat dari server Vite (localhost)
  // Di mode produksi (build), muat dari file index.html yang sudah di-build
  const startURL = isDev ? 'http://localhost:8080' : `file://${path.join(__dirname, 'dist', 'index.html')}`;

  mainWindow.loadURL(startURL);

  // Tampilkan jendela ketika siap
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    // Buka DevTools di mode pengembangan.
    if (isDev) {
      mainWindow.webContents.openDevTools();
    }
  });

  // Tangani penutupan jendela
  mainWindow.on('closed', () => {
    // Dereference the window object.
    // Tidak ada yang perlu dilakukan di sini jika hanya ada satu jendela.
  });
}

// Event ini akan dipanggil ketika Electron selesai inisialisasi
// dan siap membuat jendela browser.
// Beberapa API hanya dapat digunakan setelah event ini terjadi.
app.whenReady().then(() => {
  createWindow();

  // Aktifkan kembali jendela aplikasi ketika ikon dock diklik di macOS
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Keluar ketika semua jendela ditutup, kecuali di macOS.
// Pada macOS, aplikasi dan menu bar-nya biasanya tetap aktif sampai pengguna secara eksplisit keluar
// dengan Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});