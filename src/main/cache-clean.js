'use strict';
/*
 * Önbellek otomatik temizliği (DAPP-126). Web panelleri ve tarayıcı profilleri kalıcı oturum (persist:*) kullanır;
 * Chromium bunların HTTP önbelleğini, kod önbelleğini ve Service Worker CacheStorage'ını hiç budamıyor (ölçüm: 4,9 GB).
 * Burada YALNIZ yeniden üretilebilir önbellek silinir. Çerez, giriş, localStorage, IndexedDB, ayarlar KORUNUR.
 * Tetikleyici: açılıştan sonra bir kez + çalışırken her ARALIK_MS'de toplam boyut ESIK_MB'yi aşmışsa.
 */
const fs = require('fs');
const path = require('path');
const { app, session } = require('electron');

const ESIK_MB = 500;                       // toplam önbellek bu değeri aşarsa çalışırken temizlenir
const ACILIS_GECIKME_MS = 15 * 1000;       // pencere açıldıktan sonra kullanıcıyı bekletmemek için
const ARALIK_MS = 30 * 60 * 1000;          // çalışırken eşik kontrol aralığı
// Yalnız yeniden üretilebilir depolar (cookies, localstorage, indexdb BURADA YOK).
const SILINECEK_DEPOLAR = ['serviceworkers', 'cachestorage', 'shadercache'];
// Oturum klasörü içindeki yeniden üretilebilir önbellek klasörleri (boyut ölçümü için).
const ONBELLEK_YOLLARI = ['Cache', 'Code Cache', 'GPUCache', 'DawnGraphiteCache', 'DawnWebGPUCache', path.join('Service Worker', 'CacheStorage'), path.join('Service Worker', 'ScriptCache')];

const kok = () => app.getPath('userData');

function dirBoyut(p) {
  let n = 0;
  let list;
  try { list = fs.readdirSync(p, { withFileTypes: true }); } catch { return 0; }
  for (const e of list) {
    const f = path.join(p, e.name);
    if (e.isDirectory()) n += dirBoyut(f);
    else { try { n += fs.statSync(f).size; } catch {} }
  }
  return n;
}

// Diskteki oturum klasörleri: kök (varsayılan oturum) + Partitions\<ad>. Ad, Chromium'da yüzde-kodlanmış saklanır.
function oturumlar() {
  const out = [{ ad: 'varsayılan', dizin: kok(), ses: () => session.defaultSession }];
  const pdir = path.join(kok(), 'Partitions');
  let adlar = [];
  try { adlar = fs.readdirSync(pdir); } catch {}
  for (const ad of adlar) {
    let part;
    try { part = decodeURIComponent(ad); } catch { continue; }
    // Chromium adı küçük harfli yüzde-kodla saklar; uygulama ise encodeURIComponent (BÜYÜK harf) ile açar
    // (tarayici-panel.js partitionFor). Farklı yazım ayrı bir oturum nesnesi açıp takılır → adı uygulamanınki gibi yeniden kodla.
    // br-private bellek içidir (diskte yok); yalnız kalıcı oturumlar.
    let canli = part;
    if (part.startsWith('br-')) { try { canli = 'br-' + encodeURIComponent(decodeURIComponent(part.slice(3))); } catch {} }
    out.push({ ad: canli, dizin: path.join(pdir, ad), ses: () => session.fromPartition('persist:' + canli) });
  }
  return out;
}

function olc() {
  let toplam = 0; const ayrinti = [];
  for (const o of oturumlar()) {
    let b = 0;
    for (const y of ONBELLEK_YOLLARI) b += dirBoyut(path.join(o.dizin, y));
    toplam += b; ayrinti.push({ ad: o.ad, mb: Math.round(b / 1048576) });
  }
  return { toplamMB: Math.round(toplam / 1048576), ayrinti };
}

// Bir Chromium çağrısı takılırsa (ör. kapanmış sayfanın deposu) tüm temizliği kilitlemesin.
const sinirli = (p, ad, ms = 20000) => Promise.race([
  Promise.resolve(p),
  new Promise((_, no) => setTimeout(() => no(new Error(ad + ' zaman aşımı')), ms).unref?.()),
]);

let calisiyor = false;
async function temizle(neden) {
  if (calisiyor) return null;
  calisiyor = true;
  const once = olc().toplamMB;
  try {
    for (const o of oturumlar()) {
      try {
        const ses = o.ses();
        await sinirli(ses.clearCache(), 'clearCache');
        await sinirli(ses.clearCodeCaches({}), 'clearCodeCaches');
        await sinirli(ses.clearStorageData({ storages: SILINECEK_DEPOLAR }), 'clearStorageData');
      } catch (e) { console.warn('[desk] önbellek temizliği (' + o.ad + '): ' + (e?.message || e)); }
    }
  } finally { calisiyor = false; }
  const sonra = olc().toplamMB;
  console.log(`[desk] önbellek temizlendi (${neden}): ${once} MB -> ${sonra} MB`);
  return { once, sonra, neden };
}

let zamanlayici = null;
function baslat() {
  setTimeout(() => { temizle('açılış').catch(() => {}); }, ACILIS_GECIKME_MS).unref?.();
  zamanlayici = setInterval(() => {
    try { if (olc().toplamMB > ESIK_MB) temizle('eşik').catch(() => {}); } catch {}
  }, ARALIK_MS);
  zamanlayici.unref?.();
}

module.exports = { baslat, temizle, olc, ESIK_MB, ACILIS_GECIKME_MS, ARALIK_MS };
