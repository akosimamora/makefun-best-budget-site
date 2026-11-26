// Data situs: contoh anggaran keluarga, angka acuan resmi, dan panduan.
// Aturan di sini: angka yang diberi sumber adalah angka resmi yang terverifikasi;
// angka bertanda "Contoh" adalah ilustrasi yang wajar, bukan data resmi —
// dan memang ditulis begitu di halaman, supaya tidak ada yang dikira statistik.

/** Kategori belanja. group: butuh | ingin | tabung (untuk aturan 50/30/20). */
export const CATEGORIES = [
  { key: 'makanan', label: 'Makanan & dapur', group: 'butuh' },
  { key: 'rumah', label: 'Tempat tinggal', group: 'butuh' },
  { key: 'utilitas', label: 'Listrik, air & gas', group: 'butuh' },
  { key: 'transportasi', label: 'Transportasi', group: 'butuh' },
  { key: 'komunikasi', label: 'Pulsa & internet', group: 'butuh' },
  { key: 'kesehatan', label: 'Kesehatan', group: 'butuh' },
  { key: 'pendidikan', label: 'Pendidikan', group: 'butuh' },
  { key: 'hiburan', label: 'Hiburan & jajan', group: 'ingin' },
  { key: 'takterduga', label: 'Dana tak terduga', group: 'ingin' },
  { key: 'tabungan', label: 'Tabungan', group: 'tabung' },
];

export const GROUP_LABEL = { butuh: 'Kebutuhan', ingin: 'Keinginan', tabung: 'Tabungan' };

/** Warna tiap kategori, dipakai donat dan batang. */
export const CATEGORY_COLORS = {
  makanan: '#15803d', rumah: '#14532d', utilitas: '#ca8a04', transportasi: '#0369a1',
  komunikasi: '#7c3aed', kesehatan: '#be123c', pendidikan: '#0f766e', hiburan: '#ea580c',
  takterduga: '#64748b', tabungan: '#65a30d',
};

/**
 * Contoh anggaran keluarga Budi — Jakarta, 4 orang (ayah, ibu, 2 anak),
 * November 2025. Penghasilan = UMP DKI Jakarta 2025 (angka resmi).
 * Rincian belanja = contoh ilustratif; yang dihitung dari harga acuan resmi
 * diberi catatan sumbernya di halaman contoh.
 */
export const SAMPLE_HOUSEHOLD = {
  name: 'Keluarga Budi',
  place: 'Jakarta',
  members: 'Ayah, ibu, dan 2 anak sekolah',
  month: 'November 2025',
  income: [{ label: 'Gaji ayah (UMP DKI Jakarta 2025)', amount: 5396761 }],
  expenses: {
    makanan: 1370000, rumah: 1000000, utilitas: 377000, transportasi: 450000,
    komunikasi: 150000, kesehatan: 140000, pendidikan: 400000, hiburan: 300000,
    takterduga: 200000, tabungan: 800000,
  },
};

/** Rincian per baris untuk halaman contoh, lengkap dengan sumber tiap angka. */
export const SAMPLE_LINES = [
  { item: 'Beras 20 kg × Rp 13.500', amount: 270000, kind: 'resmi', source: 'HET beras medium Zona 1 (Jawa), Keputusan Kepala Bapanas No. 299/2025' },
  { item: 'Lauk, sayur, telur & bumbu sebulan', amount: 1100000, kind: 'contoh', source: 'Contoh belanja pasar mingguan keluarga 4 orang' },
  { item: 'Kontrakan 2 kamar', amount: 1000000, kind: 'contoh', source: 'Contoh harga kontrakan pinggiran Jakarta' },
  { item: 'Listrik ±150 kWh × Rp 1.444,70', amount: 217000, kind: 'resmi', source: 'Tarif listrik 1.300 VA, PLN/ESDM 2025' },
  { item: 'Air PDAM sebulan', amount: 120000, kind: 'contoh', source: 'Contoh tagihan air rumah tangga' },
  { item: 'Gas LPG 2 tabung 3 kg', amount: 40000, kind: 'contoh', source: 'Contoh harga eceran LPG 3 kg' },
  { item: 'Bensin Pertalite 30 liter × Rp 10.000', amount: 300000, kind: 'resmi', source: 'Harga Pertalite, Pertamina — berlaku sejak September 2022' },
  { item: 'TransJakarta & ojek', amount: 150000, kind: 'contoh', source: 'Contoh ongkos harian kerja' },
  { item: 'Pulsa & internet 2 HP', amount: 150000, kind: 'contoh', source: 'Contoh paket data bulanan' },
  { item: 'BPJS Kesehatan Kelas III, 4 jiwa × Rp 35.000', amount: 140000, kind: 'resmi', source: 'Iuran peserta mandiri Kelas III, Perpres No. 64/2020' },
  { item: 'SPP & keperluan sekolah 2 anak', amount: 400000, kind: 'contoh', source: 'Contoh biaya sekolah negeri + alat tulis' },
  { item: 'Jajan & hiburan keluarga', amount: 300000, kind: 'contoh', source: 'Contoh: makan di luar 2× sebulan + jajan anak' },
  { item: 'Dana tak terduga', amount: 200000, kind: 'contoh', source: 'Cadangan untuk keperluan mendadak' },
  { item: 'Tabungan & dana darurat', amount: 800000, kind: 'contoh', source: 'Disisihkan di awal gajian' },
];

/** UMP 2025 delapan provinsi — angka resmi (Permenaker No. 16/2024 dan
 *  keputusan gubernur masing-masing provinsi). */
export const UMP_2025 = [
  { prov: 'DKI Jakarta', amount: 5396761 },
  { prov: 'Papua', amount: 4285850 },
  { prov: 'Aceh', amount: 3685615 },
  { prov: 'Banten', amount: 2905119 },
  { prov: 'Jawa Timur', amount: 2305985 },
  { prov: 'DI Yogyakarta', amount: 2264080 },
  { prov: 'Jawa Barat', amount: 2191232 },
  { prov: 'Jawa Tengah', amount: 2169349 },
];

/** Harga acuan terverifikasi yang dipakai situs ini. */
export const PRICE_CHECKS = [
  { item: 'UMP DKI Jakarta 2025', value: 'Rp 5.396.761 / bulan', source: 'Keputusan Gubernur DKI Jakarta No. 829 Tahun 2024' },
  { item: 'Beras medium, HET Zona 1 (Jawa)', value: 'Rp 13.500 / kg', source: 'Keputusan Kepala Bapanas No. 299 Tahun 2025' },
  { item: 'Pertalite', value: 'Rp 10.000 / liter', source: 'Pertamina, berlaku sejak September 2022' },
  { item: 'Listrik rumah tangga 1.300 VA', value: 'Rp 1.444,70 / kWh', source: 'Tarif PLN / Kementerian ESDM, 2025' },
  { item: 'BPJS Kesehatan Kelas III', value: 'Rp 35.000 / orang / bulan', source: 'Perpres No. 64 Tahun 2020' },
];

/** Pengeluaran contoh untuk pelacak (November 2026) — bisa dihapus. */
export const SEED_EXPENSES = [
  { date: '2026-11-03', category: 'makanan', note: 'Belanja pasar mingguan', amount: 275000 },
  { date: '2026-11-05', category: 'transportasi', note: 'Bensin Pertalite 20 liter', amount: 200000 },
  { date: '2026-11-07', category: 'makanan', note: 'Ayam, telur & sayur', amount: 148000 },
  { date: '2026-11-10', category: 'komunikasi', note: 'Paket data bulanan', amount: 75000 },
  { date: '2026-11-14', category: 'hiburan', note: 'Makan di luar sekeluarga', amount: 185000 },
  { date: '2026-11-18', category: 'kesehatan', note: 'Obat flu anak', amount: 62000 },
];

/** Target tabungan siap pakai. */
export const SAVING_PRESETS = [
  { label: 'Dana darurat Rp 12 jt', target: 12000000 },
  { label: 'Motor baru Rp 15 jt', target: 15000000 },
  { label: 'Biaya pendidikan Rp 20 jt', target: 20000000 },
];

/** Tips hemat yang tampil di beranda dan panduan. */
export const TIPS = [
  { title: 'Sisihkan tabungan di awal gajian', body: 'Pindahkan tabungan begitu gaji masuk, sebelum belanja apa pun. Yang disisihkan di akhir bulan biasanya tinggal sisa — atau tidak ada.' },
  { title: 'Belanja dapur seminggu sekali, dengan daftar', body: 'Satu kali belanja besar per minggu dengan daftar tertulis mengalahkan belanja harian tanpa daftar: lebih sedikit jajan impulsif dan lebih sedikit bahan terbuang.' },
  { title: 'Catat setiap pengeluaran selama 30 hari', body: 'Bukan untuk menghakimi diri sendiri, tapi untuk melihat ke mana uang benar-benar pergi. Kebanyakan keluarga kaget di kategori jajan dan ongkos.' },
  { title: 'Pisahkan rekening belanja dan tabungan', body: 'Uang belanja di rekening yang kartunya dibawa sehari-hari; tabungan di rekening lain yang tidak ada kartunya. Jarak kecil ini menghalangi banyak godaan.' },
  { title: 'Cek tagihan listrik tiap bulan', body: 'Tagihan yang naik tiba-tiba hampir selalu ada penyebabnya — AC, pompa air, atau alat yang lupa dimatikan. Membandingkan kWh bulan ini dengan bulan lalu hanya butuh semenit.' },
  { title: 'Bandingkan harga sebelum membeli barang besar', body: 'Untuk pembelian di atas Rp 500.000, luangkan sehari untuk membandingkan dua atau tiga tempat. Selisihnya sering setara belanja dapur seminggu.' },
];
