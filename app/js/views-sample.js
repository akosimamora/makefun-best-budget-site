// Contoh Anggaran: satu keluarga nyata-angka — penghasilan dari UMP resmi,
// belanja dirinci per baris dengan sumbernya — plus tabel UMP 2025 dan
// daftar harga acuan terverifikasi.

import { rupiah, persen } from './format.js';
import { SAMPLE_HOUSEHOLD, SAMPLE_LINES, UMP_2025, PRICE_CHECKS, CATEGORIES, CATEGORY_COLORS } from './data.js';
import { drawDonut } from './charts.js';

export function sample() {
  const income = SAMPLE_HOUSEHOLD.income.reduce((s, r) => s + r.amount, 0);
  const linesTotal = SAMPLE_LINES.reduce((s, l) => s + l.amount, 0);
  const left = income - linesTotal;
  const donutRows = CATEGORIES.map((c) => ({
    label: c.label,
    value: SAMPLE_HOUSEHOLD.expenses[c.key] || 0,
    color: CATEGORY_COLORS[c.key],
  }));

  return `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Contoh Anggaran</p>
  <h1>Contoh Anggaran Keluarga Budi</h1>
  <p class="lede">${SAMPLE_HOUSEHOLD.members} di ${SAMPLE_HOUSEHOLD.place},
  ${SAMPLE_HOUSEHOLD.month}. Satu penghasilan, sebesar UMP — contoh ini menunjukkan
  bahwa anggaran yang ketat pun bisa menyisihkan tabungan, asalkan dicatat.</p>

  <div class="grid two">
    <div class="card">
      <h2>Penghasilan</h2>
      <div class="result-line"><span>Gaji ayah — UMP DKI Jakarta 2025</span><span class="v num">${rupiah(income)}</span></div>
      <p class="small">UMP DKI Jakarta 2025: Rp 5.396.761 per bulan, ditetapkan dalam
      Keputusan Gubernur DKI Jakarta No. 829 Tahun 2024, berlaku sejak 1 Januari 2025.
      Ibu tidak bekerja di contoh ini — kalau ada penghasilan tambahan, tambahkan
      di <a href="#/perencana">Perencana</a>.</p>
      <h2>Belanja — dirinci per baris</h2>
      <div class="tablewrap">
        <table>
          <thead><tr><th>Keperluan</th><th class="amount">Sebulan</th><th>Sumber angka</th></tr></thead>
          <tbody>
            ${SAMPLE_LINES.map((l) => `
            <tr>
              <td>${l.item}</td>
              <td class="amount num">${rupiah(l.amount)}</td>
              <td class="small">${l.kind === 'resmi' ? 'Harga acuan resmi — ' : 'Contoh — '}${l.source}</td>
            </tr>`).join('')}
            <tr class="total"><td>Total belanja</td><td class="amount num">${rupiah(linesTotal)}</td><td></td></tr>
            <tr class="total"><td>Sisa akhir bulan</td><td class="amount num ${left >= 0 ? 'positive' : 'negative'}">${rupiah(left)}</td><td class="small">Cadangan — dipindah ke tabungan bila tidak terpakai</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout green">
        <p><strong>Yang bisa dipetik:</strong> tabungan Rp 800.000 (${persen(800000 / income)} dari
        penghasilan) dipisahkan di awal gajian, bukan dari sisa. Kebutuhan makan dan rumah
        menelan ${persen((1370000 + 1000000 + 377000) / income)} penghasilan — wajar untuk
        keluarga berpenghasilan UMP di Jakarta.</p>
      </div>
      <p><a class="btn" href="#/perencana">Pakai contoh ini di Perencana →</a></p>
    </div>

    <div>
      <div class="card">
        <h3>Pembagian belanja keluarga Budi</h3>
        <div class="chartbox">
          <canvas id="sample-donut" width="200" height="200" role="img" aria-label="Diagram donat pembagian belanja keluarga Budi"></canvas>
          <ul class="legend">
            ${donutRows.map((r) => `<li><span class="swatch" style="background:${r.color}"></span>${r.label}<span class="amt">${persen(r.value / linesTotal, 0)}</span></li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card" style="margin-top:1rem">
        <h3>UMP 2025 di delapan provinsi</h3>
        <p class="small">Upah Minimum Provinsi 2025 — angka resmi (Permenaker No. 16/2024 dan
        keputusan gubernur masing-masing). Bandingkan dengan biaya hidup di daerah Anda.</p>
        <table>
          <thead><tr><th>Provinsi</th><th class="amount">UMP 2025 / bulan</th></tr></thead>
          <tbody>
            ${UMP_2025.map((u) => `<tr><td>${u.prov}</td><td class="amount num">${rupiah(u.amount)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>

      <div class="card" style="margin-top:1rem">
        <h3>Harga acuan terverifikasi</h3>
        <p class="small">Angka-angka yang dipakai di seluruh situs ini, beserta sumbernya.
        Harga bisa berubah — cek harga setempat sebelum memakai contoh ini.</p>
        <table>
          <thead><tr><th>Acuan</th><th>Nilai</th></tr></thead>
          <tbody>
            ${PRICE_CHECKS.map((p) => `<tr><td>${p.item}<br><span class="small">${p.source}</span></td><td class="num" style="white-space:nowrap">${p.value}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="callout">
    <p><strong>Catatan kejujuran:</strong> baris bertanda “Contoh” adalah ilustrasi yang wajar
    untuk keluarga 4 orang di Jakarta, bukan data survei — harga kontrakan, belanja pasar,
    dan ongkos tiap keluarga berbeda. Baris bertanda “Harga acuan resmi” memakai angka
    resmi yang tercantum sumbernya. Sesuaikan semua angka dengan keadaan Anda di
    <a href="#/perencana">Perencana</a>.</p>
  </div>`;
}

export function sampleMount() {
  const canvas = document.getElementById('sample-donut');
  if (!canvas) return;
  drawDonut(canvas, CATEGORIES.map((c) => ({
    label: c.label,
    value: SAMPLE_HOUSEHOLD.expenses[c.key] || 0,
    color: CATEGORY_COLORS[c.key],
  })));
}
