/**
 * LENTERA OKR TRACKER v2.0 — OKR SHEET COMPONENT LAYER
 * Pengelola lembar pelacakan divisi, manipulasi check-in mingguan, dan sinkronisasi Edit Mode
 */

import { 
  appState, 
  staticDivisions, 
  editMode, 
  calcScore, 
  calcObjScore, 
  scoreColor, 
  getStatusBadge,
  getWeekly,
  syncAppStateWithServer
} from './app.js';
import { 
  apiUpdateWeeklyProgress, 
  apiUpdateKRField, 
  apiUpdateProfile 
} from './api.js';

/**
 * Mengonversi teks string agar aman dari injeksi HTML (XSS Protection)
 */
function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Merender halaman lembar kerja OKR berdasarkan divisi yang dipilih
 * @param {string} divKey - Kunci pengenal divisi (contoh: 'presdir', 'vpresdir')
 */
export function renderSheet(divKey) {
  const div = staticDivisions[divKey];
  if (!div) return;
  const p = div.profile;
  const editAttr = editMode ? 'data-edit-mode="true"' : '';

  let html = `<div id="sheet-content-inner" ${editAttr}>`;

  // 1. RENDER KARTU PROFIL FUNGSIONARIS DIVISI (SINKRONISASI KELAS LAYOUT)
  html += `
    <div class="sheet-header-info">
      <div class="sheet-header-emoji" style="background:${div.color}20; color:${div.color}">
        ${p.emoji}
      </div>
      <div class="sheet-header-meta">
        <h2 class="sheet-header-title">
          <input class="editable-field" value="${escHtml(p.name)}" ${editMode ? '' : 'readonly'} 
            style="width:100%; font-weight:800; font-family:var(--font);" 
            onchange="handleProfileEdit('${divKey}', 'name', this.value)">
        </h2>
        <div class="sheet-header-lead">${p.role}</div>
        <div class="sheet-header-dept">
          <span style="margin-right: 12px;">🎓 
            <input class="editable-field" value="${escHtml(p.major)}" ${editMode ? '' : 'readonly'} 
              style="width:auto; display:inline-block;" onchange="handleProfileEdit('${divKey}', 'major', this.value)">
          </span>
          <span style="margin-right: 12px;">🏢 <strong>Dept:</strong> ${div.dept}</span>
          <span>📌 <strong>Fungsi:</strong> 
            <input class="editable-field" value="${escHtml(p.func)}" ${editMode ? '' : 'readonly'} 
              style="min-width:280px;" onchange="handleProfileEdit('${divKey}', 'func', this.value)">
          </span>
        </div>
      </div>
    </div>
  `;

  // 2. ITERASI RENDER OBJECTIVES & KEY RESULTS
  div.objectives.forEach((obj, oi) => {
    const objScore = calcObjScore(divKey, oi);
    html += `
      <div class="objective-block">
        <div class="objective-title-bar" onclick="toggleObjectiveAccordion('obj-${divKey}-${oi}')">
          <span class="obj-badge">${obj.id}</span>
          <h3>${escHtml(obj.title)}</h3>
          <span class="kr-score-num" style="color:${scoreColor(objScore)}; margin-left:auto;" id="objsc-${divKey}-${oi}">
            ${(objScore * 100).toFixed(0)}%
          </span>
        </div>
        <div class="kr-list-wrapper" id="obj-${divKey}-${oi}">
    `;

    obj.krs.forEach((kr, ki) => {
      const score = calcScore(divKey, oi, ki);
      const weeks = getWeekly(divKey, oi, ki);
      const logs = appState.historyLogs[`${divKey}_${oi}_${ki}`] || [];

      html += `
        <div class="kr-row-container">
          <div class="kr-main-meta">
            <span class="kr-id-tag">${kr.id}</span>
            <div class="kr-description">${escHtml(kr.desc)}</div>
            <div class="kr-score-display">
              <div class="kr-score-num" style="color:${scoreColor(score)}" id="krscore-${divKey}-${oi}-${ki}">
                ${(score * 100).toFixed(0)}%
              </div>
              <div class="kr-score-label">Capaian</div>
            </div>
            <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-end;">
              <span id="badge-wrapper-${divKey}-${oi}-${ki}">${getStatusBadge(score)}</span>
              <span class="badge ${kr.type === 'Sustain' ? 'badge-sustain' : 'badge-growth'}">${kr.type}</span>
            </div>
          </div>

          <div class="kr-details-accordion">
            <div class="detail-node">
              <h4>Baseline</h4>
              <input class="editable-field" value="${escHtml(kr.baseline)}" ${editMode ? '' : 'readonly'} 
                onchange="handleKRFieldEdit('${divKey}', ${oi}, ${ki}, 'baseline', this.value)">
            </div>
            <div class="detail-node">
              <h4>Target</h4>
              <input class="editable-field" value="${escHtml(kr.target)}" ${editMode ? '' : 'readonly'} 
                onchange="handleKRFieldEdit('${divKey}', ${oi}, ${ki}, 'target', this.value)">
            </div>
            <div class="detail-node">
              <h4>Owner / PIC</h4>
              <input class="editable-field" value="${escHtml(kr.owner)}" ${editMode ? '' : 'readonly'} 
                onchange="handleKRFieldEdit('${divKey}', ${oi}, ${ki}, 'owner', this.value)">
            </div>
          </div>

          <div class="sheet-scroll-area">
            <table class="sheet-table">
              <thead>
                <tr>${Array.from({ length: 12 }, (_, wi) => `<th>W${wi + 1}</th>`).join('')}</tr>
              </thead>
              <tbody>
                <tr>
                  ${Array.from({ length: 12 }, (_, wi) => `
                    <td>
                      <input type="number" class="week-input" min="0" max="100" placeholder="—"
                        value="${weeks[wi] || ''}" ${editMode ? 'disabled' : ''}
                        id="w-${divKey}-${oi}-${ki}-${wi}"
                        onchange="handleWeeklyCheckIn('${divKey}', ${oi}, ${ki}, ${wi}, this.value)"
                        oninput="livePreviewScore('${divKey}', ${oi}, ${ki})">
                    </td>
                  `).join('')}
                </tr>
              </tbody>
            </table>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:12px;">
            <div class="detail-node" style="background:var(--bg3); padding:10px; border-radius:var(--radius-xs); border-left:3px solid var(--accent);">
              <h4 style="color:var(--text2); font-weight:700;">🎯 Inisiatif / Action Plan</h4>
              <input class="editable-field" style="font-size:0.85rem;" value="${escHtml(kr.initiative)}" ${editMode ? '' : 'readonly'} 
                onchange="handleKRFieldEdit('${divKey}', ${oi}, ${ki}, 'initiative', this.value)">
            </div>
            <div class="detail-node" style="background:var(--red-bg); padding:10px; border-radius:var(--radius-xs); border-left:3px solid var(--red);">
              <h4 style="color:var(--red); font-weight:700;">⚠️ Risk & Mitigation</h4>
              <input class="editable-field" style="font-size:0.85rem; color:var(--red);" value="${escHtml(kr.risk)}" ${editMode ? '' : 'readonly'} 
                onchange="handleKRFieldEdit('${divKey}', ${oi}, ${ki}, 'risk', this.value)">
            </div>
          </div>

          <div class="audit-trail-section">
            <h4>Riwayat Perubahan</h4>
            <div class="logs-timeline" id="logs-${divKey}-${oi}-${ki}">
              ${logs.length ? logs.map(l => `
                <div class="log-node">
                  <span class="log-ts">${l.ts}</span>
                  <span class="log-role">[${l.role}]</span>
                  <span class="log-action">${escHtml(l.action)}</span>
                </div>
              `).join('') : '<div class="log-action" style="color:var(--text3); font-style:italic;">Belum ada riwayat perubahan.</div>'}
            </div>
          </div>
        </div>
      `;
    });
    html += `</div></div>`;
  });
  html += `</div>`;

  document.getElementById('sheet-content').innerHTML = html;
}

// ==========================================================================
// INTERACTIVE EVENT HANDLERS (UPDATE ACTIONS)
// ==========================================================================

/**
 * Menangani proses pengisian nilai kemajuan mingguan (W1-W12)
 */
async function handleWeeklyCheckIn(divKey, objIdx, krIdx, weekIdx, value) {
  // Kirim data progres mingguan baru ke API server
  const response = await apiUpdateWeeklyProgress(divKey, objIdx, krIdx, weekIdx, value);
  
  if (response.success) {
    // Tarik ulang state terbaru dari server (termasuk Log Audit yang digenerate server)
    await syncAppStateWithServer();
    // Segarkan skor kualitatif di layar hlm
    updateDOMScores(divKey, objIdx, krIdx);
    // Tampilkan notifikasi tersimpan otomatis
    const saveNotif = document.getElementById('save-notif');
    saveNotif.classList.add('show');
    setTimeout(() => saveNotif.classList.remove('show'), 1600);
  } else {
    alert(response.message || 'Gagal menyimpan progres mingguan.');
  }
}

/**
 * Menangani pengubahan teks metadata kualitatif Key Result (Edit Mode)
 */
async function handleKRFieldEdit(divKey, objIdx, krIdx, field, value) {
  const response = await apiUpdateKRField(divKey, objIdx, krIdx, field, value);
  if (response.success) {
    await syncAppStateWithServer();
    renderSheet(divKey); // Render ulang sheet untuk memuat komponen log audit baru
  }
}

/**
 * Menangani pengubahan data identitas fungsionaris divisi (Edit Mode)
 */
async function handleProfileEdit(divKey, field, value) {
  await apiUpdateProfile(divKey, field, value);
}

// ==========================================================================
// INTERACTIVE DOM MUTATORS & PREVIEWS
// ==========================================================================

function toggleObjectiveAccordion(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.display = (el.style.display === 'none') ? 'block' : 'none';
  }
}

function livePreviewScore(divKey, oi, ki) {
  let weeks = Array.from({ length: 12 }, (_, wi) => {
    const el = document.getElementById(`w-${divKey}-${oi}-${ki}-${wi}`);
    return el ? el.value : '';
  });
  
  let score = 0;
  for (let i = 11; i >= 0; i--) {
    if (weeks[i] !== '' && !isNaN(parseFloat(weeks[i]))) {
      score = Math.min(parseFloat(weeks[i]) / 100, 1);
      break;
    }
  }

  const scoreEl = document.getElementById(`krscore-${divKey}-${oi}-${ki}`);
  if (scoreEl) {
    scoreEl.textContent = `${(score * 100).toFixed(0)}%`;
    scoreEl.style.color = scoreColor(score);
  }
}

function updateDOMScores(divKey, objIdx, krIdx) {
  const score = calcScore(divKey, objIdx, krIdx);
  
  // Update KR Score Badge
  const krScoreEl = document.getElementById(`krscore-${divKey}-${objIdx}-${krIdx}`);
  if (krScoreEl) {
    krScoreEl.textContent = `${(score * 100).toFixed(0)}%`;
    krScoreEl.style.color = scoreColor(score);
  }

  // Update Status Badge
  const badgeWrapper = document.getElementById(`badge-wrapper-${divKey}-${objIdx}-${krIdx}`);
  if (badgeWrapper) badgeWrapper.innerHTML = getStatusBadge(score);

  // Update Objective Kumulatif Score
  const objScore = calcObjScore(divKey, objIdx);
  const objScEl = document.getElementById(`objsc-${divKey}-${objIdx}`);
  if (objScEl) {
    objScEl.textContent = `${(objScore * 100).toFixed(0)}%`;
    objScEl.style.color = scoreColor(objScore);
  }
}

// Ikat fungsi ke scope global window agar aman dieksekusi oleh manipulasi komponen DOM inline HTML
window.handleWeeklyCheckIn = handleWeeklyCheckIn;
window.handleKRFieldEdit = handleKRFieldEdit;
window.handleProfileEdit = handleProfileEdit;
window.toggleObjectiveAccordion = toggleObjectiveAccordion;
window.livePreviewScore = livePreviewScore;