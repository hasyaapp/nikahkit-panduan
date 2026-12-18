// node src/kreator-terbitkan/rekam-layar.mjs [buku-tamu|terbitkan|serahkan ...]  →  public/kreator-<video>/layar/*.png (3x,
// tajam di render 4K) dan src/kreator-<video>/layar.json. Tanpa argumen: ketiga video.
// Jendela Chrome 1280 x 800: kotak elemen dalam px CSS jendela (y 0 = atas bilah tab, isi halaman mulai di y 85). Layar HP
// (undangan terbit, Dashboard pasangan): isi peramban HP 390 x 724, kotak dalam px CSS isi itu.
// Yang asli: panel NikahKit di editor Scalev tiruan, jendela Buku Tamu dan jendela PIN (nikahkit/dist, chrome.runtime
// tiruan), undangan demo Rani & Dimas (template Garden Stroll dari R2), Dashboard pasangan (server/pages/panel, hasil
// build). Jaringan keluar dijawab tiruan lewat CDP Fetch: worker Nikahin (ucapan dan RSVP undangan, tanpa menyentuh
// produksi), pemutar YouTube (gambar video dengan bilah putar), musik YouTube dimatikan. Dasbor Scalev dan WhatsApp Web =
// replika (replika.mjs). Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Jam beku 3 Des 2026 19.42 WIB.
// CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-landing/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { favWa } from "../../../anim/ui/whatsapp.mjs";
import { COUPLE, jawabBukuTamu, jawabPin, LINK, PIN, scalevLp, studio, tiruanEkstensi, W, waWeb } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const REPO = path.join(here, "..", "..", "..", "..");
const PUBLIC = path.join(here, "..", "..", "public");
const DIST = path.join(REPO, "nikahkit", "dist");
const PANEL = path.join(REPO, "server", "pages", "panel", "scalev_panel.html");
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const API = "https://api.nikahin.id"; // host API dashboard dan ekstensi sejak 17 Des; tanpa ini panggilannya sampai ke produksi
const DEMO = "https://assets.nikahin.workers.dev/brand-assets/templates/garden-stroll/demo.html";
const SEKARANG = Date.parse("2026-12-03T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const HP = { w: 390, h: 724 };
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const UA_HP = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const VIDEO = PILIH.length ? PILIH : ["buku-tamu", "terbitkan", "serahkan"];

// ---- Undangan demo Rani & Dimas sebagai halaman klien: ID undangan contoh, ucapan dan RSVP tersambung ke worker (seperti
// halaman terbit: data-inv-endpoint dan data-inv-wedding; pratinjau editor membuangnya sendiri, nikahkit/src/kit.js),
// tanpa mode demo ----
const undangan = (await (await fetch(DEMO)).text()).split('"weddingId":"contoh"').join(`"weddingId":"${W}"`)
  .replace("<body data-nk-demo ", "<body ").replace('<div class="inv-wishes__app" ', `<div class="inv-wishes__app" data-inv-endpoint="${WORKER}" data-inv-wedding="${W}" `);
if (!undangan.includes(`"weddingId":"${W}"`) || !undangan.includes(`data-inv-wedding="${W}"`) || undangan.includes("data-nk-demo ")) throw new Error("undangan demo berubah bentuk");
// Ucapan yang sudah masuk di undangan terbit (GET worker) dan jawaban kirim (POST).
const UCAPAN = [["Dewi Lestari", "Selamat menempuh hidup baru, Rani dan Dimas! Semoga sakinah, mawadah, warahmah.", "hadir"],
  ["Om Hendra & Tante Lia", "Barakallahu lakuma. Doa terbaik untuk kalian berdua.", "hadir"]];
const ucapanWorker = () => ({ ok: true, comments: UCAPAN.map(([name, message, attendance], i) => ({ id: i + 1, name, message, attendance, created_at: new Date(SEKARANG - (i + 1) * 36e5).toISOString() })),
  pagination: { total: UCAPAN.length }, stats: { hadir: 2, hadir_orang: 4, ragu: 0 } });
// Pemutar YouTube tiruan: gambar video (disisipkan sebagai data URL, karena gambar dari iframe lintas-asal belum tentu
// termuat saat difoto) dengan bilah putar (sedang diputar).
const gambarYt = async (id) => "data:image/jpeg;base64," + Buffer.from(await (await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)).arrayBuffer()).toString("base64");
const PEMUTAR = (gambar) => `<!doctype html><style>html,body{margin:0;height:100%;background:#000;overflow:hidden;font-family:Roboto,Arial,sans-serif}
img{width:100%;height:100%;object-fit:cover}.bar{position:absolute;left:0;right:0;bottom:0;height:44px;background:linear-gradient(transparent,rgba(0,0,0,.6))}
.p{position:absolute;left:10px;right:10px;bottom:34px;height:3px;background:rgba(255,255,255,.3)}.p i{position:absolute;left:0;top:0;bottom:0;width:18%;background:#f00}.p b{position:absolute;left:18%;top:-4px;width:11px;height:11px;margin-left:-5px;border-radius:50%;background:#f00}
.c{position:absolute;left:12px;bottom:8px;display:flex;align-items:center;gap:14px;color:#fff;font-size:12px}</style>
<img src="${gambar}"><div class="bar"></div><div class="p"><i></i><b></b></div>
<div class="c"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><rect x="5" y="4" width="4" height="16"/><rect x="15" y="4" width="4" height="16"/></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7"/></svg>0:41 / 3:52</div>`;

// ---- Dashboard pasangan (server/pages/panel): undangan baru, Ringkasan undangan serba 0 (= kirim-undangan) ----
const REKAP = { rsvp: [], comments: [], guest_views: [], checkins: [], event: { title: "Akad Nikah", start: "2027-02-14T08:00", tz: "+07:00" },
  summary: { total_orang: 0, hadir: 0, ragu: 0, tidak: 0, total: 0, checkin: 0, ucapan: 0, guests_opened: 0, views_total: 0 } };
function apiPanel(route, body) {
  if (route === "/sign-tokens") return { ok: true, weddingId: W, tokens: {}, ...(body.link ? { couple: COUPLE } : {}) };
  if (route === "/rekap") return { ok: true, ...REKAP };
  return { ok: true };
}

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { kursi: { title: "Kursi Kreator · Nikahin", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev }, studio: { title: "Landing Page Studio", fav: favScalev },
  wa: { title: "WhatsApp", fav: favWa } };
const aktif = (t) => ({ ...t, active: true });
const STUDIO_URL = `app.scalev.com/pages/${W}/edit`;
const BILAH = {
  lp: { tabs: [TAB.kursi, aktif(TAB.lp)], url: "app.scalev.com/pages" },
  "lp-2": { tabs: [TAB.kursi, aktif(TAB.lp), TAB.studio], url: "app.scalev.com/pages" },
  studio: { tabs: [TAB.kursi, TAB.lp, aktif(TAB.studio)], url: STUDIO_URL },
  wa: { tabs: [TAB.kursi, TAB.lp, TAB.studio, aktif(TAB.wa)], url: "web.whatsapp.com" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"));
const THUMB = (id) => `${WORKER}/templates/thumb/${id}?v=1`;
const TPL_DAFTAR = JSON.stringify(PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: THUMB(t.meta.id) })));
// ---- Server lokal ----
const WA_LAYAR = {};
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  const p = url.pathname, tahap = url.searchParams.get("tahap") || "";
  if (p === "/studio") return kirim("text/html; charset=utf-8", studio("Undangan Rani &amp; Dimas"));
  if (p === "/lp") return kirim("text/html; charset=utf-8", scalevLp(tahap ? "/ext/buku-tamu.html?tahap=" + tahap : ""));
  if (p === "/nk-main.js") return kirim("text/javascript", fs.readFileSync(path.join(DIST, "nk-main.js")));
  if (p === "/ext/buku-tamu.html") return kirim("text/html; charset=utf-8", tiruanEkstensi(fs.readFileSync(path.join(DIST, "buku-tamu.html"), "utf8"), jawabBukuTamu(tahap)));
  if (p === "/tpl/daftar") return kirim("application/json", TPL_DAFTAR);
  const tpl = /^\/tpl\/([a-z0-9-]+)$/.exec(p), entri = tpl && PAKET_TPL.find((t) => t.meta.id === tpl[1]);
  if (entri) return kirim("application/json", JSON.stringify(entri));
  if (p === "/ext/pin.html") return kirim("text/html; charset=utf-8", tiruanEkstensi(fs.readFileSync(path.join(DIST, "pin.html"), "utf8"), jawabPin(tahap)));
  const ext = /^\/ext\/([a-z0-9/.-]+\.(js|css|svg|png))$/.exec(p);
  if (ext && !ext[1].includes("..")) return kirim({ js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png" }[ext[2]], fs.readFileSync(path.join(DIST, ext[1])));
  if (p === "/undangan") return kirim("text/html; charset=utf-8", undangan);
  if (p.startsWith("/wa/") && WA_LAYAR[p.slice(4)]) return kirim("text/html; charset=utf-8", WA_LAYAR[p.slice(4)]);
  if (p === "/sampul.png") return kirim("image/png", fs.readFileSync(path.join(PUBLIC, "kreator-terbitkan", "layar", "hp-sampul.png")));
  if (p === "/dashboard") return kirim("text/html; charset=utf-8", fs.readFileSync(PANEL, "utf8").split(/https:\/\/(?:wedding-guestbook\.nikahin\.workers\.dev|api\.nikahin\.id)/).join(`http://127.0.0.1:${server.address().port}/api`));
  if (p.startsWith("/api/")) {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(apiPanel(p.slice(4), raw ? JSON.parse(raw) : {}))); });
    return;
  }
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
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 300 && !target; i++) {
  await sleep(200);
  try { const port = fs.readFileSync(path.join(prof, "DevToolsActivePort"), "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { chrome.kill(); throw new Error(`Chrome tidak siap: ${CHROME}`); }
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
  if (r) fs.writeFileSync("/tmp/layar-gagal.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} (lihat /tmp/layar-gagal.png)`);
};

// Jaringan keluar: jawaban tiruan.
const b64 = (s) => Buffer.from(s).toString("base64");
const jawabJson = (requestId, data) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify(data)),
  responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url);
  try {
    if (u.hostname === "wedding-guestbook.nikahin.workers.dev" || u.origin === API) {
      const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(REPO, "nikahkit", "templates", th[1], "thumb.jpg");
      if (th) return await send("Fetch.fulfillRequest", { requestId, responseCode: fs.existsSync(file) ? 200 : 404, body: fs.existsSync(file) ? fs.readFileSync(file).toString("base64") : "",
        responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }] });
      if (request.method === "OPTIONS") return await send("Fetch.fulfillRequest", { requestId, responseCode: 204, responseHeaders: [{ name: "Access-Control-Allow-Origin", value: "*" },
        { name: "Access-Control-Allow-Headers", value: "*" }, { name: "Access-Control-Allow-Methods", value: "GET,POST,OPTIONS" }] });
      if (request.method === "POST") { const at = new Date(SEKARANG).toISOString(); return await jawabJson(requestId, { ok: true, comment: { id: 9, created_at: at }, rsvp: { id: 9, created_at: at, edit_token: "contoh" } }); }
      return await jawabJson(requestId, ucapanWorker());
    }
    const yt = /\/embed\/([A-Za-z0-9_-]+)/.exec(u.pathname);
    if (/youtube(-nocookie)?\.com$/.test(u.hostname) && yt) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(PEMUTAR(await gambarYt(yt[1]))), responseHeaders: [{ name: "Content-Type", value: "text/html" }] });
    if (/youtube\.com$/.test(u.hostname)) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(""), responseHeaders: [{ name: "Content-Type", value: "text/javascript" }] });
    return await send("Fetch.continueRequest", { requestId });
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
// Tangkapan diam: animasi muncul undangan (nk-aos) dan slide sampul dimatikan lewat pilihan sistem "kurangi gerakan", jadi
// isi yang digulir langsung tampak utuh seperti sesudah animasinya selesai.
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const ukuran = async (h) => {
  await send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
};
const hp = async () => {
  await send("Emulation.setDeviceMetricsOverride", { width: HP.w, height: HP.h, deviceScaleFactor: DSF, mobile: true });
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await send("Emulation.setUserAgentOverride", { userAgent: UA_HP, platform: "Linux armv8l" });
};

// Kotak elemen: "pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja, "sub:" = kotak potongan `teks` itu
// sendiri di dalam elemen. Awalan dokumen: "nk " (shadow root panel NikahKit), "pv " (pratinjau editor), "pin " (jendela
// PIN), "bt " (Buku Tamu). dy = tinggi bilah Chrome di atas isi (0 untuk layar HP).
const KOTAK = `(spec, dy0) => {
  const out = {}, host = document.getElementById("nk-panel-host");
  const frame = (sel) => { const f = document.querySelector(sel); return f && f.contentDocument ? [f.contentDocument, f.getBoundingClientRect()] : [null]; };
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    const pre = /^(nk|pv|pin|bt) /.exec(raw);
    if (pre) {
      raw = raw.slice(pre[0].length);
      if (pre[1] === "nk") root = host && host.shadowRoot;
      else { const [d, b] = frame({ pv: "#pv", pin: "#nk-pin-frame iframe", bt: "#nk-buku-tamu-frame" }[pre[1]]); root = d; if (b) { dx = b.left; dy = b.top; } }
    }
    if (!root) continue;
    const mode = /^(isi|sub):/.exec(raw) ? raw.slice(0, 3) : "", [css, text] = (mode ? raw.slice(4) : raw).split("|");
    const el = [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    let b = el.getBoundingClientRect();
    const doc = el.ownerDocument, r = doc.createRange();
    if (mode === "isi") { r.selectNodeContents(el); b = r.getBoundingClientRect(); }
    if (mode === "sub") {
      const w = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) { const i = n.data.indexOf(text); if (i >= 0) { r.setStart(n, i); r.setEnd(n, i + text.length); b = r.getBoundingClientRect(); break; } }
    }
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
// Huruf dan gambar yang terlihat (juga di iframe dan panel) sudah termuat, dokumen iframe selesai dimuat (gambar latar CSS
// pratinjau), animasi UI selesai, lalu dua bingkai; paling lama 8 detik.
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

let manifest, OUT, VID;
const mulai = (video) => {
  VID = "kreator-" + video;
  OUT = path.join(PUBLIC, VID, "layar");
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, hp: [HP.w, HP.h], sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const simpan = () => fs.writeFileSync(path.join(SRC, VID, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
// Tangkapan isi jendela (atau isi HP bila `hp`), kotak dari spec.
async function foto(name, spec = {}, { ponsel = false, tunggu = 300 } = {}) {
  await settle();
  await sleep(tunggu);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${ponsel ? 0 : CHROME_TOP})`);
  // clip dihitung dari atas dokumen, jadi halaman yang digulir ikut posisi gulirnya.
  const [sx, sy] = await js(`[scrollX, scrollY]`);
  const clip = ponsel ? { x: sx, y: sy, width: HP.w, height: HP.h } : { x: sx, y: sy, width: JENDELA.w, height: VIEW };
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...(ponsel ? { hp: true } : {}) };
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
const buka = async (url, siap, what) => { await send("Page.navigate", { url: LOKAL + url }); await until(siap, what); };

// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
const klikNk = (sel) => nk(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...r.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
// Halaman buatan NikahKit langsung membuka panel saat editor dimuat (nikahkit/src/main.jsx mount), tanpa klik tab.
async function bukaStudio(cfg = {}) {
  await buka("/studio", `!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
  await js(`window.boot(${JSON.stringify({ doc: undangan, ...cfg, buka: false })})`);
  await until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return document.documentElement.dataset.nkPanel === "open" && !!r && !!r.querySelector(".nk-rail__foot") && /Tersimpan/.test(r.querySelector(".nk-rail__foot").textContent); })()`, "panel");
  await until(`(() => { const d = document.getElementById("pv").contentDocument, i = d && d.querySelector(".inv-cover__img img"); return !!i && i.complete && i.naturalWidth > 0; })()`, "pratinjau", 40000);
  await sleep(2500);
}
const ED = { simpan: "#simpan", terbitkan: "#terbitkan", alat: "isi:.alat", foot: "nk .nk-rail__foot", bagikan: "nk .nk-rail__tool[title=Bagikan]", pv: "#pv", tab: "#nk-tab-button" };
const BAGIKAN = { dialog: "nk .nk-dialog", salin: "nk .nk-dialog button|Salin tautan umum", url: "nk .nk-share-url" };
const bukaBagikan = async () => { await klikNk(".nk-rail__tool[title=Bagikan]"); await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-dialog .nk-share-url")`, "Bagikan"); };
// Badan dialog Bagikan digulir sampai bagian Untuk pengantin di atas.
const gulirBagikan = (h3) => nk(`(() => { const b = r.querySelector(".nk-dialog .nk-panel__body"); const h = [...b.querySelectorAll("h3")].find((x) => x.textContent.includes(${JSON.stringify(h3)})); b.scrollTop = h.offsetTop - b.offsetTop - 12; return true; })()`);
// Jendela PIN (pin-frame.js): tinggi kartu mengikuti isi, seperti pesan "height" dari pin.js (yang dikirim ke app.scalev.com).
const pinDoc = `document.querySelector("#nk-pin-frame iframe").contentDocument`;
const pinSiap = async (cek) => {
  await until(`(() => { const d = ${pinDoc}; return d && d.readyState === "complete" && ${cek}; })()`, "jendela PIN");
  await js(`(() => { const f = document.querySelector("#nk-pin-frame iframe"); f.parentElement.style.transition = "none"; f.parentElement.style.height = Math.ceil(f.contentDocument.body.offsetHeight) + "px"; return true; })()`);
};
const PINK = { kartu: "#nk-pin-frame > div", id: "pin #slugline", email: "pin #email", pin: "pin #pincard", status: "pin #state", biz: "pin #biz", hubungkan: "pin #connect",
  bizkartu: "pin .card|Bisnis yang dihubungkan" };

for (const v of VIDEO) {
  mulai(v);
  if (v === "buku-tamu") {
    await bilah("lp-2", "studio");
    // Editor (undangan sudah disimpan), lalu Landing Pages dengan menu Buku Tamu.
    await bukaStudio();
    await foto("editor", ED);
    await buka("/lp", `document.fonts.status === "loaded"`, "Landing Pages");
    await foto("lp", { biz: "#biz", menu: "#menu-bt", lp: "#menu-lp", baris: "#baris-rani" });
    const BT = { email: "bt #email", keluar: "bt #logout" };
    await buka("/lp?tahap=memuat", `(() => { const d = document.getElementById("nk-buku-tamu-frame").contentDocument; return d && /Memuat undangan/.test(d.getElementById("list").textContent); })()`, "Memuat undangan");
    await foto("bt-memuat", { ...BT, memuat: "bt #list p", menu: "#menu-bt" });
    await buka("/lp?tahap=daftar", `(() => { const d = document.getElementById("nk-buku-tamu-frame").contentDocument; return d && !!d.querySelector("#list button.card"); })()`, "daftar undangan");
    const KARTU = { kartu: "bt #list button.card|Rani", nama: "bt #list button.card strong|Rani", id: `bt sub:#list button.card|/${W}`, status: "bt sub:#list button.card|Belum terbit",
      ringkas: "bt sub:#list button.card|Ucapan 0 (tampil 0) · Hadir 0 orang · Tidak 0 · Ragu 0", cari: "bt #list-q", daftar: "bt #list" };
    await foto("bt-daftar", { ...BT, ...KARTU, menu: "#menu-bt" });
    await js(`(() => { const d = document.getElementById("nk-buku-tamu-frame").contentDocument, q = d.getElementById("list-q"); q.focus(); q.value = "Rani"; q.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
    await until(`document.getElementById("nk-buku-tamu-frame").contentDocument.querySelectorAll("#list button.card").length === 1`, "hasil cari");
    await foto("bt-cari", { cari: "bt #list-q", kartu: "bt #list button.card|Rani" });
    await js(`document.getElementById("nk-buku-tamu-frame").contentDocument.querySelector("#list button.card").click()`);
    await until(`!document.getElementById("nk-buku-tamu-frame").contentDocument.getElementById("detail").hidden`, "detail");
    const DET = { judul: "bt #detail-title", ringkasan: "bt #bt-summary", tab: "bt [role=tablist]", ucapan: "bt #comments-card", rsvp: "bt #tab-rsvp", kembali: "bt #back" };
    await foto("bt-detail", DET);
    await buka("/lp?tahap=pantau", `(() => { const d = document.getElementById("nk-buku-tamu-frame").contentDocument; return d && !!d.querySelector("#list button.card"); })()`, "daftar pantau");
    await js(`document.getElementById("nk-buku-tamu-frame").contentDocument.querySelector("#list button.card").click()`);
    await until(`(() => { const d = document.getElementById("nk-buku-tamu-frame").contentDocument; return !d.getElementById("detail").hidden && d.querySelectorAll("#comments li.item").length > 0; })()`, "detail pantau");
    await foto("bt-pantau", DET);
  }

  if (v === "terbitkan") {
    await bilah("studio", "wa");
    await bukaStudio({ dirty: true });
    await foto("editor", ED);
    await bukaBagikan();
    await foto("bagikan-belum", { ...ED, ...BAGIKAN, kuning: "nk .nk-dialog .nk-note--warn" });
    await klikNk(".nk-dialog .nk-panel__head button");
    await js(`window.proses(true)`);
    await foto("proses", ED);
    await js(`window.proses(false); window.atur({ dirty: false })`);
    await foto("terbit", ED);
    await bukaBagikan();
    await foto("bagikan", { ...ED, ...BAGIKAN });
    await klikNk(".nk-dialog button|Salin tautan umum");
    await until(`/Tersalin/.test(document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-dialog").textContent)`, "Tersalin");
    await foto("bagikan-tersalin", { ...ED, ...BAGIKAN, tersalin: "nk .nk-dialog p.nk-hint|Tersalin." }, { tunggu: 100 });
    await gulirBagikan("Untuk pengantin");
    await foto("bagikan-pengantin", { ...ED, pengantin: "nk .nk-dialog h3|Untuk pengantin", kirim: "nk .nk-dialog a|Kirim undangan", dashboard: "nk .nk-dialog a|Buka Dashboard",
      kelola: "nk .nk-dialog button|Kelola PIN dashboard" });
    // Pratinjau editor digulir ke Ucapan & RSVP.
    await klikNk(".nk-dialog .nk-panel__head button");
    await js(`(() => { const d = document.getElementById("pv").contentDocument; d.getElementById("rsvp").scrollIntoView(); return true; })()`);
    await foto("pratinjau", { ...ED, rsvp: "pv #rsvp .inv-wishes__form" });

    // HP: undangan terbit di nikahin.id/rani-dimas.
    await hp();
    await buka("/undangan", `document.readyState === "complete" && !!document.querySelector(".inv-cover__open")`, "undangan");
    await sleep(1500);
    await foto("hp-sampul", { buka: ".inv-cover__open", nama: ".inv-cover__names" }, { ponsel: true, tunggu: 800 });
    await js(`document.querySelector(".inv-cover__open").click()`);
    await sleep(1500);
    await js(`(() => { const s = document.getElementById("videos"); scrollTo(0, s.getBoundingClientRect().top + scrollY - 40); return true; })()`);
    await sleep(1200);
    await foto("hp-video", { putar: ".nk-video__play", video: ".nk-video__frame" }, { ponsel: true, tunggu: 600 });
    // Di HP, Putar membuka video selayar penuh (lightbox) dengan tombol tutup di bawah.
    await js(`document.querySelector(".nk-video__play").click()`);
    await until(`[...document.querySelectorAll("iframe")].some((f) => /embed/.test(f.src))`, "pemutar");
    // iframe pemutar lintas-asal: tidak terbaca settle(), beri waktu sampai tergambar.
    await sleep(5000);
    await foto("hp-putar", { video: "iframe[src*=embed]" }, { ponsel: true, tunggu: 600 });
    await js(`(() => { const d = document.querySelector("dialog.nk-lightbox--video[open]"); d.querySelector(".nk-lightbox__close").click(); return true; })()`);
    await until(`!document.querySelector("dialog.nk-lightbox--video[open]")`, "lightbox video tertutup");
    await sleep(600);
    await js(`(() => {
      const f = document.querySelector(".inv-wishes__form"), set = (n, v) => { const el = f.querySelector("[name=" + n + "]"); el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); };
      set("name", "Rina WO"); set("guests", "2"); f.querySelector("[name=side][value=Rani]").click(); set("message", "Selamat menempuh hidup baru, Rani & Dimas! Semoga bahagia selalu.");
      const s = f.querySelector(".inv-wishes__submit"); scrollTo(0, s.getBoundingClientRect().top + scrollY - ${HP.h} + 140); return true; })()`);
    await sleep(1200);
    await foto("hp-isi", { kirim: ".inv-wishes__submit", ucapan: ".inv-wishes__form textarea" }, { ponsel: true, tunggu: 600 });
    await js(`document.querySelector(".inv-wishes__submit").click()`);
    await until(`!document.querySelector(".inv-wishes__thanks").hidden`, "terima kasih");
    await js(`(() => { const t = document.querySelector(".inv-wishes__thanks"); scrollTo(0, t.getBoundingClientRect().top + scrollY - 120); return true; })()`);
    await sleep(1200);
    await foto("hp-terkirim", { terima: ".inv-wishes__thanks" }, { ponsel: true, tunggu: 600 });

    // WhatsApp Web: tautan umum dikirim ke chat sendiri.
    await ukuran(VIEW);
    WA_LAYAR.sendiri = waWeb({ buka: "saya", gelembung: [{ teks: LINK, jam: "19.44", pratinjau: { img: "/sampul.png", judul: "Undangan Pernikahan Rani & Dimas", situs: "nikahin.id" } }] });
    await buka("/wa/sendiri", `document.readyState === "complete"`, "WhatsApp sendiri");
    await foto("wa-sendiri", { gelembung: "#gelembung", tautan: "#gelembung a", chat: "#chat-saya" });
  }

  if (v === "serahkan") {
    await bilah("lp", "studio", "wa");
    await buka("/lp", `document.fonts.status === "loaded"`, "Landing Pages");
    await foto("lp", { baris: "#baris-rani", nama: "#nama-rani" });
    await bukaStudio();
    await foto("editor", ED);
    await bukaBagikan();
    await gulirBagikan("Untuk pengantin");
    await foto("bagikan", { ...ED, pengantin: "nk .nk-dialog h3|Untuk pengantin", kirim: "nk .nk-dialog a|Kirim undangan", dashboard: "nk .nk-dialog a|Buka Dashboard",
      pinjudul: "nk .nk-dialog h3|PIN dashboard", kelola: "nk .nk-dialog button|Kelola PIN dashboard", pinhint: "nk .nk-dialog p|PIN hanya tampil" });
    // Jendela PIN, belum punya PIN.
    await klikNk(".nk-dialog button|Kelola PIN dashboard");
    await pinSiap(`!d.getElementById("create").hidden && /Belum terhubung/.test(d.getElementById("biz").textContent) && /Kreator Nikahin/.test(d.getElementById("license").textContent)`);
    await foto("pin-belum", { ...PINK, buat: "pin #create" });
    await js(`${pinDoc}.getElementById("create").click()`);
    await pinSiap(`!d.getElementById("pin").hidden`);
    await foto("pin-dibuat", { ...PINK, angka: "pin #pin", wa: "pin #handover", pesan: "pin #msg" });
    await js(`${pinDoc}.getElementById("handover").click()`);
    await pinSiap(`/WhatsApp dibuka/.test(d.getElementById("msg").textContent)`);
    const dibuka = await js(`document.querySelector("#nk-pin-frame iframe").contentWindow.__dibuka`);
    manifest.pesan = new URL(dibuka).searchParams.get("text");
    await foto("pin-wa", { ...PINK, angka: "pin #pin", wa: "pin #handover", pesan: "pin #msg" });
    // Sudah punya PIN (dibuka lagi): Lihat PIN.
    await js(`window.atur({ pin: "aktif" }); document.querySelector("#nk-pin-frame button[aria-label=Tutup]").click(); true`);
    await klikNk(".nk-dialog button|Kelola PIN dashboard");
    await pinSiap(`!d.getElementById("reveal").hidden`);
    await foto("pin-aktif", { ...PINK, lihat: "pin #reveal", baru: "pin #regen" });
    await js(`${pinDoc}.getElementById("reveal").click()`);
    await pinSiap(`!d.getElementById("pin").hidden`);
    await foto("pin-lihat", { ...PINK, angka: "pin #pin", wa: "pin #handover" });

    // WhatsApp Web: pilih chat pengantin, pesan terisi, kirim.
    WA_LAYAR.awal = waWeb({});
    WA_LAYAR.draf = waWeb({ buka: "rani", draf: manifest.pesan });
    WA_LAYAR.terkirim = waWeb({ buka: "rani", gelembung: [{ teks: manifest.pesan, jam: "19.46" }] });
    await buka("/wa/awal", `document.readyState === "complete"`, "WhatsApp");
    await foto("wa-awal", { chat: "#chat-rani", daftar: ".daftar" });
    await buka("/wa/draf", `document.readyState === "complete"`, "WhatsApp draf");
    await foto("wa-draf", { input: "#input", kirim: "#kirim", chat: "#chat-rani" });
    await buka("/wa/terkirim", `document.readyState === "complete"`, "WhatsApp terkirim");
    await foto("wa-terkirim", { gelembung: "#gelembung", pin: "#gelembung code" });

    // HP: Dashboard pasangan dari tautan kedua, PIN, Masuk, Beranda.
    await hp();
    const KELOLA = `/dashboard?w=${W}&link=${encodeURIComponent(LINK)}`;
    await buka(KELOLA, `!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang PIN");
    const GERBANG = { pin: "#pinInput", masuk: "#gateSubmit", kartu: "#gate .card" };
    await foto("gerbang", GERBANG, { ponsel: true });
    await js(`document.getElementById("pinInput").focus()`);
    for (let i = 1; i <= 6; i++) {
      await send("Input.insertText", { text: PIN[i - 1] });
      await foto("gerbang-pin-" + i, GERBANG, { ponsel: true, tunggu: 100 });
    }
    await js(`document.getElementById("gateSubmit").click()`);
    await until(`document.getElementById("gate").hidden && document.getElementById("loading").hidden && (() => { const f = [...document.querySelectorAll("iframe")].find((f) => !f.hidden); const v = f && f.contentDocument.getElementById("homeView"); return v && !v.hidden; })()`, "Beranda");
    await sleep(1500);
    await foto("beranda", {}, { ponsel: true });
  }
  simpan();
  console.log(`selesai ${VID}: ${Object.keys(manifest.layar).length} layar`);
}

ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
