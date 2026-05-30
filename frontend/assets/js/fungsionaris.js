/**
 * LENTERA OKR TRACKER v2.0 — FUNGSIONARIS COMPONENT LAYER (SINKRONISASI KELAS UI)
 * Pengelola rendering direktori kepengurusan dan rekapitulasi performa kumulatif divisi
 */

import { 
  staticDivisions, 
  DIVISION_KEYS, 
  calcDivScore, 
  scoreColor, 
  getStatusBadge 
} from './app.js';

/**
 * Merender daftar kartu fungsionaris (Direktori Kabinet) pada halaman Fungsionaris.
 * Menyesuaikan kelas HTML agar klop dengan penataan grid di pages.css (.func-grid, .func-card, dsb.)
 */
export function renderFungsionaris() {
  const funcGridEl = document.getElementById('func-grid');
  if (!funcGridEl) return;

  // Petakan setiap divisi menjadi komponen kartu visual dengan kelas yang sinkron
  funcGridEl.innerHTML = DIVISION_KEYS.map(dk => {
    const div = staticDivisions[dk];
    const p = div.profile;
    const score = calcDivScore(dk);

    return `
      <div class="func-card" onclick="navigate('sheet', '${dk}')">
        <div class="func-avatar" style="background:${div.color}20; color:${div.color}">
          ${p.emoji}
        </div>
        <div class="func-name">${p.name}</div>
        <div class="func-role">${p.role}</div>
        <div class="func-dept">${div.dept}</div>
        <div style="margin-top:4px;">${getStatusBadge(score)}</div>
        <div style="font-size:12px; font-weight:800; font-family:var(--mono); color:${scoreColor(score)}; margin-top:2px;">
          ${(score * 100).toFixed(0)}%
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Merender tabel rekapitulasi besar di halaman Rekap OKR untuk seluruh divisi.
 */
export function renderRekap() {
  const rekapTbodyEl = document.getElementById('rekap-tbody');
  if (!rekapTbodyEl) return;

  // Isi baris master-table berdasarkan data kalkulasi server terkini
  rekapTbodyEl.innerHTML = DIVISION_KEYS.map(dk => {
    const div = staticDivisions[dk];
    const score = calcDivScore(dk);
    const totalKRs = div.objectives.reduce((acc, o) => acc + o.krs.length, 0);

    return `
      <tr>
        <td style="font-weight:700;">${div.icon} ${div.label}</td>
        <td>${div.dept}</td>
        <td>${div.objectives.length}</td>
        <td>${totalKRs}</td>
        <td style="font-family:var(--mono); font-weight:700; color:${scoreColor(score)}">
          ${(score * 100).toFixed(1)}%
        </td>
        <td>${getStatusBadge(score)}</td>
      </tr>
    `;
  }).join('');
}

// Ikat fungsi ke objek konteks window agar aman dipanggil dari modul front-end eksternal maupun atribut inline HTML
window.renderFungsionaris = renderFungsionaris;
window.renderRekap = renderRekap;