// Halaman Transaksi: 10 transaksi terakhir November 2026,
// saringan per kategori dan formulir catat transaksi baru
// yang menambah baris dan memperbarui total masuk/keluar.

import { TRANSAKSI } from "./data-keluarga.js";
import { rupiah } from "./format-rupiah.js";

const daftar = TRANSAKSI.map((t) => ({ ...t }));
const tbody = document.getElementById("tabel-transaksi");
const saring = document.getElementById("saring-kategori");

function tampilkan(daftarTampil) {
  const tampil = daftarTampil ?? daftar;
  tbody.innerHTML = tampil.map((t) =>
    `<tr><td>${t.tanggal}</td><td class="tebal">${t.nama}</td><td>${t.kategori}</td>
     <td class="angka ${t.jumlah >= 0 ? "naik" : "turun"}">${t.jumlah >= 0 ? "+" : "−"}${rupiah(Math.abs(t.jumlah))}</td></tr>`).join("");
  const masuk = tampil.filter((t) => t.jumlah > 0).reduce((s, t) => s + t.jumlah, 0);
  const keluar = tampil.filter((t) => t.jumlah < 0).reduce((s, t) => s - t.jumlah, 0);
  document.getElementById("hitung-tampil").textContent =
    `${tampil.length} transaksi · masuk ${rupiah(masuk)} · keluar ${rupiah(keluar)}`;
}

saring.addEventListener("change", () => {
  const pilih = saring.value;
  tampilkan(pilih === "Semua" ? daftar : daftar.filter((t) => t.kategori === pilih));
});

// Catat transaksi keluar baru di tanggal 27 Nov, paling atas, total berubah.
document.getElementById("form-transaksi").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("trx-nama").value.trim();
  const kategori = document.getElementById("trx-kategori").value;
  const jumlah = Number(document.getElementById("trx-jumlah").value);
  const pesan = document.getElementById("pesan-transaksi");
  if (!nama || !(jumlah > 0)) {
    pesan.textContent = "Isi nama dan jumlah di atas Rp0.";
    return;
  }
  daftar.unshift({ tanggal: "27 Nov", nama, kategori, jumlah: -jumlah });
  saring.value = "Semua";
  tampilkan(daftar);
  pesan.textContent = `${nama} ${rupiah(jumlah)} dicatat sebagai ${kategori}.`;
});

tampilkan(daftar);
