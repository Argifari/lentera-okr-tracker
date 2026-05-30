/**
 * Kredensial resmi Kabinet Lentera Cipta 2026 (Hardcoded untuk kebutuhan internal UKM)
 * Catatan: Jika ke depannya menggunakan database multi-user, bagian ini bisa ditarik dari database.
 */
const VALID_USER = 'fungsionaris';
const VALID_PASS = 'lenteracipta2026';

/**
 * Menangani permintaan login dari pengguna
 * POST /api/auth/login
 */
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validasi input kosong
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username dan password wajib diisi.'
      });
    }

    // Verifikasi kredensial
    if (username.trim() === VALID_USER && password === VALID_PASS) {
      // Mengembalikan data user yang berhasil login (tanpa menyertakan password demi keamanan)
      return res.status(200).json({
        success: true,
        message: '🔐 Login berhasil! Selamat datang di Lentera OKR Tracker.',
        user: {
          username: VALID_USER,
          role: 'Pengurus Kabinet',
          avatar: '🧑'
        }
      });
    }

    // Jika kredensial salah
    return res.status(401).json({
      success: false,
      message: '⚠️ Username atau password salah. Coba lagi.'
    });

  } catch (error) {
    console.error('❌ Auth Controller Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan sistem pada server saat melakukan login.'
    });
  }
};

/**
 * Menangani permintaan logout pengguna (Opsional untuk sisi backend jika kelak menggunakan token/session)
 * POST /api/auth/logout
 */
export const logout = async (req, res) => {
  try {
    // Pada arsitektur stateless (seperti JWT), backend cukup mengirimkan respons sukses, 
    // dan front-end yang bertanggung jawab menghapus token/session di lokal.
    return res.status(200).json({
      success: true,
      message: '⏏ Berhasil keluar dari sistem. Sampai jumpa!'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Gagal melakukan logout pada server.'
    });
  }
};