// node src/kreator-komisi/rekam-layar.mjs  →  public/kreator-komisi/layar/*.png (3x, tajam di render 4K) dan layar.json:
// kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman mulai di y 85).
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs) dengan undangan Kencana yang
// dipasang panel itu sendiri, layar Pesanan masuk dengan kotak Penjualan katalog (data contoh lewat jawaban listOrders dan
// listSales, bentuk = worker /reseller/sales), dan Landing yang dibuka tombol Buka /rina-wo (nikahkit/dist/marketing/
// landing.html diisi panel). WhatsApp Web = replika (replika.mjs). Jaringan keluar dijawab tiruan lewat CDP Fetch (worker
// Nikahin, Storefront Scalev, logo contoh), tanpa menyentuh produksi. Bilah atas Chrome = gambar panduan (kit.mjs).
// Jam beku 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-landing/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { KOTAK_REPLIKA, REPLIKA } from "./replika.mjs";
import { studio } from "./studio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "kreator-komisi", "layar");
const NK = path.join(REPO, "nikahkit");
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Data contoh ----
const LOGO = "https://cdn.scalev.com/uploads/contoh/logo-rina-wo.png";
const BRAND = { name: "Rina WO", wa: "6281234567890", logo: LOGO, packages: [] };
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><rect width="240" height="240" rx="120" fill="#7a4a2e"/><circle cx="120" cy="120" r="96" fill="none" stroke="#f3dcc4" stroke-width="5"/><text x="120" y="146" font-family="Georgia,serif" font-size="88" font-style="italic" fill="#f3dcc4" text-anchor="middle">RW</text></svg>`;
const KATALOG = ["kencana", "cherry-snap", "garden-stroll", "pinky-promise", "renda-delima", "blossom", "serene-blooms", "joyo"];
const TPL = JSON.parse(fs.readFileSync(path.join(NK, "build", "templates.json"), "utf8"));
const THUMB = (id) => `https://wedding-guestbook.nikahin.workers.dev/templates/thumb/${id}?v=1`;
const TEMPLATES = TPL.map(({ meta: m }) => ({ ...m, allowed: true, thumb: THUMB(m.id), order: KATALOG.includes(m.id) ? 1000 - KATALOG.indexOf(m.id) : m.order }));
const DESAIN = Object.fromEntries(TPL.map((t) => [t.meta.id, { baseCss: t.baseCss, css: t.css, markup: t.markup }]));
const iso = (s) => new Date(s).toISOString();
// Pesanan masuk: kiriman form pasangan (nama pasangan, bukan nama pembayar). Komisi 60% dari harga paket
// (server/pages/shared/paket.json): Inti 129.000, Lengkap 229.000, Istimewa 379.000; total Rp442.200.
const ORDERS = [
  { id: "o-rani", couple: "Rani & Dimas", paket: "Undangan Inti", createdAt: iso("2026-11-24T10:20:00+07:00"), usedAt: iso("2026-11-24T11:02:00+07:00") },
  { id: "o-dewi", couple: "Dewi & Arya", paket: "Paket Istimewa", createdAt: iso("2026-11-12T20:05:00+07:00"), usedAt: iso("2026-11-13T09:30:00+07:00") },
];
const FORM = (paket, tambah) => "https://nikahin.id/order?" + new URLSearchParams({ k: "rinawo27", paket, tambah }).toString();
const SALES = {
  catalogs: [{ slug: "rina-wo", url: "https://nikahin.id/rina-wo" }], share: 60, totals: { orders: 3, commission: 442200 },
  sales: [
    { order: "2611245501", customer: "Rani Kusuma", items: ["Undangan Inti"], date: iso("2026-11-24T09:55:00+07:00"), data: true, commission: 77400, form: FORM("inti", "") },
    { order: "2611201405", customer: "Ayu Lestari", items: ["Paket Lengkap"], date: iso("2026-11-25T14:05:00+07:00"), data: false, commission: 137400, form: FORM("lengkap", "live,hadiah,mantu,gaya") },
    { order: "2611121930", customer: "Dewi Lestari", items: ["Paket Istimewa"], date: iso("2026-11-12T19:30:00+07:00"), data: true, commission: 227400,
      form: FORM("istimewa", "live,hadiah,mantu,gaya,checkin,khusus,aktif,bantu") },
  ].sort((a, b) => b.date.localeCompare(a.date)),
};
const HALAMAN = { undangan: { publicUrl: "https://nikahin.id/rani-dimas", slug: "rani-dimas", id: "4877", isNew: false },
  landing: { publicUrl: "https://nikahin.id/rina-wo", slug: "rina-wo", id: "4821", isNew: false } };

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { kursi: { title: "Kursi Kreator · Nikahin", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev }, studio: { title: "Landing Page Studio", fav: favScalev },
  wa: { title: "WhatsApp" }, landing: { title: "Rina WO" } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  "landing-awal": { tabs: [aktif(TAB.landing)], url: "nikahin.id/rina-wo" },
  studio: { tabs: [TAB.kursi, TAB.lp, aktif(TAB.studio)], url: "app.scalev.com/pages/4877/edit" },
  wa: { tabs: [TAB.kursi, TAB.lp, TAB.studio, aktif(TAB.wa)], url: "web.whatsapp.com" },
  "studio-2": { tabs: [TAB.kursi, TAB.lp, aktif(TAB.studio), TAB.wa], url: "app.scalev.com/pages/4877/edit" },
  landing: { tabs: [TAB.kursi, TAB.lp, TAB.studio, TAB.wa, aktif(TAB.landing)], url: "nikahin.id/rina-wo" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal ----
let landingHtml = "";
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (url.pathname === "/studio") return kirim("text/html; charset=utf-8", studio(url.searchParams.get("judul") || ""));
  if (url.pathname === "/nk-main.js") return kirim("text/javascript", fs.readFileSync(path.join(NK, "dist", "nk-main.js")));
  const mk = /^\/marketing\/([a-z]+)\.html$/.exec(url.pathname), ds = /^\/desain\/([a-z0-9-]+)$/.exec(url.pathname);
  if (mk) return kirim("text/html; charset=utf-8", fs.readFileSync(path.join(NK, "dist", "marketing", mk[1] + ".html")));
  if (ds && DESAIN[ds[1]]) return kirim("application/json", JSON.stringify({ id: ds[1], ...DESAIN[ds[1]] }));
  if (url.pathname === "/rina-wo") return kirim("text/html; charset=utf-8", landingHtml);
  const anim = /^\/anim\/(.+)$/.exec(url.pathname), rep = /^\/replika\/(.+)$/.exec(url.pathname);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]][0]));
  if (rep && REPLIKA[rep[1]]) return kirim("text/html; charset=utf-8", REPLIKA[rep[1]]);
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port, LOKAL = `http://127.0.0.1:${PORT}`;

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
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  throw new Error(`tidak muncul: ${what}`);
};

// Jaringan keluar: jawaban tiruan (Storefront Scalev untuk Landing, logo contoh, gambar katalog dari nikahkit/templates).
const b64 = (s) => Buffer.from(s).toString("base64");
const jawabJson = (requestId, data) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify(data)),
  responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
const METODE = { data: [{ code: "qris", label: "QRIS", enabled: true }, { code: "va_bca", label: "BCA Virtual Account", enabled: true }] };
// Aset template di cdn.scalev.com (media.json tiap template) dilayani dari berkas lokalnya, seperti kreator-template; hanya
// alamat logo contoh yang dijawab logo Rina WO. Aset lain di cdn.scalev.com diambil apa adanya.
const ASET = {};
for (const id of fs.readdirSync(path.join(NK, "templates"))) {
  const f = path.join(NK, "templates", id, "media.json");
  if (fs.existsSync(f)) for (const [nama, m] of Object.entries(JSON.parse(fs.readFileSync(f, "utf8")))) ASET[m.url] = path.join(NK, "templates", id, "aset", nama);
}
const TIPE = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const berkas = (requestId, file) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"),
  responseHeaders: [{ name: "Content-Type", value: TIPE[path.extname(file)] || "application/octet-stream" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url), bersih = u.origin + u.pathname;
  try {
    if (u.hostname === "api.scalev.com") return await jawabJson(requestId, u.pathname.endsWith("/payment-methods") ? METODE : {});
    if (bersih === LOGO) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(LOGO_SVG), responseHeaders: [{ name: "Content-Type", value: "image/svg+xml" }] });
    if (ASET[bersih] && fs.existsSync(ASET[bersih])) return await berkas(requestId, ASET[bersih]);
    if (u.hostname === "cdn.scalev.com") { console.warn("  aset luar:", request.url); return await send("Fetch.continueRequest", { requestId }); }
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"), responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }] });
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await jawabJson(requestId, { ok: true });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://api.scalev.com/*" }, { urlPattern: "https://cdn.scalev.com/*" }] });
await send("Browser.grantPermissions", { origin: LOKAL, permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"] });
await send("Emulation.setFocusEmulationEnabled", { enabled: true });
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

// Kotak elemen ("pemilih" atau "pemilih|teks"), di dokumen atau shadow root panel NikahKit (awalan "nk "); px CSS
// jendela, isi halaman mulai di y CHROME_TOP.
const KOTAK = `(spec) => {
  const out = {}, host = document.getElementById("nk-panel-host");
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document;
    if (raw.startsWith("nk ")) { root = host && host.shadowRoot; raw = raw.slice(3); }
    if (!root) continue;
    const [css, text] = raw.split("|");
    const el = [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    out[key] = [b.left, b.top + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
// Huruf dan gambar yang terlihat (juga di iframe pratinjau dan panel) sudah termuat, animasi UI selesai, lalu dua bingkai.
const settle = () => js(`(async () => {
  const docs = [document, document.getElementById("pv")?.contentDocument].filter(Boolean);
  const host = document.getElementById("nk-panel-host")?.shadowRoot;
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const imgs = docs.flatMap((d) => [...d.images]).concat(host ? [...host.querySelectorAll("img")] : []);
  const anims = docs.flatMap((d) => d.getAnimations());
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...imgs.filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...anims.filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function foto(name, spec = {}, { clip = ISI, extra = {} } = {}) {
  await settle();
  await sleep(400);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)})`);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...extra };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}

const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
const klikNk = (sel) => nk(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...r.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (css) => `(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!r.querySelector(${JSON.stringify(css)}); })()`;
async function bukaStudio(judul, cfg) {
  await send("Page.navigate", { url: `${LOKAL}/studio?judul=${encodeURIComponent(judul)}` });
  await until(`!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, brand: BRAND, orders: ORDERS, sales: SALES, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// 1. Bilah atas Chrome.
await ukuran(JENDELA.h);
for (const [nama, [, spec]] of Object.entries(ANIM)) {
  await send("Page.navigate", { url: `${LOKAL}/anim/${nama}` });
  await until(`document.readyState === "complete" && !!document.querySelector("svg")`, nama);
  await settle();
  const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
  fs.writeFileSync(path.join(OUT, nama + ".png"), Buffer.from(r.data, "base64"));
  manifest.layar[nama] = { kotak: await js(`(${KOTAK_SVG})(${JSON.stringify(spec)})`) };
}
await ukuran(VIEW);

// 2. Dokumen contoh: undangan Kencana (Rani & Dimas, data contoh template) dan Landing Klasik Rina WO, dipasang panel.
await bukaStudio("Undangan Rani & Dimas", { page: HALAMAN.undangan, buka: true });
await until(adaNk(".nk-card"), "kartu template");
await klikNk(".nk-card|Kencana");
await until(`window.__doc().includes("nikahkit-data")`, "undangan terpasang");
const UNDANGAN = await js("window.__doc()");
await bukaStudio("Landing Rina WO", { page: HALAMAN.landing, buka: true });
await until(adaNk(".nk-panel__body"), "panel");
await until(adaNk(".nk-seg button[aria-label='Marketing']"), "tombol Marketing");
await klikNk(".nk-seg button[aria-label='Marketing']");
await until(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return [...r.querySelectorAll(".nk-card")].some((n) => n.textContent.includes("Landing Klasik")); })()`, "kartu Landing Klasik");
await klikNk(".nk-card|Landing Klasik");
await until(adaNk(".nk-confirm[open]"), "dialog Pasang");
await klikNk(".nk-confirm button|Pasang");
await until(`window.__doc().includes('id="lp"')`, "Landing terpasang");
landingHtml = await js("window.__doc()");

// 3. Editor undangan, panel NikahKit, Pesanan masuk.
// Halaman berundangan NikahKit membuka panelnya sendiri (main.jsx); ditutup dulu supaya klik tab NikahKit terlihat.
await bukaStudio("Undangan Rani & Dimas", { page: HALAMAN.undangan, doc: UNDANGAN });
const panelBuka = `document.documentElement.getAttribute("data-nk-panel") === "open"`;
await until(panelBuka, "panel terbuka sendiri");
await js(`document.getElementById("nk-tab-button").click(), true`);
await until(`!(${panelBuka})`, "panel tertutup");
// Pratinjau undangan harus lengkap: semua huruf termuat dan tidak ada gambar gagal (selain itu galat).
const pratinjau = await js(`(async () => { const d = document.getElementById("pv").contentDocument; await d.fonts.ready;
  const huruf = [...d.fonts].filter((f) => f.status !== "unloaded").map((f) => f.family.replace(/"/g, "") + ":" + f.status);
  const gagal = [...d.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src);
  const bg = [...d.querySelectorAll("*")].map((e) => getComputedStyle(e).backgroundImage).filter((b) => b.includes("url(")).length;
  return { huruf: [...new Set(huruf)], gagal, bg }; })()`);
console.log("  pratinjau:", JSON.stringify(pratinjau));
if (pratinjau.gagal.length || pratinjau.huruf.some((h) => !h.endsWith(":loaded"))) throw new Error("pratinjau undangan tidak lengkap");
await foto("editor", { tabNk: "#nk-tab-button", pv: "#pv" });
await js(`document.getElementById("nk-tab-button").click(), true`);
await until(panelBuka, "panel NikahKit terbuka");
await until(adaNk(".nk-inbox"), "ikon kotak masuk");
await foto("panel", { inbox: "nk .nk-inbox", head: "nk .nk-panel__head" });
await klikNk(".nk-inbox");
await until(adaNk(".nk-dialog details.nk-box[open] .nk-share-actions a"), "Penjualan katalog");
await js(`document.activeElement && document.activeElement.blur(); document.getElementById("nk-panel-host").shadowRoot.activeElement?.blur(); true`);
// Pesanan masuk muat di jendela sampai tombol Buka /rina-wo, jadi panel tidak perlu digulir.
const DLG = { dialog: "nk .nk-dialog", daftar: "nk .nk-dialog .nk-panel__body > ul.nk-orders", rani: "nk .nk-dialog .nk-orders__row|Rani & Dimas",
  jual: "nk .nk-dialog details.nk-box[open]", judul: "nk .nk-dialog details.nk-box[open] > summary", total: "nk .nk-dialog details.nk-box[open] > summary .nk-badge",
  lead: "nk .nk-dialog details.nk-box[open] .nk-lead", baris: "nk .nk-dialog details.nk-box[open] ul.nk-orders",
  rowRani: "nk .nk-dialog details.nk-box[open] .nk-orders__row|Rani Kusuma", rowAyu: "nk .nk-dialog details.nk-box[open] .nk-orders__row|Ayu Lestari",
  masuk: "nk .nk-dialog details.nk-box[open] .nk-order .nk-badge|Data masuk", belum: "nk .nk-dialog details.nk-box[open] .nk-order .nk-badge|Belum isi data",
  salin: "nk .nk-dialog button[aria-label='Salin link form Ayu Lestari']", buka: "nk .nk-dialog .nk-share-actions a" };
await foto("pesanan", DLG);
// Salin link form Ayu Lestari: pesan tersalin muncul.
await klikNk(".nk-dialog button[aria-label='Salin link form Ayu Lestari']");
await until(adaNk(".nk-toast"), "pesan tersalin");
await js(`document.getElementById("nk-panel-host").shadowRoot.activeElement?.blur(); true`);
await foto("tersalin", { toast: "nk .nk-toast", salin: DLG.salin });
console.log("  pesan:", await nk(`r.querySelector(".nk-toast").textContent`));

// 4. WhatsApp Web (replika) dan Landing yang dibuka Buka /rina-wo.
await send("Page.navigate", { url: `${LOKAL}/replika/wa` });
await until(`document.readyState === "complete"`, "wa");
await foto("wa", KOTAK_REPLIKA.wa);
await send("Page.navigate", { url: `${LOKAL}/rina-wo` });
await until(`document.readyState === "complete" && !!document.querySelector("#catGrid li")`, "Landing");
await foto("landing", { nama: ".who", judul: ".hero h1" });

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
