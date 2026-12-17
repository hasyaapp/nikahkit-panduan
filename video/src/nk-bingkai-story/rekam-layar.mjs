// node src/nk-bingkai-story/rekam-layar.mjs  →  public/nk-bingkai-story/layar/*.png (3x, tajam di render 4K) dan
// src/nk-bingkai-story/layar.json. Jendela Chrome 1280 x 800: kotak elemen dalam px CSS jendela (y 0 = atas bilah tab, isi
// halaman mulai di y 85). Klip panduan tanpa narasi untuk halaman Bingkai Story IG.
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (nk-bagikan-undangan/replika.mjs) dengan undangan
// demo Rani & Dimas (Garden Stroll dari R2): Konten > Bingkai Story (Judul, Buka template di Canva, Tautan Story Add Yours,
// Keterangan, Gambar pratinjau), tautan Story ditempel, pratinjau bagian Bingkai Story, Simpan. Worker Nikahin dijawab tiruan
// lewat CDP Fetch (tanpa menyentuh produksi), musik YouTube dimatikan. Bilah atas Chrome = gambar panduan
// (panduan/anim/ui/kit.mjs). Data contoh member Rina WO. Jam beku 3 Des 2026 19.42 WIB. CHROME=<path> untuk browser lain.
// ponytail: penghubung Chrome (send/js/until/settle/foto/bilah) disalin dari nk-undangan-khusus/rekam-layar.mjs; pindahkan ke
// alat/ saat seri NikahKit selesai dibuat ulang.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { DASH, LINK, studio, W } from "../nk-bagikan-undangan/replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const VID = "nk-bingkai-story";
const OUT = path.join(here, "..", "..", "public", VID, "layar");
const DIST = path.join(REPO, "nikahkit", "dist");
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const API = "https://api.nikahin.id"; // host API dashboard dan ekstensi sejak 17 Des; tanpa ini panggilannya sampai ke produksi
const TOKO = "https://tokomu.myscalev.com";
const DEMO = "https://assets.nikahin.workers.dev/brand-assets/templates/garden-stroll/demo.html";
const SEKARANG = Date.parse("2026-12-03T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const STORY = "https://www.instagram.com/stories/rinawo/3512846790123456789/";

// ---- Undangan demo Rani & Dimas sebagai halaman member (seperti nk-bagikan-undangan) ----
const undangan = (await (await fetch(DEMO)).text()).split('"weddingId":"contoh"').join(`"weddingId":"${W}"`)
  .replace("<body data-nk-demo ", "<body ").replace('<div class="inv-wishes__app" ', `<div class="inv-wishes__app" data-inv-endpoint="${WORKER}" data-inv-wedding="${W}" `);
if (!undangan.includes(`"weddingId":"${W}"`) || !undangan.includes(`data-inv-wedding="${W}"`) || undangan.includes("data-nk-demo ")) throw new Error("undangan demo berubah bentuk");
const worker = (route, body, method) => method === "GET" ? [200, { ok: true, comments: [], pagination: { total: 0 }, stats: { hadir: 0, hadir_orang: 0, ragu: 0 } }] : [200, { ok: true }];

// ---- Bilah atas Chrome ----
const TAB = { lp: { title: "Landing Pages", fav: favScalev }, studio: { title: "Landing Page Studio", fav: favScalev } };
const BILAH = { studio: { tabs: [TAB.lp, { ...TAB.studio, active: true }], url: `app.scalev.com/pages/${W}/edit` } };
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"));
const TPL_DAFTAR = JSON.stringify(PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: `${WORKER}/templates/thumb/${t.meta.id}?v=1` })));

// ---- Server lokal (editor) ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  const p = url.pathname;
  if (p === "/studio") return kirim("text/html; charset=utf-8", studio("Undangan Rani &amp; Dimas"));
  if (p === "/nk-main.js") return kirim("text/javascript", fs.readFileSync(path.join(DIST, "nk-main.js")));
  if (p === "/marketing/dashboard.html") return kirim("text/html; charset=utf-8", fs.readFileSync(path.join(DIST, "marketing", "dashboard.html")));
  if (p === "/tpl/daftar") return kirim("application/json", TPL_DAFTAR);
  const tpl = /^\/tpl\/([a-z0-9-]+)$/.exec(p), entri = tpl && PAKET_TPL.find((t) => t.meta.id === tpl[1]);
  if (entri) return kirim("application/json", JSON.stringify(entri));
  const anim = /^\/anim\/(.+)$/.exec(p);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]][0]));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const LOKAL = `http://127.0.0.1:${server.address().port}`;

const PW = path.join(process.env.HOME, "Library/Caches/ms-playwright");
const newest = fs.existsSync(PW) ? fs.readdirSync(PW).filter((d) => /^chromium-\d+$/.test(d)).sort((a, b) => b.split("-")[1] - a.split("-")[1])[0] : null;
const CHROME = process.env.CHROME || path.join(PW, newest ?? "chromium-missing", "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
const prof = fs.mkdtempSync("/tmp/layar-prof-");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  "--disable-web-security", "--autoplay-policy=no-user-gesture-required", `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
const tutup = () => { try { chrome.kill(); } catch {} server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); };
process.on("uncaughtException", (e) => { console.error(e); tutup(); process.exit(1); });
process.on("unhandledRejection", (e) => { console.error(e); tutup(); process.exit(1); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 300 && !target; i++) {
  await sleep(200);
  try { const port = fs.readFileSync(path.join(prof, "DevToolsActivePort"), "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { tutup(); throw new Error(`Chrome tidak siap: ${CHROME}`); }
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
  if (r) fs.writeFileSync("/tmp/layar-gagal-nk.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} (lihat /tmp/layar-gagal-nk.png)`);
};

// Jaringan keluar: worker Nikahin dan halaman tokomu.myscalev.com dijawab tiruan, musik YouTube dimatikan.
const b64 = (s) => Buffer.from(s).toString("base64");
const CORS = [{ name: "Access-Control-Allow-Origin", value: "*" }, { name: "Access-Control-Allow-Headers", value: "*" }, { name: "Access-Control-Allow-Methods", value: "GET,POST,OPTIONS" }];
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url);
  try {
    if (u.origin === WORKER || u.origin === API) {
      const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(REPO, "nikahkit", "templates", th[1], "thumb.jpg");
      if (th) return await send("Fetch.fulfillRequest", { requestId, responseCode: fs.existsSync(file) ? 200 : 404, body: fs.existsSync(file) ? fs.readFileSync(file).toString("base64") : "",
        responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }] });
      if (request.method === "OPTIONS") return await send("Fetch.fulfillRequest", { requestId, responseCode: 204, responseHeaders: CORS });
      let body = {};
      try { body = request.postData ? JSON.parse(request.postData) : {}; } catch {}
      const [code, data] = worker(u.pathname, body, request.method);
      return await send("Fetch.fulfillRequest", { requestId, responseCode: code, body: b64(JSON.stringify(data)), responseHeaders: [{ name: "Content-Type", value: "application/json" }, ...CORS] });
    }
    if (u.origin === TOKO) return await send("Fetch.fulfillRequest", { requestId, responseCode: 404, body: "" });
    if (/youtube(-nocookie)?\.com$/.test(u.hostname)) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(""), responseHeaders: [{ name: "Content-Type", value: "text/javascript" }] });
    return await send("Fetch.continueRequest", { requestId });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: WORKER + "/*" }, { urlPattern: API + "/*" }, { urlPattern: TOKO + "/*" }, { urlPattern: "*://*.youtube.com/*" }, { urlPattern: "*://*.youtube-nocookie.com/*" }] });

await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${SEKARANG} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const ukuran = async (h) => {
  await send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });
  await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
};

// Kotak elemen: "pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja. Awalan dokumen: "nk " (shadow root
// panel NikahKit), "pv " (pratinjau editor), "kirim " / "rekap " (iframe Dashboard pasangan).
const KOTAK = `(spec, dy0) => {
  const out = {}, host = document.getElementById("nk-panel-host");
  const frame = (f) => f && f.contentDocument ? [f.contentDocument, f.getBoundingClientRect()] : [null];
  const ifr = (t) => [...document.querySelectorAll("iframe")].find((f) => f.title === t && !f.hidden);
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    const pre = /^(nk|pv|kirim|rekap) /.exec(raw);
    if (pre) {
      raw = raw.slice(pre[0].length);
      if (pre[1] === "nk") root = host && host.shadowRoot;
      else {
        const [d, b] = frame(pre[1] === "pv" ? document.querySelector("#pv") : ifr(pre[1] === "kirim" ? "Kirim undangan" : "Tamu, ucapan, dan pengaturan"));
        root = d; if (b) { dx = b.left; dy = b.top; }
      }
    }
    if (!root) continue;
    const [raw1, sub] = raw.split(">>"), isi = raw1.startsWith("isi:"), [css, text] = (isi ? raw1.slice(4) : raw1).split("|");
    const cocok = [...root.querySelectorAll(css)].find((n) => (!text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)) && n.getClientRects().length);
    const el = cocok && sub ? cocok.querySelector(sub) : cocok;
    if (!el) continue;
    let b = el.getBoundingClientRect();
    if (isi) { const r = el.ownerDocument.createRange(); r.selectNodeContents(el); b = r.getBoundingClientRect(); }
    if (!b.width || !b.height) continue;
    out[key] = [b.left + dx, b.top + dy + dy0, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
  const anims = docs.flatMap((d) => d.getAnimations());
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...imgs.filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...docs.filter((d) => d !== document && d.readyState !== "complete").map((d) => new Promise((r) => d.defaultView.addEventListener("load", r))),
    ...anims.filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 8000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
// Di editor: pratinjau dimuat ulang tiap perubahan (Undangan khusus: isinya diserahkan editor), tunggu sampulnya tampil lagi.
const PV_SIAP = `(() => { const f = document.getElementById("pv"); if (!f) return true; const d = f.contentDocument, i = d && d.querySelector(".inv-cover__img img");
  return !!i && i.complete && i.naturalWidth > 0 && !d.querySelector("[data-nk-gate]"); })()`;
async function foto(name, spec = {}, { tunggu = 300 } = {}) {
  await until(PV_SIAP, "pratinjau " + name, 30000);
  await settle();
  await sleep(800);
  await sleep(tunggu);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${CHROME_TOP})`);
  const [sx, sy] = await js(`[scrollX, scrollY]`);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { x: sx, y: sy, width: JENDELA.w, height: VIEW, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
async function bilah(...nama) {
  await ukuran(JENDELA.h);
  for (const n of nama) {
    await send("Page.navigate", { url: `${LOKAL}/anim/bilah-${n}` });
    await until(`document.readyState === "complete" && !!document.querySelector("svg")`, n);
    await settle();
    const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
    fs.writeFileSync(path.join(OUT, "bilah-" + n + ".png"), Buffer.from(r.data, "base64"));
    manifest.layar["bilah-" + n] = { kotak: await js(`(${KOTAK_SVG})(${JSON.stringify(ANIM["bilah-" + n][1])})`) };
  }
  await ukuran(VIEW);
}
const buka = async (url, siap, what) => { await send("Page.navigate", { url: url.startsWith("http") ? url : LOKAL + url }); await until(siap, what); };
// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
// "css|teks>>anak": elemen pertama yang cocok berisi teks, lalu anaknya.
const cariNk = (sel) => {
  const [utama, sub] = sel.split(">>"), [css, text = ""] = utama.split("|");
  const el = `[...r.querySelectorAll(${JSON.stringify(css)})].find((n) => ${JSON.stringify(text)} === "" || n.textContent.replace(/\\s+/g, " ").trim().includes(${JSON.stringify(text)}))`;
  return sub ? `(${el})?.querySelector(${JSON.stringify(sub)})` : el;
};
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel, ms);
const INFO_RANI = { publicUrl: LINK, slug: "rani-dimas", id: W, isNew: false };
async function bukaStudio() {
  await buka("/studio", `!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
  await js(`window.boot(${JSON.stringify({ doc: undangan, info: INFO_RANI, dash: DASH, dirty: false })})`);
  await until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return document.documentElement.dataset.nkPanel === "open" && !!r && !!r.querySelector(".nk-rail__foot"); })()`, "panel");
  await until(`(() => { const d = document.getElementById("pv").contentDocument, i = d && d.querySelector(".inv-cover__img img"); return !!i && i.complete && i.naturalWidth > 0; })()`, "pratinjau", 40000);
  await sleep(2500);
}
const ED = { simpan: "#simpan", terbitkan: "#terbitkan", bagikan: "nk .nk-rail__tool[title=Bagikan]", konten: "nk #nk-tab-content", pv: "#pv", tab: "#nk-tab-button" };

// Badan panel digulir sampai elemen `sel` di atas.
const gulirPanel = (sel, atas = 8) => nk(`(() => { const b = r.querySelector(".nk-panel__body"), h = ${cariNk(sel)}; b.scrollTop += h.getBoundingClientRect().top - b.getBoundingClientRect().top - ${atas}; return true; })()`);
// Pratinjau digulir sampai tombol Buka Instagram bagian Bingkai Story di tengah (di atas dok menu undangan).
const gulirPv = () => js(`(() => { const d = document.getElementById("pv").contentDocument, s = d.querySelector("#filter .nk-btn"); d.defaultView.scrollBy(0, s.getBoundingClientRect().top - d.defaultView.innerHeight * 0.55); return true; })()`);
const BS = "nk .nk-acc__head|Bingkai Story";
const KOLOM = { kepala: BS, judul: "nk .nk-field|Judul", canva: "nk a|Buka template di Canva", tautan: "nk .nk-field|Tautan Story Add Yours",
  isiTautan: "nk .nk-field|Tautan Story Add Yours>>input", hint: "nk .nk-hint|Story dari Instagram kamu", keterangan: "nk .nk-field|Keterangan", gambar: "nk .nk-field|Gambar pratinjau" };
const PV = { seksi: "pv #filter", tombol: "pv #filter .nk-btn", judulPv: "pv #filter .nk-sec__title" };

try {
  await bilah(...Object.keys(BILAH));
  await bukaStudio();
  await foto("editor", ED);
  await klikNk("#nk-tab-content");
  await adaNk(".nk-acc__head|Bingkai Story");
  await gulirPanel(".nk-acc__head|Bingkai Story");
  await foto("konten", { ...ED, kepala: BS });
  await klikNk(".nk-acc__head|Bingkai Story");
  await adaNk(".nk-field|Tautan Story Add Yours");
  await gulirPanel(".nk-acc__head|Bingkai Story");
  await gulirPv();
  await foto("bingkai", { ...ED, ...KOLOM, ...PV });
  manifest.kolom = await nk(`(() => { const h = ${cariNk(".nk-acc__head|Bingkai Story")}; const box = h.parentElement; return box.innerText.replace(/\\s+/g, " ").slice(0, 400); })()`);
  manifest.tautanLama = await nk(`${cariNk(".nk-field|Tautan Story Add Yours>>input")}.value`);
  console.log("  kolom:", manifest.kolom, "| tautan lama:", manifest.tautanLama);
  // Tempel tautan Story: isi kolom seperti menempel (input), lalu keluar dari kolom.
  await nk(`(() => { const i = ${cariNk(".nk-field|Tautan Story Add Yours>>input")}; i.focus(); i.select(); return true; })()`);
  await send("Input.insertText", { text: STORY });
  await nk(`(() => { const i = ${cariNk(".nk-field|Tautan Story Add Yours>>input")}; i.dispatchEvent(new Event("change", { bubbles: true })); i.blur(); return true; })()`);
  await sleep(800);
  await gulirPv();
  await foto("tempel", { ...ED, ...KOLOM, ...PV });
  manifest.href = await js(`document.getElementById("pv").contentDocument.querySelector("#filter .nk-btn").getAttribute("href")`);
  console.log("  Buka Instagram ->", manifest.href);
  // Simpan di editor Scalev.
  await js(`window.proses(true, "simpan")`);
  await foto("simpan-proses", ED);
  await js(`window.proses(false, "simpan"); window.atur({ dirty: false })`);
  await foto("simpan-selesai", ED);
  fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
  console.log(`selesai ${VID}: ${Object.keys(manifest.layar).length} layar`);
} finally {
  tutup();
}
