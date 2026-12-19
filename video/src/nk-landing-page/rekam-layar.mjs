// node src/nk-landing-page/rekam-layar.mjs [landing-page|form-data-klien|pesanan-masuk|alur-kerja-klien ...]  →
// public/nk-<video>/layar/*.png (3x, tajam di render 4K) dan src/nk-<video>/layar.json: kotak elemen per layar dalam px CSS
// jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman mulai di y 85). Tanpa argumen: keempat video. Pesanan masuk
// memakai pesan yang dikirim form di video Form data klien, jadi form selalu dijalankan lebih dulu.
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs) dengan akun member biasa,
// Landing page yang dipasang panel itu sendiri (nikahkit/dist/marketing/landing.html, paket dari Profil merek), form Data
// undangan (server/pages/order/scalev_form_order.html, hasil build) yang mengirim pesannya, desain template di pratinjau
// (nikahkit/build/templates.json, aset nikahkit/templates/<id>/aset), dan isi undangan dari pesanan (order-data.js).
// Replika dengan data contoh: daftar Landing Pages Scalev dan WhatsApp Web (studio.mjs). Jaringan keluar ke worker Nikahin
// dan cdn.scalev.com dijawab tiruan lewat CDP Fetch (tanpa menyentuh produksi). Bilah atas Chrome = gambar panduan
// (panduan/anim/ui/kit.mjs). Jam beku 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan: Brave).
// ponytail: penghubung Chrome (send/js/until/settle/foto) disalin dari kreator-landing dan kreator-template; pindahkan ke
// alat/ saat video berikutnya memakainya juga.
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { favWa } from "../../../anim/ui/whatsapp.mjs";
import { scalevLp, studio, waWeb } from "./studio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const REPO = path.join(here, "..", "..", "..", "..");
const PUBLIC = path.join(here, "..", "..", "public");
const NK = path.join(REPO, "nikahkit");
const ORDER = path.join(REPO, "server", "pages", "order", "scalev_form_order.html");
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
// HP klien: isi web 390 x 724 (seperti kreator-terbitkan), video menggambar bilah alamatnya sendiri.
const HP = { w: 390, h: 724 };
const UA_HP = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const SEMUA = ["landing-page", "form-data-klien", "pesanan-masuk", "alur-kerja-klien"];
const VIDEO = (PILIH.length ? PILIH : SEMUA).map((v) => "nk-" + v);

// ---- Data contoh ----
const LOGO = "https://cdn.scalev.com/uploads/contoh/logo-rina-wo.png";
const MEDIA = [{ url: LOGO, filename: "logo-rina-wo.png", contentType: "image/png" }];
// Profil merek member: paket sendiri (sama dengan adegan panduan, 07-jualan.mjs PKG).
const BRAND = { name: "Rina WO", wa: "6281200000001", logo: LOGO, packages: [
  { name: "Basic", price: 150000, includes: ["Isi dan foto dari kalian", "Revisi 2 kali"] },
  { name: "Premium", price: 350000, includes: ["Semua isi paket Basic", "Revisi 5 kali"] }] };
const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(NK, "build", "templates.json"), "utf8"));
const DESAIN = Object.fromEntries(PAKET_TPL.map((t) => [t.meta.id, t]));
const THUMB = (id) => `https://wedding-guestbook.nikahin.workers.dev/templates/thumb/${id}?v=1`;
// Katalog Landing: desain contoh di depan (urutan = order tertinggi dulu).
const KATALOG = ["kenang-krisan", "kencana", "cherry-snap", "garden-stroll", "pinky-promise", "renda-delima", "blossom", "serene-blooms"];
const TEMPLATES = PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: THUMB(t.meta.id), order: KATALOG.includes(t.meta.id) ? 1000 - KATALOG.indexOf(t.meta.id) : t.meta.order }));
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><rect width="240" height="240" rx="120" fill="#7a4a2e"/><circle cx="120" cy="120" r="96" fill="none" stroke="#f3dcc4" stroke-width="5"/><text x="120" y="146" font-family="Georgia,serif" font-size="88" font-style="italic" fill="#f3dcc4" text-anchor="middle">RW</text></svg>`;
// Aset template di cdn.scalev.com (media.json tiap template) dilayani dari berkas lokalnya.
const ASET = {};
for (const id of fs.readdirSync(path.join(NK, "templates"))) {
  const f = path.join(NK, "templates", id, "media.json");
  if (!fs.existsSync(f)) continue;
  for (const [nama, m] of Object.entries(JSON.parse(fs.readFileSync(f, "utf8")))) ASET[m.url] = path.join(NK, "templates", id, "aset", nama);
}
// Isian form klien (Rani & Dimas). Langkah Pesanan dan Pemesan diisi di layar; sisanya sudah tersimpan di HP klien. Fitur
// Siaran langsung dan Warna/font sudah dicentang di draf supaya form meminta link video, warna, dan font: isian itu dan catatan
// tampil di baris Pesanan masuk (CATATAN dipakai juga oleh ORDER_RANI, seperti yang dibaca server dari pesannya).
const CATATAN = { catatan: "Foto sampul pakai foto prewedding di taman ya, Kak.", warna: "sage dan krem", font: "Playfair Display",
  link_video: "https://youtu.be/rani-dimas-prewedding" };
const ISIAN = { tambah: ["live", "gaya"], nama_pria: "Dimas Pratama, S.T.", panggilan_pria: "Dimas", anakke_pria: "Putra pertama", ayah_pria: "Bapak Joko Susilo", ibu_pria: "Ibu Ani Lestari",
  kota_pria: "Bandung", nama_wanita: "Rani Puspita, S.Psi.", panggilan_wanita: "Rani", anakke_wanita: "Putri kedua", ayah_wanita: "Bapak Hadi Santoso",
  ibu_wanita: "Ibu Sri Wahyuni", kota_wanita: "Bandung", salam: "Islam", nama_akad: "Akad Nikah", tanggal_akad: "2027-02-14", mulai_akad: "08:00", selesai_akad: "10:00",
  tempat_akad: "Masjid Al-Ikhlas", alamat_akad: "Jl. Contoh No. 1, Bandung", nama_resepsi: "Resepsi", tanggal_resepsi: "2027-02-14", mulai_resepsi: "11:00",
  selesai_resepsi: "14:00", tempat_resepsi: "Gedung Serbaguna Sejahtera", alamat_resepsi: "Jl. Contoh No. 2, Bandung", hashtag: "#RaniDimasBahagia", maks_tamu: "2",
  foto: "https://drive.google.com/drive/folders/rani-dimas", bank1: "BCA", norek1: "1234567890", atasnama1: "Rani Puspita", ...CATATAN };
const ORDERS_LAMA = [{ id: "o-sari", couple: "Sari & Bima", paket: "Desain Kencana · Premium", createdAt: new Date(SEKARANG - 6 * 864e5).toISOString(), usedAt: new Date(SEKARANG - 5 * 864e5).toISOString() }];
const ORDER_RANI = { id: "o-rani", couple: "Rani & Dimas", paket: "Desain Kenang Krisan · Basic", foto: ISIAN.foto, video: CATATAN.link_video, catatan: CATATAN.catatan,
  warna: CATATAN.warna, font: CATATAN.font, createdAt: new Date(SEKARANG - 2 * 6e4).toISOString(), usedAt: null };
const LINK_FORM = "https://nikahin.id/order?k=rinawo27";

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { lp: { title: "Landing Pages", fav: favScalev }, studio: { title: "Landing Page Studio", fav: favScalev }, landing: { title: "Rina WO" },
  order: { title: "Data undangan · Nikahin" }, wa: { title: "WhatsApp", fav: favWa } };
const aktif = (t) => ({ ...t, active: true });
const LANDING_URL = "tokomu.myscalev.com/rina-wo", ED_LANDING = "app.scalev.com/pages/4821/edit", ED_UNDANGAN = "app.scalev.com/pages/4877/edit";
const BILAH = {
  landing: { tabs: [aktif(TAB.landing)], url: LANDING_URL },
  lp: { tabs: [aktif(TAB.lp)], url: "app.scalev.com/pages" },
  studio: { tabs: [TAB.lp, aktif(TAB.studio)], url: ED_LANDING },
  "landing-baru": { tabs: [TAB.lp, TAB.studio, aktif(TAB.landing)], url: LANDING_URL },
  "fk-studio": { tabs: [aktif(TAB.studio)], url: ED_LANDING },
  "fk-wa": { tabs: [TAB.studio, aktif(TAB.wa)], url: "web.whatsapp.com" },
  "fk-studio-2": { tabs: [aktif(TAB.studio), TAB.wa], url: ED_LANDING },
  order: { tabs: [aktif(TAB.order)], url: "nikahin.id/order?k=rinawo27" },
  "pm-studio": { tabs: [aktif(TAB.studio)], url: ED_UNDANGAN },
  "pm-wa": { tabs: [TAB.studio, aktif(TAB.wa)], url: "web.whatsapp.com" },
  "pm-studio-2": { tabs: [aktif(TAB.studio), TAB.wa], url: ED_UNDANGAN },
  "al-lp": { tabs: [aktif(TAB.lp)], url: "app.scalev.com/pages" },
  "al-wa": { tabs: [aktif(TAB.wa)], url: "web.whatsapp.com" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal ----
let landingHtml = "", waHtml = "", kiriman = "";
const LP_BARIS = { landing: [["Landing Rina WO", "/rina-wo", false, "lp"], ["Undangan Rani & Dimas", "/rani-dimas", true, "undangan"], ["Undangan Sari & Bima", "/sari-bima", true, ""]],
  alur: [["Undangan Rani & Dimas", "/rani-dimas", false, "undangan"], ["Landing Rina WO", "/rina-wo", true, "lp"], ["Dashboard Rina WO", "/kelola", true, ""], ["Undangan Sari & Bima", "/sari-bima", true, ""]] };
const HTML = { "/lp-landing": scalevLp(LP_BARIS.landing), "/lp-alur": scalevLp(LP_BARIS.alur), "/studio-landing": studio("Landing Rina WO"), "/studio-undangan": studio("Undangan Rani & Dimas") };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (HTML[url.pathname]) return kirim("text/html; charset=utf-8", HTML[url.pathname]);
  if (url.pathname === "/wa") return kirim("text/html; charset=utf-8", waHtml);
  if (url.pathname === "/nk-main.js" || url.pathname === "/nk-canvas.js") return kirim("text/javascript", fs.readFileSync(path.join(NK, "dist", url.pathname.slice(1))));
  const mk = /^\/marketing\/([a-z]+)\.html$/.exec(url.pathname);
  if (mk) return kirim("text/html; charset=utf-8", fs.readFileSync(path.join(NK, "dist", "marketing", mk[1] + ".html")));
  const ds = /^\/desain\/([a-z0-9-]+)$/.exec(url.pathname);
  if (ds && DESAIN[ds[1]]) return kirim("application/json", JSON.stringify(DESAIN[ds[1]]));
  if (url.pathname === "/rina-wo") return kirim("text/html; charset=utf-8", landingHtml);
  if (url.pathname === "/order") return kirim("text/html; charset=utf-8", fs.readFileSync(ORDER));
  const anim = /^\/anim\/(.+)$/.exec(url.pathname);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]][0]));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port, LOKAL = `http://127.0.0.1:${PORT}`;

// Brave tanpa jendela (CHROME=<path> untuk browser lain); hanya proses ini yang dimatikan di akhir.
const CHROME = process.env.CHROME || "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const prof = fs.mkdtempSync("/tmp/layar-prof-");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  "--disable-web-security", `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
console.log("browser pid", chrome.pid);
const selesai = () => { try { chrome.kill(); } catch {} server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); };
process.on("exit", () => { try { chrome.kill(); } catch {} });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 300 && !target; i++) {
  await sleep(200);
  try { const port = fs.readFileSync(path.join(prof, "DevToolsActivePort"), "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { selesai(); throw new Error(`Browser tidak siap: ${CHROME}`); }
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
    sleep(30000).then(() => { throw new Error(`Runtime tidak menjawab: ${expr.slice(0, 80)}`); })]);
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  throw new Error(`tidak muncul: ${what}`);
};

// Jaringan keluar: jawaban tiruan. Kiriman form (/order-form) dicatat: pesannya dipakai video Pesanan masuk.
const b64 = (s) => Buffer.from(s).toString("base64");
const TIPE = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const berkas = (requestId, file) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"),
  responseHeaders: [{ name: "Content-Type", value: TIPE[path.extname(file)] || "application/octet-stream" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
const jawabJson = (requestId, data) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify(data)),
  responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url), bersih = u.origin + u.pathname;
  try {
    if (u.pathname === "/order-form" && request.postData) { kiriman = JSON.parse(request.postData).text; return await jawabJson(requestId, { ok: true }); }
    if (ASET[bersih] && fs.existsSync(ASET[bersih])) return await berkas(requestId, ASET[bersih]);
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(LOGO_SVG), responseHeaders: [{ name: "Content-Type", value: "image/svg+xml" }] });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await berkas(requestId, file);
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await jawabJson(requestId, { ok: true });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://cdn.scalev.com/*" }] });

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
let diHp = false;
async function modeHp(on) {
  diHp = on;
  await send("Emulation.setUserAgentOverride", { userAgent: on ? UA_HP : UA, platform: on ? "Linux armv8l" : "MacIntel" });
  await send("Emulation.setDeviceMetricsOverride", on ? { width: HP.w, height: HP.h, deviceScaleFactor: DSF, mobile: true } : { width: JENDELA.w, height: VIEW, deviceScaleFactor: DSF, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: on });
}

// Kotak elemen ("pemilih", "pemilih|teks" memuat teks, "pemilih|=teks" diawali teks; awalan "isi:" = kotak tulisannya saja),
// dicari di dokumen, shadow root panel NikahKit (awalan "nk "), dan iframe pratinjau (awalan "pv "); px CSS jendela, isi
// halaman mulai di y CHROME_TOP.
const KOTAK = `(spec, top) => {
  const out = {}, host = document.getElementById("nk-panel-host"), pv = document.getElementById("pv");
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    if (raw.startsWith("nk ")) { root = host && host.shadowRoot; raw = raw.slice(3); }
    else if (raw.startsWith("pv ")) { root = pv && pv.contentDocument; const b = pv.getBoundingClientRect(); dx = b.left; dy = b.top; raw = raw.slice(3); }
    if (!root) continue;
    const isi = raw.startsWith("isi:"), [css, text] = (isi ? raw.slice(4) : raw).split("|");
    const cocok = (n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); };
    const el = [...root.querySelectorAll(css)].find(cocok);
    if (!el) continue;
    let b = el.getBoundingClientRect();
    if (isi) { const r = document.createRange(); r.selectNodeContents(el); b = r.getBoundingClientRect(); }
    if (!b.width || !b.height) continue;
    out[key] = [b.left + dx, b.top + dy + top, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
  const anims = docs.flatMap((d) => d.getAnimations()).concat(host && host.getAnimations ? host.getAnimations() : []);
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
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, hp: [HP.w, HP.h], sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
// Tangkapan setinggi isi jendela; gulir = posisi gulir dokumen sebelum memotret. Kotak yang tidak ada = galat.
async function foto(name, spec = {}, { gulir, tunggu = 600 } = {}) {
  if (gulir != null) { await js(`scrollTo({ top: ${gulir}, behavior: "instant" })`); await sleep(1200); }
  await settle();
  await sleep(tunggu);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${diHp ? 0 : CHROME_TOP})`);
  const sy = await js("scrollY");
  const r = await send("Page.captureScreenshot", { format: "png", clip: diHp ? { x: 0, y: sy, width: HP.w, height: HP.h, scale: 1 } : { ...ISI, y: sy, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...(diHp ? { hp: true } : {}) };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (process.env.UJI) fs.writeFileSync(`/tmp/mh/dom-${name}.html`, await js(`(document.getElementById("nk-panel-host")?.shadowRoot?.innerHTML || "") + "\\n<!--DOC-->\\n" + document.body.outerHTML`));
  if (hilang.length && !process.env.UJI) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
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
const buka = async (jalur, siap, what) => { await send("Page.navigate", { url: LOKAL + jalur }); await until(siap, what, 30000); };

// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
const cariNk = (sel) => `(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; return [...r.querySelectorAll(css)].find((n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); }); })()`;
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel, ms);
const tanpaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, 30000);
const ketikNk = (sel, teks) => nk(`(() => { const el = r.querySelector(${JSON.stringify(sel)}); el.focus(); el.value = ${JSON.stringify(teks)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
const gulirNk = (sel) => nk(`(${cariNk(sel)}).scrollIntoView({ block: "center" })`);
async function bukaStudio(halaman, cfg) {
  await buka(`/${halaman}`, `!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, media: MEDIA, brand: BRAND, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
}
const panelSiap = () => adaNk(".nk-panel__body", 30000);
const klik = (css) => js(`(() => { const el = document.querySelector(${JSON.stringify(css)}); if (!el) throw new Error("tidak ada: ${css}"); el.click(); return true; })()`);
const pvSiap = async () => { await sleep(600); await until(`document.getElementById("pv").contentDocument?.readyState === "complete"`, "pratinjau", 30000); await sleep(1200); };
const tanpaToast = () => js(`(window.__app.store.toast.value = null, true)`).then(() => tanpaNk(".nk-toast"));
const REL = (label) => `nk .nk-rail button|${label}`;
const ED = { judul: "#judul", tabNk: "#nk-tab-button", code: "#tabCode", simpan: "#simpan", terbitkan: "#terbitkan", pv: "#pv" };
const LANDING_PG = { slug: "rina-wo", id: "4821" }, UNDANGAN_PG = { slug: "rani-dimas", id: "4877" };

// Landing Klasik dipasang panel di halaman kosong; hasilnya (dokumen halaman) dipakai /rina-wo.
async function pasangLanding() {
  await bukaStudio("studio-landing", { buka: true, ...LANDING_PG });
  await panelSiap();
  await adaNk(".nk-seg button[aria-label='Marketing'], details.nk-box");
  if (!(await nk(`!!r.querySelector("details.nk-box")`))) await klikNk(".nk-seg button[aria-label='Marketing']");
  await adaNk(".nk-card|Landing Klasik");
  await klikNk(".nk-card|Landing Klasik");
  await adaNk(".nk-confirm[open]");
  await klikNk(".nk-confirm button|Pasang");
  await until(`window.__doc().includes('id="lp"')`, "Landing terpasang");
  return js("window.__doc()");
}
async function bukaLanding(html) {
  landingHtml = html;
  await buka("/rina-wo", `document.readyState === "complete" && !!document.querySelector("#catGrid li")`, "Landing");
  await js("localStorage.clear()");
  await send("Page.reload");
  await until(`document.readyState === "complete" && !!document.querySelector("#catGrid li")`, "Landing");
}
const puncak = (css, jarak = 0) => js(`Math.max(0, Math.round(document.querySelector(${JSON.stringify(css)}).getBoundingClientRect().top + scrollY - ${jarak}))`);
const klikTeks = (css, teks) => js(`(() => { const el = [...document.querySelectorAll(${JSON.stringify(css)})].find((n) => n.textContent.replace(/\\s+/g, " ").trim().includes(${JSON.stringify(teks)})); if (!el) throw new Error("tidak ada: ${css} ${teks}"); el.click(); return true; })()`);

// ---- Video 1: Pasang Landing page ----
let landingDoc = "";
async function videoLanding() {
  mulai("nk-landing-page");
  await bilah("landing", "lp", "studio", "landing-baru");
  landingDoc = await pasangLanding();
  await bukaLanding(landingDoc);
  const ATAS = { nama: ".who", pesan: ".top .btn", judul: ".hero h1", ctaPesan: ".hero .btn|Pesan undangan", ctaDesain: ".hero .btn|Lihat desain" };
  await foto("landing-atas", ATAS);
  const KAT = { judul: "#katalog .sec-head", grid: "#catGrid", item1: "#catGrid li:nth-child(1)", item2: "#catGrid li:nth-child(2)", demo1: "#catGrid li:nth-child(1) .cat-demo",
    pilih1: "#catGrid li:nth-child(1) .btn|Pilih" };
  await foto("landing-katalog", KAT, { gulir: await puncak("#katalog") });
  const HARGA = { judul: "#harga .sec-head", paket1: "#pkgGrid li:nth-child(1)", paket2: "#pkgGrid li:nth-child(2)", pilih1: "#pkgGrid li:nth-child(1) .btn" };
  await foto("landing-paket", HARGA, { gulir: await puncak("#harga") });
  // Klien memilih desain pertama lalu paket Basic: form mencatat pilihannya.
  await klikTeks("#catGrid li:nth-child(1) .btn", "Pilih");
  await sleep(800);
  await klikTeks("#pkgGrid li:nth-child(1) .btn", "Pilih paket ini");
  await sleep(1500);
  await foto("landing-form", { judul: "#pesan .sec-head", pilihan: "#lpPicked", kartu: "#formCard", langkah: "#stepper", lanjut: "#next" }, { gulir: await puncak("#pesan") });
  // Yang dilihat klien di HP: Landing yang sama selebar 390.
  await modeHp(true);
  await bukaLanding(landingDoc);
  await foto("hp-atas", ATAS);
  await foto("hp-katalog", KAT, { gulir: await puncak("#katalog", 60) });
  await foto("hp-paket", HARGA, { gulir: await puncak("#harga", 60) });
  await klikTeks("#catGrid li:nth-child(1) .btn", "Pilih");
  await sleep(800);
  await klikTeks("#pkgGrid li:nth-child(1) .btn", "Pilih paket ini");
  await sleep(1500);
  await foto("hp-form", { pilihan: "#lpPicked", kartu: "#formCard", langkah: "#stepper", lanjut: "#next" }, { gulir: await puncak("#lpPicked", 76) });
  await modeHp(false);
  await buka("/lp-landing", `document.readyState === "complete"`, "Landing Pages");
  await foto("lp", { buat: "#buat", rina: "#baris-lp", rinaNama: "#nama-lp", slug: "#slug-lp", undangan: "#baris-undangan" });
  await bukaStudio("studio-landing", { buka: false, ...LANDING_PG });
  await foto("studio-kode", ED);
  await klik("#nk-tab-button");
  await panelSiap();
  await adaNk(".nk-seg");
  const PANEL = { template: "nk #nk-tab-template", marketing: "nk .nk-seg button[aria-label='Marketing']", inbox: "nk .nk-inbox" };
  await foto("studio-template", { ...ED, ...PANEL });
  await klikNk(".nk-seg button[aria-label='Marketing']");
  await adaNk("details.nk-box");
  const MK = { ...ED, ...PANEL, badge: "nk details.nk-box summary .nk-badge", box: "nk details.nk-box > summary", dashboard: "nk .nk-card|Dashboard pasangan", klasik: "nk .nk-card|Landing Klasik" };
  await foto("mk-terisi", MK);
  await gulirNk(".nk-card|Landing Langit");
  await foto("mk-kartu", { ...ED, dashboard: "nk .nk-card|Dashboard pasangan", klasik: "nk .nk-card|Landing Klasik", etalase: "nk .nk-card|Landing Etalase", langit: "nk .nk-card|Landing Langit" });
  await klikNk(".nk-card|Landing Klasik");
  await adaNk(".nk-confirm[open]");
  await foto("mk-dialog", { ...ED, dialog: "nk .nk-confirm", tanya: "nk .nk-confirm__title", hint: "nk .nk-confirm .nk-hint", pasang: "nk .nk-confirm button|Pasang" });
  await klikNk(".nk-confirm button|Pasang");
  await until(`!!document.getElementById("pv").contentDocument?.querySelector("#catGrid li")`, "pratinjau Landing");
  await adaNk(".nk-toast");
  await foto("mk-dipasang", { ...ED, toast: "nk .nk-toast", dipakai: "nk .nk-card .nk-badge--ok", pvNama: "pv .who" });
  await tanpaToast();
  await foto("mk-dipakai", { ...ED, dipakai: "nk .nk-card .nk-badge--ok", pvNama: "pv .who" });
  simpan("nk-landing-page");
}

// ---- Video 2: Bagikan form data klien ----
const WA_RANI = { teks: "Halo Kak Rina, aku Rani. Mau pesan undangan digital buat nikahan bulan Februari. Datanya aku kirim ke mana ya?", jam: "19.40", masuk: true };
async function bukaWa(o) { waHtml = waWeb(o); await buka("/wa", `document.readyState === "complete"`, "WhatsApp"); }
async function videoForm() {
  mulai("nk-form-data-klien");
  await bilah("fk-studio", "fk-wa", "fk-studio-2", "order");
  if (!landingDoc) landingDoc = await pasangLanding();
  await bukaStudio("studio-landing", { buka: false, doc: landingDoc, orders: ORDERS_LAMA, ...LANDING_PG });
  await pvSiap();
  await js(`document.getElementById("tabCode").click()`);
  await sleep(500);
  await foto("fk-kode", ED, { tunggu: 1200 });
  await klik("#nk-tab-button");
  await panelSiap();
  await adaNk(".nk-inbox");
  await foto("fk-panel", { ...ED, inbox: "nk .nk-inbox" });
  await klikNk(".nk-inbox");
  await adaNk(".nk-orders__row");
  const INBOX = { dialog: "nk .nk-dialog", judul: "nk .nk-dialog h2", sari: "nk .nk-orders__row|Sari", tempel: "nk details.nk-box summary|Tempel data pesanan", link: "nk details.nk-box summary|Link form klien" };
  await foto("fk-inbox", INBOX);
  await klikNk("details.nk-box summary|Link form klien");
  await adaNk(".nk-share-url");
  const LINK = { ...INBOX, url: "nk .nk-share-url", lead: "nk .nk-lead|Kirim ke klien", salin: "nk button|Salin link form" };
  await foto("fk-link", LINK);
  await klikNk("button|Salin link form");
  await adaNk(".nk-hint|Tersalin");
  await foto("fk-tersalin", { ...LINK, tersalin: "nk .nk-hint|Tersalin" });
  await bukaWa({ buka: "rani", gelembung: [WA_RANI] });
  await foto("wa-chat", { chat: "#chat-rani", gelembung: "#gelembung-0", input: "#input" });
  const BALAS = `Halo Rani, silakan isi data undangannya di link ini ya: ${LINK_FORM}`;
  await bukaWa({ buka: "rani", gelembung: [WA_RANI], draf: BALAS });
  await foto("wa-draf", { input: "#input", kirim: "#kirim" });
  await bukaWa({ buka: "rani", gelembung: [WA_RANI, { teks: BALAS, jam: "19.42" }], akhir: BALAS });
  await foto("wa-terkirim", { gelembung: "#gelembung-1" });
  // Form klien: langkah Pesanan dan Pemesan diisi di layar, sisanya sudah tersimpan di HP klien (draf form).
  await modeHp(true);
  await buka("/order?k=rinawo27", `document.readyState !== "loading" && !!document.querySelector("#formCard")`, "form");
  await js(`localStorage.setItem("nikahin:order-draft", ${JSON.stringify(JSON.stringify(ISIAN))})`);
  await send("Page.reload");
  await until(`document.readyState !== "loading" && !!document.querySelector("#formCard .pick")`, "form", 40000);
  await js(`window.scrollTo(0, 0)`);
  const FORM = { kartu: "#formCard", langkah: "#stepper", lanjut: "#next" };
  const F1 = { ...FORM, fitur: "#formCard fieldset.picks", qr: "#formCard .pick|QR check-in tamu", desain: "#desain" };
  await settle();
  await sleep(1000);
  await foto("form-1", F1, { gulir: await puncak("#stepper", 8) });
  await js(`(() => { const l = [...document.querySelectorAll("#formCard .pick")].find((n) => n.textContent.includes("QR check-in tamu")); l.querySelector("input").click(); return true; })()`);
  await js(`(() => { const el = document.getElementById("desain"); el.focus(); el.value = "Kenang Krisan"; el.dispatchEvent(new Event("input", { bubbles: true })); el.blur(); return true; })()`);
  await foto("form-1-isi", F1, { gulir: await puncak("#stepper", 8) });
  await klik("#next");
  await until(`!!document.querySelector("#nama_pemesan")`, "langkah Pemesan");
  await klik("#next");
  await sleep(600);
  const F2 = { ...FORM, nama: "#nama_pemesan", wa: "#wa_pemesan", galat: "#nama_pemesan-galat" };
  await foto("form-2-wajib", F2);
  for (const [id, v] of [["nama_pemesan", "Rani Puspita"], ["wa_pemesan", "0812 0000 0002"]])
    await js(`(() => { const el = document.getElementById(${JSON.stringify(id)}); el.focus(); el.value = ${JSON.stringify(v)}; el.dispatchEvent(new Event("input", { bubbles: true })); el.blur(); return true; })()`);
  const { galat, ...F2B } = F2;
  await foto("form-2-isi", F2B);
  for (let i = 0; i < 12 && !(await js(`!!document.querySelector("#catatan")`)); i++) { await klik("#next"); await sleep(400); }
  await js(`window.scrollTo(0, 0)`);
  await foto("form-10", { kartu: "#formCard", langkah: "#stepper", catatan: "#catatan", kirim: "#submit" });
  await klik("#submit");
  await until(`!!document.querySelector("#formCard h2") && document.querySelector("#formCard h2").textContent.includes("Data terkirim")`, "Data terkirim");
  await js(`window.scrollTo(0, 0)`);
  await foto("form-terkirim", { kartu: "#formCard", judul: "#formCard h2" });
  await modeHp(false);
  if (!kiriman) throw new Error("pesan form tidak tertangkap");
  fs.writeFileSync(path.join(SRC, "nk-pesanan-masuk", "pesan-form.txt"), kiriman + "\n");
  // Kembali ke editor: pesanan baru berlabel Baru.
  await bukaStudio("studio-landing", { buka: true, doc: landingDoc, orders: [ORDER_RANI, ...ORDERS_LAMA], ...LANDING_PG });
  await panelSiap();
  await adaNk(".nk-inbox__count");
  await klikNk(".nk-inbox");
  await adaNk(".nk-orders__row|Rani");
  await foto("fk-baru", { rani: "nk .nk-orders__row|Rani", baru: "nk .nk-badge--todo", dialog: "nk .nk-dialog" });
  simpan("nk-form-data-klien");
}

// ---- Video 3: Proses Pesanan masuk ----
async function dokKenang() {
  await bukaStudio("studio-undangan", { buka: true, ...UNDANGAN_PG });
  await panelSiap();
  await adaNk(".nk-card|Kenang Krisan", 30000);
  await klikNk(".nk-card|Kenang Krisan");
  await until(`window.__doc().length > 2000`, "template terpasang", 30000);
  await sleep(1500);
  return js(`window.__doc()`);
}
async function videoPesanan() {
  mulai("nk-pesanan-masuk");
  await bilah("pm-studio", "pm-wa", "pm-studio-2");
  const teks = kiriman || fs.readFileSync(path.join(SRC, "nk-pesanan-masuk", "pesan-form.txt"), "utf8").trim();
  const doc = await dokKenang();
  await bukaStudio("studio-undangan", { doc, orders: [ORDER_RANI, ...ORDERS_LAMA], orderText: teks, tahan: true, ...UNDANGAN_PG });
  await pvSiap();
  await js(`document.getElementById("tabCode").click()`);
  await sleep(500);
  await foto("pm-kode", ED, { tunggu: 1500 });
  await klik("#nk-tab-button");
  await panelSiap();
  await adaNk(".nk-inbox__count");
  await foto("pm-buka", { ...ED, inbox: "nk .nk-inbox", hitung: "nk .nk-inbox__count" }, { tunggu: 1500 });
  await klikNk(".nk-inbox");
  await adaNk(".nk-orders__row|Rani");
  const BARIS = { dialog: "nk .nk-dialog", lead: "nk .nk-lead", rani: "nk .nk-orders__row|Rani", nama: "nk .nk-order__name|Rani", meta: "nk .nk-order__meta|Kenang",
    baru: "nk .nk-badge--todo", sari: "nk .nk-orders__row|Sari", diisi: "nk .nk-badge--ok|Sudah diisi", tempel: "nk details.nk-box summary|Tempel data pesanan" };
  await foto("pm-inbox", BARIS);
  await klikNk(".nk-order|Dimas");
  await adaNk(".nk-badge--off");
  const { baru, ...MEMUAT } = BARIS;
  await foto("pm-memuat", { ...MEMUAT, memuat: "nk .nk-badge--off" });
  await js(`window.lepasTahan()`);
  await adaNk(".nk-toast");
  await pvSiap();
  const KONTEN = { ...ED, panel: "nk .nk-panel", konten: REL("Konten"), media: REL("Media") };
  await foto("pm-terisi", { ...KONTEN, toast: "nk .nk-toast", urungkan: "nk .nk-toast button|Urungkan" }, { tunggu: 1500 });
  await tanpaToast();
  await foto("pm-konten", KONTEN, { tunggu: 1200 });
  await klikNk(REL("Media").slice(3));
  await adaNk(".nk-btn|Unggah foto");
  await foto("pm-media", { ...ED, unggah: "nk .nk-btn|Unggah foto", media: REL("Media") });
  // Pesanan lewat WhatsApp: pesan lengkap dari form, disalin lalu ditempel.
  const PESAN = { teks, jam: "19.41", masuk: true };
  await bukaWa({ buka: "rani", gelembung: [PESAN], akhir: teks.split("\n")[0] });
  await foto("wa-pesan", { gelembung: "#gelembung-0", chat: "#chat-rani" });
  await bukaWa({ buka: "rani", gelembung: [{ ...PESAN, pilih: true }], akhir: teks.split("\n")[0], menu: 70 });
  await foto("wa-salin", { gelembung: "#gelembung-0", salin: "#salin" });
  await bukaStudio("studio-undangan", { buka: false, doc, orders: [ORDER_RANI, ...ORDERS_LAMA], orderText: teks, ...UNDANGAN_PG });
  await pvSiap();
  await js(`document.getElementById("tabCode").click()`);
  await sleep(500);
  await klik("#nk-tab-button");
  await panelSiap();
  await adaNk(".nk-inbox__count");
  await sleep(1500);
  await klikNk(".nk-inbox");
  await adaNk(".nk-orders__row|Rani");
  await sleep(800);
  await klikNk("details.nk-box summary|Tempel data pesanan");
  await adaNk(".nk-textarea");
  await sleep(800);
  const TEMPEL = { tempel: "nk details.nk-box summary|Tempel data pesanan", kotak: "nk .nk-textarea", isi: "nk button|Isi undangan" };
  await foto("pm-tempel", TEMPEL);
  await ketikNk(".nk-textarea", teks);
  await foto("pm-tempel-isi", TEMPEL);
  await klikNk("button|Isi undangan");
  await adaNk(".nk-toast");
  await pvSiap();
  await foto("pm-tempel-hasil", { ...KONTEN, toast: "nk .nk-toast", urungkan: "nk .nk-toast button|Urungkan" }, { tunggu: 1500 });
  simpan("nk-pesanan-masuk");
}

// ---- Video 4: Alur kerja dengan klien (layar lain dipakai dari tiga video di atas dan video Serahkan) ----
async function videoAlur() {
  mulai("nk-alur-kerja-klien");
  await bilah("al-lp", "al-wa");
  await buka("/lp-alur", `document.readyState === "complete"`, "Landing Pages");
  await foto("lp-undangan", { buat: "#buat", undangan: "#baris-undangan", lp: "#baris-lp" });
  await bukaWa({ buka: "rani", gelembung: [
    { teks: "Data undangan sudah aku kirim lewat form ya Kak 🙏", jam: "19.43", masuk: true },
    { teks: "Sudah masuk, terima kasih Rani. Paket Basic Rp150.000, transfer ke BCA 1234567890 a.n. Rina WO ya. Undangannya aku kerjakan setelah pembayaran masuk.", jam: "19.45" },
    { teks: "Sudah transfer ya Kak, ini buktinya", jam: "19.52", masuk: true }], akhir: "Sudah transfer ya Kak, ini buktinya" });
  await foto("wa-bayar", { gelembung: "#gelembung-1", chat: "#chat-rani" });
  simpan("nk-alur-kerja-klien");
}

try {
  const JALAN = { "nk-landing-page": videoLanding, "nk-form-data-klien": videoForm, "nk-pesanan-masuk": videoPesanan, "nk-alur-kerja-klien": videoAlur };
  for (const v of VIDEO) await JALAN[v]();
} finally {
  ws.close();
  selesai();
}
