/* Bản đồ hệ thống chi nhánh (trang chủ): 34 tỉnh/thành nổi khối, rê chuột tỉnh nhô lên, bấm tỉnh
   phóng to + lọc danh sách bên phải. Dữ liệu ranh giới: assets/js/nds-vn34.js (window.NDS_VN34).
   Chi nhánh đọc từ thẻ .br-card do ô nhập sinh ra (data-prov, data-geo); thẻ đầu = chi nhánh của web.
   Không có JS: bản đồ, nút lọc ẩn, danh sách vẫn hiện đủ. Port từ demo 2 đã duyệt 25/11/2026. */
(function () {
  'use strict';
  var net = document.querySelector('.nds [data-bm]');
  if (!net || !window.NDS_VN34) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var grid = $('#br-grid', net), listBox = $('.bm-list', net), listIn = grid;
  if (!grid) return;
  var cards = $$('.br-card', grid);
  function nameOf(c) { return (($('.br-name', c) || {}).textContent || '').trim(); }
  function codeOfCard(c) { return c.getAttribute('data-prov') || ''; }
  // [tên, mã tỉnh, vĩ độ, kinh độ, là chi nhánh của web?]
  var BR = cards.map(function (c, i) {
    var g = (c.getAttribute('data-geo') || '').split(',');
    return [nameOf(c), codeOfCard(c), g.length === 2 ? +g[0] : null, g.length === 2 ? +g[1] : null, i === 0 ? 1 : 0];
  });
  function regionOf(code) {
    if (!code) return '';
    var n = parseInt(code, 10);
    if (n === 79) return 'hcm';
    if (n >= 27) return 'nam';
    if (n >= 16) return 'trung';
    return 'bac';
  }
  var RNAME = { all: 'Tất cả', hcm: 'TP.HCM', nam: 'Miền Nam', trung: 'Miền Trung & Tây Nguyên', bac: 'Miền Bắc' };
  var counts = { all: BR.length, hcm: 0, nam: 0, trung: 0, bac: 0 }, byCode = {};
  BR.forEach(function (b) { var r = regionOf(b[1]); if (r) counts[r]++; if (b[1]) (byCode[b[1]] = byCode[b[1]] || []).push(b[0]); });
  function listHead(title, n) { $('.bm-list-h', net).innerHTML = '<b>' + title + '</b> · <span>' + n + ' chi nhánh &amp; VPĐD</span>'; }
  function showInList(code) {
    var c = cards.filter(function (x) { return codeOfCard(x) === code; })[0];
    if (!c) return;
    listBox.scrollTo({ top: c.offsetTop - listIn.offsetTop - 8, behavior: 'smooth' });
  }
  function fitList() {
    var mw = $('.bm-map', net);
    listBox.style.height = (window.innerWidth > 760 && mw && !mw.hidden) ? mw.offsetHeight + 'px' : '';
  }
  function place() { fitList(); }
  window.addEventListener('resize', fitList);

    function build(V) {
      var wrap = $('.bm-map', net), tip = $('.bm-tip', net);
      function xy(lat, lon) { return [Math.round((lon - V.lon0) * V.kx * 10) / 10, Math.round((V.lat0 - lat) * V.k * 10) / 10]; }
      var pmap = {}; V.provinces.forEach(function (p) { pmap[p.code] = p; });
      var spread = {};
      function posOf(b) {
        if (b[2] !== null) return xy(b[2], b[3]);
        var p = pmap[b[1]]; if (!p) return [-99, -99];
        var n = spread[b[1]] = (spread[b[1]] || 0) + 1, a = n * 2.4;   // golden-angle spiral
        return [Math.round((p.lx + Math.cos(a) * 3 * Math.sqrt(n)) * 10) / 10, Math.round((p.ly + Math.sin(a) * 3 * Math.sqrt(n)) * 10) / 10];
      }
      var POS = BR.map(posOf);
      var pv = V.provinces.map(function (p) {
        var isl = V.islands.filter(function (s) { return s[0] === p.code; }).map(function (s) { return '<circle cx="' + s[1] + '" cy="' + s[2] + '" r="1.5"/>'; }).join('');
        var has = byCode[p.code] ? ' has' : '';
        return '<g class="pv' + has + '" data-c="' + p.code + '"><g class="wall"><path d="' + p.d + '"/>' + isl + '</g><g class="top"><path d="' + p.d + '"/>' + isl + '</g></g>';
      }).join('');
      var base = V.provinces.map(function (p) { return '<path d="' + p.d + '"/>'; }).join('');
      // Archipelago labels at the middle of each island cluster.
      function mid(code) { var s = V.islands.filter(function (i) { return i[0] === code; }); var x = 0, y = 0; s.forEach(function (i) { x += i[1]; y += i[2]; }); return s.length ? [x / s.length, y / s.length] : null; }
      var hs = mid('21'), ts = mid('23');
      var dots = BR.map(function (b, i) { var p = POS[i]; return '<circle class="bdot' + (b[4] ? ' hq' : '') + '" data-i="' + i + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (b[4] ? 4.5 : 3) + '"/>'; }).join('');
      wrap.insertAdjacentHTML('afterbegin', '<svg class="bm-svg" viewBox="-6 -14 ' + (V.w + 12) + ' ' + (V.h + 26) + '" role="img" aria-label="Bản đồ 34 tỉnh/thành và hệ thống chi nhánh Bảo vệ Ngày & Đêm">' +
        '<defs><filter id="bmLiftSh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#001a2b" flood-opacity=".45"/></filter></defs>' +
        '<g class="base">' + base + '</g><g class="pvs">' + pv + '</g>' +
        (hs ? '<text class="isl-lab" x="' + (hs[0] + 10) + '" y="' + (hs[1] - 12) + '">QĐ. Hoàng Sa</text>' : '') +
        (ts ? '<text class="isl-lab" x="' + (ts[0] - 40) + '" y="' + (ts[1] - 50) + '">QĐ. Trường Sa</text>' : '') +
        '<g class="blabs"></g><g class="bdots">' + dots + '</g></svg>');
            var svg = $('.bm-svg', wrap), pvs = $('.pvs', svg);
      /* ---- Zoom vào tỉnh: animate viewBox; chấm, nhãn, độ nổi giữ cỡ trên màn hình. */
      var full = { x: -6, y: -14, w: V.w + 12, h: V.h + 26 }, vb = { x: full.x, y: full.y, w: full.w, h: full.h };
      var zoomCode = null, anim = null, back = $('.bm-back', wrap), blabs = $('.blabs', svg);
      var bdots = $$('.bdot', svg), islandDots = $$('.pv circle', svg);
      function applyVB(v) {
        svg.setAttribute('viewBox', v.x + ' ' + v.y + ' ' + v.w + ' ' + v.h);
        var k = v.w / full.w;                      // 1 = toàn quốc, nhỏ hơn = đang phóng
        svg.style.setProperty('--lift', (9 * k).toFixed(3));
        svg.style.setProperty('--depth', (5 * k).toFixed(3));
        var dk = k < 0.95 ? k * 1.6 : k;           // chấm to hơn một chút khi phóng
        bdots.forEach(function (d) { d.setAttribute('r', ((d.classList.contains('hq') ? 4.5 : 3) * dk).toFixed(3)); });
        islandDots.forEach(function (c) { c.setAttribute('r', (1.5 * Math.max(k, 0.25)).toFixed(3)); });
        $$('text', blabs).forEach(function (tx) { tx.setAttribute('font-size', (11 * k * 1.15).toFixed(3)); });
      }
      function animateTo(to, done) {
        if (anim) cancelAnimationFrame(anim);
        var from = { x: vb.x, y: vb.y, w: vb.w, h: vb.h }, t0 = null, dur = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 650;
        function step(ts) {
          if (t0 === null) t0 = ts;
          var q = Math.min((ts - t0) / dur, 1), e = q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
          ['x', 'y', 'w', 'h'].forEach(function (k) { vb[k] = from[k] + (to[k] - from[k]) * e; });
          applyVB(vb);
          if (q < 1) anim = requestAnimationFrame(step); else { anim = null; if (done) done(); }
        }
        anim = requestAnimationFrame(step);
      }
      function labelsFor(code) {
        blabs.innerHTML = '';
        if (!code) return;
        var NS = 'http://www.w3.org/2000/svg', k = vb.w / full.w, fs = 11 * k * 1.15, h = fs * 2.1;
        var items = [];
        BR.forEach(function (b, i) { if (b[1] === code) { var q = POS[i]; items.push({ b: b, i: i, x: q[0], y: q[1] }); } });
        function add(o, x, y, anchor, line) {
          if (line) {
            var ln = document.createElementNS(NS, 'path');
            ln.setAttribute('d', 'M' + o.x + ' ' + o.y + 'L' + line[0] + ' ' + line[1] + 'H' + x);
            ln.setAttribute('class', 'lead');
            blabs.appendChild(ln);
          }
          var tx = document.createElementNS(NS, 'text');
          tx.setAttribute('x', x); tx.setAttribute('y', y); tx.setAttribute('font-size', fs); tx.setAttribute('text-anchor', anchor);
          tx.textContent = o.b[0];
          tx.addEventListener('mouseenter', function () { highlightCard(o.b[0]); });
          tx.addEventListener('click', function () { focusCard(o.b[0]); });
          blabs.appendChild(tx);
        }
        if (items.length <= 3) {                   // ít chi nhánh: nhãn ngay cạnh chấm
          items.forEach(function (o, j) { add(o, o.x + 11 * k, o.y + fs * 0.35 + (j && Math.abs(o.y - items[j - 1].y) < h ? h : 0), 'start'); });
          return;
        }
        // Nhiều chi nhánh: 2 cột nhãn ở hai mép, đường nối về đúng chấm.
        var cx = items.reduce(function (s, o) { return s + o.x; }, 0) / items.length;
        var left = items.filter(function (o) { return o.x < cx; }), right = items.filter(function (o) { return o.x >= cx; });
        if (!left.length || !right.length) { left = items.slice(0, Math.ceil(items.length / 2)); right = items.slice(left.length); }
        [[left, 'l'], [right, 'r']].forEach(function (col) {
          var list = col[0].sort(function (a, c) { return a.y - c.y; }), side = col[1];
          var X = side === 'l' ? vb.x + 8 * k : vb.x + vb.w - 8 * k, top = vb.y + 34 * k, bottom = vb.y + vb.h - 8 * k;
          var ys = [];
          list.forEach(function (o, j) { var y = Math.max(o.y, top); if (j && y < ys[j - 1] + h) y = ys[j - 1] + h; ys.push(y); });
          var over = ys.length ? ys[ys.length - 1] - bottom : 0;
          if (over > 0) ys = ys.map(function (y) { return Math.max(y - over, top); });
          list.forEach(function (o, j) {
            var y = ys[j], tw = o.b[0].length * fs * 0.58;
            var end = side === 'l' ? X + tw + 4 * k : X - tw - 4 * k;
            add(o, X, y + fs * 0.35, side === 'l' ? 'start' : 'end', [end, y]);
          });
        });
      }
      function zoomTo(code) {
        var g = groups[code];
        if (!g) return;
        var bb = $('.top path', g).getBBox(), pad = 0.22;
        var w = Math.max(bb.width * (1 + pad * 2), 36), h = Math.max(bb.height * (1 + pad * 2), 36);
        var ar = full.w / full.h;                  // giữ tỉ lệ khung
        if (w / h > ar) h = w / ar; else w = h * ar;
        var to = { x: bb.x + bb.width / 2 - w / 2, y: bb.y + bb.height / 2 - h / 2, w: w, h: h };
        if (zoomCode && groups[zoomCode]) groups[zoomCode].classList.remove('is-focus');
        zoomCode = code;
        g.classList.add('is-focus');
        pvs.appendChild(g);
        svg.classList.add('is-zoom');
        back.hidden = false;
        tip.hidden = true;
        blabs.innerHTML = '';
        animateTo(to, function () { labelsFor(code); });
      }
      function unzoom() {
        if (zoomCode && groups[zoomCode]) groups[zoomCode].classList.remove('is-focus');
        zoomCode = null;
        svg.classList.remove('is-zoom');
        back.hidden = true;
        blabs.innerHTML = '';
        animateTo(full);
      }
      back.addEventListener('click', function () { unzoom(); filter('all'); });
      net._unzoom = unzoom;
      function highlightCard(name) { cards.forEach(function (x) { x.classList.toggle('bm-hover', nameOf(x) === name); }); }
      function focusCard(name) {
        var c = cards.filter(function (x) { return nameOf(x) === name; })[0];
        if (!c) return;
        highlightCard(name);
        c.classList.add('bm-flash');
        listBox.scrollTo({ top: c.offsetTop - listIn.offsetTop - 8, behavior: 'smooth' });
        setTimeout(function () { c.classList.remove('bm-flash'); }, 1800);
      }
      var groups = {};
      $$('.pv', svg).forEach(function (g) { groups[g.getAttribute('data-c')] = g; });
      var prov = {};
      V.provinces.forEach(function (p) { prov[p.code] = p; });
      var cur = null;
      function lift(code, fromMap) {
        if (cur === code) return;
        if (cur && groups[cur]) groups[cur].classList.remove('is-up');
        cur = code;
        cards.forEach(function (x) { x.classList.toggle('bm-hover', !!fromMap && codeOfCard(x) === code); });
        if (fromMap) showInList(code);
        var g = groups[code];
        if (!g) { tip.hidden = true; return; }
        pvs.appendChild(g);                       // raised piece drawn above its neighbours
        g.classList.add('is-up');
        var p = prov[code], list = byCode[code] || [];
        tip.innerHTML = '<b>' + p.name + '</b>' + (p.merged && p.merged !== p.name ? '<small>gồm ' + p.merged + '</small>' : '') +
          (list.length ? '<span class="n">' + list.length + ' chi nhánh / VPĐD</span><span class="l">' + list.slice(0, 4).join(' · ') + (list.length > 4 ? ' · …' : '') + '</span>' : '<span class="l">Chưa có văn phòng tại đây</span>');
        var r = wrap.getBoundingClientRect(), vb = svg.viewBox.baseVal, s = r.width / vb.width;
        var x = (p.lx - vb.x) * s, y = (p.ly - vb.y) * s - 34;
        tip.hidden = code === zoomCode;
        tip.style.left = Math.min(Math.max(x, 90), r.width - 90) + 'px';
        tip.style.top = Math.max(y, 40) + 'px';
      }
      function drop() { if (cur && groups[cur]) groups[cur].classList.remove('is-up'); cur = null; tip.hidden = true; cards.forEach(function (x) { x.classList.remove('bm-hover'); }); }
      $$('.pv', svg).forEach(function (g) {
        g.addEventListener('mouseenter', function () { lift(g.getAttribute('data-c'), true); });
        g.addEventListener('click', function () { var c = g.getAttribute('data-c'); zoomTo(c); if (byCode[c]) filterProv(c); });
      });
      $$('.bdot', svg).forEach(function (d) {
        d.addEventListener('mouseenter', function () { lift(BR[+d.getAttribute('data-i')][1], true); });
        d.addEventListener('click', function () {
          var b = BR[+d.getAttribute('data-i')];
          if (zoomCode !== b[1]) zoomTo(b[1]);
          filterProv(b[1]);
          var c = cards.filter(function (x) { return nameOf(x) === b[0]; })[0];
          if (c) { c.classList.add('bm-flash'); listBox.scrollTo({ top: c.offsetTop - listIn.offsetTop - 8, behavior: 'smooth' }); setTimeout(function () { c.classList.remove('bm-flash'); }, 1800); }
        });
      });
      svg.addEventListener('mouseleave', drop);
      cards.forEach(function (c) {
        c.addEventListener('mouseenter', function () { var k = codeOfCard(c); if (k) lift(k); });
        c.addEventListener('mouseleave', drop);
      });
      place();
      net._dim = function (fn) { Object.keys(groups).forEach(function (k) { groups[k].classList.toggle('is-dim', !fn(k)); }); };
    }

    function setChips(r) { $$('.bm-chips button', net).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-r') === r)); }); }
    function filter(r) {
      setChips(r);
      listHead(RNAME[r], counts[r]); listBox.scrollTo({ top: 0 });
      if (net._dim) net._dim(function (k) { return r === 'all' || regionOf(k) === r; });
      grid.classList.toggle('bm-filter', r !== 'all');
      cards.forEach(function (c) { c.classList.toggle('bm-match', r === 'all' || regionOf(codeOfCard(c) || '27') === r); });
    }
    function filterProv(code) {
      setChips('');
      var pn = window.NDS_VN34 ? (window.NDS_VN34.provinces.filter(function (x) { return x.code === code; })[0] || {}).name : code;
      listHead(pn, (byCode[code] || []).length); listBox.scrollTo({ top: 0 });
      if (net._dim) net._dim(function (k) { return k === code; });
      grid.classList.add('bm-filter');
      cards.forEach(function (c) { c.classList.toggle('bm-match', codeOfCard(c) === code); });
    }
    $$('.bm-chips button', net).forEach(function (b) { b.addEventListener('click', function () { if (net._unzoom) net._unzoom(); filter(b.getAttribute('data-r')); }); });


    function setChips(r) { $$('.bm-chips button', net).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-r') === r)); }); }
    function filter(r) {
      setChips(r);
      listHead(RNAME[r], counts[r]); listBox.scrollTo({ top: 0 });
      if (net._dim) net._dim(function (k) { return r === 'all' || regionOf(k) === r; });
      grid.classList.toggle('bm-filter', r !== 'all');
      cards.forEach(function (c) { c.classList.toggle('bm-match', r === 'all' || regionOf(codeOfCard(c) || '27') === r); });
    }
    function filterProv(code) {
      setChips('');
      var pn = window.NDS_VN34 ? (window.NDS_VN34.provinces.filter(function (x) { return x.code === code; })[0] || {}).name : code;
      listHead(pn, (byCode[code] || []).length); listBox.scrollTo({ top: 0 });
      if (net._dim) net._dim(function (k) { return k === code; });
      grid.classList.add('bm-filter');
      cards.forEach(function (c) { c.classList.toggle('bm-match', codeOfCard(c) === code); });
    }
    $$('.bm-chips button', net).forEach(function (b) { b.addEventListener('click', function () { if (net._unzoom) net._unzoom(); filter(b.getAttribute('data-r')); }); });


  $('.bm-map', net).hidden = false;
  $('.bm-chips', net).hidden = false;
  $('.bm-note', net).hidden = false;
  net.classList.add('is-map');
  build(window.NDS_VN34);
})();
