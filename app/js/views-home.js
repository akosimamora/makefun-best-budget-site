// Beranda: ringkasan bulan contoh, harga acuan, kartu ke semua alat, dan tips.

import { rupiah, persen } from './format.js';
import { SAMPLE_HOUSEHOLD, CATEGORIES, CATEGORY_COLORS, PRICE_CHECKS, TIPS } from './data.js';
import { drawDonut } from './charts.js';

function totalBelanja() {
  return Object.values(SAMPLE_HOUSEHOLD.expenses).reduce((s, v) => s + v, 0);
}

export function home() {
  const income = SAMPLE_HOUSEHOLD.income.reduce((s, r) => s + r.amount, 0);
  const spent = totalBelanja();
  const saved = SAMPLE_HOUSEHOLD.expenses.tabungan;
  const left = income - spent;
  const donutRows = CATEGORIES.map((c) => ({
    label: c.label,
    value: SAMPLE_HOUSEHOLD.expenses[c.key] || 0,
    color: CATEGORY_COLORS[c.key],
  }));

  return `
  <section class="hero">
    <p class="kicker" style="color:#fbbf24">Untuk keluarga Indonesia</p>
    <h1>Atur uang keluarga,<br>tanpa ribet.</h1>
    <p class="lede">SakuKeluarga membantu rumah tangga menyusun anggaran bulanan, mencatat
    pengeluaran harian, dan menghitung kapan target tabungan tercapai — dengan
    angka acuan Indonesia yang nyata, bukan karangan.</p>
    <div class="cta-row">
      <a class="btn" href="#/perencana">Buka Perencana Anggaran →</a>
      <a class="btn ghost" href="#/contoh">Lihat contoh anggaran keluarga</a>
    </div>
  </section>

  <h2>Ringkasan bulan contoh — ${SAMPLE_HOUSEHOLD.name}, ${SAMPLE_HOUSEHOLD.place}</h2>
  <div class="grid two">
    <div class="card">
      <div class="stat-row">
        <div><div class="stat-label">Penghasilan</div><div class="stat-big num">${rupiah(income)}</div></div>
        <div><div class="stat-label">Total belanja</div><div class="stat-big num">${rupiah(spent)}</div></div>
        <div><div class="stat-label">Sisa akhir bulan</div><div class="stat-big num ${left >= 0 ? 'positive' : 'negative'}">${rupiah(left)}</div></div>
      </div>
      <p class="small">Penghasilan = UMP DKI Jakarta 2025 (Keputusan Gubernur No. 829/2024).
      Belanja = contoh anggaran keluarga 4 orang di halaman
      <a href="#/contoh">Contoh Anggaran</a>. Tabungan ${rupiah(saved)} per bulan =
      ${persen(saved / income)} dari penghasilan.</p>
      <p><span class="pill ${left >= 0 ? 'green' : 'rose'}">${left >= 0 ? 'Anggaran seimbang — masih ada sisa' : 'Anggaran defisit — belanja melebihi penghasilan'}</span></p>
    </div>
    <div class="card">
      <h3>Ke mana uang pergi</h3>
      <div class="chartbox">
        <canvas id="home-donut" width="220" height="220" role="img" aria-label="Diagram donat pembagian belanja bulanan"></canvas>
        <ul class="legend">
          ${donutRows.map((r) => `<li><span class="swatch" style="background:${r.color}"></span>${r.label}<span class="amt">${persen(r.value / spent, 0)}</span></li>`).join('')}
        </ul>
      </div>
    </div>
  </div>

  <h2>Harga acuan yang kami pakai</h2>
  <p class="lede">Bukan perkiraan — angka resmi yang bisa dicek, beserta sumber dan tahunnya.</p>
  <div class="grid three">
    ${PRICE_CHECKS.map((p) => `
    <div class="card">
      <p class="kicker">${p.item}</p>
      <div class="stat-big num" style="font-size:1.35rem">${p.value}</div>
      <p class="small">${p.source}</p>
    </div>`).join('')}
  </div>

  <h2>Alat untuk rumah tangga Anda</h2>
  <div class="grid three">
    <a class="card card-link" href="#/perencana">
      <p class="kicker">Alat 1</p><h3>Perencana Anggaran</h3>
      <p>Masukkan penghasilan dan belanja tiap kategori. Total, sisa, dan diagramnya langsung terhitung — plus perbandingan dengan aturan 50/30/20.</p>
      <span class="go">Buka perencana →</span>
    </a>
    <a class="card card-link" href="#/pelacak">
      <p class="kicker">Alat 2</p><h3>Pelacak Pengeluaran</h3>
      <p>Catat belanja harian begitu terjadi. Lihat total bulan ini dan kategori mana yang paling boros, lalu hapus atau perbaiki entri kapan saja.</p>
      <span class="go">Buka pelacak →</span>
    </a>
    <a class="card card-link" href="#/tabungan">
      <p class="kicker">Alat 3</p><h3>Kalkulator Target Tabungan</h3>
      <p>Tentukan target — dana darurat, motor baru, biaya sekolah — dan lihat berapa bulan lagi tercapai dengan setoran bulanan Anda.</p>
      <span class="go">Hitung target →</span>
    </a>
  </div>

  <h2>Tiga kebiasaan yang paling berpengaruh</h2>
  <ul class="tips">
    ${TIPS.slice(0, 3).map((t) => `<li><strong>${t.title}.</strong> ${t.body}</li>`).join('')}
  </ul>
  <p><a href="#/panduan">Baca semua panduan →</a></p>`;
}

export function homeMount() {
  const canvas = document.getElementById('home-donut');
  if (!canvas) return;
  const rows = CATEGORIES.map((c) => ({
    label: c.label,
    value: SAMPLE_HOUSEHOLD.expenses[c.key] || 0,
    color: CATEGORY_COLORS[c.key],
  }));
  drawDonut(canvas, rows);
}
