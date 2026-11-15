'use strict';
/*
 * Bellek ölçüm günlüğü (DAPP-128). Açılış / 30 dk / 3 saat sonra süreç TÜRÜ bazlı özel bellek (MB) tek satır olarak
 * <veri klasörü>/bellek-olcum.log dosyasına eklenir (update.log ile aynı düzen: yerel dosya, yeni klasör yok).
 * Yalnız sayı ve süreç türü yazılır: adres, başlık, kullanıcı verisi, sır YOK. Günlük 200 KB'ı aşarsa baştan kırpılır.
 * Test için DESK_BELLEK_OLCUM_SN="5,20" ortam değişkeni saniye cinsinden özel zamanlar verir.
 */
const fs = require('fs');
const path = require('path');
const { app } = require('electron');

const ZAMANLAR = [[15 * 1000, 'acilis'], [30 * 60 * 1000, '30dk'], [3 * 60 * 60 * 1000, '3saat']];
const MAKS_BAYT = 200 * 1024;

const yol = () => path.join(app.getPath('userData'), 'bellek-olcum.log');

// getAppMetrics: memory.privateBytes KB'dir (Windows); yoksa çalışma kümesine düşülür.
function olc(etiket) {
  const tur = {};
  let toplamKB = 0;
  for (const m of app.getAppMetrics()) {
    const kb = m.memory?.privateBytes || m.memory?.workingSetSize || 0;
    const ad = m.type === 'Tab' ? 'renderer' : String(m.type || 'diger').toLowerCase();
    tur[ad] = tur[ad] || { n: 0, mb: 0 };
    tur[ad].n++; tur[ad].mb += kb / 1024;
    toplamKB += kb;
  }
  for (const k of Object.keys(tur)) tur[k].mb = Math.round(tur[k].mb);
  return { zaman: new Date().toISOString(), etiket, surum: app.getVersion(), toplamMB: Math.round(toplamKB / 1024), tur };
}

function yaz(etiket) {
  try {
    const f = yol();
    try { if (fs.statSync(f).size > MAKS_BAYT) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').split('\n').slice(-200).join('\n')); } catch {}
    fs.appendFileSync(f, JSON.stringify(olc(etiket)) + '\n');
  } catch (e) { console.warn('[desk] bellek ölçümü yazılamadı: ' + (e?.message || e)); }
}

function baslat() {
  const ozel = (process.env.DESK_BELLEK_OLCUM_SN || '').split(',').map((x) => +x).filter((x) => x > 0);
  const liste = ozel.length ? ozel.map((s) => [s * 1000, s + 'sn']) : ZAMANLAR;
  for (const [ms, ad] of liste) setTimeout(() => yaz(ad), ms).unref();
}

module.exports = { baslat, olc };
