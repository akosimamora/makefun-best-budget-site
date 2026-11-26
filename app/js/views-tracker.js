// Pelacak Pengeluaran: tambah, hapus, dan saring pengeluaran harian.
// Total bulan berjalan dan batang per kategori terhitung langsung.
// Entri contoh November 2026 bisa dihapus; semua perubahan tersimpan di browser.

import { rupiah, tanggalSingkat, namaBulan, isoHariIni, parseRupiah, esc } from './format.js';
import { CATEGORIES, CATEGORY_COLORS, SEED_EXPENSES } from './data.js';
import { drawBars } from './charts.js';
import { load, save } from './store.js';

const STORE_KEY = 'tracker';

function readEntries() {
  const saved = load(STORE_KEY, null);
  if (saved && Array.isArray(saved)) return saved;
  const seeded = SEED_EXPENSES.map((e) => ({ ...e, seed: true }));
  save(STORE_KEY, seeded);
  return seeded;
}

function monthKey(iso) {
  return iso.slice(0, 7);
}

function availableMonths(entries) {
  const keys = [...new Set(entries.map((e) => monthKey(e.date)))].sort().reverse();
  const now = monthKey(isoHariIni());
  if (!keys.includes(now)) keys.unshift(now);
  return keys;
}

export function tracker() {
  const entries = readEntries();
  const months = availableMonths(entries);
  const current = months[0];
  return `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Pelacak Pengeluaran</p>
  <h1>Pelacak Pengeluaran</h1>
  <p class="lede">Catat belanja begitu terjadi — tiga puluh detik per entri. Di akhir bulan
  Anda tahu persis ke mana uang pergi, bukan cuma merasa tahu.</p>

  <div class="grid two">
    <div class="card">
      <h2>Tambah pengeluaran</h2>
      <form id="expense-form">
        <div class="field">
          <label for="f-date">Tanggal</label>
          <input type="date" id="f-date" value="${isoHariIni()}" required>
        </div>
        <div class="field">
          <label for="f-category">Kategori</label>
          <select id="f-category">
            ${CATEGORIES.map((c) => `<option value="${c.key}">${c.label}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="f-note">Keterangan <span class="hint">— contoh: “Belanja pasar mingguan”</span></label>
          <input type="text" id="f-note" maxlength="80" placeholder="Untuk apa uang ini keluar?" required>
        </div>
        <div class="field">
          <label for="f-amount">Jumlah (Rp)</label>
          <input type="number" id="f-amount" min="0" step="500" inputmode="numeric" placeholder="0" required>
        </div>
        <button class="btn" type="submit">+ Catat pengeluaran</button>
      </form>
      <p class="small">Enam entri di bawah ini adalah contoh bulan November 2026 — hapus semuanya
      dengan tombol di bawah daftar untuk mulai dari nol.</p>
    </div>

    <div>
      <div class="card">
        <h2>Pengeluaran bulan ini</h2>
        <div class="field">
          <label for="month-pick">Tampilkan bulan</label>
          <select id="month-pick">
            ${months.map((m) => `<option value="${m}" ${m === current ? 'selected' : ''}>${namaBulan(m)}</option>`).join('')}
          </select>
        </div>
        <div class="stat-row">
          <div><div class="stat-label">Total bulan ini</div><div class="stat-big num" id="month-total">—</div></div>
          <div><div class="stat-label">Jumlah entri</div><div class="stat-big num" id="month-count">—</div></div>
          <div><div class="stat-label">Rata-rata per hari</div><div class="stat-big num" id="month-daily">—</div></div>
        </div>
        <h3>Per kategori</h3>
        <canvas id="tracker-bars" width="460" height="170" role="img" aria-label="Diagram batang pengeluaran per kategori"></canvas>
        <p class="small" id="top-category"></p>
      </div>
    </div>
  </div>

  <div class="card" style="margin-top:1rem">
    <h2>Daftar pengeluaran</h2>
    <div class="tablewrap">
      <table id="expense-table">
        <thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th class="amount">Jumlah</th><th></th></tr></thead>
        <tbody id="expense-rows"></tbody>
      </table>
    </div>
    <p id="empty-note" class="empty" hidden>Belum ada pengeluaran di bulan ini. Tambahkan lewat formulir di atas.</p>
    <div class="toolbar">
      <button class="btn danger small" id="clear-month" type="button">Hapus semua entri bulan ini</button>
      <button class="btn quiet small" id="restore-seed" type="button">Kembalikan contoh</button>
    </div>
  </div>`;
}

export function trackerMount() {
  const app = document.getElementById('app');
  let entries = readEntries();
  let shownMonth = document.getElementById('month-pick').value;

  function labelOf(key) {
    const c = CATEGORIES.find((x) => x.key === key);
    return c ? c.label : key;
  }

  function renderList() {
    const rows = entries
      .filter((e) => monthKey(e.date) === shownMonth)
      .sort((a, b) => (a.date < b.date ? 1 : -1));
    const tbody = document.getElementById('expense-rows');
    tbody.innerHTML = rows.map((e, i) => {
      const idx = entries.indexOf(e);
      return `<tr>
        <td class="num">${tanggalSingkat(e.date)}</td>
        <td>${labelOf(e.category)}${e.seed ? ' <span class="pill sky">contoh</span>' : ''}</td>
        <td>${esc(e.note)}</td>
        <td class="amount num">${rupiah(e.amount)}</td>
        <td><button class="btn quiet small" type="button" data-del="${idx}" aria-label="Hapus entri ${esc(e.note)}">Hapus</button></td>
      </tr>`;
    }).join('');
    document.getElementById('empty-note').hidden = rows.length > 0;

    const total = rows.reduce((s, e) => s + e.amount, 0);
    const days = new Date(Number(shownMonth.slice(0, 4)), Number(shownMonth.slice(5, 7)), 0).getDate();
    document.getElementById('month-total').textContent = rupiah(total);
    document.getElementById('month-count').textContent = String(rows.length);
    document.getElementById('month-daily').textContent = rupiah(total / days);

    const perCat = CATEGORIES.map((c) => ({
      label: c.label,
      value: rows.filter((e) => e.category === c.key).reduce((s, e) => s + e.amount, 0),
      color: CATEGORY_COLORS[c.key],
    })).filter((r) => r.value > 0);
    const canvas = document.getElementById('tracker-bars');
    canvas.height = Math.max(60, perCat.length * 34 + 8);
    drawBars(canvas, perCat.length ? perCat : [{ label: 'Belum ada data', value: 0, color: '#94a3b8' }]);
    const top = perCat.slice().sort((a, b) => b.value - a.value)[0];
    document.getElementById('top-category').textContent = top
      ? `Kategori terbesar bulan ini: ${top.label} — ${rupiah(top.value)}.`
      : '';

    tbody.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        entries.splice(Number(btn.dataset.del), 1);
        save(STORE_KEY, entries);
        renderList();
      });
    });
  }

  document.getElementById('expense-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const date = document.getElementById('f-date').value;
    const category = document.getElementById('f-category').value;
    const note = document.getElementById('f-note').value.trim();
    const amount = parseRupiah(document.getElementById('f-amount').value);
    if (!date || !note || amount <= 0) return;
    entries.push({ date, category, note, amount });
    save(STORE_KEY, entries);
    shownMonth = monthKey(date);
    const pick = document.getElementById('month-pick');
    if (![...pick.options].some((o) => o.value === shownMonth)) {
      const opt = document.createElement('option');
      opt.value = shownMonth;
      opt.textContent = namaBulan(shownMonth);
      pick.prepend(opt);
    }
    pick.value = shownMonth;
    document.getElementById('f-note').value = '';
    document.getElementById('f-amount').value = '';
    renderList();
  });

  document.getElementById('month-pick').addEventListener('change', (ev) => {
    shownMonth = ev.target.value;
    renderList();
  });

  document.getElementById('clear-month').addEventListener('click', () => {
    entries = entries.filter((e) => monthKey(e.date) !== shownMonth);
    save(STORE_KEY, entries);
    renderList();
  });

  document.getElementById('restore-seed').addEventListener('click', () => {
    entries = SEED_EXPENSES.map((e) => ({ ...e, seed: true }));
    save(STORE_KEY, entries);
    shownMonth = monthKey('2026-11-01');
    const pick = document.getElementById('month-pick');
    if (![...pick.options].some((o) => o.value === shownMonth)) {
      const opt = document.createElement('option');
      opt.value = shownMonth;
      opt.textContent = namaBulan(shownMonth);
      pick.prepend(opt);
    }
    pick.value = shownMonth;
    renderList();
  });

  renderList();
}
