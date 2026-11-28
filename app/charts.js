// HomeBudget charts: plain canvas, no libraries.
// drawDonut renders a spending-by-category ring with a centre total.
// drawBars renders grouped income-vs-spending bars for the monthly trend.
// Both read the canvas size from its attributes and scale for sharpness
// on high-density screens, then draw in device pixels.

export function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

export function drawDonut(canvas, slices, centreLabel, centreValue) {
  const { ctx, width, height } = setupCanvas(canvas);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 8;
  const inner = outer * 0.62;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = total > 0 ? (slice.value / total) * Math.PI * 2 : 0;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#0f172a";
  ctx.font = "700 22px system-ui, -apple-system, 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(centreValue, cx, cy - 10);
  ctx.fillStyle = "#64748b";
  ctx.font = "13px system-ui, -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText(centreLabel, cx, cy + 12);
}

export function drawBars(canvas, months) {
  const { ctx, width, height } = setupCanvas(canvas);
  const padLeft = 44;
  const padRight = 12;
  const padTop = 14;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent)), 1);
  const nice = Math.ceil(max / 1000) * 1000;
  ctx.font = "12px system-ui, -apple-system, 'Segoe UI', sans-serif";
  ctx.fillStyle = "#64748b";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let step = 0; step <= 4; step++) {
    const value = (nice / 4) * step;
    const y = padTop + plotH - (value / nice) * plotH;
    ctx.strokeStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    ctx.fillText("$" + (value / 1000).toFixed(0) + "k", padLeft - 6, y);
  }
  const groupW = plotW / months.length;
  const barW = Math.min(22, (groupW - 16) / 2);
  months.forEach((month, i) => {
    const gx = padLeft + i * groupW + groupW / 2;
    const incomeH = (month.income / nice) * plotH;
    const spentH = (month.spent / nice) * plotH;
    ctx.fillStyle = "#1a7f4b";
    ctx.fillRect(gx - barW - 2, padTop + plotH - incomeH, barW, incomeH);
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(gx + 2, padTop + plotH - spentH, barW, spentH);
    ctx.fillStyle = "#334155";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(month.label, gx, padTop + plotH + 8);
  });
}
