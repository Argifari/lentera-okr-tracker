/**
 * Middleware untuk memastikan request datang dari fungsionaris yang sah.
 * Menjaga endpoint krusial (seperti POST/PUT data) dari akses publik tanpa login.
 */
export const requireAuth = (req, res, next) => {
  try {
    // Front-end akan mengirimkan nama pengguna aktif melalui custom header 'X-Authenticated-User'
    const authUser = req.headers['x-authenticated-user'];
    const expectedUser = 'fungsionaris';

    // Verifikasi apakah user header dikirim dan nilainya valid
    if (!authUser || authUser.trim() !== expectedUser) {
      return res.status(401).json({
        success: false,
        message: '🔒 Akses ditolak. Anda harus login sebagai fungsionaris resmi untuk mengubah data OKR.'
      });
    }

    // Jika valid, lanjutkan ke controller berikutnya
    next();
  } catch (error) {
    console.error('❌ Auth Middleware Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan sistem internal pada proses verifikasi keamanan.'
    });
  }
};

/**
 * Middleware untuk memvalidasi payload/body data sebelum masuk ke proses penyimpanan.
 * Memastikan tidak ada pengisian data asal yang dapat merusak struktur database JSON.
 */
export const validateWeeklyInput = (req, res, next) => {
  const { val } = req.body;

  // Jika nilai dikosongkan (string kosong), itu dianggap sah untuk reset data (placeholder '—')
  if (val === '') {
    return next();
  }

  // Mengubah ke bentuk angka jika diinput sebagai string numerik
  const numericVal = parseFloat(val);

  // Validasi batas angka progres OKR (wajib di antara 0% sampai 100%)
  if (isNaN(numericVal) || numericVal < 0 || numericVal > 100) {
    return res.status(400).json({
      success: false,
      message: '⚠️ Input tidak valid. Nilai progres mingguan harus berupa angka di antara 0 hingga 100.'
    });
  }

  next();
};