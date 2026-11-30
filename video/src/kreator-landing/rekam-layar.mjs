// node src/kreator-landing/rekam-layar.mjs [profil-merek|landing|klien-bayar ...]  →  public/kreator-<video>/layar/*.png (3x,
// tajam di render 4K) dan src/kreator-<video>/layar.json: kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800
// (y 0 = atas bilah tab, isi halaman mulai di y 85). Tanpa argumen: ketiga video.
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs), Landing yang dipasangnya
// (nikahkit/dist/marketing/landing.html diisi panel itu sendiri, mode Kreator di bisnis Nikahin), dan form Data undangan
// sesudah bayar (server/pages/order/scalev_form_order.html, hasil build). Jaringan keluar dijawab tiruan lewat CDP Fetch:
// worker Nikahin (tanpa menyentuh produksi), Storefront API Scalev (cara bayar, ringkasan, checkout, kode bayar, lunas),
// gambar katalog dari nikahkit/templates/<id>/thumb.jpg, logo contoh. Bilah atas Chrome = gambar panduan
// (panduan/anim/ui/kit.mjs). Jam beku 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan: Chrome dari cache
// Playwright).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-minta-kursi/rekam-layar.mjs; pindahkan ke alat/
// saat video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { scalevLp, studio } from "./studio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const REPO = path.join(here, "..", "..", "..", "..");
const PUBLIC = path.join(here, "..", "..", "public");
const NK = path.join(REPO, "nikahkit");
const ORDER = path.join(REPO, "server", "pages", "order", "scalev_form_order.html");
const PAKET = JSON.parse(fs.readFileSync(path.join(REPO, "server", "pages", "shared", "paket.json"), "utf8"));
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const VIDEO = (PILIH.length ? PILIH : ["profil-merek", "landing", "klien-bayar"]).map((v) => "kreator-" + v);

// ---- Data contoh ----
const BRAND = { name: "Rina WO", wa: "6281234567890", logo: "", packages: [] };
const LOGO = "https://cdn.scalev.com/uploads/contoh/logo-rina-wo.png";
const MEDIA = [{ url: LOGO, filename: "logo-rina-wo.png", contentType: "image/png" },
  { url: "https://cdn.scalev.com/uploads/contoh/foto-sampul.jpg", filename: "foto-sampul.jpg", contentType: "image/jpeg" }];
// Katalog Landing: delapan desain contoh, Kencana di depan (urutan = order tertinggi dulu).
const KATALOG = ["kencana", "cherry-snap", "garden-stroll", "pinky-promise", "renda-delima", "blossom", "serene-blooms", "joyo"];
const TPL = JSON.parse(fs.readFileSync(path.join(NK, "build", "templates.json"), "utf8")).map((t) => t.meta);
const THUMB = (id) => `https://wedding-guestbook.nikahin.workers.dev/templates/thumb/${id}?v=1`;
const TEMPLATES = TPL.map((m) => ({ ...m, allowed: true, thumb: THUMB(m.id), order: KATALOG.includes(m.id) ? 1000 - KATALOG.indexOf(m.id) : m.order }));
// Logo contoh Rina WO (dari Media Scalev).
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><rect width="240" height="240" rx="120" fill="#7a4a2e"/><circle cx="120" cy="120" r="96" fill="none" stroke="#f3dcc4" stroke-width="5"/><text x="120" y="146" font-family="Georgia,serif" font-size="88" font-style="italic" fill="#f3dcc4" text-anchor="middle">RW</text></svg>`;
const FOTO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8b9a0"/><stop offset="1" stop-color="#7d5a46"/></linearGradient></defs><rect width="600" height="750" fill="url(#g)"/><circle cx="300" cy="300" r="90" fill="rgba(255,255,255,.35)"/><rect x="150" y="420" width="300" height="230" rx="120" fill="rgba(255,255,255,.3)"/></svg>`;

// ---- Storefront API toko Nikahin (tiruan): satu pesanan contoh, lunas saat `lunas` dinyalakan ----
const QR_ISI = "00020101021226670016COM.NOBUBANK.WWW01189360050300000898240214" + "0000000000000303UMI51440014ID.CO.QRIS.WWW0215ID20232993384540303UMI5204581253033605406144300" + "5802ID5911NIKAHIN.ID6007JAKARTA61051234062070703A016304ABCD";
const toko = { metode: "qris", lunas: false };
const LAYANAN = { qris: 1300, va_bca: 4000 };
const HARGA = PAKET.base.inti.price; // Undangan Inti tanpa tambahan
const pesanan = () => ({ secret_slug: "contoh-rinawo-1", status: "pending", payment_status: toko.lunas ? "paid" : "unpaid", gross_revenue: HARGA + LAYANAN[toko.metode],
  service_fee: LAYANAN[toko.metode], payment_expiration_at: new Date(SEKARANG + 864e5).toISOString(),
  pg_payment_info: toko.metode === "qris" ? { qr_string: QR_ISI } : { virtual_account_number: "8808 0812 3456 7890".replace(/\s/g, "") } });
function storefront(jalur, metode) {
  if (jalur.endsWith("/payment-methods")) return { data: [{ code: "qris", label: "QRIS", enabled: true }, { code: "va_bca", label: "BCA Virtual Account", enabled: true },
    { code: "va_bni", label: "BNI Virtual Account", enabled: true }, { code: "va_mandiri", label: "Mandiri Virtual Account", enabled: true }] };
  if (jalur.endsWith("/checkout/summary")) return { gross_revenue: HARGA + LAYANAN[metode || "qris"], service_fee: LAYANAN[metode || "qris"] };
  if (jalur.endsWith("/checkout")) { toko.metode = metode || "qris"; return pesanan(); }
  if (/\/orders\/[^/]+(\/payment)?$/.test(jalur)) return pesanan();
  return {};
}

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { studio: { title: "Landing Page Studio", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev }, kursi: { title: "Kursi Kreator · Nikahin", fav: favScalev },
  landing: { title: "Rina WO" }, order: { title: "Data undangan" } };
const aktif = (t) => ({ ...t, active: true });
const STUDIO_URL = "app.scalev.com/pages/4821/edit", LANDING_URL = "nikahin.id/rina-wo";
const BILAH = {
  studio: { tabs: [TAB.kursi, TAB.lp, aktif(TAB.studio)], url: STUDIO_URL },
  lp: { tabs: [TAB.kursi, aktif(TAB.lp)], url: "app.scalev.com/pages" },
  "studio-terbit": { tabs: [TAB.kursi, TAB.lp, TAB.studio, aktif(TAB.landing)], url: LANDING_URL },
  landing: { tabs: [aktif(TAB.landing)], url: LANDING_URL },
  order: { tabs: [aktif(TAB.order)], url: "nikahin.id/order?k=rinawo27&paket=inti" },
  "studio-klien": { tabs: [aktif(TAB.studio)], url: "app.scalev.com/pages/4877/edit" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: editor tiruan, berkas NikahKit, Landing terpasang (/rina-wo), form /order ----
let landingHtml = "", tahanOrder = false, orderDiminta = false;
const HTML = { "/lp": scalevLp, "/studio": studio("Landing Rina WO"), "/studio-klien": studio("Undangan Rani & Dimas") };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (HTML[url.pathname]) return kirim("text/html; charset=utf-8", HTML[url.pathname]);
  if (url.pathname === "/nk-main.js") return kirim("text/javascript", fs.readFileSync(path.join(NK, "dist", "nk-main.js")));
  const mk = /^\/marketing\/([a-z]+)\.html$/.exec(url.pathname);
  if (mk) return kirim("text/html; charset=utf-8", fs.readFileSync(path.join(NK, "dist", "marketing", mk[1] + ".html")));
  if (url.pathname === "/rina-wo") return kirim("text/html; charset=utf-8", landingHtml);
  if (url.pathname === "/order") return (async () => { orderDiminta = true; while (tahanOrder) await sleep(100); kirim("text/html; charset=utf-8", fs.readFileSync(ORDER)); })();
  const anim = /^\/anim\/(.+)$/.exec(url.pathname);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]][0]));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port, LOKAL = `http://127.0.0.1:${PORT}`;

// Chrome dari cache Playwright, seperti anim/frames.mjs; CHROME=<path> untuk browser lain. Tanpa CORS (jawaban tiruan
// dari CDP Fetch tidak perlu preflight).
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
    if (u.hostname === "api.scalev.com") return await jawabJson(requestId, storefront(u.pathname, JSON.parse(request.postData || "{}").payment_method));
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(u.pathname.includes("logo") ? LOGO_SVG : FOTO_SVG),
      responseHeaders: [{ name: "Content-Type", value: "image/svg+xml" }] });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"), responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }] });
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await jawabJson(requestId, { ok: true });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.scalev.com/*" }, { urlPattern: "https://cdn.scalev.com/*" }] });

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

// Kotak elemen ("pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja), dicari di dokumen, shadow root panel
// NikahKit (awalan "nk "), dan iframe pratinjau (awalan "pv "); px CSS jendela, isi halaman mulai di y CHROME_TOP.
const KOTAK = `(spec) => {
  const out = {}, host = document.getElementById("nk-panel-host"), pv = document.getElementById("pv");
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    if (raw.startsWith("nk ")) { root = host && host.shadowRoot; raw = raw.slice(3); }
    else if (raw.startsWith("pv ")) { root = pv && pv.contentDocument; const b = pv.getBoundingClientRect(); dx = b.left; dy = b.top; raw = raw.slice(3); }
    if (!root) continue;
    const isi = raw.startsWith("isi:"), [css, text] = (isi ? raw.slice(4) : raw).split("|");
    const el = [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    const r = document.createRange ? (root.createRange ? root.createRange() : document.createRange()) : null;
    let b = el.getBoundingClientRect();
    if (isi && r) { r.selectNodeContents(el); b = r.getBoundingClientRect(); }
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

let manifest, OUT;
const mulai = (video) => {
  OUT = path.join(PUBLIC, video, "layar");
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
// Tangkapan setinggi isi jendela; `penuh` = seluruh halaman (video menggulirnya sendiri), tinggi dicatat.
async function foto(name, spec = {}, { penuh, gulir } = {}) {
  if (gulir != null) { await js(`scrollTo({ top: ${gulir}, behavior: "instant" })`); await sleep(1200); }
  await settle();
  await sleep(300);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)})`);
  // Tanpa captureBeyondViewport, clip dihitung dari atas dokumen: mulai di posisi gulir.
  const h = penuh ? await js("document.documentElement.scrollHeight") : VIEW, sy = penuh ? 0 : await js("scrollY");
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...ISI, y: sy, height: h, scale: 1 }, captureBeyondViewport: h > VIEW });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  // gulir = posisi gulir yang benar-benar dipakai (diminta bisa melewati batas bawah halaman).
  manifest.layar[name] = { kotak, ...(h > VIEW ? { tinggi: h } : {}), ...(gulir != null ? { gulir: sy } : {}) };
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
const simpan = (video) => fs.writeFileSync(path.join(SRC, video, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");

// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
// Klik elemen panel (pemilih|teks).
const klikNk = (sel) => nk(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...r.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
// Ketik ke isian panel (lewat event input, seperti Preact membacanya).
const ketikNk = (sel, teks) => nk(`(() => { const el = r.querySelector(${JSON.stringify(sel)}); el.focus(); el.value = ${JSON.stringify(teks)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
async function bukaStudio(halaman, cfg) {
  await send("Page.navigate", { url: `${LOKAL}/${halaman}` });
  await until(`!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, media: MEDIA, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
}
// Panel selesai memuat: rel Template dan pilihan Kategori sudah tampil (bukan layar Memuat template).
const panelSiap = () => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!r.querySelector("#nk-tab-template") && !!r.querySelector(".nk-seg"); })()`, "panel");

const klik = (css) => js(`(() => { const el = document.querySelector(${JSON.stringify(css)}); if (!el) throw new Error("tidak ada: ${css}"); el.click(); return true; })()`);
// Kotak yang diukur di editor dan panel NikahKit.
const ED = { judul: "#judul", tabNk: "#nk-tab-button", code: "#tabCode", simpan: "#simpan", terbitkan: "#terbitkan", pv: "#pv" };
const PANEL = { template: "nk #nk-tab-template", media: "nk #nk-tab-media", marketing: "nk .nk-seg button[aria-label='Marketing']", box: "nk details.nk-box",
  badge: "nk details.nk-box summary .nk-badge", ringkas: "nk details.nk-box > summary", nama: "nk [data-field='brand.name']", wa: "nk [data-field='brand.wa']",
  waHint: "nk .nk-field p.nk-hint|Untuk tombol", logo: "nk .nk-photo", pilihFoto: "nk [data-field='brand.logo']", paket: "nk p.nk-hint|Paket dan harga mengikuti",
  simpanProfil: "nk button.nk-btn|Simpan profil", kartu: "nk .nk-cards", klasik: "nk .nk-card|Landing Klasik", etalase: "nk .nk-card|Landing Etalase",
  langit: "nk .nk-card|Landing Langit", catatan: "nk p.nk-hint|Landing memakai paket", inbox: "nk .nk-inbox", berubah: "nk .nk-reset", perbarui: "nk .nk-reset button",
  dipakai: "nk .nk-card .nk-badge--ok", toast: "nk .nk-toast", body: "nk .nk-panel__body" };
const DIALOG = { dialog: "nk .nk-confirm", tanya: "nk .nk-confirm__title", hint: "nk .nk-confirm .nk-hint", pasang: "nk .nk-confirm button|Pasang", batal: "nk .nk-confirm button|Batal" };
const MEDIA_DLG = { dialog: "nk .nk-dialog", unggah: "nk .nk-dialog button|Unggah foto", logoFoto: "nk .nk-media button[aria-label='logo-rina-wo.png']", pakai: "nk .nk-dialog__foot button" };
const BRAND_LENGKAP = { ...BRAND, logo: LOGO };

// Panel siap di Template > Marketing dengan profil yang sudah tersimpan.
async function marketing(cfg) {
  await bukaStudio("studio", { buka: true, ...cfg });
  await panelSiap();
  if (!(await nk(`!!r.querySelector("details.nk-box")`))) await klikNk(".nk-seg button[aria-label='Marketing']");
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector("details.nk-box")`, "Marketing");
}
// Landing Klasik dipasang panel di halaman kosong; hasilnya (dokumen halaman) dipakai /rina-wo.
async function pasangLanding(brand) {
  await marketing({ brand });
  await klikNk(".nk-card|Landing Klasik");
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-confirm[open]")`, "dialog Pasang");
  await klikNk(".nk-confirm button|Pasang");
  await until(`window.__doc().includes('id="lp"')`, "Landing terpasang");
  return js("window.__doc()");
}
const LANDING = { nama: ".who", pesan: ".top .btn", judul: ".hero h1", katalog: "#katalog", kencana: ".cat-item|Kencana", kencanaPilih: ".cat-item:first-child .cat-act .btn:last-child",
  item4: ".cat-item:nth-child(4)", harga: "#harga", pesanSec: "#pesan", pesanJudul: "#pesan .sec-head", paket: "#payPlans", bayar: "#payCard", wa: "#lpWa", tanya: "#lpAsk" };
async function bukaLanding(html, spec, nama, o = {}) {
  landingHtml = html;
  await send("Page.navigate", { url: `${LOKAL}/rina-wo` });
  await until(`document.readyState === "complete" && !!document.querySelector("#catGrid li")`, "Landing");
  if (o.bersih) { await js("localStorage.clear()"); await send("Page.reload"); await until(`document.readyState === "complete" && !!document.querySelector("#catGrid li")`, "Landing"); }
  if (nama) await foto(nama, spec, o);
}
const puncak = (css, jarak = 0) => js(`Math.max(0, Math.round(document.querySelector(${JSON.stringify(css)}).getBoundingClientRect().top + scrollY - ${jarak}))`);

async function profilMerek() {
  mulai("kreator-profil-merek");
  await bilah("studio", "landing");
  // Landing contoh dengan profil lengkap (untuk alasan di awal).
  const doc = await pasangLanding(BRAND_LENGKAP);
  await bukaLanding(doc, LANDING, "landing-atas", { bersih: true });
  await foto("landing-kaki", LANDING, { gulir: await js("document.documentElement.scrollHeight - innerHeight") });
  // Halaman Landing baru, belum ada profil.
  await bukaStudio("studio", { buka: false });
  await foto("studio-kode", ED);
  await klik("#nk-tab-button");
  await panelSiap();
  await foto("studio-template", { ...ED, ...PANEL });
  await klikNk(".nk-seg button[aria-label='Marketing']");
  await foto("mk-kosong", { ...ED, ...PANEL });
  const NAMA = ["Ri", "Rina", "Rina W", "Rina WO"], WA = ["08", "0812 3", "0812 345", "0812 3456 7", "0812 3456 7890"];
  for (const [i, s] of NAMA.entries()) { await ketikNk("[data-field='brand.name']", s); await foto("mk-nama-" + (i + 1), PANEL); }
  for (const [i, s] of WA.entries()) { await ketikNk("[data-field='brand.wa']", s); await foto("mk-wa-" + (i + 1), PANEL); }
  await klikNk("[data-field='brand.logo']");
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-media button")`, "Media");
  await foto("mk-media", { ...PANEL, ...MEDIA_DLG });
  await klikNk(".nk-media button[aria-label='logo-rina-wo.png']");
  await foto("mk-media-pilih", { ...PANEL, ...MEDIA_DLG });
  await klikNk(".nk-dialog__foot button");
  await foto("mk-logo", PANEL);
  await klikNk("button.nk-btn|Simpan profil");
  await until(`!document.getElementById("nk-panel-host").shadowRoot.querySelector("details.nk-box[open]")`, "profil tersimpan");
  await foto("mk-terisi", { ...ED, ...PANEL });
  await nk(`r.querySelector(".nk-cards .nk-card:nth-child(3)").scrollIntoView({ block: "center" })`);
  await foto("mk-kartu", { ...ED, ...PANEL });
  await nk(`r.querySelector(".nk-panel__body").scrollTop = 0`);
  // Ubah profil: buka lagi, ganti nomor, Simpan profil aktif.
  await klikNk("details.nk-box > summary");
  await foto("mk-ubah", PANEL);
  await ketikNk("[data-field='brand.wa']", "0812 9876 5432");
  await foto("mk-ubah-wa", PANEL);
  // Halaman lain yang sudah memasang Landing dengan profil lama: Profil merek berubah, Perbarui halaman ini.
  await bukaStudio("studio", { buka: true, doc, brand: { ...BRAND_LENGKAP, wa: "6281298765432" } });
  await panelSiap();
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-reset")`, "Profil merek berubah");
  await foto("mk-berubah", { ...ED, ...PANEL });
  await klikNk(".nk-reset button");
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-toast")`, "pesan dipasang");
  await foto("mk-diperbarui", { ...ED, ...PANEL });
  simpan("kreator-profil-merek");
}

async function pasangLandingVideo() {
  mulai("kreator-landing");
  await bilah("landing", "lp", "studio", "studio-terbit");
  const doc = await pasangLanding(BRAND_LENGKAP);
  await bukaLanding(doc, LANDING, "landing-atas", { bersih: true });
  await foto("landing-katalog", LANDING, { gulir: await puncak("#katalog") });
  await foto("landing-bayar", LANDING, { gulir: await puncak("#pesan") });
  await send("Page.navigate", { url: `${LOKAL}/lp` });
  await until(`document.readyState === "complete"`, "Landing Pages");
  await foto("lp", { rina: "#baris-lp", rinaNama: "#nama-lp", slug: "#slug-lp", undangan: "#baris-undangan" });
  await bukaStudio("studio", { buka: false, brand: BRAND_LENGKAP });
  await foto("studio-kode", ED);
  await klik("#nk-tab-button");
  await panelSiap();
  await foto("studio-template", { ...ED, ...PANEL });
  await klikNk(".nk-seg button[aria-label='Marketing']");
  await foto("mk-terisi", { ...ED, ...PANEL });
  // Gulir isi panel sampai kartu ketiga dan catatan komisi terlihat.
  await nk(`r.querySelector(".nk-cards .nk-card:nth-child(3)").scrollIntoView({ block: "center" })`);
  await foto("mk-kartu", { ...ED, ...PANEL });
  await klikNk(".nk-card|Landing Klasik");
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-confirm[open]")`, "dialog Pasang");
  await foto("mk-dialog", { ...ED, ...PANEL, ...DIALOG });
  await klikNk(".nk-confirm button|Pasang");
  await until(`!!document.getElementById("pv").contentDocument?.querySelector("#catGrid li")`, "pratinjau Landing");
  await foto("mk-dipasang", { ...ED, ...PANEL, pvNama: "pv .who", pvJudul: "pv .hero h1" });
  await until(`!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-toast")`, "pesan hilang", 12000);
  await foto("mk-dipakai", { ...ED, ...PANEL, pvNama: "pv .who" });
  simpan("kreator-landing");
}

// Klien di Landing: pilih Kencana, paket, kontak, bayar QRIS (lalu VA), buka lagi, lunas, form Data undangan; lalu Pesanan
// masuk di NikahKit Kreator.
const BAYAR = { plans: "#payPlans", inti: "#payPlans .pick", addons: "#payAddons", desain: "#payDesign", nama: ".field|Nama pemesan", wa: ".field|Nomor WhatsApp",
  email: ".field|Email", cara: ".field|Cara bayar", tombol: "#payBtn", biaya: "#payFee", kartu: "#payCard", judul: "#pesan .sec-head" };
const KODE = { qr: "#payQr", simpanQr: "#paySave", va: "#payVaRow", vaNomor: "#payVa", salin: "#payCopy", total: "#payHead", biaya: "#payPaidFee", langkah: "#payHow",
  batas: "#payUntil", tunggu: "#payWait", kartu: "#payCard", kotak: "#payBox" };
async function isiKontak(nama) {
  const isi = async (id, v) => js(`(() => { const el = document.getElementById(${JSON.stringify(id)}); el.focus(); el.value = ${JSON.stringify(v)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
  const y = await puncak("#payName", 220);
  if (nama) { await isi("payName", "Rani Puspita"); await foto(nama + "-nama", BAYAR, { gulir: y }); }
  else await isi("payName", "Rani Puspita");
  await isi("payPhone", "0812 3456 7801");
  if (nama) await foto(nama + "-wa", BAYAR, { gulir: y });
  await isi("payEmail", "rani.puspita@gmail.com");
  if (nama) await foto(nama + "-email", BAYAR, { gulir: y });
}
async function klienBayar() {
  mulai("kreator-klien-bayar");
  await bilah("landing", "order", "studio-klien");
  const doc = await pasangLanding(BRAND_LENGKAP);
  toko.lunas = false;
  await bukaLanding(doc, LANDING, "landing-atas", { bersih: true });
  await foto("landing-katalog", LANDING, { gulir: await puncak("#katalog") });
  await js(`[...document.querySelectorAll(".cat-item")].find((n) => n.textContent.includes("Kencana")).querySelector(".cat-act .btn:last-child").click()`);
  await sleep(1500);
  await foto("bayar-form", BAYAR, { gulir: await puncak("#pesan") });
  await foto("bayar-isi", BAYAR, { gulir: await puncak("#payName", 220) });
  await isiKontak("bayar");
  const yKode = await puncak("#payName", 220);
  await foto("bayar-siap", BAYAR, { gulir: yKode });
  await klik("#payBtn");
  await until(`document.getElementById("payWait").textContent === "Menunggu pembayaran"`, "kode QRIS");
  await foto("bayar-qris", KODE, { gulir: await puncak("#payCard", 24) });
  // Halaman ditutup lalu dibuka lagi: pesanan yang sama dilanjutkan.
  await send("Page.reload");
  await until(`document.getElementById("payWait")?.textContent === "Menunggu pembayaran"`, "kode bayar lagi");
  await foto("bayar-lagi", KODE, { gulir: await puncak("#payCard", 24) });
  // Lunas: halaman pindah ke /order. Jawaban /order ditahan; selama navigasi tertunda Runtime tidak dipakai, jadi tulisan
  // Pembayaran diterima difoto langsung (posisi gulir dan kotak sama dengan bayar-lagi).
  toko.lunas = true;
  tahanOrder = true;
  orderDiminta = false;
  for (let i = 0; i < 200 && !orderDiminta; i++) await sleep(100);
  if (!orderDiminta) throw new Error("tidak pindah ke /order sesudah lunas");
  await sleep(600);
  const lunas = await send("Page.captureScreenshot", { format: "png", clip: { ...ISI, y: manifest.layar["bayar-lagi"].gulir, scale: 1 } });
  fs.writeFileSync(path.join(OUT, "bayar-lunas.png"), Buffer.from(lunas.data, "base64"));
  manifest.layar["bayar-lunas"] = { kotak: manifest.layar["bayar-lagi"].kotak };
  tahanOrder = false;
  await until(`location.pathname === "/order" && document.readyState === "complete" && !!document.querySelector("#orderForm, form")`, "form Data undangan");
  await sleep(800);
  fs.writeFileSync("/tmp/order.html", await js("document.body.innerHTML"));
  await foto("order", { judul: "h1", form: "form", langkah: ".progress, nav", pilihan: ".picked" });
  // Virtual account (pesanan lain, dari awal).
  toko.lunas = false;
  await bukaLanding(doc, LANDING, null, { bersih: true });
  await js(`[...document.querySelectorAll(".cat-item")].find((n) => n.textContent.includes("Kencana")).querySelector(".cat-act .btn:last-child").click()`);
  await sleep(800);
  await isiKontak(null);
  await js(`(() => { const s = document.getElementById("payMethod"); s.value = "va_bca"; s.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`);
  await sleep(600);
  await foto("bayar-va-pilih", BAYAR, { gulir: yKode });
  await klik("#payBtn");
  await until(`document.getElementById("payWait").textContent === "Menunggu pembayaran"`, "nomor VA");
  await foto("bayar-va", KODE, { gulir: await puncak("#payCard", 24) });
  // Pesanan masuk dan Penjualan katalog di NikahKit Kreator.
  const jam = (m) => new Date(SEKARANG + m * 6e4).toISOString();
  await bukaStudio("studio-klien", { buka: true, brand: BRAND_LENGKAP,
    orders: [{ id: "o1", couple: "Rani & Dimas", paket: "Desain Kencana · Undangan Inti", createdAt: jam(-2) }, { id: "o0", couple: "Sari & Bima", paket: "Desain Blossom · Paket Lengkap", createdAt: jam(-3 * 1440), usedAt: jam(-2 * 1440) }],
    sales: { share: 60, totals: { orders: 2, commission: 214800 }, catalogs: [{ slug: "rina-wo", url: "https://nikahin.id/rina-wo" }],
      sales: [{ order: "NK-1042", customer: "Rani Puspita", items: ["Undangan Inti"], date: jam(-3), data: true, commission: 77400, form: "https://nikahin.id/order?k=rinawo27&paket=inti" },
        { order: "NK-1017", customer: "Sari Wulandari", items: ["Paket Lengkap"], date: jam(-3 * 1440), data: true, commission: 137400, form: "https://nikahin.id/order?k=rinawo27&paket=lengkap" }] } });
  await panelSiap();
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-inbox__count")`, "angka pesanan");
  await foto("studio-klien", { ...ED, ...PANEL, angka: "nk .nk-inbox__count" });
  await klikNk(".nk-inbox");
  await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-order")`, "Pesanan masuk");
  fs.writeFileSync("/tmp/nk-inbox.html", await nk(`r.querySelector(".nk-dialog").outerHTML`));
  const INBOX = { dialog: "nk .nk-dialog", baris: "nk .nk-orders__row", rani: "nk .nk-order|Rani & Dimas", baru: "nk .nk-badge--todo", penjualan: "nk details.nk-box|Penjualan katalog",
    komisi: "nk details.nk-box summary .nk-badge--ok", lead: "nk .nk-lead|pesanan lunas" };
  await foto("pesanan", INBOX);
  await nk(`[...r.querySelectorAll("details.nk-box")].find((d) => d.textContent.includes("Penjualan katalog")).scrollIntoView({ block: "start" })`);
  await foto("penjualan", INBOX);
  simpan("kreator-klien-bayar");
}

for (const v of VIDEO) await ({ "kreator-profil-merek": profilMerek, "kreator-landing": pasangLandingVideo, "kreator-klien-bayar": klienBayar })[v]();

ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
