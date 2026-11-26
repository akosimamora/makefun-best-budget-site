# makefun-best-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/akosimamora/makefun-best-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/akosimamora/makefun-best-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

SakuKeluarga — situs anggaran rumah tangga untuk keluarga Indonesia: perencana anggaran bulanan, pelacak pengeluaran harian, kalkulator target tabungan, contoh anggaran lengkap dengan angka acuan resmi (UMP DKI Jakarta 2025, HET beras, Pertalite, tarif listrik, iuran BPJS), dan panduan 50/30/20. Berkas statis, tanpa build step, tanpa permintaan jaringan — semua hitungan berjalan di browser.

## Run it

```sh
python3 -m http.server --directory app 8080
```

Lalu buka http://localhost:8080 — atau buka `app/index.html` langsung dari berkas.

## Isi situs

- **Beranda** (`#/`): ringkasan bulan contoh, diagram donat pembagian belanja, harga acuan resmi, dan kartu ke semua alat.
- **Perencana Anggaran** (`#/perencana`): penghasilan dan belanja per kategori bisa diubah; total, sisa, donat, dan perbandingan 50/30/20 terhitung langsung; tersimpan di browser.
- **Pelacak Pengeluaran** (`#/pelacak`): tambah/hapus pengeluaran harian, total dan rata-rata per bulan, batang per kategori.
- **Kalkulator Target Tabungan** (`#/tabungan`): target, saldo awal, setoran bulanan, dan bunga opsional — bulan yang dibutuhkan, tanggal tercapai, dan grafik pertumbuhan saldo.
- **Contoh Anggaran** (`#/contoh`): keluarga Budi (Jakarta, 4 orang, penghasilan UMP 2025) dirinci per baris dengan sumber tiap angka, tabel UMP 2025 delapan provinsi, dan daftar harga acuan.
- **Panduan** (`#/panduan`): aturan 50/30/20 dengan contoh hitungan, dana darurat, dan kebiasaan hemat.

## Menyerahkan (untuk make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
