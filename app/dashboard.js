// Dashboard: mengisi kartu ringkasan, tiga grafik, tagihan ringkas,
// dan bar dana darurat dari data-keluarga.js.

import { PEMASUKAN, AKTUAL, ATURAN, TAGIHAN, TARGET, PENGELUARAN_BULANAN, TABUNGAN_BULANAN } from "./data-keluarga.js";
import { rupiah, rupiahSingkat, persen } from "./format-rupiah.js";
import { donat, batang, garis } from "./grafik.js";

const WARNA = { kebutuhan: "#0e6b5c", keinginan: "#d96c4a", tabungan: "#2f6f9f", sisa: "#4c8c4a" };

// Empat kartu ringkasan: pemasukan, pengeluaran, tabungan, sisa.
document.getElementById("ringkasan").innerHTML = [
  { label: "Pemasukan November", nilai: rupiah(PEMASUKAN.total), sub: "Gaji <b>Rp11 jt</b> + katering <b>Rp1,5 jt</b>" },
  { label: "Pengeluaran November", nilai: rupiah(AKTUAL.pengeluaran), sub: "Turun <b>Rp936 rb</b> dari Oktober" },
  { label: "Tabungan (20% target)", nilai: rupiah(AKTUAL.tabungan), sub: "Target 50/30/20 <b>tercapai penuh</b>" },
  { label: "Sisa → dana darurat", nilai: rupiah(AKTUAL.sisa), sub: "Di bawah target kebutuhan <b>Rp28 rb</b>" }
].map((k) => `<div class="kartu"><div class="label">${k.label}</div>
  <div class="nilai">${k.nilai}</div><div class="sub">${k.sub}</div></div>`).join("");

// Donat alokasi + legenda berangka.
const irisan = [
  { nama: "Kebutuhan", jumlah: AKTUAL.kebutuhan, warna: WARNA.kebutuhan },
  { nama: "Keinginan", jumlah: AKTUAL.keinginan, warna: WARNA.keinginan },
  { nama: "Tabungan", jumlah: AKTUAL.tabungan, warna: WARNA.tabungan },
  { nama: "Sisa", jumlah: AKTUAL.sisa, warna: WARNA.sisa }
];
donat(document.getElementById("donat"), irisan, rupiahSingkat(PEMASUKAN.total));
document.getElementById("legenda-donat").innerHTML = irisan.map((i) =>
  `<li><span class="titik" style="background:${i.warna}"></span><span class="nama">${i.nama} ${persen(i.jumlah / PEMASUKAN.total)}</span>
   <span class="angka">${rupiah(i.jumlah)}</span></li>`).join("");

// Batang pengeluaran 11 bulan + garis tabungan.
batang(document.getElementById("batang"), PENGELUARAN_BULANAN, "#0e6b5c");
garis(document.getElementById("garis"), TABUNGAN_BULANAN, "#2f6f9f");

// Empat tagihan pertama sebagai cuplikan: nama, tanggal, jumlah, status.
document.getElementById("tagihan-ringkas").innerHTML = TAGIHAN.slice(0, 4).map((t) =>
  `<div class="baris-tagihan"><span class="nama">${t.nama}</span>
   <span class="tgl">jatuh tempo ${t.jatuh} Nov</span>
   <span class="jumlah">${rupiah(t.jumlah)}</span>
   <span class="${t.status === "Lunas" ? "lunas" : "mendatang"}">${t.status}</span></div>`).join("");

// Dana darurat: angka, persen, dan lebar bar dari data.
const darurat = TARGET[0];
document.getElementById("darurat-terkumpul").textContent = rupiah(darurat.terkumpul);
document.getElementById("darurat-target").textContent = `dari target ${rupiah(darurat.target)}`;
document.getElementById("darurat-bar").style.width = persen(darurat.terkumpul / darurat.target);

// Dua target lain sebagai cuplikan.
document.getElementById("mini-target").innerHTML = TARGET.slice(1, 3).map((t) =>
  `<div>${t.nama}: <b>${persen(t.terkumpul / t.target)}</b> · ${rupiahSingkat(t.terkumpul)}</div>`).join("");
