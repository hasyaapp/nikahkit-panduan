// node src/nk-profil-merek/rekam-layar.mjs  →  public/nk-profil-merek/layar/*.png (3x, tajam di render 4K) dan
// src/nk-profil-merek/layar.json: kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi
// halaman mulai di y 85).
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (./studio.mjs: bisnis Scalev milik member
// Rina WO, akun berlisensi tanpa kursi Kreator) dan Landing Klasik yang dipasang panel itu sendiri
// (nikahkit/dist/marketing/landing.html, mode member dengan paket sendiri). Jaringan keluar dijawab tiruan lewat CDP Fetch
// (worker Nikahin, gambar katalog dari nikahkit/templates/<id>/thumb.jpg, logo contoh), tanpa menyentuh produksi. Bilah atas
// Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Jam beku 30 Nov 2026 10.00 WIB. CHROME=<path> untuk browser lain
// (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle/foto) disalin dari kreator-landing/rekam-layar.mjs; pindahkan ke alat/
// saat seri lain memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { studio } from "./studio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const NK = path.join(REPO, "nikahkit");
const SLUG = "nk-profil-merek";
const OUT = path.join(here, "..", "..", "public", SLUG, "layar");
const SEKARANG = Date.parse("2026-11-30T10:00:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Data contoh ----
const LOGO = "https://cdn.scalev.com/uploads/contoh/logo-rina-wo.png";
const MEDIA = [{ url: LOGO, filename: "logo-rina-wo.png", contentType: "image/png" },
  { url: "https://cdn.scalev.com/uploads/contoh/foto-sampul.jpg", filename: "foto-sampul.jpg", contentType: "image/jpeg" }];
// Bentuk simpanan profil (marketing.js packageFromRow): harga rupiah, isi paket per baris.
const PAKET1 = { name: "Undangan Digital", price: 150000, includes: ["Desain dari katalog", "RSVP dan ucapan tamu", "Kirim lewat WhatsApp"] };
const PAKET2 = { name: "Paket Lengkap", price: 1500000, includes: [] };
const BRAND = { name: "Rina WO", wa: "6281234567890", logo: LOGO, packages: [PAKET1, PAKET2] };
const KATALOG = ["kencana", "cherry-snap", "garden-stroll", "pinky-promise", "renda-delima", "blossom", "serene-blooms", "joyo"];
const TPL = JSON.parse(fs.readFileSync(path.join(NK, "build", "templates.json"), "utf8")).map((t) => t.meta);
const THUMB = (id) => `https://wedding-guestbook.nikahin.workers.dev/templates/thumb/${id}?v=1`;
const TEMPLATES = TPL.map((m) => ({ ...m, allowed: true, thumb: THUMB(m.id), order: KATALOG.includes(m.id) ? 1000 - KATALOG.indexOf(m.id) : m.order }));
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><rect width="240" height="240" rx="120" fill="#7a4a2e"/><circle cx="120" cy="120" r="96" fill="none" stroke="#f3dcc4" stroke-width="5"/><text x="120" y="146" font-family="Georgia,serif" font-size="88" font-style="italic" fill="#f3dcc4" text-anchor="middle">RW</text></svg>`;
const FOTO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8b9a0"/><stop offset="1" stop-color="#7d5a46"/></linearGradient></defs><rect width="600" height="750" fill="url(#g)"/><circle cx="300" cy="300" r="90" fill="rgba(255,255,255,.35)"/><rect x="150" y="420" width="300" height="230" rx="120" fill="rgba(255,255,255,.3)"/></svg>`;

// ---- Bilah atas Chrome (gambar panduan) ----
const TAB = { studio: { title: "Landing Page Studio", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev }, landing: { title: "Rina WO" } };
const BILAH = {
  studio: { tabs: [TAB.lp, { ...TAB.studio, active: true }], url: "app.scalev.com/pages/4821/edit" },
  landing: { tabs: [{ ...TAB.landing, active: true }], url: "tokomu.myscalev.com/rina-wo" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: editor tiruan, berkas NikahKit, Landing terpasang (/rina-wo) ----
let landingHtml = "";
const HTML = { "/studio": studio("Landing Rina WO") };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (HTML[url.pathname]) return kirim("text/html; charset=utf-8", HTML[url.pathname]);
  if (url.pathname === "/nk-main.js") return kirim("text/javascript", fs.readFileSync(path.join(NK, "dist", "nk-main.js")));
  const mk = /^\/marketing\/([a-z]+)\.html$/.exec(url.pathname);
  if (mk) return kirim("text/html; charset=utf-8", fs.readFileSync(path.join(NK, "dist", "marketing", mk[1] + ".html")));
  if (url.pathname === "/rina-wo") return kirim("text/html; charset=utf-8", landingHtml);
  const anim = /^\/anim\/(.+)$/.exec(url.pathname);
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
  "--disable-web-security", `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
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
  const r = await Promise.race([send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true }),
    sleep(20000).then(() => { throw new Error(`Runtime tidak menjawab: ${expr.slice(0, 80)}`); })]);
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  throw new Error(`tidak muncul: ${what}`);
};

// Jaringan keluar: jawaban tiruan.
const b64 = (s) => Buffer.from(s).toString("base64");
const jawabJson = (requestId, data) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify(data)),
  responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url);
  try {
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(u.pathname.includes("logo") ? LOGO_SVG : FOTO_SVG),
      responseHeaders: [{ name: "Content-Type", value: "image/svg+xml" }] });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"), responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }] });
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await jawabJson(requestId, { ok: true });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://api.scalev.com/*" }, { urlPattern: "https://cdn.scalev.com/*" }] });

await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date;
  globalThis.__jam = ${SEKARANG};
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(globalThis.__jam + (performance.now() | 0)); } static now() { return globalThis.__jam + (performance.now() | 0); } }
  globalThis.Date = F;
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
const ukuran = (h) => send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });

// Kotak elemen ("pemilih" atau "pemilih|teks"), dicari di dokumen, shadow root panel NikahKit (awalan "nk ") dan iframe
// pratinjau (awalan "pv "); px CSS jendela, isi halaman mulai di y CHROME_TOP.
const KOTAK = `(spec) => {
  const out = {}, host = document.getElementById("nk-panel-host"), pv = document.getElementById("pv");
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    if (raw.startsWith("nk ")) { root = host && host.shadowRoot; raw = raw.slice(3); }
    else if (raw.startsWith("pv ")) { root = pv && pv.contentDocument; const b = pv.getBoundingClientRect(); dx = b.left; dy = b.top; raw = raw.slice(3); }
    if (!root) continue;
    const [css, text] = raw.split("|");
    const el = [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    out[key] = [b.left + dx, b.top + dy + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
// Huruf dan gambar yang terlihat (juga di iframe pratinjau) sudah termuat, animasi UI selesai, lalu dua bingkai.
const settle = () => js(`(async () => {
  const docs = [document, document.getElementById("pv")?.contentDocument].filter(Boolean);
  const host = document.getElementById("nk-panel-host")?.shadowRoot;
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const imgs = docs.flatMap((d) => [...d.images]).concat(host ? [...host.querySelectorAll("img")] : []);
  const anims = docs.flatMap((d) => d.getAnimations()).concat(host ? host.getAnimations ? host.getAnimations() : [] : []);
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...imgs.filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...anims.filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function foto(name, spec = {}, { gulir } = {}) {
  if (gulir != null) { await js(`scrollTo({ top: ${gulir}, behavior: "instant" })`); await sleep(1200); }
  await settle();
  await sleep(300);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)})`);
  const sy = await js("scrollY");
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...ISI, y: sy, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...(gulir != null ? { gulir: sy } : {}) };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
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

// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
const klikNk = (sel) => nk(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...r.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
// Ketik ke isian panel (lewat event input, seperti Preact membacanya).
const ketikNk = (sel, teks) => nk(`(() => { const el = r.querySelector(${JSON.stringify(sel)}); el.focus(); el.value = ${JSON.stringify(teks)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
// Gulir isi panel sampai elemen (pemilih|teks) berada `jarak` px di bawah atas isi panel.
const gulirNk = (sel, jarak = 12) => nk(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...r.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
  const body = r.querySelector(".nk-panel__body"); body.scrollTop += el.getBoundingClientRect().top - body.getBoundingClientRect().top - ${jarak}; return true; })()`);
const host = (expr) => `!!document.getElementById("nk-panel-host").shadowRoot.querySelector(${JSON.stringify(expr)})`;
async function bukaStudio(cfg) {
  await send("Page.navigate", { url: `${LOKAL}/studio` });
  await until(`!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, media: MEDIA, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
}
const panelSiap = () => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!r.querySelector("#nk-tab-template") && !!r.querySelector(".nk-seg"); })()`, "panel");
const klik = (css) => js(`(() => { const el = document.querySelector(${JSON.stringify(css)}); if (!el) throw new Error("tidak ada: ${css}"); el.click(); return true; })()`);

const ED = { judul: "#judul", tabNk: "#nk-tab-button", simpan: "#simpan", terbitkan: "#terbitkan" };
const F = (s) => `nk [data-field='brand.${s}']`;
const PANEL = { template: "nk #nk-tab-template", marketing: "nk .nk-seg button[aria-label='Marketing']", badge: "nk details.nk-box summary .nk-badge",
  ringkas: "nk details.nk-box > summary", nama: F("name"), wa: F("wa"), waHint: "nk .nk-field p.nk-hint|Untuk tombol", logo: "nk .nk-photo", pilihFoto: F("logo"),
  paketHint: "nk p.nk-hint|Paket di Landing page", paket1: "nk .nk-item", p1nama: F("packages.0.name"), p1harga: F("packages.0.price"), p1isi: F("packages.0.includes"),
  p1isiHint: "nk .nk-item p.nk-hint|Satu isi per baris", tambah: "nk .nk-list > button|Tambah paket", paket2: "nk .nk-item:nth-child(2)", p2nama: F("packages.1.name"),
  p2harga: F("packages.1.price"), simpanProfil: "nk button.nk-btn|Simpan profil", tersimpan: "nk .nk-row span.nk-hint|Tersimpan.",
  kartu: "nk .nk-cards", dashboard: "nk .nk-card|Dashboard pasangan", klasik: "nk .nk-card|Landing Klasik", etalase: "nk .nk-card|Landing Etalase",
  langit: "nk .nk-card|Landing Langit", berubah: "nk .nk-reset", perbarui: "nk .nk-reset button", toast: "nk .nk-toast" };
const MEDIA_DLG = { dialog: "nk .nk-dialog", logoFoto: "nk .nk-media button[aria-label='logo-rina-wo.png']", pakai: "nk .nk-dialog__foot button" };
const LANDING = { nama: ".who", logo: ".top img, .who img", pesan: ".top .btn", judul: ".hero h1", harga: "#harga", hargaJudul: "#pkgTitle", kartuPaket: "#pkgGrid", tanya: "#lpAsk" };

// Landing Klasik dipasang panel di halaman kosong dengan profil lengkap; hasilnya (dokumen halaman) dipakai /rina-wo.
async function pasangLanding(brand) {
  await bukaStudio({ buka: true, brand });
  await panelSiap();
  await klikNk(".nk-seg button[aria-label='Marketing']");
  await until(host("details.nk-box"), "Marketing");
  await klikNk(".nk-card|Landing Klasik");
  await until(host(".nk-confirm[open]"), "dialog Pasang");
  await klikNk(".nk-confirm button|Pasang");
  await until(`window.__doc().includes('id="lp"')`, "Landing terpasang");
  return js("window.__doc()");
}
const puncak = (css, jarak = 0) => js(`Math.max(0, Math.round(document.querySelector(${JSON.stringify(css)}).getBoundingClientRect().top + scrollY - ${jarak}))`);

await bilah("studio", "landing");
// Landing contoh dengan profil lengkap (untuk alasan di awal): atas, Paket dan harga, Tanya lewat WhatsApp.
const doc = await pasangLanding(BRAND);
landingHtml = doc;
await send("Page.navigate", { url: `${LOKAL}/rina-wo` });
await until(`document.readyState === "complete" && !!document.querySelector("#catGrid li")`, "Landing");
await js("localStorage.clear()");
await send("Page.reload");
await until(`document.readyState === "complete" && !!document.querySelector("#catGrid li")`, "Landing");
await foto("landing-atas", LANDING);
await foto("landing-harga", LANDING, { gulir: await puncak("#harga", 40) });
// Bagian Pertanyaan dari atasnya (tepat di bawah kepala halaman yang menempel, tinggi 60), supaya tidak ada teks terpotong.
await foto("landing-tanya", LANDING, { gulir: await js(`Math.round(document.getElementById("lpAsk").closest("section").getBoundingClientRect().top + scrollY - 60)`) });
await js(`scrollTo({ top: 0, behavior: "instant" })`);

// Halaman Landing baru di bisnis Rina WO, profil belum ada.
await bukaStudio({ buka: false });
await foto("studio-kode", ED);
await klik("#nk-tab-button");
await panelSiap();
await foto("studio-template", { ...ED, ...PANEL });
await klikNk(".nk-seg button[aria-label='Marketing']");
await until(host("details.nk-box[open]"), "Profil merek terbuka");
await foto("mk-awal", { ...ED, ...PANEL });
// Logo dari Media.
await klikNk("[data-field='brand.logo']");
await until(host(".nk-media button"), "Media");
await foto("mk-media", { ...PANEL, ...MEDIA_DLG });
await klikNk(".nk-media button[aria-label='logo-rina-wo.png']");
await foto("mk-media-pilih", { ...PANEL, ...MEDIA_DLG });
await klikNk(".nk-dialog__foot button");
await foto("mk-logo", { ...ED, ...PANEL });
// Paket pertama: gulir sampai Paket di Landing page, ketik nama, harga, isi.
await gulirNk("p.nk-hint|Paket di Landing page");
await foto("mk-paket", { ...ED, ...PANEL });
const ketik = async (field, nama, langkah) => { for (const [i, s] of langkah.entries()) { await ketikNk(`[data-field='brand.${field}']`, s); await foto(`${nama}-${i + 1}`, PANEL); } };
await ketik("packages.0.name", "p1nama", ["Und", "Undangan", "Undangan Dig", "Undangan Digital"]);
await ketik("packages.0.price", "p1harga", ["15", "150.0", "150.000"]);
await ketik("packages.0.includes", "p1isi", ["Desain dari katalog", "Desain dari katalog\nRSVP dan ucapan tamu", PAKET1.includes.join("\n")]);
// Paket kedua lewat Tambah paket.
await gulirNk(".nk-list > button|Tambah paket", 360);
await foto("mk-tambah", PANEL);
await klikNk(".nk-list > button|Tambah paket");
await gulirNk(".nk-item:nth-child(2)", 120);
await foto("mk-paket2", PANEL);
await ketik("packages.1.name", "p2nama", ["Paket", "Paket Lengkap"]);
await ketik("packages.1.price", "p2harga", ["1,5", "1,5jt"]);
await gulirNk("button.nk-btn|Simpan profil", 420);
await foto("mk-siap", PANEL);
await klikNk("button.nk-btn|Simpan profil");
await until(`!document.getElementById("nk-panel-host").shadowRoot.querySelector("details.nk-box[open]")`, "profil tersimpan");
await nk(`r.querySelector(".nk-panel__body").scrollTop = 0`);
await foto("mk-terisi", { ...ED, ...PANEL });
await gulirNk(".nk-cards", 8);
await foto("mk-kartu", { ...ED, ...PANEL });
await nk(`r.querySelector(".nk-panel__body").scrollTop = 0`);
// Ubah nanti: buka lagi, ganti harga paket pertama, Simpan profil, Tersimpan.
await klikNk("details.nk-box > summary");
await foto("mk-ubah", PANEL);
await gulirNk("p.nk-hint|Paket di Landing page");
await ketikNk("[data-field='brand.packages.0.price']", "175.000");
await foto("mk-ubah-harga", PANEL);
await gulirNk("button.nk-btn|Simpan profil", 420);
await foto("mk-ubah-siap", PANEL);
await klikNk("button.nk-btn|Simpan profil");
await until(host(".nk-row span.nk-hint"), "Tersimpan.");
await foto("mk-tersimpan", PANEL);
// Landing yang sudah terpasang dengan profil lama: Profil merek berubah, Perbarui halaman ini.
const baru = { ...BRAND, packages: [{ ...PAKET1, price: 175000 }, PAKET2] };
await bukaStudio({ buka: true, doc, brand: baru });
await panelSiap();
await until(host(".nk-reset"), "Profil merek berubah");
await foto("mk-berubah", { ...ED, ...PANEL, pvNama: "pv .who" });
await klikNk(".nk-reset button");
await until(host(".nk-toast"), "pesan dipasang");
await foto("mk-diperbarui", { ...ED, ...PANEL });

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
