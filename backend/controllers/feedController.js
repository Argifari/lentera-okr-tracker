import { readData, writeData } from '../config/database.js';
import { FEED_COLORS } from '../data/divisionsInitialData.js';

/**
 * Array template untuk Live Feed awal jika database masih kosong.
 */
const getDefaultFeeds = () => [
  { 
    id: 1, 
    author: 'Div-Edu', 
    tag: '[INFO PROKER]', 
    text: 'Div-Edu baru aja finalisasi kurikulum RE-ACT untuk 40 sesi 2026 — bank materi udah siap, gas pol anggota aktif semua! 🚀', 
    time: '30 Mei 2026, 09:15', 
    color: '#a855f7', 
    emoji: '📚' 
  },
  { 
    id: 2, 
    author: 'Div-IP', 
    tag: '[RILIS DATA]', 
    text: 'Update BE (Business Enterprise): 7 dari 9 divisi udah launch unit bisnis masing-masing. 2 divisi lagi deadline minggu ini, jangan sampe ketinggalan! ⚡', 
    time: '29 Mei 2026, 14:22', 
    color: '#eab308', 
    emoji: '⚡' 
  },
  { 
    id: 3, 
    author: 'VPresdir', 
    tag: '[BOOSTER]', 
    text: 'Reminder: Laporan progres OKR bulan Mei wajib masuk paling lambat besok tgl 5! Format template sudah di folder Drive kabinet. Semangat semua 💪', 
    time: '28 Mei 2026, 20:00', 
    color: '#7048e8', 
    emoji: '📋' 
  },
  { 
    id: 4, 
    author: 'Div-EP', 
    tag: '[INFO PROKER]', 
    text: 'Mini riset kebutuhan desa binaan Kutaliman udah kelar! Hasilnya: fokus ke literasi digital dan pemberdayaan UMKM lokal. Kunjungan pertama dijadwalkan bulan depan 🌱', 
    time: '27 Mei 2026, 11:30', 
    color: '#10b981', 
    emoji: '🌱' 
  }
];

// Pemetaan emoji berdasarkan divisi penanggung jawab
const DIVISION_EMOJIS = {
  'Presdir': '👑', 'VPresdir': '📋', 'Dir-HRD': '👥', 'Dir-RnD': '🔬',
  'Dir-Net': '🌐', 'Div-Admin': '📁', 'Div-Edu': '📚', 'Div-Akr': '🎖',
  'Div-IP': '⚡', 'Div-EP': '🌱', 'Div-PR': '🤝', 'Div-Media': '📱'
};

/**
 * Mengambil semua data feed dari database
 * GET /api/feed
 */
export const getAllFeeds = async (req, res) => {
  try {
    const state = await readData();
    
    // Jika data feed di database kosong atau belum terdefinisi, isi dengan default feed
    if (!state.feed || state.feed.length === 0) {
      state.feed = getDefaultFeeds();
      await writeData(state);
    }
    
    return res.status(200).json({
      success: true,
      feed: state.feed
    });
  } catch (error) {
    console.error('❌ Get Feeds Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal memuat data Live Feed dari server.'
    });
  }
};

/**
 * Membuat kiriman update feed baru dari fungsionaris divisi
 * POST /api/feed/post
 */
export const createFeed = async (req, res) => {
  try {
    const { author, text, tag } = req.body;

    // Validasi input
    if (!author || !text) {
      return res.status(400).json({
        success: false,
        message: 'Divisi pengirim dan isi teks update wajib diisi.'
      });
    }

    if (text.length > 280) {
      return res.status(400).json({
        success: false,
        message: 'Teks update melebihi batas maksimal 280 karakter.'
      });
    }

    const state = await readData();

    // Dapatkan data waktu lokal server berformat Indonesia
    const now = new Date();
    const timeString = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + now.toTimeString().slice(0, 5);

    // Bentuk objek feed baru
    const newFeed = {
      id: Date.now(), // Unik ID berbasis timestamp
      author,
      tag: tag || '',
      text: text.trim(),
      time: timeString,
      color: FEED_COLORS[author] || 'var(--accent)',
      emoji: DIVISION_EMOJIS[author] || '🔔'
    };

    // Masukkan ke urutan paling atas (terbaru)
    if (!state.feed) state.feed = [];
    state.feed.unshift(newFeed);

    // Simpan perubahan ke database file
    await writeData(state);

    return res.status(201).json({
      success: true,
      message: '⚡ Update divisi berhasil dipublikasikan!',
      feed: state.feed
    });

  } catch (error) {
    console.error('❌ Create Feed Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal memposting update ke server.'
    });
  }
};