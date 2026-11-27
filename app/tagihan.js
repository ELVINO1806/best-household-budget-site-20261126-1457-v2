// Halaman Tagihan: tabel 9 tagihan, kalender jatuh tempo November 2026,
// tombol "Tandai lunas" yang benar-benar mengubah status dan total,
// serta formulir tambah tagihan yang masuk ke tabel dan kalender.

import { TAGIHAN } from "./data-keluarga.js";
import { rupiah } from "./format-rupiah.js";
import { kalender } from "./grafik.js";

const daftar = TAGIHAN.map((t) => ({ ...t }));
const tbody = document.getElementById("tabel-tagihan");

function gambarTabel() {
  tbody.innerHTML = daftar.map((t, i) =>
    `<tr><td class="tebal">${t.nama}</td><td class="angka">${t.jatuh} Nov</td>
     <td class="angka">${rupiah(t.jumlah)}</td>
     <td><span class="${t.status === "Lunas" ? "lunas" : "mendatang"}">${t.status}</span></td>
     <td>${t.status === "Lunas" ? "" : `<button class="kecil" data-i="${i}">Tandai lunas</button>`}</td></tr>`).join("")
    + `<tr class="total"><td>Total ${daftar.length} tagihan</td><td></td>
     <td class="angka">${rupiah(daftar.reduce((s, t) => s + t.jumlah, 0))}</td>
     <td colspan="2">${daftar.filter((t) => t.status === "Lunas").length} lunas · ${daftar.filter((t) => t.status !== "Lunas").length} menunggu</td></tr>`;
  kalender(document.getElementById("kalender"), 2026, 10, daftar);
}

gambarTabel();

// Klik "Tandai lunas": status berubah, kalender tetap menandai tanggalnya.
tbody.addEventListener("click", (e) => {
  const tombol = e.target.closest("button[data-i]");
  if (!tombol) return;
  daftar[Number(tombol.dataset.i)].status = "Lunas";
  gambarTabel();
  document.getElementById("pesan-tagihan").textContent = "Ditandai lunas. Total menunggu ikut berkurang.";
});

// Tambah tagihan: masuk tabel + kalender, tanggal di luar 1–30 ditolak.
document.getElementById("form-tagihan").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("tagihan-nama").value.trim();
  const jumlah = Number(document.getElementById("tagihan-jumlah").value);
  const tanggal = Number(document.getElementById("tagihan-tanggal").value);
  const pesan = document.getElementById("pesan-tagihan");
  if (!nama || !(jumlah > 0) || !(tanggal >= 1 && tanggal <= 30)) {
    pesan.textContent = "Isi nama, jumlah di atas Rp0, dan tanggal 1–30.";
    return;
  }
  daftar.push({ nama, jumlah, jatuh: tanggal, status: "Mendatang" });
  daftar.sort((a, b) => a.jatuh - b.jatuh);
  gambarTabel();
  pesan.textContent = `${nama} ${rupiah(jumlah)} ditambahkan, jatuh tempo ${tanggal} Nov.`;
});
