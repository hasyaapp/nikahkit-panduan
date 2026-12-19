// node src/nk-undangan-khusus/rekam-layar.mjs  →  public/nk-undangan-khusus/layar/*.png (3x, tajam di render 4K) dan
// src/nk-undangan-khusus/layar.json. Jendela Chrome 1280 x 800: kotak elemen dalam px CSS jendela (y 0 = atas bilah tab, isi
// halaman mulai di y 85).
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (nk-bagikan-undangan/replika.mjs), dengan
// undangan demo Rani & Dimas (Garden Stroll dari R2): Bagikan > Undangan khusus, Keamanan, Perangkat per tamu, Konten > RSVP &
// Ucapan; halaman tamu = dokumen yang ditulis panel itu sendiri setelah Undangan khusus menyala (gerbang .nk-gate dan
// runtime nk-access asli), isinya = badan tersegel yang dikirim panel ke ekstensi (op seal put); Dashboard pasangan yang
// terpasang (nikahkit/dist/marketing/dashboard.html di tokomu.myscalev.com/kelola): PIN, Kirim, Tamu, Pengaturan.
// Worker Nikahin dijawab tiruan lewat CDP Fetch (tanpa menyentuh produksi): /unlock (tanpa token = 403, tautan tamu = isi,
// perangkat penuh = device_locked), /rsvp, /sign-tokens, /rekap, /device-reset, /open-all. Halaman tokomu.myscalev.com
// dilayani lewat Fetch juga, jadi alamat di QR Kode masuk dan tautan tamu = alamat contoh. Menu pilihan macOS (select) =
// replika dengan teks pilihan dibaca dari <select> panel. Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Data
// contoh member Rina WO (tokomu.myscalev.com). Jam beku 3 Des 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan:
// Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle/foto/bilah) disalin dari nk-bagikan-undangan/rekam-layar.mjs; pindahkan ke
// alat/ saat video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { DASH, LINK, PIN, studio, W } from "../nk-bagikan-undangan/replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const VID = "nk-undangan-khusus";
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

// ---- Data contoh: tamu Rani & Dimas, tautan pribadi dengan kode 6 huruf seperti worker, berpola jelas palsu: TAMU22, TAMU23, ... ----
const TAMU = ["Budi Santoso", "Siti Aminah", "Dewi Lestari", "Keluarga Besar Surya"];
const BUDI = TAMU[0];
const KODE_TAMU = new Map(), ANGKA = "23456789";
const kode = (name) => { const k = name.toLowerCase(), i = KODE_TAMU.size; if (!KODE_TAMU.has(k)) KODE_TAMU.set(k, "TAMU" + ANGKA[(i >> 3) & 7] + ANGKA[i & 7]); return KODE_TAMU.get(k); };
TAMU.forEach(kode);
const tautanTamu = (n) => `${LINK}?to=${encodeURIComponent(n).replace(/%20/g, "+")}&u=${kode(n)}`;

// ---- Undangan demo Rani & Dimas sebagai halaman member (seperti nk-bagikan-undangan) ----
const undangan = (await (await fetch(DEMO)).text()).split('"weddingId":"contoh"').join(`"weddingId":"${W}"`)
  .replace("<body data-nk-demo ", "<body ").replace('<div class="inv-wishes__app" ', `<div class="inv-wishes__app" data-inv-endpoint="${WORKER}" data-inv-wedding="${W}" `);
if (!undangan.includes(`"weddingId":"${W}"`) || !undangan.includes(`data-inv-wedding="${W}"`) || undangan.includes("data-nk-demo ")) throw new Error("undangan demo berubah bentuk");

// ---- Editor: replika nk-bagikan-undangan + lapisan menu pilihan macOS (seperti nk-gaya/studio.mjs) + catatan op seal ----
const MENU_CSS = `.mn{position:absolute;z-index:2147483647;padding:5px 0;border-radius:7px;background:rgba(246,246,246,.98);box-shadow:0 10px 30px rgba(0,0,0,.22),0 0 0 .5px rgba(0,0,0,.22);
  font:13px/22px -apple-system,"SF Pro Text",system-ui,sans-serif;color:#1d1d1f}
.mn div{position:relative;margin:0 5px;padding:0 16px 0 22px;border-radius:4px;white-space:nowrap}.mn div.on{background:#0a64d8;color:#fff}
.mn div i{position:absolute;left:6px;top:0;font-style:normal;font-size:12px}`;
const sisip = (html, s) => { const i = html.lastIndexOf("</body>"); return html.slice(0, i) + s + html.slice(i); };
const studioKhusus = () => sisip(studio("Undangan Rani &amp; Dimas"), `<style>${MENU_CSS}</style><div id="lapis"></div><script>
window.menu = (o) => { document.getElementById("lapis").innerHTML = o ? '<div class="mn" id="mn" style="left:' + o.x + 'px;top:' + o.y + 'px;min-width:' + o.w + 'px">' +
  o.items.map((t) => '<div class="' + (t === o.sorot ? "on" : "") + '">' + (t === o.pilih ? "<i>✓</i>" : "") + t + "</div>").join("") + "</div>" : ""; return true; };
// Badan tersegel tiap versi Undangan khusus (store.js upload -> ext seal put), untuk /unlock tiruan.
window.__segel = {};
const jawabAsli = jawab;
jawab = async (op, d) => { if (op === "seal") { if (d.action === "put") window.__segel[d.hash] = d.body; return { ok: true }; } return jawabAsli(op, d); };
</script>`);

// ---- Dashboard pasangan dan worker tiruan ----
const COUPLE = "Rani & Dimas";
const AKSES = { mode: "pin", quota: 2 };
const dibuat = (m) => new Date(SEKARANG - m * 60000).toISOString();
const state = { gerbang: "pribadi", buka: false, devices: 2 };
function rekap() {
  const views = TAMU.map((n, i) => ({ guest_name: n, token: kode(n), created_at: dibuat(90 - i), view_count: n === BUDI ? 3 : i === 1 ? 1 : 0,
    first_viewed: n === BUDI ? dibuat(60) : i === 1 ? dibuat(40) : null, last_viewed: n === BUDI ? dibuat(5) : i === 1 ? dibuat(40) : null,
    devices: n === BUDI ? state.devices : i === 1 ? 1 : 0, device_quota: n === BUDI || i === 1 ? AKSES.quota : 0 }));
  return { ok: true, rsvp: [], comments: [], guest_views: views, checkins: [], access: AKSES, open_all: state.buka,
    event: { title: "Akad Nikah", start: "2027-02-14T08:00", tz: "+07:00" },
    summary: { total_orang: 0, hadir: 0, ragu: 0, tidak: 0, total: 0, checkin: 0, ucapan: 0, guests_opened: 2, views_total: 4 } };
}
let segelBadan = "";
function worker(route, body, method) {
  if (route === "/unlock") {
    if (state.gerbang === "buka" && body.guestName && body.token === kode(body.guestName)) return [200, { ok: true, body: segelBadan }];
    if (state.gerbang === "terkunci") return [403, { ok: false, error: "device_locked", pin: AKSES.mode === "pin" }];
    return [403, { ok: false, error: "token_invalid" }];
  }
  if (route === "/rsvp") return [200, { ok: true, rsvp: { id: "r1", created_at: new Date(SEKARANG).toISOString() }, editToken: "e1", stats: { hadir: 1, hadir_orang: 1, ragu: 0 } }];
  if (route === "/sign-tokens") {
    const names = Array.isArray(body.names) ? body.names : [];
    return [200, { ok: true, weddingId: W, tokens: Object.fromEntries(names.map((n) => [n, kode(n)])), ...(body.link && !names.length ? { couple: COUPLE } : {}) }];
  }
  if (route === "/rekap") return [200, rekap()];
  if (route === "/device-reset") { state.devices = 0; return [200, { ok: true }]; }
  if (route === "/open-all") { state.buka = body.open === true; return [200, { ok: true, open: state.buka }]; }
  if (method === "GET") return [200, { ok: true, comments: [], pagination: { total: 0 }, stats: { hadir: 0, hadir_orang: 0, ragu: 0 } }];
  return [200, { ok: true }];
}
let dokTamu = "";

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { lp: { title: "Landing Pages", fav: favScalev }, studio: { title: "Landing Page Studio", fav: favScalev },
  tamu: { title: "Undangan Pernikahan Rani & Dimas" }, pribadi: { title: "Undangan ini bersifat pribadi" }, kelola: { title: "Kelola undangan" } };
const aktif = (t) => ({ ...t, active: true });
const ED_URL = `app.scalev.com/pages/${W}/edit`;
const KELOLA = (tab) => `tokomu.myscalev.com/kelola?w=${W}&link=https%3A%2F%2Ftokomu.myscalev.com%2Frani-dimas#${tab}`;
const BILAH = {
  studio: { tabs: [TAB.lp, aktif(TAB.studio)], url: ED_URL },
  "studio-kelola": { tabs: [TAB.lp, aktif(TAB.studio), TAB.kelola], url: ED_URL },
  kirim: { tabs: [TAB.lp, TAB.studio, aktif(TAB.kelola)], url: KELOLA("kirim") },
  // Jendela penyamaran baru: satu tab, alamat undangan biasa tanpa tautan tamu.
  pribadi: { tabs: [aktif(TAB.pribadi)], url: "tokomu.myscalev.com/rani-dimas" },
  "kode-masuk": { tabs: [TAB.lp, TAB.studio, aktif(TAB.tamu)], url: tautanTamu(BUDI).replace("https://", "") },
  tamu: { tabs: [aktif(TAB.tamu)], url: tautanTamu(BUDI).replace("https://", "") },
  terkunci: { tabs: [aktif(TAB.pribadi)], url: tautanTamu(BUDI).replace("https://", "") },
  tamu2: { tabs: [TAB.lp, TAB.studio, aktif(TAB.kelola)], url: KELOLA("tamu") },
  akun: { tabs: [TAB.lp, TAB.studio, aktif(TAB.kelola)], url: KELOLA("akun") },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"));
const TPL_DAFTAR = JSON.stringify(PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: `${WORKER}/templates/thumb/${t.meta.id}?v=1` })));

// ---- Server lokal (editor) ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  const p = url.pathname;
  if (p === "/studio") return kirim("text/html; charset=utf-8", studioKhusus());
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
    if (u.origin === TOKO) {
      const html = u.pathname === "/kelola" ? fs.readFileSync(path.join(DIST, "marketing", "dashboard.html"), "utf8") : u.pathname === "/rani-dimas" ? dokTamu : null;
      if (html) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(html), responseHeaders: [{ name: "Content-Type", value: "text/html; charset=utf-8" }] });
      return await send("Fetch.fulfillRequest", { requestId, responseCode: 404, body: "" });
    }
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
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), tamu: TAMU, layar: {} };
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
const bukaBagikan = async () => { await klikNk(".nk-rail__tool[title=Bagikan]"); await adaNk(".nk-dialog .nk-share-url"); };
const tutupBagikan = async () => { await klikNk(".nk-dialog .nk-panel__head button"); await until(`!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-dialog .nk-share-url")`, "Bagikan tertutup"); };
// Badan dialog Bagikan digulir sampai judul bagian `h3` di atas.
const gulirBagikan = (h3) => nk(`(() => { const b = r.querySelector(".nk-dialog .nk-panel__body"); const h = [...b.querySelectorAll("h3")].find((x) => x.textContent.includes(${JSON.stringify(h3)})); b.scrollTop = h.offsetTop - b.offsetTop - 12; return true; })()`);
// Bagian Undangan khusus: <select> ke-n di dialog (0 = Keamanan, 1 = Perangkat per tamu).
const pilihan = (n) => nk(`(() => { const s = r.querySelectorAll(".nk-dialog select")[${n}], b = s.getBoundingClientRect();
  return { b: [b.left, b.top, b.width, b.height], items: [...s.options].map((o) => o.text), nilai: [...s.options].map((o) => o.value), pilih: s.options[s.selectedIndex].text }; })()`);
// Menu pilihan macOS di atas <select>: pilihan yang tercentang sejajar dengan kotaknya, `sorot` = yang ditunjuk.
async function menu(name, n, sorot, spec) {
  const sel = await pilihan(n), i = sel.items.indexOf(sel.pilih);
  if (!sel.items.includes(sorot)) throw new Error(`pilihan ${sorot} tidak ada: ${sel.items.join(", ")}`);
  await js(`window.menu(${JSON.stringify({ x: Math.round(sel.b[0] - 5), y: Math.round(sel.b[1] + sel.b[3] / 2 - (5 + i * 22 + 11)), w: Math.round(sel.b[2] + 10), items: sel.items, pilih: sel.pilih, sorot })})`);
  await foto(name, { ...spec, mn: "#mn", sorot: `#mn div.on` });
  await js(`window.menu(null)`);
  return sel;
}
const pilih = async (n, label) => {
  const sel = await pilihan(n), v = sel.nilai[sel.items.indexOf(label)];
  await nk(`(() => { const s = r.querySelectorAll(".nk-dialog select")[${n}]; s.value = ${JSON.stringify(v)}; s.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`);
  await until(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot, s = r.querySelectorAll(".nk-dialog select")[${n}]; return s && s.options[s.selectedIndex].text === ${JSON.stringify(label)}; })()`, label);
};
const KHUSUS = { khusus: "nk .nk-dialog h3|Undangan khusus", sakelar: "nk .nk-dialog .nk-switch", hintsakelar: "nk .nk-dialog .nk-toggle__hint|Isi undangan hanya" };
const NYALA = { ...KHUSUS, keamanan: "nk .nk-dialog .nk-field|Keamanan", pilihkeamanan: "nk .nk-dialog select", hintmode: "nk .nk-dialog .nk-field|Keamanan>>.nk-hint",
  token: "nk .nk-dialog .nk-note--warn|Tautan di atas tanpa token", potret: "nk .nk-dialog p.nk-hint|Tamu tetap bisa memotret layar" };
const PERANGKAT = { perangkat: "nk .nk-dialog .nk-field|Perangkat per tamu", pilihperangkat: "nk .nk-dialog .nk-field|Perangkat per tamu>>select" };

// Isi halaman tamu: dokumen yang ditulis panel (Undangan khusus menyala) dan badan tersegel dengan hash yang sama.
async function ambilTamu() {
  await until(`/id="nk-seal"/.test(window.__doc())`, "dokumen tersegel");
  await sleep(2200);
  const { doc, segel } = await js(`(() => { const doc = window.__doc(), h = JSON.parse(/<script type="application\\/json" id="nk-seal">([\\s\\S]*?)<\\/script>/.exec(doc)[1]).hash; return { doc, segel: window.__segel[h] || "" }; })()`);
  if (!segel) throw new Error("badan tersegel belum dikirim ke ekstensi");
  dokTamu = doc;
  segelBadan = segel;
}

const kelolaFrame = (t) => `[...document.querySelectorAll("iframe")].find((f) => f.title === ${JSON.stringify(t)} && !f.hidden)`;
const diKirim = (expr) => js(`(() => { const d = ${kelolaFrame("Kirim undangan")}.contentDocument; return (${expr})(d); })()`);
const diRekap = (expr) => js(`(() => { const d = ${kelolaFrame("Tamu, ucapan, dan pengaturan")}.contentDocument; return (${expr})(d); })()`);

try {
  await bilah(...Object.keys(BILAH));

  // 1. Editor, Bagikan, Undangan khusus mati lalu menyala.
  await bukaStudio();
  await foto("editor", ED);
  await bukaBagikan();
  await foto("bagikan", { ...ED, dialog: "nk .nk-dialog" });
  await gulirBagikan("Undangan khusus");
  await foto("khusus-mati", { ...ED, ...KHUSUS });
  await klikNk(".nk-dialog .nk-switch");
  await adaNk(".nk-dialog .nk-note--warn|Tautan di atas tanpa token");
  await gulirBagikan("Undangan khusus");
  await foto("khusus-nyala", { ...ED, ...NYALA });
  // 2. Keamanan: tiga mode.
  const mode = await menu("menu-link", 0, "Tautan pribadi", NYALA);
  manifest.mode = mode.items;
  await menu("menu-device", 0, "+ Kunci perangkat", NYALA);
  await pilih(0, "+ Kunci perangkat");
  await foto("mode-device", { ...ED, ...NYALA, ...PERANGKAT });
  await menu("menu-pin", 0, "+ PIN untuk HP baru", NYALA);
  await pilih(0, "+ PIN untuk HP baru");
  await foto("mode-pin", { ...ED, ...NYALA, ...PERANGKAT });
  // 3. Perangkat per tamu: 2.
  await menu("menu-perangkat", 1, "2", { ...NYALA, ...PERANGKAT });
  await pilih(1, "2");
  await foto("perangkat-2", { ...ED, ...NYALA, ...PERANGKAT });
  manifest.hint = await nk(`[...r.querySelectorAll(".nk-dialog .nk-field")].map((f) => f.textContent.replace(/\\s+/g, " ").trim())`);
  await tutupBagikan();

  // 4. Konten > RSVP & Ucapan > Tampilkan QR masuk untuk tamu undangan khusus.
  await klikNk("#nk-tab-content");
  await adaNk(".nk-acc__head|RSVP & Ucapan");
  await nk(`(() => { const b = r.querySelector(".nk-panel__body"); b.scrollTop = 0; return true; })()`);
  await foto("konten", { ...ED, rsvp: "nk .nk-acc__head|RSVP & Ucapan" });
  await klikNk(".nk-acc__head|RSVP & Ucapan");
  const QR = "nk .nk-toggle|Tampilkan QR masuk untuk tamu undangan khusus";
  await adaNk(".nk-toggle|Tampilkan QR masuk untuk tamu undangan khusus");
  await nk(`(() => { const b = r.querySelector(".nk-panel__body"), h = ${cariNk(".nk-acc__head|RSVP & Ucapan")}; b.scrollTop += h.getBoundingClientRect().top - b.getBoundingClientRect().top - 8; return true; })()`);
  await foto("rsvp", { ...ED, rsvp: "nk .nk-acc__head|RSVP & Ucapan" });
  await nk(`(() => { const t = ${cariNk(".nk-toggle|Tampilkan QR masuk untuk tamu undangan khusus")}, b = r.querySelector(".nk-panel__body"); b.scrollTop += t.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom + 80; return true; })()`);
  const QRK = { rsvp: "nk .nk-acc__head|RSVP & Ucapan", qr: QR, qrsakelar: `${QR}>>.nk-switch`, qrhint: "nk .nk-hint|Tamu yang Hadir mendapat QR check-in." };
  await foto("qr-mati", { ...ED, ...QRK });
  await klikNk(".nk-toggle|Tampilkan QR masuk untuk tamu undangan khusus>>.nk-switch");
  await until(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return ${cariNk(".nk-toggle|Tampilkan QR masuk untuk tamu undangan khusus>>.nk-switch")}.getAttribute("aria-checked") === "true"; })()`, "QR menyala");
  await foto("qr-nyala", { ...ED, ...QRK });
  await ambilTamu();

  // 5. Simpan & Terbitkan di editor Scalev (Simpan saja hanya draf, tamu belum melihat undangan khusus).
  await js(`window.proses(true, "terbitkan")`);
  await foto("simpan-proses", ED);
  await js(`window.proses(false, "terbitkan"); window.atur({ dirty: false })`);
  await foto("simpan-selesai", ED);

  // 6. Untuk pengantin > Kirim undangan.
  await bukaBagikan();
  await gulirBagikan("Untuk pengantin");
  const PENGANTIN = { pengantin: "nk .nk-dialog h3|Untuk pengantin", kirim: "nk .nk-dialog a|Kirim undangan", dashboard: "nk .nk-dialog a|Buka Dashboard", masuk: "nk .nk-dialog p|Masuk dengan PIN dashboard" };
  await foto("pengantin", { ...ED, ...PENGANTIN });
  manifest.kirimHref = await nk(`${cariNk(".nk-dialog a|Kirim undangan")}.href`);
  // Atas dialog: kolom Nama tamu dan tautan tanpa token (untuk kalimat "token").
  await nk(`(() => { const el = r.querySelector("#nk-share-guest"); el.focus(); el.value = ${JSON.stringify(BUDI)}; el.dispatchEvent(new Event("input", { bubbles: true })); el.blur(); r.querySelector(".nk-dialog .nk-panel__body").scrollTop = 0; return true; })()`);
  await foto("token-atas", { ...ED, nama: "nk #nk-share-guest", url: "nk .nk-share-url" });
  manifest.tautanTanpaToken = await nk(`r.querySelector(".nk-share-url").textContent`);
  await gulirBagikan("Undangan khusus");
  await foto("token-catatan", { ...ED, ...NYALA });

  // 7. Dashboard pasangan (tab baru dari Kirim undangan): PIN, Masuk, Kirim, tambah tamu, tautan pribadi.
  await buka(manifest.kirimHref, `!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang PIN");
  const GERBANG = { pin: "#pinInput", masuk: "#gateSubmit", kartu: "#gate .card" };
  await foto("gerbang", GERBANG, { tunggu: 800 });
  await js(`document.getElementById("pinInput").focus()`);
  await send("Input.insertText", { text: PIN });
  await foto("gerbang-pin", GERBANG, { tunggu: 100 });
  await js(`document.getElementById("gateSubmit").click()`);
  await until(`document.getElementById("gate").hidden && document.getElementById("loading").hidden && (() => { const f = ${kelolaFrame("Kirim undangan")}; return f && f.contentDocument.getElementById("guestBody"); })()`, "Kirim", 30000);
  await sleep(3000);
  const TAB_K = { "tab-kirim": '.tab[data-tab="kirim"]', "tab-tamu": '.tab[data-tab="tamu"]', akun: "#meBtn" };
  await foto("kirim-kosong", { ...TAB_K, tambah: "kirim #addBtn" });
  await diKirim(`(d) => d.getElementById("addBtn").click()`);
  await until(`(() => { const d = ${kelolaFrame("Kirim undangan")}.contentDocument; return !d.getElementById("addDrawer").hidden; })()`, "panel Tambah tamu");
  await diKirim(`(d) => { const ta = d.getElementById("guests"); ta.value = ${JSON.stringify(TAMU.join("\n"))}; ta.dispatchEvent(new Event("input", { bubbles: true })); ta.blur(); }`);
  await foto("tambah-isi", { ...TAB_K, kolom: "kirim #guests", simpan: "kirim #generate" });
  await diKirim(`(d) => d.getElementById("generate").click()`);
  await until(`(() => { const d = ${kelolaFrame("Kirim undangan")}.contentDocument; return d.querySelectorAll("#guestBody .row").length === ${TAMU.length} && d.getElementById("addDrawer").hidden; })()`, "daftar tamu");
  await sleep(2800);
  await diKirim(`(d) => [...d.querySelectorAll("#guestBody .row")].find((r) => r.textContent.includes(${JSON.stringify(BUDI)})).click()`);
  await until(`(() => { const d = ${kelolaFrame("Kirim undangan")}.contentDocument; return !d.getElementById("chat").hidden && d.querySelector("#thread .bubble a"); })()`, "percakapan tamu");
  await sleep(1200);
  const DAFTAR = { ...TAB_K, ...Object.fromEntries(TAMU.map((n, i) => ["tamu-" + (i + 1), `kirim #guestBody .row|${n}`])) };
  await foto("kirim-tautan", { ...DAFTAR, link: "kirim #thread .bubble a", kirimwa: "kirim #sendBtn", nama: "kirim #chatName" });
  manifest.linkBudi = await diKirim(`(d) => d.querySelector("#thread .bubble a").href`);

  // 8. Halaman tamu: tanpa tautan (penyamaran), tautan Budi, Kode masuk setelah menjawab Hadir, perangkat penuh.
  state.gerbang = "pribadi";
  await buka(`${LINK}`, `(() => { const t = document.querySelector(".nk-gate__title"); return t && t.textContent === "Undangan ini bersifat pribadi"; })()`, "gerbang pribadi");
  await foto("pribadi", { judul: ".nk-gate__title", teks: ".nk-gate__text" });
  state.gerbang = "buka";
  await buka(tautanTamu(BUDI), `document.readyState === "complete" && !document.querySelector("[data-nk-gate]") && !!document.querySelector(".inv-cover__open")`, "undangan tamu");
  await sleep(2000);
  await foto("tamu", { tamu: ".inv-cover__guest", nama: ".inv-cover__names", buka: ".inv-cover__open" }, { tunggu: 800 });
  // RSVP Hadir: nama tamu, Hadir, Kirim; kartu terima kasih dengan Kode masuk.
  await js(`(() => { const o = document.querySelector(".inv-cover__open"); if (o) o.click(); return true; })()`);
  await sleep(1200);
  await js(`(() => { const f = document.querySelector(".inv-wishes__app form"), n = f.querySelector('[name="name"]'); n.value = ${JSON.stringify(BUDI)}; n.dispatchEvent(new Event("input", { bubbles: true }));
    const h = f.querySelector('input[name="attend"][value="hadir"]'); h.click(); f.querySelector('[type="submit"]').click(); return true; })()`);
  await until(`(() => { const c = document.querySelector("[data-nk-checkin]"); return c && c.getClientRects().length && c.querySelector(".nk-checkin__qr svg"); })()`, "Kode masuk", 15000);
  await js(`(() => { const c = document.querySelector("[data-nk-checkin]"); const y = c.getBoundingClientRect().top + scrollY - 200; window.scrollTo(0, Math.max(0, y)); return true; })()`);
  await sleep(800);
  await foto("kode-masuk", { kartu: "[data-nk-checkin]", qr: ".nk-checkin__qr", nama: ".nk-checkin__name" });
  await js(`window.scrollTo(0, 0); true`);
  state.gerbang = "terkunci";
  await buka(tautanTamu(BUDI), `(() => { const t = document.querySelector(".nk-gate__title"); return t && t.textContent === "Sudah dibuka di perangkat lain"; })()`, "gerbang terkunci");
  await foto("terkunci", { judul: ".nk-gate__title", teks: ".nk-gate__text" });

  // 9. Dashboard: Tamu > Budi Santoso > menu > Buka kunci perangkat; Pengaturan > Buka untuk semua.
  state.gerbang = "buka";
  await buka(manifest.kirimHref.replace("#kirim", "#tamu"), `!!document.getElementById("pinInput")`, "dashboard");
  await until(`!document.getElementById("gate").hidden || document.getElementById("gate").hidden`, "gerbang");
  if (await js(`!document.getElementById("gate").hidden`)) {
    await js(`document.getElementById("pinInput").focus()`);
    await send("Input.insertText", { text: PIN });
    await js(`document.getElementById("gateSubmit").click()`);
  }
  await until(`document.getElementById("gate").hidden && document.getElementById("loading").hidden && (() => { const f = ${kelolaFrame("Tamu, ucapan, dan pengaturan")}; return f && f.contentDocument.querySelector(".guest-row, [data-id]"); })()`, "Tamu", 30000);
  await sleep(3000);
  await foto("tamu-daftar", { ...TAB_K, budi: `rekap .guest-row|${BUDI}` });
  const rekapSiap = (cek, what) => until(`(() => { const d = ${kelolaFrame("Tamu, ucapan, dan pengaturan")}.contentDocument; return ${cek}; })()`, what);
  await diRekap(`(d) => [...d.querySelectorAll(".guest-row")].find((r) => r.textContent.includes(${JSON.stringify(BUDI)})).click()`);
  await rekapSiap(`(d.getElementById("detailTitle") || {}).textContent === ${JSON.stringify(BUDI)}`, "detail Budi");
  const DETAIL = { ...TAB_K, budi: `rekap .guest-row|${BUDI}`, judul: "rekap #detailTitle", menu: "rekap [data-detail-menu]",
    status: "rekap .detail-line|StatusPerangkat penuh", perangkat: "rekap .detail-line|Perangkat2/2" };
  await foto("tamu-budi", DETAIL);
  manifest.detailBudi = await diRekap(`(d) => d.querySelector("#guestDetail .info").textContent.replace(/\\s+/g, " ").trim()`);
  await diRekap(`(d) => d.querySelector("[data-detail-menu]").click()`);
  await rekapSiap(`!d.getElementById("detailMenu").hidden`, "menu tamu");
  await foto("tamu-menu", { ...DETAIL, buka: 'rekap [data-act="device-reset"]' });
  await diRekap(`(d) => d.querySelector('[data-act="device-reset"]').click()`);
  await rekapSiap(`/Kunci perangkat dibuka/.test(d.getElementById("panelMsg").textContent)`, "kunci dibuka");
  await foto("tamu-dibuka", { ...TAB_K, budi: DETAIL.budi, judul: DETAIL.judul, perangkat: "rekap .detail-line|Perangkat0/2", pesan: "rekap #panelMsg" }, { tunggu: 100 });
  manifest.detailDibuka = await diRekap(`(d) => d.querySelector("#guestDetail .info").textContent.replace(/\\s+/g, " ").trim()`);
  // Pengaturan undangan (menu akun): Akses tamu > Buka untuk semua.
  await js(`document.getElementById("meBtn").click()`);
  await until(`!document.getElementById("meMenu").hidden`, "menu akun");
  await foto("akun-menu", { ...TAB_K, menu: "#meMenu", pengaturan: '#meMenu [data-tab="akun"]' });
  await js(`document.querySelector('#meMenu [data-tab="akun"]').click()`);
  await rekapSiap(`!d.getElementById("settingsView").hidden`, "Pengaturan");
  await sleep(1500);
  const ATUR = { ...TAB_K, akses: "rekap .detail-section-title|Akses tamu", semua: "rekap #openAllBtn", status: "rekap #openAllState" };
  await foto("pengaturan", ATUR);
  await diRekap(`(d) => d.getElementById("openAllBtn").click()`);
  await rekapSiap(`d.getElementById("openAllState").textContent === "Aktif"`, "Buka untuk semua aktif");
  await foto("semua-aktif", { ...ATUR, pesan: "rekap #panelMsg" }, { tunggu: 100 });
} finally {
  fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
  ws.close();
  tutup();
}
