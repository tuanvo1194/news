'use strict';

var TOPICS = [
  { key: 'ai', label: 'Sự phát triển AI' },
  { key: 'oil', label: 'Giá dầu' },
  { key: 'gold', label: 'Giá vàng' },
  { key: 'fx', label: 'Tỷ giá ngoại tệ' },
  { key: 'war', label: 'Chiến tranh & hòa bình' },
  { key: 'stocks', label: 'Chứng khoán Việt Nam' }
];

var CODES = {
  HPG: { file: 'stocks-hpg.json', label: 'HPG', name: 'Tập đoàn Hòa Phát', sector: 'Thép & kim loại', unit: 'nghìn đồng/cổ phiếu' },
  VNINDEX: { file: 'stocks-vnindex.json', label: 'VN-Index', name: 'VN-Index', sector: null, unit: 'điểm' },
  VN100: { file: 'stocks-vn100.json', label: 'VN100', name: 'VN100', sector: null, unit: 'điểm' }
};

var RANGES = [
  { key: 'all', label: 'Tất cả', n: 130 },
    { key: '1y', label: '1 năm', n: 260 },
    { key: '6m', label: '6 tháng', n: 130 },
  { key: '3m', label: '3 tháng', n: 66 },
  { key: '1m', label: '1 tháng', n: 22 }
];

var state = {
  status: null, archive: null, hashtags: [],
  days: {}, dayOrder: [],
  currentDay: null, currentTopic: 'all', currentHashtag: '', query: '',
  stocks: {}, currentCode: 'HPG', currentRange: 'all',
  chart: null, chartBars: [], pickedIndex: -1
};

var WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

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
  if (v >= 1000000) return fmtNum(v / 1000000, 1) + ' triệu';
  if (v >= 1000) return fmtNum(v / 1000, 1) + ' nghìn';
  return fmtInt(v);
}
function chgText(cur, prev) {
  if (prev == null || prev === 0) return { text: '—', cls: '' };
  var d = (cur - prev) / prev * 100;
  var sign = d > 0 ? '▲' : d < 0 ? '▼' : '•';
  return { text: sign + ' ' + fmtNum(Math.abs(d), 2) + '%', cls: d > 0 ? 'up' : d < 0 ? 'down' : '' };
}

function loadJSON(path) {
  return fetch(path).then(function (r) {
    if (!r.ok) throw new Error('Không tải được ' + path);
    return r.json();
  });
}

/* ---------- Khởi động ---------- */

function init() {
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
    $('dataNote').textContent = 'Dữ liệu đến ' + fmtDate(state.currentDay) + ' · ' +
      state.status.totalArticles + ' tin · ' + state.dayOrder.length + ' ngày';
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
    $('dataNote').textContent = 'Không tải được dữ liệu.';
    $('articles').innerHTML = '<p class="empty">Không tải được dữ liệu tin tức. Hãy mở trang qua máy chủ web (ví dụ: <code>python3 -m http.server</code>) hoặc qua GitHub Pages, vì trình duyệt chặn đọc file JSON khi mở trực tiếp bằng file://.</p>';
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

/* ---------- Tab Tin tức ---------- */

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
  all.textContent = 'Tất cả (' + (day ? day.articles.length : 0) + ')';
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
  return '<button type="button" class="price-card" data-price-key="' + esc(label) + '" aria-label="' + esc(label) + ' ' + esc(value) + ' ' + esc(unit) + '. Di chuột hoặc tab để xem biểu đồ lịch sử một tháng và một năm"><span class="label">' + esc(label) + '</span>' +
    '<div class="value">' + esc(value) + ' <span class="sub">' + esc(unit) + '</span></div>' +
    '<span class="sub">' + (prev == null ? 'Chưa có phiên trước' : 'So với phiên trước: <span class="chg ' + c.cls + '">' + esc(c.text) + '</span>') + '</span></button>';
}

function renderPriceTable(day) {
  var s = day.snapshot, p = day.prevSnapshot;
  var html = '';
  html += priceRow('Dầu Brent', fmtNum(s.brent, 2), 'USD/thùng', p ? p.brent : null);
  html += priceRow('Dầu WTI', fmtNum(s.wti, 2), 'USD/thùng', p ? p.wti : null);
  html += priceRow('Vàng thế giới', fmtNum(s.goldWorld, 1), 'USD/ounce', p ? p.goldWorld : null);
  html += priceRow('Vàng SJC mua vào', fmtNum(s.sjcBuy, 0), 'triệu đ/lượng', p ? p.sjcBuy : null);
  html += priceRow('Vàng SJC bán ra', fmtNum(s.sjcSell, 0), 'triệu đ/lượng', p ? p.sjcSell : null);
  html += priceRow('USD mua vào', fmtInt(s.usdBuy), 'đồng', p ? p.usdBuy : null);
  html += priceRow('USD bán ra', fmtInt(s.usdSell), 'đồng', p ? p.usdSell : null);
  html += priceRow('VN-Index', fmtNum(s.vnIndex, 2), 'điểm', p ? p.vnIndex : null);
  html += priceRow('VN100', fmtNum(s.vn100, 2), 'điểm', p ? p.vn100 : null);
  $('priceTable').innerHTML = html;
  bindPriceCharts();
}

function bindPriceCharts() {
  var popover = $('priceChartPopover');
  var periodOptions = [
    { key: '1m', label: '1 tháng', days: 31 },
    { key: '1y', label: '1 năm', days: 366 }
  ];
  $('priceTable').querySelectorAll('.price-card').forEach(function (card) {
    function show() {
      var key = card.getAttribute('data-price-key');
      var samples = state.dayOrder.slice().reverse().map(function (date) {
        var day = state.days[date], snapshot = day && day.snapshot;
        var metric = snapshot && (snapshot[key] != null ? snapshot[key] : key === 'Vàng thế giới' ? snapshot.goldWorld : key === 'VN-Index' ? snapshot.vnIndex : key === 'VN100' ? snapshot.vn100 : null);
        return metric == null || !Number.isFinite(Number(metric)) ? null : { date: date, value: Number(metric) };
      }).filter(Boolean);
      var now = new Date();
      var series = periodOptions.map(function (period) {
        var latest = samples.length ? new Date(samples[samples.length - 1].date + 'T00:00:00Z') : new Date();
        var cutoffDate = new Date(latest);
        cutoffDate.setUTCDate(cutoffDate.getUTCDate() - period.days);
        var cutoff = cutoffDate.toISOString().slice(0, 10);
        return { label: period.label, points: samples.filter(function (item) { return item.date >= cutoff; }) };
      });
      popover.innerHTML = '<strong>' + esc(key) + '</strong><div class="price-chart-periods">' + series.map(function (item) {
        if (item.points.length < 2) return '<section><h4>' + item.label + '</h4><p class="sub">Chưa đủ dữ liệu lịch sử.</p></section>';
        var values = item.points.map(function (point) { return point.value; });
        var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
        var range = max - min || 1;
        var points = values.map(function (value, index) { return (index / (values.length - 1) * 280) + ',' + (54 - (value - min) / range * 48); }).join(' ');
        return '<section><h4>' + item.label + '</h4><svg viewBox="0 0 280 60" role="img" aria-label="' + esc(item.label) + ', ' + item.points.length + ' quan sát"><polyline points="' + points + '" fill="none" stroke="#9b1c1f" stroke-width="2"/></svg><p>' + fmtDate(item.points[0].date) + ' – ' + fmtDate(item.points[item.points.length - 1].date) + '</p></section>';
      }).join('') + '</div>';
      var rect = card.getBoundingClientRect();
      popover.style.left = Math.max(12, Math.min(rect.left, window.innerWidth - Math.min(390, window.innerWidth - 24) - 12)) + 'px';
      popover.style.top = Math.min(window.innerHeight - 240, rect.bottom + 8) + 'px';
      popover.classList.add('visible');
      popover.setAttribute('aria-hidden', 'false');
    }
    card.addEventListener('mouseenter', show);
    card.addEventListener('focus', show);
    card.addEventListener('mouseleave', function () { if (!popover.matches(':hover')) hidePriceChart(); });
    card.addEventListener('blur', hidePriceChart);
  });
  popover.addEventListener('mouseleave', hidePriceChart);
  popover.addEventListener('mouseenter', function () { popover.classList.add('visible'); });
}

function hidePriceChart() {
  var popover = $('priceChartPopover');
  if (popover) { popover.classList.remove('visible'); popover.setAttribute('aria-hidden', 'true'); }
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
  if (a.why) html += '<p class="why"><strong>Vì sao quan trọng:</strong> ' + esc(a.why) + '</p>';
  if (a.keyFigures) html += '<p class="figures"><strong>Số liệu chính:</strong> ' + esc(a.keyFigures) + '</p>';
  html += '<p class="meta">Nguồn: <a href="' + esc(a.sourceUrl) + '" target="_blank" rel="noopener">' + esc(a.sourceName) + '</a>' +
    ' · Ngày đăng ' + fmtDate(a.date) + '</p><div>' + tags + '</div></article>';
  return html;
}

function renderArticles() {
  var day = state.days[state.currentDay];
  if (!day) return;
  var list = day.articles.filter(articleMatches);
  $('resultCount').textContent = 'Hiển thị ' + list.length + ' / ' + day.articles.length + ' tin ngày ' + fmtDate(day.date);
  var html = '';
  TOPICS.forEach(function (t) {
    var group = list.filter(function (a) { return a.topic === t.key; });
    if (!group.length) return;
    html += '<div class="topic-section"><h2>' + esc(t.label) + ' (' + group.length + ')</h2>';
    group.forEach(function (a) { html += articleCard(a); });
    html += '</div>';
  });
  if (!list.length) html = '<p class="empty">Không có tin nào khớp với bộ lọc hiện tại.</p>';
  $('articles').innerHTML = html;
  $('articles').querySelectorAll('.tag').forEach(function (el) {
    el.addEventListener('click', function () {
      state.currentHashtag = el.getAttribute('data-tag');
      $('hashtagSelect').value = state.currentHashtag;
      renderArticles();
    });
  });
}

/* ---------- Tab Lưu trữ ---------- */

function renderArchive() {
  var html = '';
  state.dayOrder.forEach(function (d) {
    var day = state.days[d];
    var n = day ? day.articles.length : 0;
    html += '<div class="archive-day" data-date="' + d + '"><span>' + weekday(d) + ', ' + fmtDate(d) +
      '</span><span>' + n + ' tin · Xem →</span></div>';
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

/* ---------- Tab Chứng khoán ---------- */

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

function openStocks() {
  var cfg = CODES[state.currentCode];
  if (state.stocks[state.currentCode]) {
    renderStockInfo();
    renderChart();
    renderStockNews();
    return;
  }
  $('stockInfo').textContent = 'Đang tải dữ liệu ' + cfg.label + '…';
  loadJSON('data/' + cfg.file).then(function (data) {
    state.stocks[state.currentCode] = data;
    renderStockInfo();
    renderChart();
    renderStockNews();
  }).catch(function (err) {
    $('stockInfo').textContent = 'Không tải được dữ liệu ' + cfg.label + '.';
    console.error(err);
  });
}

function rangeBars() {
  var data = state.stocks[state.currentCode];
  if (!data) return [];
  var selectedRange = RANGES.filter(function (r) { return r.key === state.currentRange; })[0];
  var n = selectedRange ? selectedRange.n : 130;
  if (state.currentRange === '1y' || state.currentRange === '6m') {
    var lastDate = new Date(data.bars[data.bars.length - 1].date + 'T00:00:00Z');
    var cutoff = new Date(lastDate);
    cutoff.setUTCMonth(cutoff.getUTCMonth() - (state.currentRange === '1y' ? 12 : 6));
    return data.bars.filter(function (bar) { return new Date(bar.date + 'T00:00:00Z') >= cutoff; });
  }
  return data.bars.slice(-n);
}

function renderStockInfo() {
  var cfg = CODES[state.currentCode];
  var data = state.stocks[state.currentCode];
  if (!data) return;
  var last = data.bars[data.bars.length - 1];
  var first = data.bars[0];
  $('stockInfo').innerHTML = '<strong>' + esc(cfg.label) + '</strong> — ' + esc(cfg.name) +
    (cfg.sector ? ' · Ngành: ' + esc(cfg.sector) : '') +
    ' · Đơn vị: ' + esc(data.unit || cfg.unit) +
    ' · Nguồn: ' + esc(data.source || 'VNDirect') +
    '<br>' + data.bars.length + ' phiên, từ ' + fmtDate(first.date) + ' đến ' + fmtDate(last.date) +
    ' · Đóng cửa gần nhất: <strong>' + fmtNum(last.close, 2) + '</strong> (' + fmtDate(last.date) + ')';
}

function renderChart() {
  var bars = rangeBars();
  state.chartBars = bars;
  var box = $('chart');
  if (!bars.length) { box.innerHTML = '<p class="empty">Chưa có dữ liệu giá.</p>'; return; }
  if (typeof echarts === 'undefined') {
    box.innerHTML = '<p class="empty">Không tải được thư viện biểu đồ ECharts — cần mạng để tải từ CDN.</p>';
    showPicked(bars.length - 1);
    return;
  }
  try {
    if (!state.chart) state.chart = echarts.init(box);
  } catch (err) {
    box.innerHTML = '<p class="empty">Không vẽ được biểu đồ (trình duyệt không hỗ trợ canvas).</p>';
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
        var c = prev ? chgText(b.close, prev.close) : { text: '—', cls: '' };
        return weekday(b.date) + ', ' + fmtDate(b.date) +
          '<br>Đóng cửa: <strong>' + fmtNum(b.close, 2) + '</strong> ' + (c.cls ? '<span style="color:' + (c.cls === 'up' ? '#16a34a' : '#dc2626') + '">' + esc(c.text) + '</span>' : '') +
          '<br>Mở: ' + fmtNum(b.open, 2) + ' · Cao: ' + fmtNum(b.high, 2) + ' · Thấp: ' + fmtNum(b.low, 2) +
          '<br>Khối lượng: ' + fmtVol(b.volume) + ' cổ phiếu';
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
      { name: 'Giá đóng cửa', type: 'line', data: closes, showSymbol: false, lineStyle: { width: 2, color: '#9b1c1f' }, itemStyle: { color: '#9b1c1f' } },
      { name: 'Khối lượng', type: 'bar', xAxisIndex: 1, yAxisIndex: 1, data: vols, barWidth: '60%' }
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
  var c = prev ? chgText(b.close, prev.close) : { text: '—', cls: '' };
  $('pickedDay').innerHTML = '<span class="d">' + weekday(b.date) + ', ' + fmtDate(b.date) + '</span>' +
    ' — Đóng cửa <strong>' + fmtNum(b.close, 2) + '</strong> ' +
    (c.cls ? '<span class="chg ' + c.cls + '">' + esc(c.text) + '</span>' : '') +
    ' · Mở ' + fmtNum(b.open, 2) + ' · Cao ' + fmtNum(b.high, 2) + ' · Thấp ' + fmtNum(b.low, 2) +
    ' · Khối lượng ' + fmtVol(b.volume) + ' cổ phiếu';
}

/* Lọc tin dưới biểu đồ theo đúng quy tắc Tuấn chốt 06/12/2026:
   chỉ tin về chính mã đó, tin về ngành của mã tại Việt Nam,
   tin xuất nhập khẩu của ngành đó, và tin VN-Index nói chung. */
function stockNewsMatches(a, code) {
  var text = ((a.title || '') + ' ' + (a.summary || '') + ' ' + (a.hashtags || []).join(' ')).toLowerCase();
  function has(words) { return words.some(function (w) { return text.indexOf(w) !== -1; }); }
  var market = ['vn-index', 'vnindex', 'vn100', 'chứng khoán', 'thị trường chứng khoán', 'hose', 'sở giao dịch'];
  if (code === 'HPG') {
    var own = ['hpg', 'hòa phát', 'hoà phát'];
    var sector = ['thép', 'kim loại'];
    var trade = ['xuất khẩu', 'nhập khẩu'];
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
    ? 'tin về HPG, ngành thép tại Việt Nam, xuất nhập khẩu thép, và VN-Index'
    : 'tin về VN-Index / thị trường chứng khoán nói chung';
  var html = '<p class="result-count">Đã lọc từ ' + all.length + ' tin trong ' + state.dayOrder.length +
    ' ngày (' + state.dayOrder.slice().reverse().map(fmtDate).join(' – ') + '): giữ ' + kept.length +
    ' tin — ' + scope + '.</p>';
  if (!kept.length) {
    html += '<p class="empty">Chưa có tin nào về ' + esc(cfg.label) +
      (cfg.sector ? ' hay ngành ' + esc(cfg.sector) : '') +
      ' trong dữ liệu hiện có. Bản tin 06/12/2026 được quét trước khi có chủ đề chứng khoán, nên tin chứng khoán sẽ xuất hiện từ bản tin sáng 07/12/2026 trở đi.</p>';
  } else {
    var byDate = {};
    kept.forEach(function (a) { (byDate[a.date] = byDate[a.date] || []).push(a); });
    Object.keys(byDate).sort().reverse().forEach(function (d) {
      html += '<p class="news-date">Ngày đăng ' + fmtDate(d) + '</p>';
      byDate[d].forEach(function (a) { html += articleCard(a); });
    });
  }
  $('stockNews').innerHTML = html;
}

document.addEventListener('DOMContentLoaded', init);
