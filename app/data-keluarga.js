// Data contoh Keluarga Wijaya — SATU sumber angka untuk kelima halaman.
// Semua halaman membaca dari sini, jadi pemasukan, pengeluaran, tagihan,
// perbandingan bulan, target, dan transaksi tidak pernah bertentangan.

export const BULAN = "November 2026";
export const BULAN_LALU = "Oktober 2026";

// Pemasukan November 2026: gaji + usaha sampingan = Rp12.500.000.
export const PEMASUKAN = {
  total: 12500000,
  rincian: [
    { nama: "Gaji Ayah (karyawan swasta)", jumlah: 11000000 },
    { nama: "Usaha sampingan Ibu (katering)", jumlah: 1500000 }
  ]
};

// Aturan 50/30/20 dari Rp12.500.000.
export const ATURAN = { kebutuhan: 6250000, keinginan: 3750000, tabungan: 2500000 };

// Aktual November 2026. 6.222.000 + 2.430.000 + 2.500.000 + 1.348.000 = 12.500.000.
export const AKTUAL = {
  kebutuhan: 6222000,
  keinginan: 2430000,
  tabungan: 2500000,
  sisa: 1348000,
  pengeluaran: 8652000
};

export const KEBUTUHAN = [
  { nama: "Belanja dapur", jumlah: 2150000 },
  { nama: "Cicilan motor", jumlah: 1185000 },
  { nama: "Sekolah anak", jumlah: 850000 },
  { nama: "Transport", jumlah: 780000 },
  { nama: "Listrik", jumlah: 486000 },
  { nama: "Internet", jumlah: 349000 },
  { nama: "Air", jumlah: 212000 },
  { nama: "BPJS Kesehatan", jumlah: 210000 }
];

export const KEINGINAN = [
  { nama: "Makan di luar", jumlah: 640000 },
  { nama: "Hiburan & streaming", jumlah: 298000 },
  { nama: "Pakaian", jumlah: 420000 },
  { nama: "Jajan anak", jumlah: 312000 },
  { nama: "Perawatan", jumlah: 150000 },
  { nama: "Lain-lain", jumlah: 610000 }
];

// Tagihan jatuh tempo November 2026. Total Rp4.831.000:
// lunas Rp3.442.000 (7 tagihan), mendatang Rp1.389.000 (2 tagihan).
export const TAGIHAN = [
  { nama: "Listrik PLN", jumlah: 486000, jatuh: 5, status: "Lunas" },
  { nama: "Air PDAM", jumlah: 212000, jatuh: 8, status: "Lunas" },
  { nama: "Internet", jumlah: 349000, jatuh: 10, status: "Lunas" },
  { nama: "Iuran RT/RW", jumlah: 150000, jatuh: 12, status: "Lunas" },
  { nama: "Cicilan motor", jumlah: 1185000, jatuh: 15, status: "Lunas" },
  { nama: "BPJS Kesehatan", jumlah: 210000, jatuh: 18, status: "Lunas" },
  { nama: "SPP sekolah", jumlah: 850000, jatuh: 20, status: "Lunas" },
  { nama: "Streaming", jumlah: 149000, jatuh: 25, status: "Mendatang" },
  { nama: "Kartu kredit", jumlah: 1240000, jatuh: 28, status: "Mendatang" }
];

// Perbandingan per kategori, Oktober vs November 2026.
// November hemat Rp936.000 dari Oktober (pengeluaran 9.588.000 ke 8.652.000).
export const BANDING = [
  { nama: "Belanja dapur", okt: 2380000, nov: 2150000 },
  { nama: "Makan di luar", okt: 890000, nov: 640000 },
  { nama: "Transport", okt: 920000, nov: 780000 },
  { nama: "Hiburan & streaming", okt: 410000, nov: 298000 },
  { nama: "Lain-lain", okt: 730000, nov: 610000 },
  { nama: "Pakaian", okt: 446000, nov: 420000 },
  { nama: "Jajan anak", okt: 340000, nov: 312000 },
  { nama: "Perawatan", okt: 180000, nov: 150000 }
];
export const OKT = { kebutuhan: 6592000, keinginan: 2996000, tabungan: 2000000, sisa: 912000, pengeluaran: 9588000 };

// Pengeluaran per bulan, Januari–November 2026 (rupiah), untuk grafik batang.
export const PENGELUARAN_BULANAN = [
  { bulan: "Jan", jumlah: 8900000 }, { bulan: "Feb", jumlah: 9100000 },
  { bulan: "Mar", jumlah: 8700000 }, { bulan: "Apr", jumlah: 9300000 },
  { bulan: "Mei", jumlah: 9000000 }, { bulan: "Jun", jumlah: 9400000 },
  { bulan: "Jul", jumlah: 9200000 }, { bulan: "Agu", jumlah: 9500000 },
  { bulan: "Sep", jumlah: 9100000 }, { bulan: "Okt", jumlah: 9588000 },
  { bulan: "Nov", jumlah: 8652000 }
];

// Tabungan per bulan, Januari–November 2026 (rupiah), untuk grafik garis.
export const TABUNGAN_BULANAN = [
  { bulan: "Jan", jumlah: 1800000 }, { bulan: "Feb", jumlah: 1600000 },
  { bulan: "Mar", jumlah: 2000000 }, { bulan: "Apr", jumlah: 1500000 },
  { bulan: "Mei", jumlah: 1900000 }, { bulan: "Jun", jumlah: 1700000 },
  { bulan: "Jul", jumlah: 2100000 }, { bulan: "Agu", jumlah: 1800000 },
  { bulan: "Sep", jumlah: 2000000 }, { bulan: "Okt", jumlah: 2000000 },
  { bulan: "Nov", jumlah: 2500000 }
];

// Target tabungan keluarga. Dana darurat: target 6 x Rp8.000.000 pengeluaran bulanan.
export const TARGET = [
  { nama: "Dana darurat", terkumpul: 27500000, target: 48000000, setor: "Rp1.348.000/bulan dari sisa", tuntas: "± Feb 2028" },
  { nama: "DP rumah", terkumpul: 18400000, target: 50000000, setor: "Rp1.000.000/bulan", tuntas: "± Jun 2029" },
  { nama: "Liburan keluarga", terkumpul: 3200000, target: 5000000, setor: "Rp450.000/bulan", tuntas: "Des 2026" },
  { nama: "Laptop anak", terkumpul: 1750000, target: 4500000, setor: "Rp250.000/bulan", tuntas: "± Okt 2027" }
];

// 10 transaksi terakhir November 2026. Masuk Rp12.500.000, keluar Rp6.355.000.
export const TRANSAKSI = [
  { tanggal: "02 Nov", nama: "Gaji Ayah", kategori: "Pemasukan", jumlah: 11000000 },
  { tanggal: "03 Nov", nama: "Belanja dapur — pasar", kategori: "Kebutuhan", jumlah: -420000 },
  { tanggal: "05 Nov", nama: "Listrik PLN", kategori: "Tagihan", jumlah: -486000 },
  { tanggal: "07 Nov", nama: "Usaha sampingan Ibu", kategori: "Pemasukan", jumlah: 1500000 },
  { tanggal: "10 Nov", nama: "Internet", kategori: "Tagihan", jumlah: -349000 },
  { tanggal: "12 Nov", nama: "Makan di luar", kategori: "Keinginan", jumlah: -185000 },
  { tanggal: "15 Nov", nama: "Cicilan motor", kategori: "Tagihan", jumlah: -1185000 },
  { tanggal: "18 Nov", nama: "Belanja dapur — supermarket", kategori: "Kebutuhan", jumlah: -380000 },
  { tanggal: "20 Nov", nama: "SPP sekolah", kategori: "Tagihan", jumlah: -850000 },
  { tanggal: "24 Nov", nama: "Setor dana darurat", kategori: "Tabungan", jumlah: -2500000 }
];
