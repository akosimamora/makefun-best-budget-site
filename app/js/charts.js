// Diagram yang digambar tangan dengan canvas — tanpa pustaka luar.
// Donat untuk pembagian belanja, batang untuk perbandingan, dan garis
// pertumbuhan untuk proyeksi tabungan.

/** Donat: entries = [{ label, value, color }]. Mengembalikan total. */
export function drawDonut(canvas, entries) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const cx = size / 2;
  const cy = size / 2;
  const outer = size / 2 - 6;
  const inner = outer * 0.58;
  const total = entries.reduce((s, e) => s + Math.max(0, e.value), 0);
  ctx.clearRect(0, 0, size, size);
  if (total <= 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, outer, 0, Math.PI * 2);
    ctx.fillStyle = '#eee7d3';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = '#fffdf7';
    ctx.fill();
    return 0;
  }
  let angle = -Math.PI / 2;
  for (const e of entries) {
    const share = Math.max(0, e.value) / total;
    if (share <= 0) continue;
    const end = angle + share * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, end);
    ctx.closePath();
    ctx.fillStyle = e.color;
    ctx.fill();
    angle = end;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf7';
  ctx.fill();
  return total;
}

/** Batang horizontal per kategori: entries = [{ label, value, color, max }]. */
export function drawBars(canvas, entries) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const rowH = 34;
  const labelW = 132;
  const valueW = 96;
  ctx.clearRect(0, 0, W, H);
  ctx.font = '13px "Segoe UI", system-ui, sans-serif';
  const max = Math.max(1, ...entries.map((e) => e.value));
  entries.forEach((e, i) => {
    const y = i * rowH + 8;
    ctx.fillStyle = '#221d15';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(e.label.length > 18 ? e.label.slice(0, 17) + '…' : e.label, 4, y + 9);
    const trackX = labelW;
    const trackW = W - labelW - valueW - 8;
    ctx.fillStyle = '#eee7d3';
    ctx.beginPath();
    ctx.roundRect(trackX, y, trackW, 16, 8);
    ctx.fill();
    const fillW = Math.max(e.value > 0 ? 4 : 0, (e.value / max) * trackW);
    ctx.fillStyle = e.color;
    ctx.beginPath();
    ctx.roundRect(trackX, y, fillW, 16, 8);
    ctx.fill();
    ctx.fillStyle = '#5d564a';
    ctx.textAlign = 'right';
    ctx.fillText(shortRupiah(e.value), W - 4, y + 9);
  });
  return entries.length;
}

/** Garis pertumbuhan saldo: points = [saldo bulan 0..n]. */
export function drawGrowth(canvas, points) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const padL = 8;
  const padR = 8;
  const padT = 14;
  const padB = 22;
  ctx.clearRect(0, 0, W, H);
  if (points.length < 2) return;
  const max = Math.max(...points);
  const min = 0;
  const x = (i) => padL + (i / (points.length - 1)) * (W - padL - padR);
  const y = (v) => padT + (1 - (v - min) / Math.max(1, max - min)) * (H - padT - padB);
  // area di bawah garis
  ctx.beginPath();
  ctx.moveTo(x(0), y(points[0]));
  points.forEach((v, i) => ctx.lineTo(x(i), y(v)));
  ctx.lineTo(x(points.length - 1), y(0));
  ctx.lineTo(x(0), y(0));
  ctx.closePath();
  ctx.fillStyle = 'rgba(21, 128, 61, 0.12)';
  ctx.fill();
  // garis
  ctx.beginPath();
  ctx.moveTo(x(0), y(points[0]));
  points.forEach((v, i) => ctx.lineTo(x(i), y(v)));
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  // titik akhir
  ctx.beginPath();
  ctx.arc(x(points.length - 1), y(points[points.length - 1]), 5, 0, Math.PI * 2);
  ctx.fillStyle = '#14532d';
  ctx.fill();
  // label ujung
  ctx.font = '12px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#5d564a';
  ctx.textAlign = 'left';
  ctx.fillText('Mulai: ' + shortRupiah(points[0]), padL, H - 6);
  ctx.textAlign = 'right';
  ctx.fillText('Akhir: ' + shortRupiah(points[points.length - 1]), W - padR, H - 6);
}

/** Rp 5.396.761 -> "Rp 5,4 jt" untuk label diagram. */
export function shortRupiah(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + Math.round(n);
}
