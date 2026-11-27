// Format angka rupiah untuk seluruh situs: satu tempat, satu gaya tulis.

// 12500000 -> "Rp12.500.000"
export function rupiah(n) {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// 12500000 -> "Rp12,5 jt" ; 486000 -> "Rp486 rb"
export function rupiahSingkat(n) {
  if (Math.abs(n) >= 1000000) {
    const jt = n / 1000000;
    return "Rp" + (Number.isInteger(jt) ? jt : jt.toFixed(2).replace(/0$/, "").replace(/\.$/, "").replace(".", ",")) + " jt";
  }
  return "Rp" + Math.round(n / 1000) + " rb";
}

// 0.498 -> "50%"
export function persen(x) {
  return Math.round(x * 100) + "%";
}
