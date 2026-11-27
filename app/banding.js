// Halaman Banding: grafik batang berkelompok Oktober vs November
// dan tabel selisih per kategori, keduanya dari data-keluarga.js.

import { BANDING, OKT, AKTUAL } from "./data-keluarga.js";
import { rupiah } from "./format-rupiah.js";
import { batangKelompok } from "./grafik.js";

batangKelompok(document.getElementById("banding-grafik"), BANDING);

const baris = BANDING.map((k) => {
  const selisih = k.nov - k.okt;
  return `<tr><td class="tebal">${k.nama}</td><td class="angka">${rupiah(k.okt)}</td>
    <td class="angka">${rupiah(k.nov)}</td>
    <td class="angka naik">−${rupiah(Math.abs(selisih))}</td></tr>`;
}).join("");

document.getElementById("tabel-banding").innerHTML = baris + `
  <tr class="total"><td>Pengeluaran</td><td class="angka">${rupiah(OKT.pengeluaran)}</td>
    <td class="angka">${rupiah(AKTUAL.pengeluaran)}</td>
    <td class="angka naik">−${rupiah(OKT.pengeluaran - AKTUAL.pengeluaran)}</td></tr>
  <tr><td>Tabungan</td><td class="angka">${rupiah(OKT.tabungan)}</td>
    <td class="angka">${rupiah(AKTUAL.tabungan)}</td>
    <td class="angka naik">+${rupiah(AKTUAL.tabungan - OKT.tabungan)}</td></tr>
  <tr><td>Sisa</td><td class="angka">${rupiah(OKT.sisa)}</td>
    <td class="angka">${rupiah(AKTUAL.sisa)}</td>
    <td class="angka naik">+${rupiah(AKTUAL.sisa - OKT.sisa)}</td></tr>`;
