/**
 * LENTERA OKR TRACKER v2.0 — LIVE FEED COMPONENT LAYER
 * Pengelola interaksi penulisan, penghitungan karakter, tag, dan rendering linimasa aktivitas kabinet
 */

import { apiFetchAllFeeds, apiPostNewFeed } from './api.js';

// State internal komponen penampung tag terpilih
let activeSelectedTag = '';

/**
 * Menarik data pembaruan terkini dari server backend dan merender daftar fiturnya ke layar.
 */
export async function renderFeed() {
  const feedListEl = document.getElementById('feed-list');
  if (!feedListEl) return;

  // Tarik linimasa terbaru dari server API
  const data = await apiFetchAllFeeds();
  
  if (data.success && data.feed) {
    feedListEl.innerHTML = data.feed.map(f => `
      <div class="feed-item">
        <div class="feed-header">
          <div class="feed-avatar" style="background:${f.color}20; color:${f.color}">${f.emoji}</div>
          <div>
            <div class="feed-author">${f.author}</div>
            <div class="feed-time">${f.time}</div>
          </div>
          <div class="feed-tag">
            ${f.tag ? `<span class="badge" style="background:${f.color}18; color:${f.color}; border:1px solid ${f.color}30;">${f.tag}</span>` : ''}
          </div>
        </div>
        <div class="feed-text">${f.text}</div>
      </div>
    `).join('');
  } else {
    feedListEl.innerHTML = '<div class="feed-empty">Gagal memuat lini masa aktivitas.</div>';
  }
}

/**
 * Mengatur seleksi tag kategori pengumuman proker lewat tombol filter cepat.
 * @param {HTMLElement} btnEl - Elemen tombol HTML yang memicu event klik
 * @param {string} tagText - Teks tag kategori (contoh: '[URGENT]')
 */
function selectTag(btnEl, tagText) {
  // Bersihkan status seleksi aktif dari semua tombol tag sejenis
  document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('selected'));
  
  if (activeSelectedTag === tagText) {
    // Jika tag yang sama diklik ulang, lakukan pembatalan seleksi (toggle off)
    activeSelectedTag = '';
  } else {
    // Set aktif jika tag berbeda dipilih dan tandai kelas visualnya
    btnEl.classList.add('selected');
    activeSelectedTag = tagText;
  }
}

/**
 * Memvalidasi dan mengirimkan kiriman pembaruan divisi fungsionaris ke server API.
 */
async function postFeed() {
  const inputEl = document.getElementById('feed-input');
  if (!inputEl) return;

  const txt = inputEl.value.trim();
  if (!txt) return; // Abaikan jika teks update kosong

  const authorSelect = document.getElementById('feed-author-select');
  const author = authorSelect ? authorSelect.value : 'Presdir';

  // Jalankan transaksi pengiriman asinkron menuju API Server
  const response = await apiPostNewFeed(author, txt, activeSelectedTag);

  if (response.success) {
    // Reset form input dan hitungan sisa karakter jika kiriman sukses
    inputEl.value = '';
    
    const charCounter = document.getElementById('char-c');
    if (charCounter) charCounter.textContent = '280 sisa';
    
    // Matikan status seleksi filter tag yang sempat menempel
    document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('selected'));
    activeSelectedTag = '';

    // Render ulang linimasa untuk langsung memuat kiriman teranyar di atas layar
    renderFeed();
  } else {
    alert(response.message || 'Gagal mempublikasikan kiriman update.');
  }
}

// Ikat fungsi ke objek konteks window agar aman dieksekusi oleh elemen inline DOM HTML (index.html)
window.selectTag = selectTag;
window.postFeed = postFeed;