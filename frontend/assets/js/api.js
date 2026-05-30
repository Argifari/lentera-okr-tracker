/**
 * LENTERA OKR TRACKER v2.0 — API SERVICE LAYER
 * Berkas penanggung jawab komunikasi data HTTP Request ke Backend Server
 */

// Konfigurasi Base URL Server API (Sesuaikan port dengan backend/server.js)
const BASE_URL = 'http://localhost:5000/api';

/**
 * Helper internal untuk menyusun headers request secara otomatis.
 * Menyertakan X-Authenticated-User untuk lolos proteksi authMiddleware di server.
 */
function getHeaders() {
  const currentSessionUser = localStorage.getItem('lentera_user') || 'fungsionaris';
  return {
    'Content-Type': 'application/json',
    'X-Authenticated-User': currentSessionUser
  };
}

// ==========================================================================
// 1. SERVICES AUTENTIKASI
// ==========================================================================

/**
 * Mengirimkan permintaan verifikasi login fungsionaris ke server.
 * @param {string} username 
 * @param {string} password 
 * @returns {Promise<Object>} Status sukses dan paket data user
 */
export async function apiLogin(username, password) {
  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Login Error:', error);
    return { success: false, message: 'Gagal terhubung dengan server autentikasi.' };
  }
}

/**
 * Mengirimkan sinyal logout ke server.
 */
export async function apiLogout() {
  try {
    const response = await fetch(`${BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: getHeaders()
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Logout Error:', error);
    return { success: false, message: 'Gagal memutuskan sesi dengan server.' };
  }
}

// ==========================================================================
// 2. SERVICES MANAJEMEN DATA OKR
// ==========================================================================

/**
 * Menarik bundle data status dinamis mingguan dan arsitektur statis divisi dari server.
 * @returns {Promise<Object>} Data kompilasi state dinamis dan staticDivisions
 */
export async function apiFetchOkrState() {
  try {
    const response = await fetch(`${BASE_URL}/okr/state`, {
      method: 'GET',
      headers: getHeaders()
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Fetch OKR State Error:', error);
    return { success: false, message: 'Gagal memuat arsitektur data OKR dari server.' };
  }
}

/**
 * Menyimpan pembaruan nilai target capaian mingguan KR (W1 - W12) ke server.
 * @param {string} divKey - ID Divisi (contoh: 'presdir')
 * @param {number} objIdx - Indeks Objective
 * @param {number} krIdx - Indeks Key Result
 * @param {number} weekIdx - Indeks Minggu (0 untuk W1, dst.)
 * @param {string|number} val - Nilai capaian progres (0-100 atau '' kosong)
 * @returns {Promise<Object>} Sinyal status keberhasilan penyimpanan
 */
export async function apiUpdateWeeklyProgress(divKey, objIdx, krIdx, weekIdx, val) {
  try {
    const currentSessionUser = localStorage.getItem('lentera_user') || 'fungsionaris';
    const response = await fetch(`${BASE_URL}/okr/update-weekly`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        divKey,
        objIdx,
        krIdx,
        weekIdx,
        val,
        role: currentSessionUser
      })
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Update Weekly Error:', error);
    return { success: false, message: 'Gagal mengirim progres mingguan ke server.' };
  }
}

/**
 * Memperbarui komponen teks kualitatif KR lewat Edit Mode.
 * @param {string} divKey 
 * @param {number} objIdx 
 * @param {number} krIdx 
 * @param {string} field - Tipe field ('baseline', 'target', 'initiative', 'risk')
 * @param {string} val - Isi teks baru
 * @returns {Promise<Object>}
 */
export async function apiUpdateKRField(divKey, objIdx, krIdx, field, val) {
  try {
    const currentSessionUser = localStorage.getItem('lentera_user') || 'fungsionaris';
    const response = await fetch(`${BASE_URL}/okr/update-kr-field`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        divKey,
        objIdx,
        krIdx,
        field,
        val,
        role: currentSessionUser
      })
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Update KR Field Error:', error);
    return { success: false, message: 'Gagal menyimpan perubahan komponen Key Result.' };
  }
}

/**
 * Memperbarui komponen profil fungsionaris divisi lewat Edit Mode.
 * @param {string} divKey 
 * @param {string} field - Tipe field ('name', 'major', 'func')
 * @param {string} val - Isi teks baru
 * @returns {Promise<Object>}
 */
export async function apiUpdateProfile(divKey, field, val) {
  try {
    const response = await fetch(`${BASE_URL}/okr/update-profile`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ divKey, field, val })
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Update Profile Error:', error);
    return { success: false, message: 'Gagal menyimpan pembaruan data profil ke server.' };
  }
}

// ==========================================================================
// 3. SERVICES LIVE FEED
// ==========================================================================

/**
 * Mengambil daftar seluruh lini masa kabar aktivitas Live Feed dari server.
 * @returns {Promise<Object>} Array daftar feed terbaru
 */
export async function apiFetchAllFeeds() {
  try {
    const response = await fetch(`${BASE_URL}/feed`, {
      method: 'GET',
      headers: getHeaders()
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Fetch Feeds Error:', error);
    return { success: false, message: 'Gagal menarik linimasa Live Feed dari server.' };
  }
}

/**
 * Memposting pesan kiriman pengumuman divisi baru ke Live Feed server.
 * @param {string} author - Nama Divisi Pengirim (contoh: 'Div-Edu')
 * @param {string} text - Isi teks update (maks 280 karakter)
 * @param {string} tag - Tag kategori (contoh: '[URGENT]')
 * @returns {Promise<Object>}
 */
export async function apiPostNewFeed(author, text, tag) {
  try {
    const response = await fetch(`${BASE_URL}/feed/post`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ author, text, tag })
    });
    return await response.json();
  } catch (error) {
    console.error('❌ API Post Feed Error:', error);
    return { success: false, message: 'Gagal mempublikasikan kiriman update ke server.' };
  }
}