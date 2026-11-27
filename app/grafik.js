// Pembangun grafik SVG dari data — tanpa pustaka, tanpa gambar luar.
// Donat, batang, garis, dan batang berkelompok digambar dari angka yang sama
// dengan yang tertulis di tabel halaman, jadi grafik dan angka selalu cocok.

import { rupiahSingkat } from "./format-rupiah.js";

// Donat alokasi: irisan memakai busur lingkaran (stroke-dasharray).
// el: wadah, irisan: [{nama, jumlah, warna}], tengah: teks tengah donat.
export function donat(el, irisan, tengah) {
  const total = irisan.reduce((s, i) => s + i.jumlah, 0);
  const r = 62, keliling = 2 * Math.PI * r;
  let awal = 0;
  const busur = irisan.map((i) => {
    const bagian = i.jumlah / total;
    const s = `<circle cx="80" cy="80" r="${r}" fill="none" stroke="${i.warna}" stroke-width="26"
      stroke-dasharray="${(bagian * keliling).toFixed(1)} ${keliling.toFixed(1)}"
      stroke-dashoffset="${(-awal * keliling).toFixed(1)}" transform="rotate(-90 80 80)"/>`;
    awal += bagian;
    return s;
  }).join("");
  el.innerHTML = `<svg width="160" height="160" viewBox="0 0 160 160" role="img"
      aria-label="Donat alokasi pemasukan">${busur}
      <text x="80" y="74" text-anchor="middle" font-size="15" font-weight="700" fill="#5b6b76">Total</text>
      <text x="80" y="96" text-anchor="middle" font-size="19" font-weight="800" fill="#0e4a42">${tengah}</text>
    </svg>`;
}

// Grafik batang: nilai di atas batang, label bulan di bawah sumbu.
export function batang(el, data, warna) {
  const W = 330, H = 190, bawah = 24, atas = 22;
  const maks = Math.max(...data.map((d) => d.jumlah));
  const lebar = W / data.length;
  const rects = data.map((d, i) => {
    const tinggi = Math.max(4, ((d.jumlah / maks) * (H - bawah - atas)).toFixed(1));
    const x = (i * lebar + 4).toFixed(1);
    const y = (H - bawah - tinggi).toFixed(1);
    const akhir = i === data.length - 1;
    // Label angka saja dalam jutaan ("8,9") — "Rp8,9 jt" penuh bertabrakan
    // antar batang yang rapat.
    const labelJt = (d.jumlah / 1000000).toFixed(1).replace(".", ",");
    return `<rect x="${x}" y="${y}" width="${(lebar - 8).toFixed(1)}" height="${tinggi}"
        fill="${akhir ? "#e9a13b" : warna}" rx="2"/>
      <text x="${(i * lebar + lebar / 2).toFixed(1)}" y="${(H - bawah - tinggi - 5).toFixed(1)}"
        text-anchor="middle" font-size="13" font-weight="700" fill="#22303c">${labelJt}</text>
      <text x="${(i * lebar + lebar / 2).toFixed(1)}" y="${H - 7}"
        text-anchor="middle" font-size="12" fill="#5b6b76">${d.bulan}</text>`;
  }).join("");
  el.innerHTML = `<svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet"
      role="img" aria-label="Grafik batang pengeluaran bulanan">${rects}</svg>`;
}

// Grafik garis: titik tiap bulan, nilai hanya di ujung agar tetap terbaca.
export function garis(el, data, warna) {
  const W = 300, H = 190, bawah = 24, atas = 24, kiri = 8, kanan = 8;
  const nilai = data.map((d) => d.jumlah);
  const maks = Math.max(...nilai), min = Math.min(...nilai);
  const rentang = maks - min || 1;
  const titik = data.map((d, i) => {
    const x = kiri + (i * (W - kiri - kanan)) / (data.length - 1);
    const y = atas + ((maks - d.jumlah) / rentang) * (H - bawah - atas);
    return [x, y];
  });
  const poly = titik.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
  const dots = titik.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5"
      fill="${i === titik.length - 1 ? "#e9a13b" : warna}"/>`).join("");
  const pertama = titik[0], terakhir = titik[titik.length - 1];
  el.innerHTML = `<svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet"
      role="img" aria-label="Grafik garis tabungan bulanan">
      <polyline points="${poly}" fill="none" stroke="${warna}" stroke-width="3" stroke-linejoin="round"/>
      ${dots}
      <text x="${pertama[0].toFixed(1)}" y="${(pertama[1] - 9).toFixed(1)}" font-size="13" font-weight="700" fill="#22303c">${rupiahSingkat(data[0].jumlah)}</text>
      <text x="${terakhir[0].toFixed(1)}" y="${(terakhir[1] - 9).toFixed(1)}" text-anchor="end" font-size="14" font-weight="800" fill="#b4442a">${rupiahSingkat(data[data.length - 1].jumlah)}</text>
      <text x="8" y="${H - 7}" font-size="12" fill="#5b6b76">Jan</text>
      <text x="${W - 8}" y="${H - 7}" text-anchor="end" font-size="12" fill="#5b6b76">Nov</text>
    </svg>`;
}

// Batang berkelompok Oktober vs November, satu pasang per kategori.
export function batangKelompok(el, data) {
  const W = 640, H = 250, bawah = 26, atas = 24;
  const maks = Math.max(...data.flatMap((d) => [d.okt, d.nov]));
  const grup = W / data.length;
  const rects = data.map((d, i) => {
    const x0 = i * grup + 10;
    const bw = (grup - 20) / 2 - 2;
    const hOkt = (d.okt / maks) * (H - bawah - atas);
    const hNov = (d.nov / maks) * (H - bawah - atas);
    const hemat = d.okt - d.nov;
    return `<rect x="${x0.toFixed(1)}" y="${(H - bawah - hOkt).toFixed(1)}" width="${bw.toFixed(1)}" height="${hOkt.toFixed(1)}" fill="#9db3ad" rx="2"/>
      <rect x="${(x0 + bw + 4).toFixed(1)}" y="${(H - bawah - hNov).toFixed(1)}" width="${bw.toFixed(1)}" height="${hNov.toFixed(1)}" fill="#0e6b5c" rx="2"/>
      <text x="${(x0 + grup / 2 - 10).toFixed(1)}" y="${(H - bawah - Math.max(hOkt, hNov) - 6).toFixed(1)}"
        text-anchor="middle" font-size="13" font-weight="800" fill="#27632f">−${rupiahSingkat(hemat)}</text>
      <text x="${(x0 + grup / 2 - 10).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#5b6b76">${d.nama.split(" ")[0]}</text>`;
  }).join("");
  el.innerHTML = `<svg width="100%" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet"
      role="img" aria-label="Perbandingan Oktober dan November per kategori">${rects}</svg>`;
}

// Kalender sebulan: sel jatuh tempo diberi warna dan nama tagihan.
// 1 November 2026 jatuh pada hari Minggu, jadi kolom pertama adalah Minggu.
export function kalender(el, tahun, bulanIndex, jatuhTempo) {
  const namaHari = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const hariPertama = new Date(tahun, bulanIndex, 1).getDay();
  const jumlahHari = new Date(tahun, bulanIndex + 1, 0).getDate();
  let sel = namaHari.map((h) => `<div class="hari">${h}</div>`).join("");
  for (let i = 0; i < hariPertama; i++) sel += `<div class="sel kosong"></div>`;
  for (let t = 1; t <= jumlahHari; t++) {
    const tag = jatuhTempo.filter((j) => j.jatuh === t);
    const kelas = tag.length ? "sel jatuh" : "sel";
    const isi = tag.map((j) => `<span class="tag">${j.nama}</span>`).join("");
    sel += `<div class="${kelas}"><span class="nomor">${t}</span>${isi}</div>`;
  }
  el.innerHTML = sel;
}
