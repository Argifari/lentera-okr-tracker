import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Mendapatkan *__dirname* yang kompatibel dengan ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Menentukan letak berkas penyimpanan data utama
const DATA_FILE_PATH = path.join(__dirname, '../data/stateStore.json');

/**
 * Memastikan berkas database (JSON) dan folder penampungnya sudah tersedia.
 * Jika belum ada, sistem akan membuat berkas baru dengan struktur awal kosong.
 */
async function initializeDatabase() {
  try {
    // Pastikan direktori '../data' sudah dibuat
    const dirPath = path.dirname(DATA_FILE_PATH);
    await fs.mkdir(dirPath, { recursive: true });

    // Cek apakah file stateStore.json sudah ada
    await fs.access(DATA_FILE_PATH);
  } catch (error) {
    // Jika berkas belum ada (error code: ENOENT), buat baru dengan struktur default
    if (error.code === 'ENOENT') {
      const initialState = {
        weekly: {},
        feed: [],
        historyLogs: {},
        editedData: {}
      };
      await fs.writeFile(DATA_FILE_PATH, JSON.stringify(initialState, null, 2), 'utf8');
      console.log('📦 Database file initialized successfully at stateStore.json');
    } else {
      console.error('❌ Failed to initialize database file:', error);
      throw error;
    }
  }
}

/**
 * Mengambil seluruh data (state) dari database JSON.
 * @returns {Promise<Object>} Data objek state aplikasi
 */
async function readData() {
  try {
    const data = await fs.readFile(DATA_FILE_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('❌ Error reading database file:', error);
    throw new Error('Gagal membaca data dari server.');
  }
}

/**
 * Menyimpan data (state) baru ke dalam database JSON.
 * @param {Object} data - Seluruh objek state aplikasi yang baru
 * @returns {Promise<void>}
 */
async function writeData(data) {
  try {
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('❌ Error writing to database file:', error);
    throw new Error('Gagal menyimpan data ke server.');
  }
}

// Jalankan inisialisasi secara asinkron saat aplikasi pertama kali dimuat
initializeDatabase();

// Ekspor fungsi manipulasi data untuk digunakan di controllers
export {
  readData,
  writeData
};