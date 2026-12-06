'use strict';

async function showVndRates() {
  const status = document.getElementById('fx-period');
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD', {signal: AbortSignal.timeout(10000)});
    if (!response.ok) throw new Error('HTTP');
    const data = await response.json();
    const time = new Date(data.time_last_update_unix * 1000);
    if (data.result !== 'success' || data.base_code !== 'USD' || !Number.isFinite(time.getTime()) || !Number.isFinite(data.rates.VND) || data.rates.VND <= 0) throw new Error('Invalid response');
    for (const code of ['USD', 'EUR', 'CNY', 'JPY', 'GBP']) {
      const rate = data.rates[code];
      if (Number.isFinite(rate) && rate > 0) {
        document.getElementById('vnd-' + code).textContent =
          (data.rates.VND / rate).toLocaleString('vi-VN', {maximumFractionDigits: 2});
      }
    }
    status.textContent = 'Kỳ nguồn · ' + time.toLocaleString('vi-VN', {timeZone: 'Asia/Ho_Chi_Minh'}) + ' (giờ Việt Nam)';
  } catch {
    status.textContent = 'Chưa tải được tỷ giá tham khảo. Có thể tra trực tiếp tại nguồn.';
  }
}
showVndRates();
