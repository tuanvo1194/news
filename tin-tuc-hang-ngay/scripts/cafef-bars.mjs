// Bảng CSV giá cuối ngày CafeF. Chạy với Node.js 18 trở lên.
import { readFile } from 'node:fs/promises';

function numeric(value) {
  if (!value || !Number.isFinite(Number(value))) throw new Error('Thiếu hoặc sai số liệu');
  return Number(value);
}

export function parseBars(csv, symbols, priceScale) {
  if (!Number.isFinite(priceScale) || priceScale <= 0) throw new Error('Hệ số giá phải dương');
  const [head, ...lines] = csv.trim().split(/\r?\n/);
  // Bảng giá số của CafeF dùng dấu phẩy, không chứa trường văn bản tự do.
  const cells = line => line.split(',').map(s => s.trim().replace(/^"(.*)"$/, '$1'));
  const cols = cells(head).map(s => s.replace(/[<>]/g, '').toLowerCase());
  const required = ['ticker','dtyyyymmdd','open','high','low','close','volume'];
  if (!required.every(k => cols.includes(k))) throw new Error('Cần bảng OHLCV có tiêu đề CafeF');
  const wanted = new Set(symbols.map(s => s.trim().toUpperCase()).filter(Boolean));
  if (!wanted.size) throw new Error('Thiếu danh sách mã');
  const rows = new Map();
  const found = new Set();
  for (const line of lines) {
    if (!line.trim()) continue;
    const values = cells(line);
    const get = key => values[cols.indexOf(key)];
    const symbol = get('ticker')?.toUpperCase();
    if (!wanted.has(symbol)) continue;
    const raw = get('dtyyyymmdd');
    if (!/^\d{8}$/.test(raw)) throw new Error('Ngày giao dịch sai: ' + raw);
    const date = raw.slice(0,4) + '-' + raw.slice(4,6) + '-' + raw.slice(6);
    const time = Date.parse(date + 'T00:00:00Z');
    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0,10) !== date)
      throw new Error('Ngày không hợp lệ: ' + date);
    const [open, high, low, close] = ['open','high','low','close'].map(k => numeric(get(k)) * priceScale);
    const volume = get('volume') === '' ? null : numeric(get('volume'));
    if (![open,high,low,close].every(Number.isFinite) || low <= 0 ||
        low > Math.min(open,close) || high < Math.max(open,close) || (volume !== null && volume < 0))
      throw new Error('OHLCV không hợp lệ: ' + symbol + ' ' + date);
    const bar = {symbol, date, open, high, low, close, volume};
    const key = symbol + '/' + date;
    if (rows.has(key) && JSON.stringify(rows.get(key)) !== JSON.stringify(bar))
      throw new Error('Hai bản ghi khác nhau: ' + key);
    rows.set(key,bar);
    found.add(symbol);
  }
  return {bars: [...rows.keys()].sort().map(k => rows.get(k)),
          missingSymbols: [...wanted].filter(k => !found.has(k)).sort()};
}

import { pathToFileURL } from 'node:url';
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [file, list, scale] = process.argv.slice(2);
  if (!file || !list || !scale) throw new Error('Cách dùng: node cafef-bars.mjs file.csv MA1,MA2 he_so_gia');
  const result = parseBars(await readFile(file, 'utf8'), list.split(','), Number(scale));
  process.stdout.write(JSON.stringify(result) + '\n');
}
