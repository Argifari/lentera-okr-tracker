/**
 * LENTERA OKR TRACKER v2.0 — CORE APPLICATION LAYOUT & STATE MANAGER
 * Pengendali aliran logika utama, state global, dan perhitungan performa OKR
 */

import { apiFetchOkrState } from './api.js';
import { initAuthFlow } from './auth.js';
import { renderDashboard } from './dashboard.js';
import { renderFeed } from './feed.js';
import { renderFungsionaris } from './fungsionaris.js';
import { renderSheet } from './sheet.js';

// ==========================================================================
// VALUE LAYER (GLOBAL DATA STATE)
// ==========================================================================
export let appState = { weekly: {}, feed: [], historyLogs: {} };
export let staticDivisions = {};
export const DIVISION_KEYS = ['presdir', 'vpresdir', 'dirhrd', 'dirrnd', 'dirnet', 'divadmin', 'divedu', 'divakr', 'divip', 'divep', 'divpr', 'divmedia'];

export let currentPage = 'dashboard';
export let currentSheet = null;
export let isDark = false;
export let editMode = false;

// ==========================================================================
// CORE MATRICES CALCULATORS (FUNGSI PERHITUNGAN OKR)
// ==========================================================================

export function getWeekly(divKey, objIdx, krIdx) {
  const k = `${divKey}_${objIdx}_${krIdx}`;
  return appState.weekly[k] || Array(12).fill('');
}

export function calcScore(divKey, objIdx, krIdx) {
  const weeks = getWeekly(divKey, objIdx, krIdx);
  for (let i = 11; i >= 0; i--) {
    if (weeks[i] !== '' && weeks[i] !== null && weeks[i] !== undefined) {
      const v = parseFloat(weeks[i]);
      if (!isNaN(v)) return Math.min(v / 100, 1.0);
    }
  }
  return 0;
}

export function getStatus(score) {
  if (score === 0) return 'Planned';
  if (score >= 1) return 'Completed';
  if (score >= 0.7) return 'On Track';
  if (score >= 0.4) return 'At Risk';
  return 'Behind';
}

export function getStatusBadge(score) {
  const s = getStatus(score);
  const cls = { Planned: 'badge-planned', 'On Track': 'badge-on', 'At Risk': 'badge-risk', 'Behind': 'badge-behind', 'Completed': 'badge-done' };
  const dot = { Planned: '○', 'On Track': '●', 'At Risk': '▲', 'Behind': '●', 'Completed': '✓' };
  return `<span class="badge ${cls[s]}">${dot[s]} ${s}</span>`;
}

export function scoreColor(score) {
  if (score >= 0.7) return 'var(--green)';
  if (score >= 0.4) return 'var(--yellow)';
  if (score > 0) return 'var(--red)';
  return 'var(--text3)';
}

export function calcObjScore(divKey, objIdx) {
  const obj = staticDivisions[divKey].objectives[objIdx];
  if (!obj || !obj.krs.length) return 0;
  let t = 0;
  obj.krs.forEach((_, ki) => t += calcScore(divKey, objIdx, ki));
  return t / obj.krs.length;
}

export function calcDivScore(divKey) {
  const div = staticDivisions[divKey];
  if (!div.objectives.length) return 0;
  let t = 0, c = 0;
  div.objectives.forEach((obj, oi) => obj.krs.forEach((_, ki) => { t += calcScore(divKey, oi, ki); c++; }));
  return c ? t / c : 0;
}

export function getStatusCounts() {
  let on = 0, risk = 0, behind = 0;
  DIVISION_KEYS.forEach(dk => staticDivisions[dk].objectives.forEach((o, oi) => o.krs.forEach((_, ki) => {
    const s = getStatus(calcScore(dk, oi, ki));
    if (s === 'On Track' || s === 'Planned' || s === 'Completed') on++;
    else if (s === 'At Risk') risk++;
    else if (s === 'Behind') behind++;
  })));
  return { on, risk, behind };
}

export function getCabinetAvg() {
  let t = 0, c = 0;
  DIVISION_KEYS.forEach(dk => staticDivisions[dk].objectives.forEach((o, oi) => o.krs.forEach((_, ki) => { t += calcScore(dk, oi, ki); c++; })));
  return c ? (t / c) * 100 : 0;
}

// ==========================================================================
// ROUTING & NAVIGATION MANAGEMENT
// ==========================================================================
export function navigate(page, sheet = null) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  
  if (page === 'sheet') {
    currentSheet = sheet;
    renderSheet(sheet);
    document.getElementById('page-sheet').classList.add('active');
    
    const ttitles = { presdir: '👑 Presdir', vpresdir: '📋 VPresdir', dirhrd: '👥 Dir-HRD', dirrnd: '🔬 Dir-RnD', dirnet: '🌐 Dir-Net', divadmin: '📁 Div-Admin', divedu: '📚 Div-Edu', divakr: '🎖 Div-Akr', divip: '⚡ Div-IP', divep: '🌱 Div-EP', divpr: '🤝 Div-PR', divmedia: '📱 Div-Media' };
    document.getElementById('topbar-title').textContent = ttitles[sheet] || sheet;
  } else {
    document.getElementById(`page-${page}`).classList.add('active');
    const titles = { dashboard: 'Dashboard', feed: '⚡ Live Feed', fungsionaris: '👥 Fungsionaris', rekap: '📈 Rekap OKR' };
    document.getElementById('topbar-title').textContent = titles[page] || page;
    
    if (page === 'dashboard') renderDashboard();
    if (page === 'feed') renderFeed();
    if (page === 'fungsionaris') renderFungsionaris();
    if (page === 'rekap') renderRekap();
  }
  
  currentPage = page;
  
  const navMap = { dashboard: 0, feed: 1, fungsionaris: 2, rekap: 3 };
  const sheetMap = { presdir: 4, vpresdir: 5, dirhrd: 6, dirrnd: 7, dirnet: 8, divadmin: 9, divedu: 10, divakr: 11, divip: 12, divep: 13, divpr: 14, divmedia: 15 };
  const items = document.querySelectorAll('.nav-item');
  const idx = page === 'sheet' ? sheetMap[sheet] : navMap[page];
  
  if (items[idx]) items[idx].classList.add('active');
  if (window.innerWidth <= 900) document.getElementById('sidebar').classList.remove('open');
}

// Bind fungsi navigasi ke objek window agar bisa diakses langsung dari atribut HTML onClick
window.navigate = navigate;

// ==========================================================================
// INTERACTIVE MODE CONTEXTS (THEME, EDIT MODE, CLOCK)
// ==========================================================================
export function toggleTheme() {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.getElementById('theme-btn').innerHTML = isDark ? '<span class="theme-toggle-icon">☀️</span> Light' : '<span class="theme-toggle-icon">🌙</span> Dark';
  localStorage.setItem('lentera_theme', isDark ? 'dark' : 'light');
}
window.toggleTheme = toggleTheme;

export function toggleEditMode() {
  editMode = !editMode;
  const btn = document.getElementById('edit-toggle-btn');
  btn.textContent = editMode ? '👁️ View Mode: ON' : '✏️ Edit Mode: OFF';
  btn.classList.toggle('active-edit', editMode);
  document.getElementById('sheet-content').setAttribute('data-edit-mode', editMode);
  
  document.querySelectorAll('.editable-field').forEach(el => {
    el.readOnly = !editMode;
  });
}
window.toggleEditMode = toggleEditMode;

export function showSaveNotif() {
  const n = document.getElementById('save-notif');
  n.classList.add('show');
  setTimeout(() => n.classList.remove('show'), 1600);
}

function updateClock() {
  const clockEl = document.getElementById('clock');
  if (clockEl) {
    clockEl.textContent = new Date().toLocaleString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
}

// ==========================================================================
// APPLICATION INITIALIZATION (STARTUP)
// ==========================================================================
export async function syncAppStateWithServer() {
  const data = await apiFetchOkrState();
  if (data.success) {
    appState = data.state;
    staticDivisions = data.divisionsStatic;
  }
}

async function runApplicationBootstrap() {
  // 1. Sinkronisasi data awal dengan API Server
  await syncAppStateWithServer();

  // 2. Inisialisasi Alur Autentikasi (Cek session lokal)
  initAuthFlow();

  // 3. Konfigurasi Jam dan Pemulihan Tema Pengguna
  setInterval(updateClock, 1000);
  updateClock();

  const savedTheme = localStorage.getItem('lentera_theme');
  if (savedTheme === 'dark') {
    isDark = true;
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('theme-btn').innerHTML = '<span class="theme-toggle-icon">☀️</span> Light';
  }

  // 4. Daftarkan Event Listener untuk Responsivitas Sidebar Seluler
  document.getElementById('main').addEventListener('click', () => {
    if (window.innerWidth <= 900) document.getElementById('sidebar').classList.remove('open');
  });

  // 5. Render halaman Dashboard pertama kali
  renderDashboard();
}

// Jalankan Bootstrapper saat dokumen DOM telah siap dikelola
document.addEventListener('DOMContentLoaded', runApplicationBootstrap);