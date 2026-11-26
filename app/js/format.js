// Format angka dan tanggal untuk situs ini. Semua uang tampil sebagai rupiah
// penuh (Rp 5.396.761), tanpa pembulatan yang menyembunyikan angka aslinya.

const rupiahFmt = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** 5396761 -> "Rp 5.396.761" */
export function rupiah(n) {
  if (!Number.isFinite(n)) return 'Rp 0';
  return rupiahFmt.format(Math.round(n));
}

/** "5.396.761" atau "5396761" -> 5396761; kosong atau bukan angka -> 0 */
export function parseRupiah(text) {
  if (typeof text === 'number') return Number.isFinite(text) ? Math.floor(text) : 0;
  if (text == null) return 0;
  const cleaned = String(text).replace(/[^0-9,-]/g, '').replace(',', '.');
  const n = Number(cleaned);
  return Number.isFinite(n) ? Math.floor(n) : 0;
}

/** 0.148 -> "14,8%" */
export function persen(ratio, digits = 1) {
  if (!Number.isFinite(ratio)) return '0%';
  return (ratio * 100).toLocaleString('id-ID', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }) + '%';
}

const BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

/** Date -> "26 November 2026" */
export function tanggalPanjang(d) {
  return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`;
}

/** "2026-11-26" -> "26 Nov 2026" */
export function tanggalSingkat(iso) {
  const [y, m, day] = iso.split('-').map(Number);
  if (!y || !m || !day) return iso;
  return `${day} ${BULAN[m - 1].slice(0, 3)} ${y}`;
}

/** Date -> "2026-11-26" (untuk input type=date) */
export function isoHariIni() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

/** "2026-11" -> "November 2026" */
export function namaBulan(key) {
  const [y, m] = key.split('-').map(Number);
  if (!y || !m) return key;
  return `${BULAN[m - 1]} ${y}`;
}

/** Tambah n bulan ke tanggal sekarang, lalu kembalikan "Bulan Tahun". */
export function bulanKeDepan(n) {
  const d = new Date();
  d.setMonth(d.getMonth() + n);
  return `${BULAN[d.getMonth()]} ${d.getFullYear()}`;
}

/** Escape teks pengguna sebelum dimasukkan ke innerHTML. */
export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
