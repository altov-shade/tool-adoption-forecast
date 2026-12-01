(function () {
  var S = window.AdoptionSim, C = S.CONFIG;
  var results = { baseline: S.simulate('baseline'), improved: S.simulate('improved') };
  var scenario = /[?&]scenario=improved\b/.test(location.search) ? 'improved' : 'baseline';
  var $ = function (id) { return document.getElementById(id); };
  var NS = 'http://www.w3.org/2000/svg';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pct = function (p) { return p < 0.005 ? '<1%' : Math.round(p * 100) + '%'; };
  var r0 = function (x) { return Math.round(x); };
  var retPct = function (res) { return Math.round(res.retention * 100) + '%'; };

  var css = getComputedStyle(document.documentElement), tok = function (n, d) { return (css.getPropertyValue(n) || '').trim() || d; };
  var COLORS = { ink: tok('--ink', '#2A2E33'), steel: tok('--steel', '#4F6D8A'), tint: tok('--steel-tint', '#BCCAD8'), goal: tok('--bronze', '#B08A57'), grid: tok('--gridline', '#E3E4DE'), ghost: tok('--ghost', '#6B7480') };

  // Stable y-axis across scenarios so the change is visible.
  var peak = Math.max(C.goal, results.baseline.weeks[1].p90, results.improved.weeks[1].p90);
  var Y_MIN = 40, Y_MAX = Math.ceil((peak + 6) / 20) * 20;

  function series(res) {
    var actual = C.history.map(function (h) { return { week: h.week, actual: h.active }; });
    var proj = [{ week: 2, p10: C.activeNow, p50: C.activeNow, p90: C.activeNow }].concat(res.weeks);
    return { actual: actual, proj: proj };
  }

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function verdict(p) {
    if (p < 0.10) return 'Unlikely to reach the week-four goal';
    if (p < 0.40) return 'At risk of missing the week-four goal';
    if (p < 0.60) return 'A toss-up for the week-four goal';
    return 'On track for the week-four goal';
  }

  // Figures roll to their new value rather than swapping.
  var numTimers = {};
  function rollNumber(node, to, suffix) {
    suffix = suffix || '';
    var from = parseFloat(node.getAttribute('data-v'));
    node.setAttribute('data-v', to);
    if (reduceMotion || isNaN(from) || from === to) { node.textContent = to + suffix; return; }
    cancelAnimationFrame(numTimers[node.id]);
    var t0 = performance.now(), dur = 520;
    (function step(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      node.textContent = Math.round(from + (to - from) * e) + suffix;
      if (k < 1) numTimers[node.id] = requestAnimationFrame(step);
    })(t0);
  }
  function setProb(node, p) {
    if (p < 0.005) { node.setAttribute('data-v', 0); node.textContent = '<1%'; return; }
    rollNumber(node, Math.round(p * 100), '%');
  }

  function drawChart() {
    var host = $('chart'), W = Math.max(280, host.clientWidth), small = W < 560;
    var H = small ? 300 : Math.round(Math.max(340, Math.min(460, W * 0.5)));
    var m = { t: 28, r: small ? 12 : 24, b: 40, l: small ? 36 : 44 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var x = function (w) { return m.l + (w - 1) / 3 * iw; };
    var y = function (v) { return m.t + (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * ih; };

    host.innerHTML = '';
    var res = results[scenario], wk4 = res.weeks[1];
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img',
      'aria-label': 'Weekly active users. Actual: week 1, 62; week 2, 80. Projected median: week 3, ' + r0(res.weeks[0].p50) +
        '; week 4, ' + r0(wk4.p50) + ' (80% interval ' + r0(wk4.p10) + ' to ' + r0(wk4.p90) + '). Goal: 120.' }, host);

    for (var v = Y_MIN; v <= Y_MAX; v += 20) {
      el('line', { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), stroke: COLORS.grid, 'stroke-width': 1 }, svg);
      el('text', { x: m.l - 10, y: y(v) + 5, 'text-anchor': 'end' }, svg).textContent = v;
    }
    for (var w = 1; w <= 4; w++) {
      el('text', { x: x(w), y: H - 12, 'text-anchor': w === 1 ? 'start' : (w === 4 ? 'end' : 'middle'), class: w === 2 ? 't-ink' : '' }, svg)
        .textContent = (small ? 'Wk ' : 'Week ') + w;
    }

    // Today divider
    el('line', { x1: x(2), x2: x(2), y1: m.t - 8, y2: m.t + ih, stroke: COLORS.ink, 'stroke-width': 1, 'stroke-dasharray': '2 4' }, svg);
    el('text', { x: x(2) + 8, y: m.t - 10, class: 't-today' }, svg).textContent = 'Today';

    // Goal
    el('line', { x1: m.l, x2: W - m.r, y1: y(C.goal), y2: y(C.goal), stroke: COLORS.goal, 'stroke-width': 3 }, svg);
    el('text', { x: m.l + 8, y: y(C.goal) - 10, class: 't-goal' }, svg).textContent = 'Goal 120';

    var cur = series(res);
    var up = cur.proj.map(function (p) { return x(p.week) + ',' + y(p.p90); });
    var dn = cur.proj.slice().reverse().map(function (p) { return x(p.week) + ',' + y(p.p10); });
    el('polygon', { points: up.concat(dn).join(' '), fill: COLORS.tint, opacity: 0.55 }, svg);

    if (scenario === 'improved') {
      var g = series(results.baseline).proj, gl = g[g.length - 1];
      el('polyline', { points: g.map(function (p) { return x(p.week) + ',' + y(p.p50); }).join(' '), fill: 'none',
        stroke: COLORS.ghost, 'stroke-width': 2, 'stroke-dasharray': '4 5' }, svg);
      el('circle', { cx: x(4), cy: y(gl.p50), r: 4, fill: COLORS.ghost }, svg);
      el('text', { x: x(4) - 10, y: y(gl.p50) + 22, 'text-anchor': 'end' }, svg).textContent = 'Baseline ' + r0(gl.p50);
    }

    el('polyline', { points: cur.proj.map(function (p) { return x(p.week) + ',' + y(p.p50); }).join(' '), fill: 'none',
      stroke: COLORS.steel, 'stroke-width': 3, 'stroke-dasharray': '9 6' }, svg);
    el('polyline', { points: cur.actual.map(function (p) { return x(p.week) + ',' + y(p.actual); }).join(' '), fill: 'none',
      stroke: COLORS.ink, 'stroke-width': 3.5 }, svg);

    cur.actual.forEach(function (p) {
      el('rect', { x: x(p.week) - 6, y: y(p.actual) - 6, width: 12, height: 12, fill: COLORS.ink, stroke: '#fff', 'stroke-width': 2 }, svg);
    });
    cur.proj.slice(1).forEach(function (p) {
      el('rect', { x: x(p.week) - 6, y: y(p.p50) - 6, width: 12, height: 12, fill: '#fff', stroke: COLORS.steel, 'stroke-width': 3 }, svg);
    });

    var ly = y(wk4.p90) - 12;
    if (ly > y(C.goal) - 6 && ly < y(C.goal) + 20) ly = y(C.goal) + 22;
    el('text', { x: x(4), y: ly, 'text-anchor': 'end', class: 't-steel' }, svg)
      .textContent = small ? r0(wk4.p50) + ' (' + r0(wk4.p10) + '–' + r0(wk4.p90) + ')' : r0(wk4.p50) + ' projected · range ' + r0(wk4.p10) + '–' + r0(wk4.p90);
    el('text', { x: x(2) - 12, y: y(C.activeNow) - 14, 'text-anchor': 'end', class: 't-ink' }, svg).textContent = 'Actual ' + C.activeNow;

    // Hover / touch readout
    var guide = el('line', { y1: m.t, y2: m.t + ih, stroke: COLORS.ink, 'stroke-width': 1, opacity: 0 }, svg);
    var hit = el('rect', { x: m.l - 12, y: m.t - 10, width: iw + 24, height: ih + 10, fill: 'transparent' }, svg);
    var tip = $('tip');
    function show(ev) {
      var rect = svg.getBoundingClientRect();
      var px = (ev.clientX - rect.left) * (W / rect.width);
      var wk = Math.min(4, Math.max(1, Math.round(1 + (px - m.l) / iw * 3)));
      guide.setAttribute('x1', x(wk)); guide.setAttribute('x2', x(wk)); guide.setAttribute('opacity', 0.3);
      var a = cur.actual.filter(function (p) { return p.week === wk; })[0];
      var p = cur.proj.filter(function (q) { return q.week === wk; })[0];
      var html = '<b>Week ' + wk + (wk <= 2 ? ' · actual' : ' · projected') + '</b>';
      if (wk <= 2) html += a.actual + ' weekly active users';
      else {
        html += 'Median ' + r0(p.p50) + ' active<br>80% range ' + r0(p.p10) + '–' + r0(p.p90);
        if (scenario === 'improved') html += '<br>Baseline ' + r0(results.baseline.weeks[wk - 3].p50);
      }
      tip.innerHTML = html;
      tip.hidden = false;
      var panel = tip.offsetParent.getBoundingClientRect();
      var left = rect.left - panel.left + x(wk) * (rect.width / W) + 14;
      if (left + tip.offsetWidth > panel.width - 8) left -= tip.offsetWidth + 28;
      tip.style.left = Math.max(8, left) + 'px';
      tip.style.top = (rect.top - panel.top + m.t + 8) + 'px';
    }
    function hide() { guide.setAttribute('opacity', 0); tip.hidden = true; }
    hit.addEventListener('pointermove', show);
    hit.addEventListener('pointerdown', show);
    hit.addEventListener('pointerleave', hide);
  }

  // Population grid: 200 squares, recoloured cell by cell.
  var cells = [], cascade = [];
  (function buildGrid() {
    var grid = $('pop-grid');
    for (var i = 0; i < C.employees; i++) {
      var c = document.createElement('i');
      if (i === C.goal - 1) c.className = 'goal';
      grid.appendChild(c); cells.push(c);
    }
  })();
  function drawPopulation(res, animate) {
    var wk4 = res.weeks[1];
    var active = r0(wk4.p50), tried = Math.max(active, r0(wk4.triedP50));
    var lapsed = tried - active, never = C.employees - tried;
    $('pk-active').textContent = active; $('pk-lapsed').textContent = lapsed; $('pk-never').textContent = never;
    $('pop-grid').setAttribute('aria-label', 'Of 200 employees at week four: ' + active + ' active, ' + lapsed + ' tried but not active, ' + never + ' not yet tried. The goal needs 120 active.');
    cascade.forEach(clearTimeout); cascade = [];
    var step = 0;
    cells.forEach(function (c, i) {
      var cls = (i < active ? 'a' : i < tried ? 'l' : '') + (i === C.goal - 1 ? ' goal' : '');
      if (c.className === cls) return;
      if (!animate || reduceMotion) { c.className = cls; return; }
      cascade.push(setTimeout(function () { c.className = cls; }, (step++) * 18));
    });
  }

  function update(animate) {
    var res = results[scenario], base = results.baseline, imp = results.improved;
    var wk4 = res.weeks[1], proj = r0(wk4.p50), gap = C.goal - proj;

    $('verdict').textContent = verdict(res.probability);
    rollNumber($('k-proj'), proj);
    $('k-proj-sub').textContent = '80% interval ' + r0(wk4.p10) + '–' + r0(wk4.p90) + ' · goal 120';
    $('m-fill').style.width = (proj / C.employees * 100) + '%';
    $('m-range').style.left = (wk4.p10 / C.employees * 100) + '%';
    $('m-range').style.width = ((wk4.p90 - wk4.p10) / C.employees * 100) + '%';

    rollNumber($('k-gap'), Math.abs(gap));
    $('k-gap-sub').textContent = gap > 0 ? 'users short of the goal at the median' : 'users ahead of the goal at the median';
    setProb($('k-prob'), res.probability);

    var bGap = C.goal - r0(base.weeks[1].p50), iGap = C.goal - r0(imp.weeks[1].p50);
    if (scenario === 'baseline') {
      $('k-gap-delta').textContent = 'Improved Repeat Use: ' + iGap + ' short';
      $('k-prob-delta').textContent = 'Improved Repeat Use: ' + pct(imp.probability);
    } else {
      $('k-gap-delta').textContent = 'Down from ' + bGap + ' at baseline';
      $('k-prob-delta').textContent = 'Up from ' + pct(base.probability) + ' at baseline';
    }

    $('assump').innerHTML = scenario === 'improved'
      ? 'Weekly retention raised from <b>' + retPct(base) + '</b> to <b>' + retPct(res) + '</b>. Activation and reactivation are unchanged.'
      : 'Weekly retention at <b>' + retPct(res) + '</b>. Activation (30%) and reactivation (18%) held fixed.';
    $('flow-r').textContent = retPct(res);

    var t;
    if (scenario === 'baseline') {
      t = 'At today’s repeat use, about ' + retPct(base) + ' of active people come back each week, so new users are largely offset by drop-off. The median projection is ' + proj + ' active users in week four, ' + gap + ' short of 120, with a ' + pct(base.probability) + ' chance of reaching the goal.';
    } else {
      var bp = r0(base.weeks[1].p50);
      t = 'Raising weekly retention from ' + retPct(base) + ' to ' + retPct(res) + ', and nothing else, lifts the week-four projection from ' + bp + ' to ' + proj + ', cuts the gap from ' + bGap + ' to ' + Math.max(gap, 0) + ', and moves the chance from ' + pct(base.probability) + ' to ' + pct(res.probability) + '. For the rollout: repeat-use support such as habit nudges and in-workflow prompts is the lever to test, but under these assumptions it improves the odds without making the goal likely.';
    }
    $('takeaway').textContent = t;
    $('take-fig').innerHTML = scenario === 'improved'
      ? '<span class="from">' + r0(base.weeks[1].p50) + '</span><svg class="arrow" viewBox="0 0 40 20" aria-hidden="true"><line x1="2" y1="10" x2="34" y2="10" stroke="currentColor" stroke-width="2"/><path d="M30 4 L38 10 L30 16 z" fill="currentColor"/></svg><span class="to">' + proj + '</span><small>week-four active users, baseline to improved</small>'
      : '';

    if (history.replaceState) history.replaceState(null, '', scenario === 'improved' ? '?scenario=improved' + location.hash : location.pathname + location.hash);
    $('btn-baseline').setAttribute('aria-pressed', scenario === 'baseline');
    $('btn-improved').setAttribute('aria-pressed', scenario === 'improved');
    $('leg-base').hidden = scenario !== 'improved';

    drawCompare();
    drawDataTable();
    drawPopulation(res, animate);
    drawChart();
  }

  function drawCompare() {
    var b = results.baseline, i = results.improved, bw = b.weeks[1], iw = i.weeks[1];
    var sign = function (n, unit) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + (unit || ''); };
    var rows = [
      ['Weekly retention', retPct(b), retPct(i), sign(Math.round((i.retention - b.retention) * 100), ' pts')],
      ['Projected active', r0(bw.p50), r0(iw.p50), sign(r0(iw.p50) - r0(bw.p50))],
      ['80% interval', r0(bw.p10) + '–' + r0(bw.p90), r0(iw.p10) + '–' + r0(iw.p90), ''],
      ['Gap to 120', C.goal - r0(bw.p50), C.goal - r0(iw.p50), sign((C.goal - r0(iw.p50)) - (C.goal - r0(bw.p50)))],
      ['Chance of 120+', pct(b.probability), pct(i.probability), sign(Math.round(i.probability * 100) - Math.round(b.probability * 100), ' pts')]
    ];
    var col = scenario === 'baseline' ? 1 : 2;
    $('cmp-table').tBodies[0].innerHTML = rows.map(function (r) {
      return '<tr><th scope="row">' + r[0] + '</th>' + [1, 2, 3].map(function (k) {
        return '<td' + (k === col ? ' class="on"' : '') + '>' + r[k] + '</td>';
      }).join('') + '</tr>';
    }).join('');
    $('cmp-h-base').className = col === 1 ? 'on' : '';
    $('cmp-h-imp').className = col === 2 ? 'on' : '';
  }

  function tableRows() {
    var rows = [];
    C.history.forEach(function (h) { rows.push([h.week, 'Actual', h.active, '', '', h.active, '', '']); });
    [0, 1].forEach(function (k) {
      var b = results.baseline.weeks[k], i = results.improved.weeks[k];
      rows.push([b.week, 'Projected', r0(b.p50), r0(b.p10), r0(b.p90), r0(i.p50), r0(i.p10), r0(i.p90)]);
    });
    return rows;
  }
  function drawDataTable() {
    var head = '<thead><tr><th scope="col">Week</th><th scope="col">Type</th><th scope="col">Baseline median</th><th scope="col">Baseline 80% low</th><th scope="col">Baseline 80% high</th><th scope="col">Improved median</th><th scope="col">Improved 80% low</th><th scope="col">Improved 80% high</th></tr></thead>';
    var body = tableRows().map(function (r) {
      return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td>' + r.slice(2).map(function (v) { return '<td>' + (v === '' ? '–' : v) + '</td>'; }).join('') + '</tr>';
    }).join('');
    $('data-table').innerHTML = head + '<tbody>' + body + '</tbody>';
    var rows = tableRows();
    $('data-mobile').innerHTML = [['Baseline', 2], ['Improved Repeat Use', 5]].map(function (s) {
      return '<h3>' + s[0] + '</h3><table class="data-table"><thead><tr><th scope="col">Week</th><th scope="col">Type</th><th scope="col">Median</th><th scope="col">80% range</th></tr></thead><tbody>' +
        rows.map(function (r) {
          var k = s[1], range = r[k + 1] === '' ? '–' : r[k + 1] + '–' + r[k + 2];
          return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[k] + '</td><td>' + range + '</td></tr>';
        }).join('') + '</tbody></table>';
    }).join('');
  }

  $('btn-csv').addEventListener('click', function () {
    var lines = ['# Simulated data (fictional). Seed ' + C.seed + ', ' + C.runs + ' runs.',
      'week,type,baseline_median,baseline_p10,baseline_p90,improved_median,improved_p10,improved_p90'];
    tableRows().forEach(function (r) { lines.push(r.join(',')); });
    lines.push('', 'scenario,weekly_retention,week4_median,chance_of_120');
    ['baseline', 'improved'].forEach(function (k) {
      var res = results[k];
      lines.push([k, res.retention, r0(res.weeks[1].p50), res.probability].join(','));
    });
    var blob = new Blob([lines.join('\n') + '\n'], { type: 'text/csv' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'tool-adoption-forecast-simulated.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  $('btn-print').addEventListener('click', function () { window.print(); });

  $('btn-baseline').addEventListener('click', function () { if (scenario !== 'baseline') { scenario = 'baseline'; update(true); } });
  $('btn-improved').addEventListener('click', function () { if (scenario !== 'improved') { scenario = 'improved'; update(true); } });

  // Section nav reflects where the reader is.
  var links = [].slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.setAttribute('aria-current', l.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'); });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    ['forecast', 'compare', 'method', 'data'].forEach(function (id) { io.observe($(id)); });
  }

  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(drawChart, 80); });
  update(false);
})();
