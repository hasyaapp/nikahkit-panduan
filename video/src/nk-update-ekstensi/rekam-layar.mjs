// node src/nk-update-ekstensi/rekam-layar.mjs  →  public/nk-update-ekstensi/layar/*.png (3x, tajam di render 4K) dan
// src/nk-update-ekstensi/layar.json: kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi
// halaman mulai di y 85; layar "penuh" = jendela aplikasi lain 1280 x 800).
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan dengan undangan demo Rani & Dimas (template
// Garden Stroll dari R2), termasuk banner update, petunjuk sesudah Update, "Khusus member aktif." dan jendela Bantuan dengan
// Cek update (nikahkit/src/ui/help.jsx). Jawaban getUpdate/openUpdate ditiru seperti ext/nk-bg.js; nomor versi tampil sebagai
// "versi baru" atau disamarkan (aturan video). Finder, File Explorer, gelembung unduhan, Extensions Chrome dan New Tab =
// replika (replika.mjs). Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). CHROME=<path>, bawaan Brave.
// ponytail: penghubung Chrome (send/js/until/settle/foto) disalin dari nk-bagikan-undangan/rekam-layar.mjs; pindahkan ke alat/.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favChrome, favScalev } from "../../../anim/ui/kit.mjs";
import { EKSTENSI_UPDATE, EXPLORER, FINDER_UPDATE, GELEMBUNG, KOTAK_EKSTENSI_UPDATE, KOTAK_EXPLORER, KOTAK_FINDER_UPDATE, studio, TAB_BARU } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const SLUG = "nk-update-ekstensi";
const OUT = path.join(here, "..", "..", "public", SLUG, "layar");
const DIST = path.join(REPO, "nikahkit", "dist");
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const API = "https://api.nikahin.id"; // host API dashboard dan ekstensi sejak 17 Des; tanpa ini panggilannya sampai ke produksi
const DEMO = "https://assets.nikahin.workers.dev/brand-assets/templates/garden-stroll/demo.html";
const SEKARANG = Date.parse("2026-12-02T10:00:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Data contoh: undangan Rani & Dimas milik member Rina WO ----
const W = "365671", LINK = "https://tokomu.myscalev.com/rani-dimas";
const INFO = { publicUrl: LINK, slug: "rani-dimas", id: W, isNew: false };
const undangan = (await (await fetch(DEMO)).text()).split('"weddingId":"contoh"').join(`"weddingId":"${W}"`).replace("<body data-nk-demo ", "<body ");
if (!undangan.includes(`"weddingId":"${W}"`)) throw new Error("undangan demo berubah bentuk");
// Bentuk jawaban = ext/nk-bg.js getUpdate (Load unpacked: store false). Nomor versi terpasang disamarkan saat difoto.
const GUIDE = "https://assets.nikahin.workers.dev/brand-assets/nikahkit/pasang.html";
const ADA = { current: "2.4.1", latest: "versi baru", available: true, store: false, guide: GUIDE };
const TERBARU = { current: "2.7.0", latest: "2.7.0", available: false, store: false, guide: GUIDE };
const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"));
const TPL_DAFTAR = JSON.stringify(PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: `${WORKER}/templates/thumb/${t.meta.id}?v=1` })));

// ---- Bilah atas Chrome ----
const T = { studio: { title: "Landing Page Studio", fav: favScalev }, baru: { title: "New Tab" }, ext: { title: "Extensions", fav: favChrome } };
const on = (t) => ({ ...t, active: true });
const ED_URL = `app.scalev.com/pages/${W}/edit`, EXT_URL = "chrome://extensions";
const UNDUH = { cx: JENDELA.w - 140, cy: 63 };
const ikonUnduh = `<circle cx="${UNDUH.cx}" cy="${UNDUH.cy}" r="16" fill="#d3e3fd"/><path d="M${UNDUH.cx} ${UNDUH.cy - 7}v11m-5 -5l5 5l5 -5M${UNDUH.cx - 6} ${UNDUH.cy + 8}h12" fill="none" stroke="#0b57d0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const ketik = (s) => `<rect x="124" y="46" width="${JENDELA.w - 256}" height="34" rx="17" fill="#fff" stroke="#0b57d0" stroke-width="2"/>` +
  `<text x="146" y="68" font-size="14" fill="#1f1f1f">${s}</text>` + `<rect x="${146 + Math.round(s.length * 7.6)}" y="54" width="1.5" height="18" fill="#0b57d0"/>`;
const BILAH = {
  studio: [{ tabs: [on(T.studio)], url: ED_URL }],
  "studio-unduh": [{ tabs: [on(T.studio)], url: ED_URL }, ikonUnduh],
  baru: [{ tabs: [T.studio, on(T.baru)], url: "" }, ikonUnduh],
  ...Object.fromEntries(Array.from({ length: EXT_URL.length + 1 }, (_, n) => ["ketik-" + n, [{ tabs: [T.studio, on(T.baru)], url: "" }, ikonUnduh + ketik(EXT_URL.slice(0, n))]])),
  ext: [{ tabs: [T.studio, on(T.ext)], url: EXT_URL }, ikonUnduh],
  "studio-2": [{ tabs: [on(T.studio), T.ext], url: ED_URL }, ikonUnduh],
};
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal ----
const REPLIKA = { ...FINDER_UPDATE, ...EXPLORER, ...EKSTENSI_UPDATE, "tab-baru": TAB_BARU };
const JENIS = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const server = http.createServer((req, res) => {
  const p = new URL(req.url, "http://x").pathname, kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (p === "/studio") return kirim(JENIS[".html"], studio("Undangan Rani &amp; Dimas"));
  if (p === "/nk-main.js") return kirim(JENIS[".js"], fs.readFileSync(path.join(DIST, "nk-main.js")));
  if (p === "/tpl/daftar") return kirim(JENIS[".json"], TPL_DAFTAR);
  const tpl = /^\/tpl\/([a-z0-9-]+)$/.exec(p), entri = tpl && PAKET_TPL.find((t) => t.meta.id === tpl[1]);
  if (entri) return kirim(JENIS[".json"], JSON.stringify(entri));
  const anim = /^\/anim\/(.+)$/.exec(p), rep = /^\/replika\/(.+)$/.exec(p);
  if (anim && BILAH[anim[1]]) { const [o, extra = ""] = BILAH[anim[1]]; return kirim(JENIS[".html"], svgDoc(jendela(0, 0, JENDELA.w, JENDELA.h, o) + extra)); }
  if (rep && REPLIKA[rep[1]]) return kirim(JENIS[".html"], REPLIKA[rep[1]]);
  // Ikon NikahKit di kartu Extensions (/nk/icons/...).
  const nk = /^\/nk\/([\w./-]+)$/.exec(p), f = nk && path.join(DIST, nk[1]);
  if (f && f.startsWith(DIST) && fs.existsSync(f)) return kirim(JENIS[path.extname(f)] || "application/octet-stream", fs.readFileSync(f));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const LOKAL = `http://127.0.0.1:${server.address().port}`;

const CHROME = process.env.CHROME || "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const prof = fs.mkdtempSync("/tmp/layar-prof-upd-");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  "--no-first-run", "--disable-features=BraveRewards", "--disable-web-security", `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
const tutup = () => { try { chrome.kill(); } catch {} server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); };
process.on("uncaughtException", (e) => { console.error(e); tutup(); process.exit(1); });
process.on("unhandledRejection", (e) => { console.error(e); tutup(); process.exit(1); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 300 && !target; i++) {
  await sleep(200);
  try { const port = fs.readFileSync(path.join(prof, "DevToolsActivePort"), "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { tutup(); throw new Error(`Browser tidak siap: ${CHROME}`); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0;
const pending = new Map(), handlers = {};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++seq;
  pending.set(i, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); } else handlers[m.method]?.(m.params); });
const js = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  const r = await send("Page.captureScreenshot", { format: "png" }).catch(() => null);
  if (r) fs.writeFileSync("/tmp/layar-gagal-upd.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} (lihat /tmp/layar-gagal-upd.png)`);
};

// Jaringan keluar: worker Nikahin (gambar katalog dari nikahkit/templates, sisanya ok), YouTube dimatikan.
const b64 = (s) => Buffer.from(s).toString("base64");
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url);
  try {
    if (u.hostname === "wedding-guestbook.nikahin.workers.dev" || u.origin === API) {
      const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(REPO, "nikahkit", "templates", th[1], "thumb.jpg");
      if (th) return await send("Fetch.fulfillRequest", { requestId, responseCode: fs.existsSync(file) ? 200 : 404, body: fs.existsSync(file) ? fs.readFileSync(file).toString("base64") : "",
        responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }] });
      if (request.method === "OPTIONS") return await send("Fetch.fulfillRequest", { requestId, responseCode: 204, responseHeaders: [{ name: "Access-Control-Allow-Origin", value: "*" },
        { name: "Access-Control-Allow-Headers", value: "*" }, { name: "Access-Control-Allow-Methods", value: "GET,POST,OPTIONS" }] });
      return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify({ ok: true, comments: [], pagination: { total: 0 }, stats: { hadir: 0, hadir_orang: 0, ragu: 0 } })),
        responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
    }
    return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(""), responseHeaders: [{ name: "Content-Type", value: "text/javascript" }] });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: WORKER + "/*" }, { urlPattern: API + "/*" }, { urlPattern: "*://*.youtube.com/*" }, { urlPattern: "*://*.youtube-nocookie.com/*" }] });
await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${SEKARANG} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const ukuran = (h) => send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });

// Kotak elemen: "pemilih" atau "pemilih|teks"; awalan "nk " = shadow root panel NikahKit. dy = tinggi bilah di atas isi.
const KOTAK = `(spec, dy) => {
  const out = {}, host = document.getElementById("nk-panel-host");
  for (const [key, raw0] of Object.entries(spec)) {
    const nk = raw0.startsWith("nk "), raw = nk ? raw0.slice(3) : raw0, root = nk ? host && host.shadowRoot : document;
    if (!root) continue;
    const [css, text] = raw.split("|");
    const el = [...root.querySelectorAll(css)].find((n) => (!text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)) && n.getClientRects().length);
    if (!el) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    out[key] = [b.left, b.top + dy, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
const KOTAK_SVG = `(spec) => {
  const out = {}, texts = [...document.querySelectorAll("text")];
  for (const [key, label] of Object.entries(spec)) {
    const t = texts.find((n) => n.textContent.replace(/\\s+/g, " ").trim() === label);
    if (!t) continue;
    const b = t.getBoundingClientRect();
    out[key] = [b.left, b.top, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
const settle = () => js(`(async () => {
  const docs = [document, ...[...document.querySelectorAll("iframe")].map((f) => { try { return f.contentDocument; } catch { return null; } }).filter(Boolean)];
  const host = document.getElementById("nk-panel-host")?.shadowRoot;
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const imgs = docs.flatMap((d) => [...d.images]).concat(host ? [...host.querySelectorAll("img")] : []);
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...imgs.filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...docs.flatMap((d) => d.getAnimations()).filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 8000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);
// Nomor versi di panel (x.y.z) dibungkus span kabur #nk-versi selama difoto, lalu dikembalikan supaya Preact tetap utuh.
const SAMAR = `(() => {
  const r = document.getElementById("nk-panel-host")?.shadowRoot, balik = [];
  if (r) {
    const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), ada = [];
    while (w.nextNode()) if (/\\d+\\.\\d+\\.\\d+/.test(w.currentNode.data)) ada.push(w.currentNode);
    for (const t of ada) {
      const [kiri, v, kanan] = t.data.split(/(\\d+\\.\\d+\\.\\d+)/), s = document.createElement("span");
      s.id = "nk-versi"; s.textContent = v; s.style.cssText = "display:inline-block;filter:blur(4px)";
      const bagian = [document.createTextNode(kiri), s, document.createTextNode(kanan)];
      t.replaceWith(...bagian);
      balik.push(() => { bagian[0].replaceWith(t); bagian[1].remove(); bagian[2].remove(); });
    }
  }
  window.__balikSamar = () => { balik.forEach((f) => f()); return true; };
  return true;
})()`;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, layar: {} };
async function foto(name, spec = {}, { penuh = false, tunggu = 300 } = {}) {
  await settle();
  await sleep(tunggu);
  if (!penuh) await js(SAMAR);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${penuh ? 0 : CHROME_TOP})`);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: penuh ? JENDELA.h : VIEW, scale: 1 } });
  if (!penuh) await js(`window.__balikSamar()`);
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  manifest.layar[name] = { kotak, ...(penuh ? { penuh: true } : {}) };
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  console.log("layar", name, hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
const buka = async (url, siap, what) => { await send("Page.navigate", { url: LOKAL + url }); await until(siap, what); };
const SIAP = `document.readyState === "complete"`;

try {
  // 1. Bilah atas Chrome.
  await ukuran(JENDELA.h);
  for (const [nama, [o]] of Object.entries(BILAH)) {
    await buka(`/anim/${nama}`, `${SIAP} && !!document.querySelector("svg")`, nama);
    await settle();
    const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
    fs.writeFileSync(path.join(OUT, "bilah-" + nama + ".png"), Buffer.from(r.data, "base64"));
    manifest.layar["bilah-" + nama] = { kotak: { ...(o.url ? await js(`(${KOTAK_SVG})(${JSON.stringify({ url: o.url })})`) : {}), unduh: [UNDUH.cx - 17, UNDUH.cy - 17, 34, 34],
      muat: [96 - 16, 63 - 16, 32, 32], tabBaru: [340 - 14, 22 - 14, 28, 28], tab1: [84 - 8, 4, 248, 37], tab2: [84 + 248 - 8, 4, 248, 37] } };
  }

  // 2. Jendela penuh: Finder dan File Explorer.
  for (const nama of Object.keys(FINDER_UPDATE)) { await buka(`/replika/${nama}`, SIAP, nama); await foto(nama, {}, { penuh: true }); manifest.layar[nama].kotak = await js(`(${KOTAK})(${JSON.stringify(KOTAK_FINDER_UPDATE)}, 0)`); }
  for (const nama of Object.keys(EXPLORER)) { await buka(`/replika/${nama}`, SIAP, nama); await foto(nama, {}, { penuh: true }); manifest.layar[nama].kotak = await js(`(${KOTAK})(${JSON.stringify(KOTAK_EXPLORER)}, 0)`); }

  // 3. Isi jendela Chrome: New Tab dan Extensions.
  await ukuran(VIEW);
  await buka("/replika/tab-baru", SIAP, "New Tab");
  await foto("tab-baru", { cari: ".cari" });
  for (const nama of Object.keys(EKSTENSI_UPDATE)) {
    await buka(`/replika/${nama}`, `${SIAP} && [...document.images].every((i) => i.complete)`, nama);
    await foto(nama, { kartu: KOTAK_EKSTENSI_UPDATE.kartu, kartuTog: KOTAK_EKSTENSI_UPDATE.kartuTog, muatUlang: KOTAK_EKSTENSI_UPDATE.muatUlang, versi: KOTAK_EKSTENSI_UPDATE.versi });
  }

  // 4. Editor Scalev dengan panel NikahKit asli.
  const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
  const cariNk = (sel) => `[...r.querySelectorAll(${JSON.stringify(sel.split("|")[0])})].find((n) => ${JSON.stringify(sel.split("|")[1] || "")} === "" || n.textContent.replace(/\\s+/g, " ").trim().includes(${JSON.stringify(sel.split("|")[1] || "")}))`;
  const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
  const adaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel, ms);
  const tanpaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, ms);
  const lepasFokus = () => js(`document.getElementById("nk-panel-host")?.shadowRoot?.activeElement?.blur(); document.activeElement?.blur(); true`);
  const gulirRail = (y) => nk(`(() => { const n = r.querySelector(".nk-rail"); n.scrollTop = ${y}; return true; })()`);
  async function bukaStudio(cfg) {
    await buka("/studio", `!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
    await js(`window.boot(${JSON.stringify({ doc: undangan, info: INFO, dash: "", dirty: false, ...cfg })})`);
    await until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return document.documentElement.dataset.nkPanel === "open" && !!r && !!r.querySelector(".nk-rail__foot"); })()`, "panel");
    await until(`(() => { const d = document.getElementById("pv").contentDocument, i = d && d.querySelector(".inv-cover__img img"); return !!i && i.complete && i.naturalWidth > 0; })()`, "pratinjau", 40000);
    await sleep(2500);
  }
  const ED = { tab: "#nk-tab-button", panel: "nk .nk-panel", head: "nk .nk-panel__head", bantuan: "nk .nk-rail__tool[title=Bantuan]", rail: "nk .nk-rail" };
  const BANNER = { banner: "nk .nk-panel .nk-note--warn", judul: "nk .nk-panel .nk-note--warn b", versi: "nk #nk-versi", update: "nk .nk-panel .nk-note--warn button|Update",
    cara: "nk .nk-panel .nk-note--warn a|Cara update" };
  const BANTUAN = { dialog: "nk .nk-dialog", cek: "nk .nk-dialog button|Cek update", baris: "nk .nk-dialog .nk-update", versi: "nk .nk-dialog #nk-versi" };
  const bukaBantuan = async () => { await gulirRail(9999); await klikNk(".nk-rail__tool[title=Bantuan]"); await adaNk(".nk-dialog .nk-update"); };
  const tutupBantuan = async () => { await klikNk(".nk-dialog .nk-panel__head button"); await tanpaNk(".nk-dialog"); await gulirRail(0); };
  // Cek update ditahan sampai __lepasUpdate supaya "Memeriksa..." bisa difoto.
  const tahanCek = (u) => js(`window.atur({ update: new Promise((r) => { window.__lepasUpdate = () => r(${JSON.stringify(u)}); }) }) && true`);

  // a. Versi baru ada: Code → tab NikahKit → banner.
  await bukaStudio({ update: ADA });
  await js(`document.getElementById("tabCode").click()`);
  await until(`document.documentElement.dataset.nkPanel !== "open"`, "panel tertutup");
  await foto("ed-kode", { tab: "#nk-tab-button" }, { tunggu: 600 });
  await js(`document.getElementById("nk-tab-button").click()`);
  await adaNk(".nk-panel .nk-note--warn|tersedia");
  await lepasFokus();
  await foto("nk-banner", { ...ED, ...BANNER }, { tunggu: 800 });
  await gulirRail(9999);
  await foto("nk-gulir", { ...ED, ...BANNER });
  await klikNk(".nk-rail__tool[title=Bantuan]");
  await adaNk(".nk-dialog .nk-update .nk-note--warn");
  await lepasFokus();
  await foto("nk-bantuan", { ...BANTUAN, kotak: "nk .nk-dialog .nk-note--warn" });
  await tahanCek(ADA);
  await klikNk(".nk-dialog button|Cek update");
  await adaNk(".nk-dialog .nk-hint|Memeriksa");
  await foto("nk-bantuan-cek", { ...BANTUAN, hint: "nk .nk-dialog .nk-hint|Memeriksa" }, { tunggu: 100 });
  await js(`window.__lepasUpdate(); true`);
  await adaNk(".nk-dialog .nk-update .nk-note--warn");
  await tutupBantuan();
  // b. Update → unduhan dimulai, petunjuk muncul.
  await js(`window.atur({ openUpdate: null }) && true`);
  await klikNk(".nk-panel .nk-note--warn button|Update");
  await adaNk(".nk-panel .nk-note--warn .nk-hint|Ekstrak ZIP");
  await lepasFokus();
  const MULAI = { ...ED, ...BANNER, hint: "nk .nk-panel .nk-note--warn .nk-hint" };
  await foto("nk-mulai", MULAI);
  await js(`document.body.insertAdjacentHTML("beforeend", ${JSON.stringify(GELEMBUNG)}); true`);
  await foto("nk-mulai-unduh", { ...MULAI, gelembung: "#gelembung", folder: "#bukaFolder" });

  // c. Sesudah update dan muat ulang: tanpa banner; Bantuan → Sudah versi terbaru.
  await bukaStudio({ update: TERBARU });
  await js(`document.getElementById("tabCode").click()`);
  await until(`document.documentElement.dataset.nkPanel !== "open"`, "panel tertutup");
  await foto("ed-kode-baru", { tab: "#nk-tab-button" }, { tunggu: 600 });
  await js(`document.getElementById("nk-tab-button").click()`);
  await until(`document.documentElement.dataset.nkPanel === "open"`, "panel terbuka");
  await lepasFokus();
  await foto("nk-baru", ED, { tunggu: 1200 });
  await gulirRail(9999);
  await foto("nk-baru-gulir", ED);
  await klikNk(".nk-rail__tool[title=Bantuan]");
  await adaNk(".nk-dialog .nk-hint|Sudah versi terbaru");
  await lepasFokus();
  await foto("nk-baru-bantuan", { ...BANTUAN, hint: "nk .nk-dialog .nk-hint|Sudah versi terbaru" });
  await tahanCek(TERBARU);
  await klikNk(".nk-dialog button|Cek update");
  await adaNk(".nk-dialog .nk-hint|Memeriksa");
  await foto("nk-baru-cek", { ...BANTUAN, hint: "nk .nk-dialog .nk-hint|Memeriksa" }, { tunggu: 100 });
  await js(`window.__lepasUpdate(); true`);

  // d. Langganan habis: Update → Khusus member aktif.
  await bukaStudio({ update: ADA, openUpdate: { error: "not_licensed" } });
  await lepasFokus();
  await foto("nk-banner-2", { ...ED, ...BANNER }, { tunggu: 800 });
  await klikNk(".nk-panel .nk-note--warn button|Update");
  await adaNk(".nk-panel .nk-note--warn .nk-hint|Khusus member aktif");
  await lepasFokus();
  await foto("nk-member", { ...ED, ...BANNER, hint: "nk .nk-panel .nk-note--warn .nk-hint" });
  // Panel memeriksa akses lagi saat kabar akun datang (App.jsx useAccess; fokus hanya sekali per menit): langganan sudah habis →
  // gerbang "Langganan habis." dengan Pilih paket.
  await js(`window.atur({ ent: { signedIn: true, features: ["design"], license: "expired", plan: null, daysLeft: null, kreator: null,
    wedding: { slug: "${W}", assigned: true, owned: true, dashboard: "" } } }) && window.postMessage({ nk: "nk-ext-event", op: "auth" }, "*") || true`);
  await adaNk(".nk-note|Langganan habis");
  await lepasFokus();
  await foto("nk-habis", { tab: "#nk-tab-button", panel: "nk .nk-panel", note: "nk .nk-note|Langganan habis", pilih: "nk .nk-gate .nk-btn|Pilih paket", chip: "nk .nk-account" });

  fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
  console.log(`selesai: ${Object.keys(manifest.layar).length} layar`);
} finally {
  ws.close();
  tutup();
}
