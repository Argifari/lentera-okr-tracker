/**
 * LENTERA OKR TRACKER v2.0 — DASHBOARD COMPONENT LAYER
 * Pengelola kalkulasi visual statistik, analisis kesehatan, dan bagan kemajuan kabinet
 */

import { 
  appState, 
  staticDivisions, 
  DIVISION_KEYS, 
  calcScore, 
  calcDivScore, 
  getStatusCounts, 
  getCabinetAvg, 
  scoreColor, 
  getStatusBadge,
  getWeekly
} from './app.js';

/**
 * Menghitung nomor minggu berjalan di tahun 2026 secara dinamis (dimulai 1 Januari 2026)
 * @returns {number} Indeks minggu berjalan (Rentang: 1 hingga 12)
 */
export function getCurrentWeek() {
  const start = new Date('2026-01-01');
  const now = new Date();
  const diff = Math.floor((now - start) / (7 * 24 * 3600 * 1000)) + 1;
  return Math.min(Math.max(diff, 1), 12);
}

/**
 * Memeriksa pembaruan data mingguan kabinet pada hari Jumat dan Sabtu.
 * Jika terdeteksi komponen mingguan yang kosong, spanduk peringatan otomatis muncul.
 */
export function checkNotifBanner() {
  const now = new Date();
  const day = now.getDay(); // 0 = Minggu, 5 = Jumat, 6 = Sabtu
  const isFriSat = day === 5 || day === 6;
  
  const wk = getCurrentWeek();
  let hasMissingData = false;

  // Telusuri seluruh matriks data mingguan dari setiap divisi
  DIVISION_KEYS.forEach(dk => {
    staticDivisions[dk].objectives.forEach((obj, oi) => {
      obj.krs.forEach((_, ki) => {
        const weeks = getWeekly(dk, oi, ki);
        if (!weeks[wk - 1] || weeks[wk - 1] === '') {
          hasMissingData = true;
        }
      });
    });
  });

  const banner = document.getElementById('notif-banner');
  if (banner) {
    if (hasMissingData) {
      document.getElementById('notif-text').textContent = 
        `[WEEKLY CHECK-IN ALERT] Beberapa divisi belum memperbarui progres OKR untuk W${wk} minggu ini. Pastikan semua divisi sync sebelum Minggu 23:59 WIB.`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }
}

/**
 * Merender arsitektur komponen visual halaman Dashboard secara menyeluruh.
 */
export function renderDashboard() {
  // 1. Hitung total Objectives dan Key Results gabungan kabinet
  let totalObjs = 0;
  let totalKRs = 0;

  DIVISION_KEYS.forEach(dk => {
    totalObjs += staticDivisions[dk].objectives.length;
    staticDivisions[dk].objectives.forEach(o => totalKRs += o.krs.length);
  });

  const { on, risk, behind } = getStatusCounts();
  const avg = getCabinetAvg();

  // 2. Render Panel Grid Kartu Metrik Utama
  const metricGrid = document.getElementById('metric-grid');
  if (metricGrid) {
    metricGrid.innerHTML = `
      <div class="metric-card">
        <div class="metric-label">Progress Kabinet</div>
        <div class="metric-value accent">${avg.toFixed(1)}%</div>
        <div class="metric-sub">rata-rata seluruh KR</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Total Objectives</div>
        <div class="metric-value">${totalObjs}</div>
        <div class="metric-sub">di 12 jabatan/divisi</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Total Key Results</div>
        <div class="metric-value">${totalKRs}</div>
        <div class="metric-sub">aktif periode 2026</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Status KR</div>
        <div class="metric-value" style="font-size:20px;">
          <span style="color:var(--green)">${on}</span> 
          <span style="font-size:14px;color:var(--text3);">/</span> 
          <span style="color:var(--yellow)">${risk}</span> 
          <span style="font-size:14px;color:var(--text3);">/</span> 
          <span style="color:var(--red)">${behind}</span>
        </div>
        <div class="metric-sub">on track / at risk / behind</div>
      </div>
    `;
  }

  // 3. Evaluasi Kotak Analisis Kesehatan Kabinet (Cabinet Health Insight)
  let insightClass, insightIcon, insightLabel, insightText;
  if (avg >= 70) {
    insightClass = 'excellent'; insightIcon = '✅';
    insightLabel = 'Cabinet Health: EXCELLENT';
    insightText = 'Great job Lentera Cipta! Progres kabinet berada di zona hijau. Pertahankan momentum ini menuju target GDO 2026. Semua divisi direkomendasikan untuk tetap konsisten dalam pengisian OKR mingguan.';
  } else if (avg >= 50) {
    insightClass = 'warning'; insightIcon = '⚠️';
    insightLabel = 'Cabinet Health: MODERATE';
    insightText = `Progres kabinet berada di zona kuning (${avg.toFixed(1)}%). Beberapa KR membutuhkan perhatian lebih. Direkomendasikan Vice President Director untuk melakukan coaching intensif kepada divisi yang berada di zona At Risk.`;
  } else {
    insightClass = 'critical'; insightIcon = '🚨';
    insightLabel = 'Cabinet Health: ACTION REQUIRED';
    insightText = `Progres kabinet masih di bawah 50% (${avg.toFixed(1)}%). Advisory Note: Vice President Director merekomendasikan penjadwalan Mid-Year Alignment Review segera. Identifikasi blocker utama dan susun action plan prioritas.`;
  }

  const insightContainer = document.getElementById('insight-box-container');
  if (insightContainer) {
    insightContainer.innerHTML = `
      <div class="insight-box ${insightClass}">
        <div class="insight-icon">${insightIcon}</div>
        <div>
          <div class="insight-label" style="color:${insightClass === 'excellent' ? 'var(--green)' : insightClass === 'warning' ? 'var(--yellow)' : 'var(--red)'}">${insightLabel}</div>
          <div class="insight-text" style="color:var(--text2)">${insightText}</div>
        </div>
      </div>
    `;
  }

  // 4. Pengurutan Data Peringkat Kemajuan Divisi (Leaderboard Progress)
  const sortedScores = DIVISION_KEYS.map(dk => ({
    key: dk,
    div: staticDivisions[dk],
    score: calcDivScore(dk)
  })).sort((a, b) => b.score - a.score);

  // Sematkan Juara Mingguan (Division of the Week)
  const topDivision = sortedScores[0];
  const topPerformerContainer = document.getElementById('top-performer-container');
  if (topPerformerContainer) {
    topPerformerContainer.innerHTML = `
      <div class="top-performer" style="margin-bottom:14px;">
        <div style="font-size:36px;">${topDivision.div.icon}</div>
        <div class="top-performer-info">
          <div class="top-performer-title">🏅 Division of the Week</div>
          <div class="top-performer-name">${topDivision.div.label}</div>
        </div>
        <div class="top-performer-score">${(topDivision.score * 100).toFixed(0)}%</div>
      </div>
    `;
  }

  // Isi Komponen Papan Peringkat (Leaderboard Grid)
  const leaderboardEl = document.getElementById('leaderboard');
  if (leaderboardEl) {
    leaderboardEl.innerHTML = sortedScores.map((item, i) => `
      <div class="lb-item">
        <div class="lb-rank" style="${i === 0 ? 'color:var(--yellow);font-size:14px;' : ''}">
          ${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1)}
        </div>
        <div style="font-size:15px;">${item.div.icon}</div>
        <div class="lb-name">${item.div.name}</div>
        <div class="lb-bar-wrap">
          <div class="progress-bar" style="width:${item.score * 100}%; background:${scoreColor(item.score)};"></div>
        </div>
        <div class="lb-pct" style="color:${scoreColor(item.score)}">${(item.score * 100).toFixed(0)}%</div>
      </div>
    `).join('');
  }

  // 5. Render Komponen Visual Bagan Distribusi Status KR
  const totalStatus = on + risk + behind || 1;
  const statusDistEl = document.getElementById('status-dist');
  if (statusDistEl) {
    statusDistEl.innerHTML = `
      <div style="display:flex;gap:10px;margin-bottom:12px;">
        <div class="card-sm" style="flex:1;text-align:center;"><div style="font-size:22px;font-weight:800;color:var(--green);">${on}</div><div style="font-size:10px;color:var(--text3);margin-top:3px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;">On Track</div></div>
        <div class="card-sm" style="flex:1;text-align:center;"><div style="font-size:22px;font-weight:800;color:var(--yellow);">${risk}</div><div style="font-size:10px;color:var(--text3);margin-top:3px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;">At Risk</div></div>
        <div class="card-sm" style="flex:1;text-align:center;"><div style="font-size:22px;font-weight:800;color:var(--red);">${behind}</div><div style="font-size:10px;color:var(--text3);margin-top:3px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;">Behind</div></div>
      </div>
      <div class="status-dist-bar">
        <div class="seg" style="width:${(on / totalStatus * 100)}%;background:var(--green);"></div>
        <div class="seg" style="width:${(risk / totalStatus * 100)}%;background:var(--yellow);"></div>
        <div class="seg" style="width:${(behind / totalStatus * 100)}%;background:var(--red);"></div>
      </div>
      <div style="font-size:11px;color:var(--text3);margin-top:6px;">
        ${(on / totalStatus * 100).toFixed(0)}% on track · ${(risk / totalStatus * 100).toFixed(0)}% at risk · ${(behind / totalStatus * 100).toFixed(0)}% behind
      </div>
    `;
  }

  // 6. Susun Komponen Rekapitulasi Matriks Mini
  let miniRows = '';
  DIVISION_KEYS.forEach(dk => {
    const div = staticDivisions[dk];
    const score = calcDivScore(dk);
    miniRows += `
      <tr>
        <td style="font-weight:600;">${div.icon} ${div.name}</td>
        <td>${div.objectives.length}</td>
        <td>${div.objectives.reduce((acc, o) => acc + o.krs.length, 0)}</td>
        <td style="font-family:var(--mono);color:${scoreColor(score)};font-weight:700;">${(score * 100).toFixed(0)}%</td>
      </tr>
    `;
  });
  
  const rekapMiniEl = document.getElementById('rekap-mini');
  if (rekapMiniEl) {
    rekapMiniEl.innerHTML = `
      <table class="rekap-table">
        <thead>
          <tr><th>Divisi</th><th>Obj</th><th>KR</th><th>Score</th></tr>
        </thead>
        <tbody>${miniRows}</tbody>
      </table>
    `;
  }
}