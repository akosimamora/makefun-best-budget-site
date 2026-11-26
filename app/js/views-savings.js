// Kalkulator Target Tabungan: dari target, saldo awal, setoran bulanan, dan
// bunga tahunan (opsional), hitung berapa bulan lagi target tercapai, kapan
// selesainya, dan berapa bunga yang terkumpul. Proyeksi digambar sebagai garis.

import { rupiah, parseRupiah, bulanKeDepan } from './format.js';
import { SAVING_PRESETS } from './data.js';
import { drawGrowth } from './charts.js';

function compute(target, have, monthly, annualRate) {
  const gap = Math.max(0, target - have);
  if (gap === 0) return { months: 0, contributed: 0, interest: 0, points: [have, target] };
  if (monthly <= 0) return { months: Infinity, contributed: 0, interest: 0, points: [have] };
  const monthlyRate = annualRate / 100 / 12;
  let balance = have;
  let months = 0;
  let contributed = 0;
  const points = [have];
  while (balance < target && months < 1200) {
    balance = balance * (1 + monthlyRate) + monthly;
    contributed += monthly;
    months += 1;
    if (months % 1 === 0) points.push(Math.min(balance, target));
  }
  return { months, contributed, interest: Math.max(0, balance - have - contributed), points };
}

export function savings() {
  return `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Kalkulator Tabungan</p>
  <h1>Kalkulator Target Tabungan</h1>
  <p class="lede">Punya target — dana darurat, motor baru, biaya sekolah? Masukkan angkanya
  dan lihat berapa bulan lagi tercapai dengan setoran bulanan Anda sekarang.</p>

  <div class="preset-row" role="group" aria-label="Target siap pakai">
    <span class="small" style="align-self:center">Target siap pakai:</span>
    ${SAVING_PRESETS.map((p) => `<button class="btn quiet small" type="button" data-preset="${p.target}">${p.label}</button>`).join('')}
  </div>

  <div class="grid two">
    <div class="card">
      <h2>Angka Anda</h2>
      <div class="field">
        <label for="s-target">Target tabungan (Rp)</label>
        <input type="number" id="s-target" min="0" step="100000" inputmode="numeric" value="12000000">
      </div>
      <div class="field">
        <label for="s-have">Sudah ditabung (Rp)</label>
        <input type="number" id="s-have" min="0" step="100000" inputmode="numeric" value="2000000">
      </div>
      <div class="field">
        <label for="s-monthly">Setoran per bulan (Rp)</label>
        <input type="number" id="s-monthly" min="0" step="50000" inputmode="numeric" value="800000">
        <div class="hint">Contoh keluarga Budi menyetor Rp 800.000 per bulan dari penghasilan UMP 2025.</div>
      </div>
      <div class="field">
        <label for="s-rate">Bunga per tahun (%) <span class="hint">— opsional, isi 0 bila tanpa bunga</span></label>
        <input type="number" id="s-rate" min="0" max="30" step="0.1" inputmode="decimal" value="0">
      </div>
      <p class="small">Bunga dihitung berbunga (majemuk) tiap bulan atas saldo berjalan.
      Tanpa bunga, hitungannya sederhana: (target − sudah ditabung) ÷ setoran bulanan.</p>
    </div>

    <div>
      <div class="card">
        <h2>Hasil hitungan</h2>
        <div class="result-line"><span>Kekurangan dari target</span><span class="v num" id="r-gap">—</span></div>
        <div class="result-line"><span>Bulan yang dibutuhkan</span><span class="v num" id="r-months">—</span></div>
        <div class="result-line"><span>Diperkirakan tercapai</span><span class="v num" id="r-when">—</span></div>
        <div class="result-line"><span>Total setoran Anda</span><span class="v num" id="r-contrib">—</span></div>
        <div class="result-line"><span>Bunga yang terkumpul</span><span class="v num" id="r-interest">—</span></div>
        <h3 style="margin-top:1rem">Kemajuan sekarang</h3>
        <div class="progress" role="progressbar" aria-label="Kemajuan menuju target"><div id="r-progress" style="width:0%"></div></div>
        <p class="small num" id="r-progress-text">—</p>
      </div>
      <div class="card" style="margin-top:1rem">
        <h3>Proyeksi saldo dari bulan ke bulan</h3>
        <canvas id="growth-chart" width="460" height="240" role="img" aria-label="Grafik pertumbuhan saldo tabungan"></canvas>
        <p class="small" id="r-note"></p>
      </div>
    </div>
  </div>`;
}

export function savingsMount() {
  const app = document.getElementById('app');
  const read = (id) => parseRupiah(document.getElementById(id).value);

  function refresh() {
    const target = read('s-target');
    const have = read('s-have');
    const monthly = read('s-monthly');
    const rate = Number(document.getElementById('s-rate').value) || 0;
    const gap = Math.max(0, target - have);
    const result = compute(target, have, monthly, rate);
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    set('r-gap', rupiah(gap));
    if (gap === 0) {
      set('r-months', 'Sudah tercapai!');
      set('r-when', '—');
      set('r-contrib', rupiah(0));
      set('r-interest', rupiah(0));
      set('r-note', 'Target sudah tercapai — pertimbangkan menaikkan target atau menetapkan target baru.');
    } else if (!Number.isFinite(result.months)) {
      set('r-months', 'Tidak tercapai');
      set('r-when', '—');
      set('r-contrib', rupiah(0));
      set('r-interest', rupiah(0));
      set('r-note', 'Setoran bulanan masih 0 — target tidak akan pernah tercapai. Isi setoran per bulan di atas.');
    } else {
      const years = Math.floor(result.months / 12);
      const rest = result.months % 12;
      const monthsText = years > 0
        ? `${result.months} bulan (${years} tahun ${rest} bulan)`
        : `${result.months} bulan`;
      set('r-months', monthsText);
      set('r-when', bulanKeDepan(result.months));
      set('r-contrib', rupiah(result.contributed));
      set('r-interest', rupiah(result.interest));
      set('r-note', rate > 0
        ? `Dengan bunga ${rate}% per tahun, Anda menyetor ${rupiah(result.contributed)} dan bunga menambah ${rupiah(result.interest)}.`
        : 'Tanpa bunga. Menambah setoran Rp 100.000 per bulan akan mempercepat target ini.');
    }
    const pct = target > 0 ? Math.min(100, (have / target) * 100) : 0;
    const bar = document.getElementById('r-progress');
    if (bar) bar.style.width = pct + '%';
    set('r-progress-text', `${rupiah(have)} dari ${rupiah(target)} — ${pct.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%`);
    const canvas = document.getElementById('growth-chart');
    if (canvas) drawGrowth(canvas, result.points);
  }

  ['s-target', 's-have', 's-monthly', 's-rate'].forEach((id) => {
    document.getElementById(id).addEventListener('input', refresh);
  });
  app.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('s-target').value = btn.dataset.preset;
      refresh();
    });
  });

  refresh();
}
