// Panduan: aturan 50/30/20 dengan contoh hitungan pada UMP, dana darurat,
// dan kebiasaan hemat — semuanya ditulis sebagai panduan umum, bukan aturan resmi.

import { rupiah, persen } from './format.js';
import { TIPS } from './data.js';

const UMP = 5396761;

export function guide() {
  return `
  <p class="breadcrumb"><a href="#/">Beranda</a> / Panduan</p>
  <h1>Panduan Mengatur Anggaran Rumah Tangga</h1>
  <p class="lede">Tidak ada satu cara yang benar untuk semua keluarga. Panduan di bawah ini
  adalah titik awal yang masuk akal — sesuaikan dengan penghasilan dan keadaan Anda.</p>

  <h2>Aturan 50 / 30 / 20</h2>
  <p>Panduan umum yang populer: bagi penghasilan bersih menjadi tiga bagian —
  <strong>50% kebutuhan</strong> (makan, rumah, listrik, transportasi, kesehatan),
  <strong>30% keinginan</strong> (hiburan, jajan, langganan), dan
  <strong>20% tabungan dan pelunasan utang</strong>. Ini panduan, bukan aturan resmi —
  dan untuk keluarga berpenghasilan UMP, kebutuhan sering melewati 50% karena harga
  pokok tidak menunggu gaji naik.</p>

  <div class="card">
    <h3>Contoh pada penghasilan UMP DKI Jakarta 2025 — ${rupiah(UMP)} per bulan</h3>
    <div class="compare-row"><span>Kebutuhan 50%</span><div class="bar-track"><div class="bar-fill" style="width:50%"></div></div><span class="val num">${rupiah(UMP * 0.5)}</span></div>
    <div class="compare-row"><span>Keinginan 30%</span><div class="bar-track"><div class="bar-fill amber" style="width:30%"></div></div><span class="val num">${rupiah(UMP * 0.3)}</span></div>
    <div class="compare-row"><span>Tabungan 20%</span><div class="bar-track"><div class="bar-fill" style="width:20%"></div></div><span class="val num">${rupiah(UMP * 0.2)}</span></div>
    <p class="small">Bandingkan dengan keluarga Budi di halaman
    <a href="#/contoh">Contoh Anggaran</a>: kebutuhannya ${persen(3887000 / UMP)} dari
    penghasilan, keinginannya ${persen(500000 / UMP)}, tabungannya ${persen(800000 / UMP)}.
    Tabungan di bawah 20% bukan kegagalan — yang penting ada dan rutin.</p>
    <p><a class="btn" href="#/perencana">Cek pembagian anggaran Anda →</a></p>
  </div>

  <h2>Dana darurat: berapa cukupnya?</h2>
  <p>Panduan umum perencana keuangan: siapkan <strong>3–6 kali pengeluaran bulanan</strong>
  sebagai dana darurat — untuk keluarga dengan satu penghasilan, mendekati 6 kali lebih aman.
  Untuk keluarga Budi yang belanjanya ${rupiah(4387000)} per bulan (di luar tabungan),
  itu berarti antara ${rupiah(4387000 * 3)} dan ${rupiah(4387000 * 6)}.</p>
  <p>Angka itu terdengar besar — karena memang besar. Jangan kejar sekaligus:
  mulai dari target kecil (misalnya Rp 1.000.000), lalu naikkan bertahap. Gunakan
  <a href="#/tabungan">Kalkulator Target Tabungan</a> untuk melihat berapa bulan
  menuju tiap tonggak.</p>

  <h2>Enam kebiasaan yang paling berpengaruh</h2>
  <ul class="tips">
    ${TIPS.map((t) => `<li><strong>${t.title}.</strong> ${t.body}</li>`).join('')}
  </ul>

  <h2>Cara memakai situs ini</h2>
  <ol>
    <li><strong>Mulai dari <a href="#/contoh">Contoh Anggaran</a></strong> — lihat satu keluarga lengkap dengan angka dan sumbernya.</li>
    <li><strong>Buka <a href="#/perencana">Perencana</a></strong>, muat contoh itu, lalu ganti angkanya dengan angka Anda. Simpan bila sudah pas.</li>
    <li><strong>Catat belanja harian di <a href="#/pelacak">Pelacak</a></strong> selama sebulan — di akhir bulan, bandingkan rencana dengan kenyataan.</li>
    <li><strong>Tetapkan satu target di <a href="#/tabungan">Kalkulator Tabungan</a></strong> dan lihat tanggal perkiraannya tercapai.</li>
  </ol>
  <p class="small">Semua data yang Anda masukkan tersimpan di browser Anda sendiri dan tidak
  pernah dikirim ke mana pun. Hapus riwayat browser berarti menghapus data yang tersimpan di situs ini.</p>`;
}

export function guideMount() {
  // Halaman panduan statis — tidak ada yang perlu dipasang setelah render.
}
