'use strict';

var TOPICS = [
  { key: 'ai', label: 'S? ph�t tri?n AI' },
  { key: 'oil', label: 'Gi� d?u' },
  { key: 'gold', label: 'Gi� v�ng' },
  { key: 'fx', label: 'T? gi� ngo?i t?' },
  { key: 'war', label: 'Chi?n tranh & h�a b�nh' },
  { key: 'stocks', label: 'Ch?ng kho�n Vi?t Nam' }
];

var CODES = {
  HPG: { file: 'stocks-hpg.json', label: 'HPG', name: 'T?p do�n H�a Ph�t', sector: 'Th�p & kim lo?i', unit: 'ngh�n d?ng/c? phi?u' },
  VNINDEX: { file: 'stocks-vnindex.json', label: 'VN-Index', name: 'VN-Index', sector: null, unit: 'di?m' },
  VN100: { file: 'stocks-vn100.json', label: 'VN100', name: 'VN100', sector: null, unit: 'di?m' }
};

var RANGES = [
  { key: 'all', label: 'T?t c?', n: 130 },
  { key: '3m', label: '3 th�ng', n: 66 },
  { key: '1m', label: '1 th�ng', n: 22 }
];

var state = {
  status: null, archive: null, hashtags: [],
  days: {}, dayOrder: [],
  currentDay: null, currentTopic: 'all', currentHashtag: '', query: '',
  stocks: {}, currentCode: 'HPG', currentRange: 'all', stockRequest: 0,
  chart: null, chartBars: [], pickedIndex: -1
};

var WEEKDAYS = ['Ch? Nh?t', 'Th? Hai', 'Th? Ba', 'Th? Tu', 'Th? Nam', 'Th? S�u', 'Th? B?y'];

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fmtNum(n, d) {
  return Number(n).toLocaleString('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d });
}
function fmtInt(n) { return Number(n).toLocaleString('vi-VN'); }
function fmtDate(iso) {
  var p = iso.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}
function weekday(iso) {
  return WEEKDAYS[new Date(iso + 'T00:00:00Z').getUTCDay()];
}
function fmtVol(v) {
  if (v >= 1000000) return fmtNum(v / 1000000, 1) + ' tri?u';
  if (v >= 1000) return fmtNum(v / 1000, 1) + ' ngh�n';
  return fmtInt(v);
}
function chgText(cur, prev) {
  if (prev == null || prev === 0) return { text: '-', cls: '' };
  var d = (cur - prev) / prev * 100;
  var sign = d > 0 ? '' : d < 0 ? '' : '';
  return { text: sign + ' ' + fmtNum(Math.abs(d), 2) + '%', cls: d > 0 ? 'up' : d < 0 ? 'down' : '' };
}

function loadJSON(path) {
  return fetch(path).then(function (r) {
    if (!r.ok) throw new Error('Kh�ng t?i du?c ' + path);
    return r.json();
  });
}

/* ---------- Kh?i d?ng ---------- */

function init() {
  $('stockSearchForm').addEventListener('submit', function (event) {
    event.preventDefault();
    searchStockCode();
  });
  $('stockCodeInput').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      searchStockCode();
    }
  });
  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); });
  });
  $('searchInput').addEventListener('input', function () {
    state.query = this.value.trim().toLowerCase();
    renderArticles();
  });
  $('hashtagSelect').addEventListener('change', function () {
    state.currentHashtag = this.value;
    renderArticles();
  });

  Promise.all([
    loadJSON('data/status.json'),
    loadJSON('data/archive.json'),
    loadJSON('data/hashtags.json')
  ]).then(function (res) {
    state.status = res[0];
    state.archive = res[1];
    state.hashtags = res[2].tags || [];
    var days = [];
    state.archive.years.forEach(function (y) {
      y.months.forEach(function (m) {
        m.days.forEach(function (d) { days.push(d.date); });
      });
    });
    days.sort().reverse();
    state.dayOrder = days;
    state.currentDay = state.status.latestDay || days[0];
    return Promise.all(days.map(function (d) { return loadJSON('data/day-' + d + '.json'); }));
  }).then(function (dayData) {
    dayData.forEach(function (d) { state.days[d.date] = d; });
    $('dataNote').textContent = 'D? li?u d?n ' + fmtDate(state.currentDay) + ' � ' +
      state.status.totalArticles + ' tin � ' + state.dayOrder.length + ' ng�y';
    $('todayLabel').textContent = weekday(state.currentDay) + ', ' + fmtDate(state.currentDay);
    $('footerDate').textContent = fmtDate(state.currentDay);
    buildDayButtons();
    buildTopicChips();
    buildHashtagSelect();
    renderArchive();
    renderNews();
    buildCodeButtons();
    buildRangeButtons();
    var hash = (location.hash || '').replace('#', '');
    if (hash === 'stocks' || hash === 'archive') switchTab(hash);
  }).catch(function (err) {
    $('dataNote').textContent = 'Kh�ng t?i du?c d? li?u.';
    $('articles').innerHTML = '<p class="empty">Kh�ng t?i du?c d? li?u tin t?c. H�y m? trang qua m�y ch? web (v� d?: <code>python3 -m http.server</code>) ho?c qua GitHub Pages, v� tr�nh duy?t ch?n d?c file JSON khi m? tr?c ti?p b?ng file://.</p>';
    console.error(err);
  });
}

function switchTab(name) {
  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-tab') === name);
  });
  document.querySelectorAll('.tab').forEach(function (s) {
    s.classList.toggle('active', s.id === 'tab-' + name);
  });
  try { history.replaceState(null, '', '#' + name); } catch (e) {}
  if (name === 'stocks') openStocks();
  if (name === 'stocks' && state.chart) setTimeout(function () { state.chart.resize(); }, 50);
}

/* ---------- Tab Tin t?c ---------- */

function buildDayButtons() {
  var box = $('dayButtons');
  box.innerHTML = '';
  state.dayOrder.forEach(function (d) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = fmtDate(d);
    if (d === state.currentDay) b.classList.add('active');
    b.addEventListener('click', function () {
      state.currentDay = d;
      state.currentTopic = 'all';
      state.currentHashtag = '';
      $('hashtagSelect').value = '';
      buildDayButtons();
      buildTopicChips();
      renderNews();
    });
    box.appendChild(b);
  });
}

function buildTopicChips() {
  var day = state.days[state.currentDay];
  var counts = {};
  (day ? day.articles : []).forEach(function (a) { counts[a.topic] = (counts[a.topic] || 0) + 1; });
  var box = $('topicChips');
  box.innerHTML = '';
  var all = document.createElement('button');
  all.type = 'button';
  all.textContent = 'T?t c? (' + (day ? day.articles.length : 0) + ')';
  if (state.currentTopic === 'all') all.classList.add('active');
  all.addEventListener('click', function () { state.currentTopic = 'all'; buildTopicChips(); renderArticles(); });
  box.appendChild(all);
  TOPICS.forEach(function (t) {
    if (!counts[t.key]) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = t.label + ' (' + counts[t.key] + ')';
    if (state.currentTopic === t.key) b.classList.add('active');
    b.addEventListener('click', function () { state.currentTopic = t.key; buildTopicChips(); renderArticles(); });
    box.appendChild(b);
  });
}

function buildHashtagSelect() {
  var sel = $('hashtagSelect');
  state.hashtags.forEach(function (t) {
    var o = document.createElement('option');
    o.value = t.tag;
    o.textContent = '#' + t.tag + ' (' + t.count + ')';
    sel.appendChild(o);
  });
}

function renderNews() {
  var day = state.days[state.currentDay];
  if (!day) return;
  $('todayLabel').textContent = weekday(day.date) + ', ' + fmtDate(day.date);
  renderPriceTable(day);
  renderArticles();
}

function priceRow(label, value, unit, prev) {
  var c = chgText(value, prev);
  return '<div class="price-card"><div class="label">' + esc(label) + '</div>' +
    '<div class="value">' + esc(value) + ' <span class="sub">' + esc(unit) + '</span></div>' +
    '<div class="sub">' + (prev == null ? 'Chua c� phi�n tru?c' : 'So v?i phi�n tru?c: <span class="chg ' + c.cls + '">' + esc(c.text) + '</span>') + '</div></div>';
}

function renderPriceTable(day) {
  var s = day.snapshot, p = day.prevSnapshot;
  var html = '';
  html += priceRow('D?u Brent', fmtNum(s.brent, 2), 'USD/th�ng', p ? p.brent : null);
  html += priceRow('D?u WTI', fmtNum(s.wti, 2), 'USD/th�ng', p ? p.wti : null);
  html += priceRow('V�ng th? gi?i', fmtNum(s.goldWorld, 1), 'USD/ounce', p ? p.goldWorld : null);
  html += priceRow('V�ng SJC mua v�o', fmtNum(s.sjcBuy, 0), 'tri?u d/lu?ng', p ? p.sjcBuy : null);
  html += priceRow('V�ng SJC b�n ra', fmtNum(s.sjcSell, 0), 'tri?u d/lu?ng', p ? p.sjcSell : null);
  html += priceRow('USD mua v�o', fmtInt(s.usdBuy), 'd?ng', p ? p.usdBuy : null);
  html += priceRow('USD b�n ra', fmtInt(s.usdSell), 'd?ng', p ? p.usdSell : null);
  html += priceRow('VN-Index', fmtNum(s.vnIndex, 2), 'di?m', p ? p.vnIndex : null);
  html += priceRow('VN100', fmtNum(s.vn100, 2), 'di?m', p ? p.vn100 : null);
  $('priceTable').innerHTML = html;
}

function articleMatches(a) {
  if (state.currentTopic !== 'all' && a.topic !== state.currentTopic) return false;
  if (state.currentHashtag && (a.hashtags || []).indexOf(state.currentHashtag) === -1) return false;
  if (state.query) {
    var hay = ((a.title || '') + ' ' + (a.summary || '') + ' ' + (a.keyFigures || '')).toLowerCase();
    if (hay.indexOf(state.query) === -1) return false;
  }
  return true;
}

function articleCard(a) {
  var tags = (a.hashtags || []).map(function (t) {
    return '<button type="button" class="tag" data-tag="' + esc(t) + '">#' + esc(t) + '</button>';
  }).join('');
  var html = '<article class="article"><h3>' + esc(a.title) + '</h3>' +
    '<p>' + esc(a.summary) + '</p>';
  if (a.why) html += '<p class="why"><strong>V� sao quan tr?ng:</strong> ' + esc(a.why) + '</p>';
  if (a.keyFigures) html += '<p class="figures"><strong>S? li?u ch�nh:</strong> ' + esc(a.keyFigures) + '</p>';
  html += '<p class="meta">Ngu?n: <a href="' + esc(a.sourceUrl) + '" target="_blank" rel="noopener">' + esc(a.sourceName) + '</a>' +
    ' � Ng�y dang ' + fmtDate(a.date) + '</p><div>' + tags + '</div></article>';
  return html;
}

function renderArticles() {
  var day = state.days[state.currentDay];
  if (!day) return;
  var list = day.articles.filter(articleMatches);
  $('resultCount').textContent = 'Hi?n th? ' + list.length + ' / ' + day.articles.length + ' tin ng�y ' + fmtDate(day.date);
  var html = '';
  TOPICS.forEach(function (t) {
    var group = list.filter(function (a) { return a.topic === t.key; });
    if (!group.length) return;
    html += '<div class="topic-section"><h2>' + esc(t.label) + ' (' + group.length + ')</h2>';
    group.forEach(function (a) { html += articleCard(a); });
    html += '</div>';
  });
  if (!list.length) html = '<p class="empty">Kh�ng c� tin n�o kh?p v?i b? l?c hi?n t?i.</p>';
  $('articles').innerHTML = html;
  $('articles').querySelectorAll('.tag').forEach(function (el) {
    el.addEventListener('click', function () {
      state.currentHashtag = el.getAttribute('data-tag');
      $('hashtagSelect').value = state.currentHashtag;
      renderArticles();
    });
  });
}

/* ---------- Tab Luu tr? ---------- */

function renderArchive() {
  var html = '';
  state.dayOrder.forEach(function (d) {
    var day = state.days[d];
    var n = day ? day.articles.length : 0;
    html += '<div class="archive-day" data-date="' + d + '"><span>' + weekday(d) + ', ' + fmtDate(d) +
      '</span><span>' + n + ' tin � Xem </span></div>';
  });
  $('archiveList').innerHTML = html;
  $('archiveList').querySelectorAll('.archive-day').forEach(function (el) {
    el.addEventListener('click', function () {
      state.currentDay = el.getAttribute('data-date');
      state.currentTopic = 'all';
      state.currentHashtag = '';
      $('hashtagSelect').value = '';
      buildDayButtons();
      buildTopicChips();
      renderNews();
      switchTab('news');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ---------- Tab Ch?ng kho�n ---------- */

function buildCodeButtons() {
  var box = $('codeButtons');
  box.innerHTML = '';
  Object.keys(CODES).forEach(function (code) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = CODES[code].label;
    if (code === state.currentCode) b.classList.add('active');
    b.addEventListener('click', function () {
      state.currentCode = code;
      buildCodeButtons();
      openStocks();
    });
    box.appendChild(b);
  });
}

function buildRangeButtons() {
  var box = $('rangeButtons');
  box.innerHTML = '';
  RANGES.forEach(function (r) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = r.label;
    if (r.key === state.currentRange) b.classList.add('active');
    b.addEventListener('click', function () {
      state.currentRange = r.key;
      buildRangeButtons();
      renderChart();
    });
    box.appendChild(b);
  });
}

function searchStockCode() {
  var code = $('stockCodeInput').value.trim().toUpperCase();
  if (!/^[A-Z0-9]{2,12}$/.test(code)) { $('stockSearchStatus').textContent = 'Nhập mã gồm 2–12 chữ cái hoặc chữ số.'; return; }
  var cfg = CODES[code] || { file: 'stocks-' + code.toLowerCase() + '.json', label: code, name: code, sector: null, unit: 'đồng/cổ phiếu' };
  CODES[code] = cfg;
  state.currentCode = code;
  state.stockRequest += 1;
  var request = state.stockRequest;
  $('stockSearchStatus').textContent = 'Đang tìm dữ liệu ' + code + '…';
  buildCodeButtons();
  if (state.stocks[code]) {
    $('stockSearchStatus').textContent = 'Đã tải biểu đồ ' + code + '.';
    renderStockInfo(); renderChart(); renderStockNews(); return;
  }
  $('stockInfo').textContent = 'Đang tải dữ liệu ' + code + '…';
  $('chart').innerHTML = '';
  loadJSON('data/' + cfg.file).then(function (data) {
    if (request !== state.stockRequest) return;
    if (!data || !Array.isArray(data.bars) || !data.bars.length) throw new Error('No bars');
    state.stocks[code] = data;
    $('stockSearchStatus').textContent = 'Đã tải biểu đồ ' + code + '.';
    renderStockInfo(); renderChart(); renderStockNews();
  }).catch(function () {
    if (request !== state.stockRequest) return;
    delete CODES[code];
    state.currentCode = 'HPG';
    buildCodeButtons();
    $('stockSearchStatus').textContent = 'Chưa có dữ liệu lịch sử cho mã ' + code + ' trong trang.';
    $('stockInfo').textContent = 'Không tìm thấy dữ liệu ' + code + '.';
    $('chart').innerHTML = '<p class="empty">Chưa có dữ liệu biểu đồ cho mã ' + esc(code) + '.</p>';
    $('stockNews').innerHTML = '';
  });
}

function openStocks() {
  var cfg = CODES[state.currentCode];
  if (state.stocks[state.currentCode]) {
    renderStockInfo();
    renderChart();
    renderStockNews();
    return;
  }
  $('stockInfo').textContent = 'Dang t?i d? li?u ' + cfg.label + '.';
  loadJSON('data/' + cfg.file).then(function (data) {
    state.stocks[state.currentCode] = data;
    renderStockInfo();
    renderChart();
    renderStockNews();
  }).catch(function (err) {
    $('stockInfo').textContent = 'Kh�ng t?i du?c d? li?u ' + cfg.label + '.';
    console.error(err);
  });
}

function searchStockCode() {
  var code = $('stockCodeInput').value.trim().toUpperCase();
  if (!/^[A-Z0-9]{2,12}$/.test(code)) {
    $('stockSearchStatus').textContent = 'Nh?p m� g?m 2-12 ch? c�i ho?c ch? s?.';
    return;
  }

  var known = CODES[code];
  var cfg = known || {
    file: 'stocks-' + code.toLowerCase() + '.json',
    label: code,
    name: code,
    sector: null,
    unit: 'd?ng/c? phi?u'
  };
  CODES[code] = cfg;
  state.currentCode = code;
  state.stockRequest += 1;
  var request = state.stockRequest;
  $('stockSearchStatus').textContent = 'Dang t�m d? li?u ' + code + '.';
  buildCodeButtons();

  if (state.stocks[code]) {
    $('stockSearchStatus').textContent = 'D� t?i bi?u d? ' + code + '.';
    renderStockInfo();
    renderChart();
    renderStockNews();
    return;
  }
  $('stockInfo').textContent = 'Dang t?i d? li?u ' + code + '.';
  $('chart').innerHTML = '';
  loadJSON('data/' + cfg.file).then(function (data) {
    if (request !== state.stockRequest) return;
    if (!data || !Array.isArray(data.bars) || !data.bars.length) throw new Error('No bars');
    state.stocks[code] = data;
    $('stockSearchStatus').textContent = 'D� t?i bi?u d? ' + code + '.';
    renderStockInfo();
    renderChart();
    renderStockNews();
  }).catch(function () {
    if (request !== state.stockRequest) return;
    delete CODES[code];
    state.currentCode = 'HPG';
    buildCodeButtons();
    $('stockSearchStatus').textContent = 'Chua c� d? li?u l?ch s? cho m� ' + code + ' trong trang.';
    $('stockInfo').textContent = 'Kh�ng t�m th?y d? li?u ' + code + '.';
    $('chart').innerHTML = '<p class="empty">Chua c� d? li?u bi?u d? cho m� ' + esc(code) + '.</p>';
    $('stockNews').innerHTML = '';
  });
}

function rangeBars() {
  var data = state.stocks[state.currentCode];
  if (!data) return [];
  var n = RANGES.filter(function (r) { return r.key === state.currentRange; })[0].n;
  return data.bars.slice(-n);
}

function renderStockInfo() {
  var cfg = CODES[state.currentCode];
  var data = state.stocks[state.currentCode];
  if (!data) return;
  var last = data.bars[data.bars.length - 1];
  var first = data.bars[0];
  $('stockInfo').innerHTML = '<strong>' + esc(cfg.label) + '</strong> - ' + esc(cfg.name) +
    (cfg.sector ? ' � Ng�nh: ' + esc(cfg.sector) : '') +
    ' � Don v?: ' + esc(data.unit || cfg.unit) +
    ' � Ngu?n: ' + esc(data.source || 'VNDirect') +
    '<br>' + data.bars.length + ' phi�n, t? ' + fmtDate(first.date) + ' d?n ' + fmtDate(last.date) +
    ' � D�ng c?a g?n nh?t: <strong>' + fmtNum(last.close, 2) + '</strong> (' + fmtDate(last.date) + ')';
}

function renderChart() {
  var bars = rangeBars();
  state.chartBars = bars;
  var box = $('chart');
  if (!bars.length) { box.innerHTML = '<p class="empty">Chua c� d? li?u gi�.</p>'; return; }
  if (typeof echarts === 'undefined') {
    box.innerHTML = '<p class="empty">Kh�ng t?i du?c thu vi?n bi?u d? ECharts - c?n m?ng d? t?i t? CDN.</p>';
    showPicked(bars.length - 1);
    return;
  }
  try {
    if (!state.chart) state.chart = echarts.init(box);
  } catch (err) {
    box.innerHTML = '<p class="empty">Kh�ng v? du?c bi?u d? (tr�nh duy?t kh�ng h? tr? canvas).</p>';
    showPicked(bars.length - 1);
    return;
  }
  var dates = bars.map(function (b) { return b.date; });
  var closes = bars.map(function (b) { return b.close; });
  var vols = bars.map(function (b, i) {
    var up = b.close >= b.open;
    return { value: b.volume, itemStyle: { color: up ? '#16a34a' : '#dc2626' } };
  });
  var option = {
    animation: false,
    grid: [
      { left: 56, right: 16, top: 28, height: '54%' },
      { left: 56, right: 16, top: '72%', height: '14%' }
    ],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'line' },
      formatter: function (params) {
        var i = params[0].dataIndex;
        var b = bars[i];
        var prev = i > 0 ? bars[i - 1] : null;
        var c = prev ? chgText(b.close, prev.close) : { text: '-', cls: '' };
        return weekday(b.date) + ', ' + fmtDate(b.date) +
          '<br>D�ng c?a: <strong>' + fmtNum(b.close, 2) + '</strong> ' + (c.cls ? '<span style="color:' + (c.cls === 'up' ? '#16a34a' : '#dc2626') + '">' + esc(c.text) + '</span>' : '') +
          '<br>M?: ' + fmtNum(b.open, 2) + ' � Cao: ' + fmtNum(b.high, 2) + ' � Th?p: ' + fmtNum(b.low, 2) +
          '<br>Kh?i lu?ng: ' + fmtVol(b.volume) + ' c? phi?u';
      }
    },
    xAxis: [
      { type: 'category', data: dates, gridIndex: 0, axisLabel: { formatter: function (v) { return v.slice(8) + '/' + v.slice(5, 7); } } },
      { type: 'category', data: dates, gridIndex: 1, axisLabel: { show: false } }
    ],
    yAxis: [
      { type: 'value', scale: true, gridIndex: 0, axisLabel: { formatter: function (v) { return fmtNum(v, 0); } } },
      { type: 'value', gridIndex: 1, axisLabel: { formatter: function (v) { return v >= 1000000 ? fmtNum(v / 1000000, 0) + 'tr' : fmtNum(v / 1000, 0) + 'k'; } } }
    ],
    dataZoom: [{ type: 'inside', xAxisIndex: [0, 1] }],
    series: [
      { name: 'Gi� d�ng c?a', type: 'line', data: closes, showSymbol: false, lineStyle: { width: 2, color: '#9b1c1f' }, itemStyle: { color: '#9b1c1f' } },
      { name: 'Kh?i lu?ng', type: 'bar', xAxisIndex: 1, yAxisIndex: 1, data: vols, barWidth: '60%' }
    ]
  };
  state.chart.setOption(option, true);
  state.chart.off('updateAxisPointer');
  state.chart.off('click');
  state.chart.on('updateAxisPointer', function (e) {
    if (e.dataIndex != null) showPicked(e.dataIndex);
  });
  state.chart.on('click', function (e) { showPicked(e.dataIndex); });
  showPicked(bars.length - 1);
}

function showPicked(i) {
  var bars = state.chartBars;
  if (!bars.length || i == null || i < 0 || i >= bars.length) return;
  state.pickedIndex = i;
  var b = bars[i];
  var prev = i > 0 ? bars[i - 1] : null;
  var c = prev ? chgText(b.close, prev.close) : { text: '-', cls: '' };
  $('pickedDay').innerHTML = '<span class="d">' + weekday(b.date) + ', ' + fmtDate(b.date) + '</span>' +
    ' - D�ng c?a <strong>' + fmtNum(b.close, 2) + '</strong> ' +
    (c.cls ? '<span class="chg ' + c.cls + '">' + esc(c.text) + '</span>' : '') +
    ' � M? ' + fmtNum(b.open, 2) + ' � Cao ' + fmtNum(b.high, 2) + ' � Th?p ' + fmtNum(b.low, 2) +
    ' � Kh?i lu?ng ' + fmtVol(b.volume) + ' c? phi?u';
}

/* L?c tin du?i bi?u d? theo d�ng quy t?c Tu?n ch?t 06/12/2026:
   ch? tin v? ch�nh m� d�, tin v? ng�nh c?a m� t?i Vi?t Nam,
   tin xu?t nh?p kh?u c?a ng�nh d�, v� tin VN-Index n�i chung. */
function stockNewsMatches(a, code) {
  var text = ((a.title || '') + ' ' + (a.summary || '') + ' ' + (a.hashtags || []).join(' ')).toLowerCase();
  function has(words) { return words.some(function (w) { return text.indexOf(w) !== -1; }); }
  var market = ['vn-index', 'vnindex', 'vn100', 'ch?ng kho�n', 'th? tru?ng ch?ng kho�n', 'hose', 's? giao d?ch'];
  if (code === 'HPG') {
    var own = ['hpg', 'h�a ph�t', 'ho� ph�t'];
    var sector = ['th�p', 'kim lo?i'];
    var trade = ['xu?t kh?u', 'nh?p kh?u'];
    return has(own) || has(sector) || (has(trade) && has(sector)) || has(market);
  }
  return has(market);
}

function renderStockNews() {
  var code = state.currentCode;
  var cfg = CODES[code];
  var all = [];
  Object.keys(state.days).forEach(function (d) {
    state.days[d].articles.forEach(function (a) { all.push(a); });
  });
  all.sort(function (x, y) { return y.date.localeCompare(x.date) || y.id - x.id; });
  var kept = all.filter(function (a) { return stockNewsMatches(a, code); });
  var scope = code === 'HPG'
    ? 'tin v? HPG, ng�nh th�p t?i Vi?t Nam, xu?t nh?p kh?u th�p, v� VN-Index'
    : 'tin v? VN-Index / th? tru?ng ch?ng kho�n n�i chung';
  var html = '<p class="result-count">D� l?c t? ' + all.length + ' tin trong ' + state.dayOrder.length +
    ' ng�y (' + state.dayOrder.slice().reverse().map(fmtDate).join(' - ') + '): gi? ' + kept.length +
    ' tin - ' + scope + '.</p>';
  if (!kept.length) {
    html += '<p class="empty">Chua c� tin n�o v? ' + esc(cfg.label) +
      (cfg.sector ? ' hay ng�nh ' + esc(cfg.sector) : '') +
      ' trong d? li?u hi?n c�. B?n tin 06/12/2026 du?c qu�t tru?c khi c� ch? d? ch?ng kho�n, n�n tin ch?ng kho�n s? xu?t hi?n t? b?n tin s�ng 07/12/2026 tr? di.</p>';
  } else {
    var byDate = {};
    kept.forEach(function (a) { (byDate[a.date] = byDate[a.date] || []).push(a); });
    Object.keys(byDate).sort().reverse().forEach(function (d) {
      html += '<p class="news-date">Ng�y dang ' + fmtDate(d) + '</p>';
      byDate[d].forEach(function (a) { html += articleCard(a); });
    });
  }
  $('stockNews').innerHTML = html;
}

document.addEventListener('DOMContentLoaded', init);

