// Hearth Ledger — hand-rolled SVG charts. No libraries, no network.
// Every chart is built from plain numbers with string templates.
window.HearthCharts = (function () {
  'use strict';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Donut chart: spending by category. Returns SVG markup.
  // parts: [{ label, value, color }]
  function donut(parts, size) {
    size = size || 220;
    var total = parts.reduce(function (a, p) { return a + p.value; }, 0);
    var cx = size / 2, cy = size / 2, r = size / 2 - 14, hole = r - 30;
    var start = -Math.PI / 2;
    var paths = [];
    parts.forEach(function (p) {
      var frac = p.value / total;
      var end = start + frac * Math.PI * 2;
      var large = (end - start) > Math.PI ? 1 : 0;
      var x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
      var x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
      var ix2 = cx + hole * Math.cos(end), iy2 = cy + hole * Math.sin(end);
      var ix1 = cx + hole * Math.cos(start), iy1 = cy + hole * Math.sin(start);
      paths.push('<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
        ' L ' + ix2.toFixed(1) + ' ' + iy2.toFixed(1) +
        ' A ' + hole + ' ' + hole + ' 0 ' + large + ' 0 ' + ix1.toFixed(1) + ' ' + iy1.toFixed(1) +
        ' Z" fill="' + p.color + '"><title>' + esc(p.label) + ': $' +
        p.value.toLocaleString('en-US') + '</title></path>');
      start = end;
    });
    return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size +
      '" role="img" aria-label="Spending by category donut chart">' + paths.join('') +
      '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="donut-total">$' +
      total.toLocaleString('en-US') + '</text>' +
      '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" class="donut-label">spent in Nov</text></svg>';
  }

  // Grouped bar chart: income vs spending for six months.
  // months: [{ month, income, spent }]
  function monthlyBars(months) {
    var w = 560, h = 240, padL = 44, padB = 28, padT = 12;
    var max = 0;
    months.forEach(function (m) { max = Math.max(max, m.income, m.spent); });
    max = Math.ceil(max / 1000) * 1000;
    var plotW = w - padL - 10, plotH = h - padT - padB;
    var groupW = plotW / months.length;
    var barW = Math.min(26, (groupW - 18) / 2);
    var out = ['<svg viewBox="0 0 ' + w + ' ' + h + '" class="chart-svg" role="img" aria-label="Income versus spending, June to November 2026">'];
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var y = padT + plotH * (1 - f);
      out.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - 10) + '" y2="' + y.toFixed(1) + '" class="grid-line"/>');
      out.push('<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" class="axis-label">$' + (max * f / 1000).toFixed(0) + 'k</text>');
    });
    months.forEach(function (m, i) {
      var gx = padL + i * groupW + (groupW - barW * 2 - 6) / 2;
      var ih = (m.income / max) * plotH, sh = (m.spent / max) * plotH;
      out.push('<rect x="' + gx.toFixed(1) + '" y="' + (padT + plotH - ih).toFixed(1) + '" width="' + barW + '" height="' + ih.toFixed(1) + '" rx="3" fill="#2f5d46"><title>' + esc(m.month) + ' income $' + m.income.toLocaleString('en-US') + '</title></rect>');
      out.push('<rect x="' + (gx + barW + 6).toFixed(1) + '" y="' + (padT + plotH - sh).toFixed(1) + '" width="' + barW + '" height="' + sh.toFixed(1) + '" rx="3" fill="#c96f4a"><title>' + esc(m.month) + ' spent $' + m.spent.toLocaleString('en-US') + '</title></rect>');
      out.push('<text x="' + (padL + i * groupW + groupW / 2).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" class="axis-label">' + esc(m.month.replace(' 2026', '')) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  // Single-series vertical bars, e.g. weekly spending.
  function simpleBars(items, color) {
    var w = 560, h = 200, padL = 44, padB = 28, padT = 22;
    var max = 0;
    items.forEach(function (it) { max = Math.max(max, it.amount); });
    max = Math.ceil(max / 500) * 500;
    var plotW = w - padL - 10, plotH = h - padT - padB;
    var slot = plotW / items.length;
    var barW = Math.min(64, slot * 0.55);
    var out = ['<svg viewBox="0 0 ' + w + ' ' + h + '" class="chart-svg" role="img" aria-label="Weekly spending bar chart">'];
    [0.5, 1].forEach(function (f) {
      var y = padT + plotH * (1 - f);
      out.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - 10) + '" y2="' + y.toFixed(1) + '" class="grid-line"/>');
      out.push('<text x="' + (padL - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" class="axis-label">$' + (max * f).toLocaleString('en-US') + '</text>');
    });
    items.forEach(function (it, i) {
      var bh = (it.amount / max) * plotH;
      var x = padL + i * slot + (slot - barW) / 2;
      out.push('<rect x="' + x.toFixed(1) + '" y="' + (padT + plotH - bh).toFixed(1) + '" width="' + barW + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + color + '"><title>' + esc(it.label) + ': $' + it.amount.toLocaleString('en-US') + '</title></rect>');
      out.push('<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (padT + plotH - bh - 6).toFixed(1) + '" text-anchor="middle" class="bar-value">$' + it.amount.toLocaleString('en-US') + '</text>');
      out.push('<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" class="axis-label">' + esc(it.label) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  // Horizontal progress bar. pct is 0..100 (may exceed 100 when over budget).
  function progressBar(pct, color) {
    var clamped = Math.max(0, Math.min(100, pct));
    var cls = pct >= 100 ? 'bar-fill over' : (pct >= 90 ? 'bar-fill hot' : 'bar-fill');
    return '<div class="bar-track" role="progressbar" aria-valuenow="' + Math.round(pct) +
      '" aria-valuemin="0" aria-valuemax="100"><div class="' + cls + '" style="width:' +
      clamped + '%;' + (color ? 'background:' + color + ';' : '') + '"></div></div>';
  }

  return { donut: donut, monthlyBars: monthlyBars, simpleBars: simpleBars, progressBar: progressBar, esc: esc };
})();
