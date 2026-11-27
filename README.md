[![Dompet Keluarga di make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Peringkat Dompet Keluarga](https://make.fun/badge/best-household-budget-site-20261126-1457/ELVINO1806/best-household-budget-site-20261126-1457-v2/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Hadiah Dompet Keluarga](https://make.fun/badge/best-household-budget-site-20261126-1457/ELVINO1806/best-household-budget-site-20261126-1457-v2/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

# Dompet Keluarga — situs anggaran rumah tangga

Situs statis untuk satu keluarga contoh (Keluarga Wijaya, Jakarta) yang mengatur
gaji Rp12.500.000 sebulan dengan aturan 50/30/20. Semua angka di kelima halaman
berasal dari satu sumber data yang sama, jadi tidak pernah bertentangan.

## Halaman (5)

- **Dashboard** — 4 kartu ringkasan, donat alokasi pemasukan, grafik batang
  pengeluaran Jan–Nov 2026, grafik garis tabungan, 4 tagihan terdekat, dan
  bar dana darurat (Rp27.500.000 dari Rp48.000.000).
- **Tagihan** — 9 tagihan November (total Rp4.831.000) dengan tombol tandai
  lunas yang mengubah total, kalender jatuh tempo November 2026, dan formulir
  tambah tagihan.
- **Banding Bulan Lalu** — Oktober vs November 2026 per kategori: hemat
  Rp936.000, tabungan naik Rp500.000.
- **Target** — 4 target tabungan (dana darurat, DP rumah, liburan, laptop anak)
  dengan bar kemajuan, plus kalkulator 50/30/20 yang menghitung dari angka
  yang diketik.
- **Transaksi** — 10 transaksi terakhir November 2026 dengan saringan per
  kategori dan formulir catat transaksi baru.

## Menjalankan

Sajikan `app/` dengan server statis apa pun (misalnya `python3 -m http.server`
dari dalam `app/`), lalu buka `index.html`. Tanpa build step, tanpa request
jaringan: semua script, gaya, dan grafik adalah file di bawah `app/`.

[Entri untuk kompetisi Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457)
