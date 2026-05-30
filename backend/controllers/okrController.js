import { readData, writeData } from '../config/database.js';
import { DIVISIONS } from '../data/divisionsInitialData.js';

/**
 * Mengambil seluruh state dinamis dan data statis divisi
 * GET /api/okr/state
 */
export const getOkrState = async (req, res) => {
  try {
    const state = await readData();
    
    // Sinkronisasi profil statis dengan data dinamis yang mungkin sudah diubah pengurus
    const divisionsData = JSON.parse(JSON.stringify(DIVISIONS));
    if (state.editedData && state.editedData.profiles) {
      Object.keys(state.editedData.profiles).forEach(dk => {
        if (divisionsData[dk]) {
          divisionsData[dk].profile = {
            ...divisionsData[dk].profile,
            ...state.editedData.profiles[dk]
          };
        }
      });
    }

    // Sinkronisasi field metadata KR yang diubah lewat Edit Mode
    if (state.editedData && state.editedData.krs) {
      Object.keys(state.editedData.krs).forEach(key => {
        const [dk, oi, ki] = key.split('_');
        if (divisionsData[dk] && divisionsData[dk].objectives[oi] && divisionsData[dk].objectives[oi].krs[ki]) {
          divisionsData[dk].objectives[oi].krs[ki] = {
            ...divisionsData[dk].objectives[oi].krs[ki],
            ...state.editedData.krs[key]
          };
        }
      });
    }

    return res.status(200).json({
      success: true,
      state: {
        weekly: state.weekly || {},
        feed: state.feed || [],
        historyLogs: state.historyLogs || {}
      },
      divisionsStatic: divisionsData
    });
  } catch (error) {
    console.error('❌ Get OKR State Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal memuat data arsitektur OKR dari server.'
    });
  }
};

/**
 * Memperbarui nilai capaian mingguan KR (W1 - W12) beserta pembuatan Audit Log otomatis
 * POST /api/okr/update-weekly
 */
export const updateWeeklyProgress = async (req, res) => {
  try {
    const { divKey, objIdx, krIdx, weekIdx, val, role } = req.body;

    if (divKey === undefined || objIdx === undefined || krIdx === undefined || weekIdx === undefined) {
      return res.status(400).json({ success: false, message: 'Parameter tidak lengkap.' });
    }

    const state = await readData();
    const k = `${divKey}_${objIdx}_${krIdx}`;

    if (!state.weekly) state.weekly = {};
    if (!state.weekly[k]) state.weekly[k] = Array(12).fill('');

    const oldVal = state.weekly[k][weekIdx];
    state.weekly[k][weekIdx] = val !== '' ? String(val) : '';

    // Logika Pembuatan Audit Trail
    if (!state.historyLogs) state.historyLogs = {};
    if (!state.historyLogs[k]) state.historyLogs[k] = [];

    const now = new Date();
    const ts = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
    const displayOld = oldVal || '—';
    const displayNew = val !== '' ? val + '%' : '—';

    state.historyLogs[k].unshift({
      ts,
      role: role || 'fungsionaris',
      action: `Updated W${weekIdx + 1} dari ${displayOld} ke ${displayNew}`
    });

    // Batasi riwayat log maksimal 10 entri per KR
    if (state.historyLogs[k].length > 10) {
      state.historyLogs[k] = state.historyLogs[k].slice(0, 10);
    }

    await writeData(state);
    return res.status(200).json({ success: true, message: 'Progres mingguan berhasil disimpan.' });
  } catch (error) {
    console.error('❌ Update Weekly Error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui progres mingguan di server.' });
  }
};

/**
 * Memperbarui field profil fungsionaris (Edit Mode)
 * POST /api/okr/update-profile
 */
export const updateProfile = async (req, res) => {
  try {
    const { divKey, field, val } = req.body;

    if (!divKey || !field) {
      return res.status(400).json({ success: false, message: 'Data divisi atau field kurang.' });
    }

    const state = await readData();
    if (!state.editedData) state.editedData = {};
    if (!state.editedData.profiles) state.editedData.profiles = {};
    if (!state.editedData.profiles[divKey]) state.editedData.profiles[divKey] = {};

    state.editedData.profiles[divKey][field] = val;

    await writeData(state);
    return res.status(200).json({ success: true, message: 'Profil divisi berhasil diperbarui.' });
  } catch (error) {
    console.error('❌ Update Profile Error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui profil divisi di server.' });
  }
};

/**
 * Memperbarui field kualitatif KR seperti Target, Baseline, Inisiatif, Mitigasi Risiko (Edit Mode)
 * POST /api/okr/update-kr-field
 */
export const updateKRField = async (req, res) => {
  try {
    const { divKey, objIdx, krIdx, field, val, role } = req.body;

    if (divKey === undefined || objIdx === undefined || krIdx === undefined || !field) {
      return res.status(400).json({ success: false, message: 'Parameter manipulasi field salah.' });
    }

    const state = await readData();
    const k = `${divKey}_${objIdx}_${krIdx}`;

    if (!state.editedData) state.editedData = {};
    if (!state.editedData.krs) state.editedData.krs = {};
    if (!state.editedData.krs[k]) state.editedData.krs[k] = {};

    state.editedData.krs[k][field] = val;

    // Tambahkan catatan ke riwayat perubahan (Audit Trail)
    if (!state.historyLogs) state.historyLogs = {};
    if (!state.historyLogs[k]) state.historyLogs[k] = [];

    const now = new Date();
    const ts = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' + now.toTimeString().slice(0, 5);
    const croppedVal = val.length > 40 ? val.slice(0, 40) + '…' : val;

    state.historyLogs[k].unshift({
      ts,
      role: role || 'fungsionaris',
      action: `Mengubah teks field "${field}" → "${croppedVal}"`
    });

    await writeData(state);
    return res.status(200).json({ success: true, message: 'Field key result berhasil diperbarui.' });
  } catch (error) {
    console.error('❌ Update KR Field Error:', error);
    return res.status(500).json({ success: false, message: 'Gagal memperbarui komponen key result.' });
  }
};