'use strict';
/*
 * Bellek önce/sonra senaryosu (DAPP-128). AYRI geçici profille açar (gerçek kullanıcı verisine ve çalışan kopyaya
 * dokunmaz), yerel bir sunucudan bellek tutan 4 sayfa + 1 WhatsApp Web paneli kurar, etkin paneli tıklar, sonra
 * main'in bellek-olcum.log satırlarını (süreç türü bazlı özel bellek MB) okuyup tablo olarak yazar.
 *
 *   node scripts/bellek-senaryo.js --etiket once          (idleMin yok sayılır: eski kodda ayar zaten yok)
 *   node scripts/bellek-senaryo.js --etiket sonra --idle 0.5 [--dusuk-bellek] [--medya sor|izin|reddet]
 * Çıktı: %TEMP%\desk-helper-duman\bellek-<etiket>.json  + stdout'a özet tablo.
 */
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');

const ROOT = path.resolve(__dirname, '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf('--' + n); return i >= 0 ? argv[i + 1] : d; };
const flag = (n) => argv.includes('--' + n);
const etiket = arg('etiket', 'calisma');
const idle = arg('idle', '');
const port = Number(arg('port', 9344));
const SUNUCU = Number(arg('sunucu', 9411));
const OLCUMLER = flag('izin') ? [5] : [40, 130]; // saniye: etkileşimden sonra ve askıya alma turlarından sonra
const kok = path.join(os.tmpdir(), 'desk-helper-duman');
const profile = path.join(kok, 'profil-bellek-' + etiket);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getJson = (url) => new Promise((res, rej) => {
  const req = http.get(url, (r) => { let b = ''; r.setEncoding('utf8'); r.on('data', (c) => (b += c)); r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } }); });
  req.on('error', rej); req.setTimeout(2000, () => req.destroy(new Error('zaman aşımı')));
});

// Her sayfa ~70 MB'lık bir dizi tutar ve kutu çizer; sayfa 3'te boş bir metin kutusu yok (form kaybı testi ayrı).
const sayfa = (n) => `<!doctype html><meta charset=utf-8><title>Bellek ${n}</title><body><h1>Sayfa ${n}</h1><script>
  const a = new Uint8Array(70 * 1024 * 1024); for (let i = 0; i < a.length; i += 4096) a[i] = i & 255; window.__a = a;
  for (let i = 0; i < 3000; i++) { const d = document.createElement('div'); d.textContent = 'satır ' + i; document.body.append(d); }
</script>${n === "2" ? "<textarea id=t style=\"position:fixed;left:10px;top:10px;width:300px;height:80px\"></textarea>" : ""}`;
const sunucu = http.createServer((q, s) => { s.setHeader('Content-Type', 'text/html; charset=utf-8'); s.end(sayfa(/(\d)/.exec(q.url)?.[1] || '0')); });

const uid = () => Math.random().toString(36).slice(2, 10);
const leaf = (extra) => ({ type: 'panel', id: uid(), emo: '🌐', ...extra });
function durum() {
  const A = leaf({ kind: 'web', title: 'Sayfa 1', url: `http://127.0.0.1:${SUNUCU}/p1` });
  const B = leaf({ kind: 'web', title: 'Sayfa 2', url: `http://127.0.0.1:${SUNUCU}/p2` });
  const C = leaf({ kind: 'web', title: 'WhatsApp', url: 'https://web.whatsapp.com/', sc: 'wa' });
  const tabs = [{ id: uid(), url: `http://127.0.0.1:${SUNUCU}/p3`, title: '' }, { id: uid(), url: `http://127.0.0.1:${SUNUCU}/p4`, title: '' }];
  const D = leaf({ kind: 'browser', title: 'Tarayıcı', sc: 'deskbrowser', profile: 'default', tabs, activeTab: tabs[0].id });
  const ws = { id: uid(), name: 'Masam', active: A.id, root: { type: 'split', dir: 'row', ratio: 0.5,
    a: { type: 'split', dir: 'col', ratio: 0.5, a: A, b: B }, b: { type: 'split', dir: 'col', ratio: 0.5, a: C, b: D } } };
  const settings = { lang: 'tr', theme: 'dark', sleepMin: '0', autoUpdate: false };
  if (idle) settings.idleSuspendMin = idle; else settings.idleSuspendMin = '0';
  if (flag('dusuk-bellek')) settings.lowMemMode = true;
  if (arg('medya', '')) settings.mediaPerm = arg('medya');
  const sp = { id: uid(), name: 'Çalışma alanı 1', workspaces: [ws], activeWs: ws.id };
  return { schema: 10, shortcuts: [], spaces: [sp], activeSpace: sp.id, workspaces: [ws], activeWs: ws.id, favorites: [], settings, _ids: { A: A.id, B: B.id, C: C.id, D: D.id, t1: tabs[0].id, t2: tabs[1].id } };
}

const form = {};
(async () => {
  await new Promise((r) => sunucu.listen(SUNUCU, '127.0.0.1', r));
  fs.rmSync(profile, { recursive: true, force: true }); fs.mkdirSync(profile, { recursive: true });
  const st = durum(); const ids = st._ids; delete st._ids;
  fs.writeFileSync(path.join(profile, 'state.json'), JSON.stringify(st));
  const sn = OLCUMLER.join(',');
  const cocuk = spawn(require('electron'), ['.', '--user-data-dir=' + profile, '--remote-debugging-port=' + port], { cwd: ROOT, stdio: 'ignore', env: { ...process.env, DESK_BELLEK_OLCUM_SN: sn } });
  const t0 = Date.now();
  let cdp;
  try {
    let hedef;
    for (let i = 0; i < 200 && !hedef; i++) { try { hedef = (await getJson(`http://127.0.0.1:${port}/json/list`)).find((t) => t.type === 'page' && /index\.html/.test(t.url)); } catch {} await sleep(150); }
    if (!hedef) throw new Error('uygulama penceresi bulunamadı');
    const ws = new WebSocket(hedef.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
    let no = 0; const bekleyen = new Map();
    ws.onmessage = (m) => { const x = JSON.parse(m.data); if (x.id && bekleyen.has(x.id)) { bekleyen.get(x.id)(x); bekleyen.delete(x.id); } };
    const send = (method, params = {}) => new Promise((r) => { const id = ++no; bekleyen.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
    const ev = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
    cdp = { ws };
    const tik = async (secici) => {
      const p = await ev(`(() => { const e = document.querySelector(${JSON.stringify(secici)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) }; })()`);
      if (!p) throw new Error('öğe yok: ' + secici + ' :: ' + await ev("JSON.stringify([...document.querySelectorAll('.panel .ptxt')].map(e=>e.textContent)) + document.querySelectorAll('.br-tab').length"));
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y, button: 'none', buttons: 0 });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', buttons: 1, clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', buttons: 0, clickCount: 1 });
    };
    // panellerin yüklenmesini bekle
    for (let i = 0; i < 100; i++) { if ((await ev(`document.querySelectorAll('webview').length`)) >= 3) break; await sleep(200); }
    await sleep(8000);
    // tarayıcı panelinde 2. sekmeye, sonra 1.'ye gerçek tıklama: 2. sekme webview'i de oluşsun
    await tik('.br-tab:nth-child(2)'); await sleep(4000); await tik('.br-tab:nth-child(1)'); await sleep(1500);
    // etkin panel: 1. panel (başlığına tıkla); diğer paneller bu andan sonra etkileşimsiz
    if (flag('form')) { // B paneline (2. panel) gerçek tıklama + yazma: doldurulmuş form askıya alınmamalı
      const r = await ev(`(() => { const e = document.querySelectorAll('.panel')[1].querySelector('webview').getBoundingClientRect(); return { x: Math.round(e.x + 60), y: Math.round(e.y + 50) }; })()`);
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r.x, y: r.y, button: 'none', buttons: 0 });
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: r.x, y: r.y, button: 'left', buttons: 1, clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: r.x, y: r.y, button: 'left', buttons: 0, clickCount: 1 });
      await sleep(400); for (const ch of 'taslak') { await send('Input.dispatchKeyEvent', { type: 'keyDown', text: ch, key: ch, unmodifiedText: ch }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: ch }); } await sleep(500); form.yazi = await (async () => {
        const t = (await getJson(`http://127.0.0.1:${port}/json/list`)).find((x) => x.url.includes('/p2') && x.type !== 'page');
        if (!t) return 'hedef yok';
        const w = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (w.onopen = r));
        const r = await new Promise((res) => { w.onmessage = (m) => res(JSON.parse(m.data)); w.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: 'document.getElementById("t").value + "|" + document.activeElement.id', returnByValue: true } })); });
        w.close(); return JSON.stringify(r).slice(0, 300);
      })();
    }
    // etkin panel: --aktif d ise tarayıcı paneli, değilse 1. panel
    await ev(`document.querySelectorAll('.panel')[${flag('aktif-d') ? 3 : 0}].querySelector('.phead .ptxt').id = 'hedef'`); await tik('#hedef'); await sleep(500);
    if (idle) await ev(`state.settings.idleSuspendMin = ${JSON.stringify(idle)}; 0`);
    const etkSn = (Date.now() - t0) / 1000;
    if (flag('izin')) { // kamera/mikrofon izni: sayfa içinden gerçek getUserMedia isteği (yerel sayfa = güvenli bağlam)
      const t = (await getJson(`http://127.0.0.1:${port}/json/list`)).find((x) => x.url.includes('/p1') && x.type !== 'page');
      const w = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (w.onopen = r));
      const calis = (expression) => new Promise((res) => { const id = Math.floor(Math.random() * 1e6); const f = (m) => { const j = JSON.parse(m.data); if (j.id === id) { w.removeEventListener('message', f); res(j.result?.result?.value ?? JSON.stringify(j.result?.exceptionDetails || j)); } }; w.addEventListener('message', f); w.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true, userGesture: true } })); });
      form.izin = {
        mikrofon: await calis("navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => { s.getTracks().forEach((x) => x.stop()); return 'verildi'; }, (e) => e.name)"),
        kamera: await calis("navigator.mediaDevices.getUserMedia({ video: true }).then((s) => { s.getTracks().forEach((x) => x.stop()); return 'verildi'; }, (e) => e.name)"),
        izinDurumu: await calis("navigator.permissions.query({ name: 'microphone' }).then((r) => r.state, (e) => e.name)"),
      };
      w.close();
    }
    // main'in log satırları gelene kadar bekle
    const logYol = path.join(profile, 'bellek-olcum.log');
    const ara = {};
    for (let sure = 0; sure < 150; sure++) {
      if (idle && (sure === 100 || sure === 125)) { await ev(`typeof idleTick === 'function' ? idleTick().then(() => 1) : 0`); }
      await sleep(1000);
      try { if (fs.readFileSync(logYol, 'utf8').trim().split('\n').length >= OLCUMLER.length) break; } catch {}
    }
    const satirlar = fs.readFileSync(logYol, 'utf8').trim().split('\n').map((x) => JSON.parse(x));
    const askida = await ev(`document.querySelectorAll('.pbody > .susp').length`);
    const askidaAd = await ev(`JSON.stringify([...document.querySelectorAll('.pbody > .susp')].map((e) => e.closest('.panel').querySelector('.ptxt').textContent))`);
    const askidaSekme = await ev(`document.querySelectorAll('.br-tab.susp').length`);
    const webviewSayisi = await ev(`document.querySelectorAll('webview').length`);
    const cikti = { form, etiket, idle, dusukBellek: flag('dusuk-bellek'), etkilesimSn: Math.round(etkSn), askidaPanel: askida, askidaAd: JSON.parse(askidaAd), askidaSekme, webview: webviewSayisi, olcumler: satirlar };
    fs.writeFileSync(path.join(kok, 'bellek-' + etiket + '.json'), JSON.stringify(cikti, null, 1));
    console.log(JSON.stringify(cikti, null, 1));
  } finally { try { cdp?.ws.close(); } catch {} try { cocuk.kill(); } catch {} sunucu.close(); }
  process.exit(0);
})().catch((e) => { console.error('HATA: ' + e.message); process.exit(1); });
