// Perencana Anggaran: penghasilan dan belanja per kategori bisa diubah,
// total, sisa, donat, dan perbandingan 50/30/20 terhitung langsung.
// Data tersimpan di browser (store.js) dan bisa dikembalikan ke contoh.

import { rupiah, persen, parseRupiah, esc } from './format.js';
import { CATEGORIES, CATEGORY_COLORS, GROUP_LABEL, SAMPLE_HOUSEHOLD } from './data.js';
import { drawDonut } from './charts.js';
import { load, save, remove } from './store.js';

const STORE_KEY = 'planner';

function defaultState() {
  return {
    income: SAMPLE_HOUSEHOLD.income.map((r) => ({ ...r })),
    expenses: { ...SAMPLE_HOUSEHOLD.expenses },
  };
}

function readState() {
  const saved = load(STORE_KEY, null);
  if (saved && Array.isArray(saved.income) && saved.expenses) return saved;
  return defaultState();
}

function totals(state) {
  const income = state.income.reduce((s, r) => s + (Number(r.amount) || 0), 0);
  const spent = Object.values(state.expenses).reduce((s, v) => s + (Number(v) || 0), 0);
  const groups = { butuh: 0, ingin: 0, tabung: 0 };
  for (const c of CATEGORIES) groups[c.group] += Number(state.expenses[c.key]) || 0;
  return { income, spent, left: income - spent, groups };
}

export function planner() {
  const state = readState();
  const t = totals(state);
  const donutRows = CATEGORIES.map((c) => ({
    label: c.label,
    value: Number(state.expenses[c.key]) || 0,
    color: CATEGORY_COLORS[c.key],
  }));
  const targets = { butuh: 0.5, ingin: 0.3, tabung: 0.2 };

  return `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Perencana Anggaran</p>
  <h1>Perencana Anggaran Bulanan</h1>
  <p class="lede">Ubah angka mana pun — total, sisa, dan diagram langsung mengikuti.
  Mulai dari contoh keluarga Budi (penghasilan UMP Jakarta 2025), lalu sesuaikan
  dengan angka rumah tangga Anda sendiri.</p>

  <div class="grid two">
    <div class="card">
      <h2>Penghasilan per bulan</h2>
      <div id="income-rows">
        ${state.income.map((r, i) => `
        <div class="rowline">
          <div><div class="cat-name">${esc(r.label)}</div></div>
          <input type="number" min="0" step="1000" inputmode="numeric"
            data-income="${i}" value="${r.amount}" aria-label="Jumlah ${esc(r.label)}">
        </div>`).join('')}
      </div>
      <div class="toolbar">
        <button class="btn quiet small" id="add-income" type="button">+ Tambah sumber penghasilan</button>
      </div>
      <h2>Belanja per bulan</h2>
      ${CATEGORIES.map((c) => `
      <div class="rowline">
        <div>
          <div class="cat-name">${c.label}</div>
          <div class="cat-note">${GROUP_LABEL[c.group]} · <span class="num" data-pct="${c.key}">${persen((Number(state.expenses[c.key]) || 0) / Math.max(1, t.income), 0)}</span> dari penghasilan</div>
        </div>
        <input type="number" min="0" step="1000" inputmode="numeric"
          data-expense="${c.key}" value="${state.expenses[c.key] || 0}" aria-label="Belanja ${c.label}">
      </div>`).join('')}
      <div class="toolbar">
        <button class="btn small" id="load-sample" type="button">Muat contoh keluarga Budi</button>
        <button class="btn quiet small" id="save-plan" type="button">Simpan anggaran ini</button>
        <button class="btn danger small" id="reset-plan" type="button">Atur ulang</button>
      </div>
      <p class="small" id="save-note">Anggaran tersimpan di browser Anda saja — tidak dikirim ke mana pun.</p>
    </div>

    <div>
      <div class="card">
        <h2>Hasil hitungan</h2>
        <div class="result-line"><span>Total penghasilan</span><span class="v num" id="sum-income">${rupiah(t.income)}</span></div>
        <div class="result-line"><span>Total belanja</span><span class="v num" id="sum-spent">${rupiah(t.spent)}</span></div>
        <div class="result-line"><span>Sisa akhir bulan</span><span class="v num ${t.left >= 0 ? 'positive' : 'negative'}" id="sum-left">${rupiah(t.left)}</span></div>
        <div class="result-line"><span>Tabungan per bulan</span><span class="v num" id="sum-saved">${rupiah(Number(state.expenses.tabungan) || 0)} (${persen((Number(state.expenses.tabungan) || 0) / Math.max(1, t.income))})</span></div>
        <p id="verdict" class="small"></p>
      </div>
      <div class="card" style="margin-top:1rem">
        <h3>Pembagian belanja</h3>
        <div class="chartbox">
          <canvas id="planner-donut" width="200" height="200" role="img" aria-label="Diagram donat pembagian belanja"></canvas>
          <ul class="legend">
            ${donutRows.map((r) => `<li><span class="swatch" style="background:${r.color}"></span>${r.label}<span class="amt" data-legend="${r.label}">${persen(r.value / Math.max(1, t.spent), 0)}</span></li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="card" style="margin-top:1rem">
        <h3>Banding aturan 50 / 30 / 20</h3>
        <p class="small">Panduan umum: 50% kebutuhan, 30% keinginan, 20% tabungan. Keluarga
        berpenghasilan UMP biasanya di atas 50% untuk kebutuhan — itu wajar, bukan gagal.</p>
        ${['butuh', 'ingin', 'tabung'].map((g) => {
          const share = t.groups[g] / Math.max(1, t.income);
          const over = share > targets[g];
          return `
          <div class="compare-row">
            <span>${GROUP_LABEL[g]}</span>
            <div class="bar-track"><div class="bar-fill ${g === 'tabung' ? '' : over ? 'amber' : ''}" style="width:${Math.min(100, share * 100)}%"></div></div>
            <span class="val num">${persen(share, 0)} <span class="small">/ ${persen(targets[g], 0)}</span></span>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

export function plannerMount() {
  const app = document.getElementById('app');
  let state = readState();

  function refresh() {
    const t = totals(state);
    const set = (id, text, cls) => {
      const el = document.getElementById(id);
      if (el) { el.textContent = text; if (cls !== undefined) el.className = 'v num ' + cls; }
    };
    set('sum-income', rupiah(t.income));
    set('sum-spent', rupiah(t.spent));
    set('sum-left', rupiah(t.left), t.left >= 0 ? 'positive' : 'negative');
    set('sum-saved', `${rupiah(Number(state.expenses.tabungan) || 0)} (${persen((Number(state.expenses.tabungan) || 0) / Math.max(1, t.income))})`);
    const verdict = document.getElementById('verdict');
    if (verdict) {
      verdict.textContent = t.left >= 0
        ? `Sisa ${rupiah(t.left)} — anggaran seimbang. Pertimbangkan menambah tabungan sebesar sisa ini.`
        : `Defisit ${rupiah(-t.left)} — belanja melebihi penghasilan ${persen(-t.left / Math.max(1, t.income))}. Kurangi dulu kategori keinginan.`;
    }
    for (const c of CATEGORIES) {
      const pct = document.querySelector(`[data-pct="${c.key}"]`);
      if (pct) pct.textContent = persen((Number(state.expenses[c.key]) || 0) / Math.max(1, t.income), 0);
      const leg = document.querySelector(`[data-legend="${c.label}"]`);
      if (leg) leg.textContent = persen((Number(state.expenses[c.key]) || 0) / Math.max(1, t.spent), 0);
    }
    const canvas = document.getElementById('planner-donut');
    if (canvas) {
      drawDonut(canvas, CATEGORIES.map((c) => ({
        label: c.label,
        value: Number(state.expenses[c.key]) || 0,
        color: CATEGORY_COLORS[c.key],
      })));
    }
  }

  app.querySelectorAll('input[data-income]').forEach((input) => {
    input.addEventListener('input', () => {
      state.income[Number(input.dataset.income)].amount = parseRupiah(input.value);
      refresh();
    });
  });
  app.querySelectorAll('input[data-expense]').forEach((input) => {
    input.addEventListener('input', () => {
      state.expenses[input.dataset.expense] = parseRupiah(input.value);
      refresh();
    });
  });
  const addBtn = document.getElementById('add-income');
  if (addBtn) addBtn.addEventListener('click', () => {
    state.income.push({ label: 'Penghasilan lain', amount: 0 });
    save(STORE_KEY, state);
    location.hash = '#/perencana';
    // render ulang lewat router agar baris baru muncul
    window.dispatchEvent(new Event('hashchange'));
  });
  const loadBtn = document.getElementById('load-sample');
  if (loadBtn) loadBtn.addEventListener('click', () => {
    state = defaultState();
    save(STORE_KEY, state);
    window.dispatchEvent(new Event('hashchange'));
  });
  const saveBtn = document.getElementById('save-plan');
  if (saveBtn) saveBtn.addEventListener('click', () => {
    save(STORE_KEY, state);
    const note = document.getElementById('save-note');
    if (note) note.textContent = 'Tersimpan di browser ini pada ' + new Date().toLocaleTimeString('id-ID') + '.';
  });
  const resetBtn = document.getElementById('reset-plan');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    remove(STORE_KEY);
    state = defaultState();
    window.dispatchEvent(new Event('hashchange'));
  });

  refresh();
}
