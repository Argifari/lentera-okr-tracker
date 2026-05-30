/**
 * LENTERA OKR TRACKER v2.0 — AUTHENTICATION FLOW CONTEXT
 * Pengendali interaksi login, sesi lokal, dan manajemen tampilan overlay masuk
 */

import { apiLogin, apiLogout } from './api.js';
import { renderDashboard, checkNotifBanner } from './dashboard.js';

/**
 * Memvalidasi status sesi autentikasi lokal saat pertama kali aplikasi dimuat.
 * Jika sesi aktif ditemukan, overlay login otomatis ditutup.
 */
export function initAuthFlow() {
  const cachedUser = localStorage.getItem('lentera_user');
  
  if (cachedUser === 'fungsionaris') {
    // Tutup tirai login overlay jika user sudah terautentikasi sebelumnya
    document.getElementById('login-overlay').classList.add('hidden');
    document.getElementById('sidebar-username').textContent = cachedUser;
    
    // Jalankan pemeriksaan peringatan check-in mingguan kabinet
    checkNotifBanner();
  }
}

/**
 * Mengonstruksi aksi login fungsionaris menuju backend server.
 * Dipicu ketika tombol masuk ditekan atau menekan tombol 'Enter' pada kolom input.
 */
async function doLogin() {
  const userInput = document.getElementById('login-user').value.trim();
  const passInput = document.getElementById('login-pass').value;
  const errorBanner = document.getElementById('login-error');

  // Menampilkan loader mini atau menonaktifkan tombol (opsional untuk UX)
  if (!userInput || !passInput) {
    errorBanner.textContent = '⚠️ Username dan password tidak boleh kosong.';
    errorBanner.classList.add('show');
    return;
  }

  // Mengirim payload data kredensial menuju API Backend
  const data = await apiLogin(userInput, passInput);

  if (data.success) {
    // Hilangkan pesan error dan simpan status sesi ke dalam localStorage browser
    errorBanner.classList.remove('show');
    localStorage.setItem('lentera_user', data.user.username);
    
    // Sembunyikan login box overlay dari layar utama
    document.getElementById('login-overlay').classList.add('hidden');
    document.getElementById('sidebar-username').textContent = data.user.username;
    
    // Sinkronisasi ulang dashboard & ingatkan jadwal mingguan jika ada data kosong
    checkNotifBanner();
    renderDashboard();
  } else {
    // Jika verifikasi gagal, tampilkan pesan galat dari server dan reset kolom password
    errorBanner.textContent = data.message;
    errorBanner.classList.add('show');
    document.getElementById('login-pass').value = '';
    document.getElementById('login-pass').focus();
  }
}

/**
 * Menghapus data sesi lokal pengurus dan memunculkan kembali overlay login.
 */
async function doLogout() {
  // Mengirim sinyal logout ke server secara asinkron
  await apiLogout();

  // Bersihkan data otorisasi lokal di sisi browser
  localStorage.removeItem('lentera_user');

  // Tampilkan kembali layar pengunci login overlay
  const loginOverlay = document.getElementById('login-overlay');
  loginOverlay.classList.remove('hidden');
  
  // Kosongkan seluruh kolom input form demi keamanan privasi akun
  document.getElementById('login-user').value = '';
  document.getElementById('login-pass').value = '';
  document.getElementById('login-error').classList.remove('show');
}

// Ikat fungsi ke objek global window agar dapat dieksekusi oleh kode inline atribut onClick HTML
window.doLogin = doLogin;
window.doLogout = doLogout;