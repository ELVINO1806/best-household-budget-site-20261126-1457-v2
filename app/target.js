// Halaman Target: empat kartu target dengan bar kemajuan dari data,
// plus kalkulator 50/30/20 yang menghitung langsung dari angka yang diketik.

import { TARGET, AKTUAL } from "./data-keluarga.js";
import { rupiah, persen } from "./format-rupiah.js";

const WARNA_BAR = ["", "biru", "kuning", "koral"];

document.getElementById("target-grid").innerHTML = TARGET.map((t, i) => {
  const p = t.terkumpul / t.target;
  return `<div class="target-kartu"><h3>${t.nama}</h3>
    <div class="nilai">${rupiah(t.terkumpul)}</div>
    <div class="rel"><div class="isi ${WARNA_BAR[i]}" style="width:${persen(p)}"></div></div>
    <div class="sisa">${persen(p)} dari ${rupiah(t.target)} · kurang ${rupiah(t.target - t.terkumpul)}</div>
    <div class="sisa">Setor ${t.setor} · tuntas ${t.tuntas}</div></div>`;
}).join("");

// Kalkulator 50/30/20: ketik pemasukan, tiga jatah langsung terhitung.
const input = document.getElementById("kalk-pemasukan");

function hitung() {
  const pemasukan = Number(input.value) || 0;
  const butuh = Math.round(pemasukan * 0.5);
  const ingin = Math.round(pemasukan * 0.3);
  const tabung = Math.round(pemasukan * 0.2);
  document.getElementById("kalk-butuh").textContent = rupiah(butuh);
  document.getElementById("kalk-ingin").textContent = rupiah(ingin);
  document.getElementById("kalk-tabung").textContent = rupiah(tabung);
  const banding = (aktual, jatah) => {
    const selisih = jatah - aktual;
    if (selisih === 0) return `Wijaya pakai ${rupiah(aktual)} — tepat sesuai jatah`;
    return selisih > 0
      ? `Wijaya pakai ${rupiah(aktual)} — hemat ${rupiah(selisih)}`
      : `Wijaya pakai ${rupiah(aktual)} — lewat ${rupiah(-selisih)}`;
  };
  document.getElementById("kalk-butuh-banding").textContent = banding(AKTUAL.kebutuhan, butuh);
  document.getElementById("kalk-ingin-banding").textContent = banding(AKTUAL.keinginan, ingin);
  document.getElementById("kalk-tabung-banding").textContent = banding(AKTUAL.tabungan, tabung);
}

input.addEventListener("input", hitung);
document.getElementById("form-kalkulator").addEventListener("submit", (e) => {
  e.preventDefault();
  hitung();
});
hitung();
