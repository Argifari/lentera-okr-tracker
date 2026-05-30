import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// Import komponen rute modular
import authRoutes from './routes/authRoutes.js';
import okrRoutes from './routes/okrRoutes.js';
import feedRoutes from './routes/feedRoutes.js';

// Mendapatkan __dirname yang kompatibel dengan arsitektur ES Modules (import/export)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Menggunakan port dari environment variable jika tersedia, atau default ke port 5000
const PORT = process.env.PORT || 5000;

// =========================================================
// MIDDLEWARE GLOBAL
// =========================================================

/**
 * Mengaktifkan CORS (Cross-Origin Resource Sharing).
 * Mengizinkan aplikasi front-end (misal dari port 3000, Live Server, atau file lokal)
 * untuk melakukan HTTP Request menuju server backend ini.
 */
app.use(cors({
  origin: '*', // Pada mode produksi, Anda bisa menggantinya dengan domain spesifik front-end Anda
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Authenticated-User']
}));

// Middleware untuk membaca payload request berformat JSON
app.use(express.json());

// Middleware opsional untuk membaca payload URL-encoded
app.use(express.urlencoded({ extended: true }));

// =========================================================
// REGISTRASI RUTE API (ROUTES CLOSURE)
// =========================================================

// Menghubungkan endpoint Autentikasi (Login & Logout)
app.use('/api/auth', authRoutes);

// Menghubungkan endpoint Manajemen Arsitektur OKR
app.use('/api/okr', okrRoutes);

// Menghubungkan endpoint Aktivitas Sosial / Pengumuman Divisi
app.use('/api/feed', feedRoutes);

// =========================================================
// GLOBAL ERROR HANDLER & 404 ROUTE
// =========================================================

// Menangani request ke endpoint yang tidak terdaftar
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `🔴 Endpoint ${req.originalUrl} dengan metode ${req.method} tidak ditemukan di server Lentera.`
  });
});

// Middleware penangkap error internal server secara terpusat
app.use((err, req, res, next) => {
  console.error('💥 Critical Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan internal pada sistem server Lentera OKR Tracker.'
  });
});

// =========================================================
// MENJALANKAN SERVER
// =========================================================
app.listen(PORT, () => {
  console.log('=========================================================');
  console.log(`🕯️  LENTERA OKR TRACKER SERVER v2.0 STARTED`);
  console.log(`🚀 Kabinet Lentera Cipta 2026 — UKM R'nB UNDIP`);
  console.log(`📡 URL API: http://localhost:${PORT}/api`);
  console.log('=========================================================');
});