// node src/nk-gaya/rekam-layar.mjs [--uji]  →  public/nk-gaya/layar/*.png (3x, tajam di render 4K) dan src/nk-gaya/layar.json:
// kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman mulai di y 85).
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs) untuk member (bisnis Tokomu,
// tokomu.myscalev.com), template Kencana terpasang lewat panel dan diisi data Rani & Dimas lewat Pesanan masuk (hanya saat
// menyiapkan, tidak direkam), lalu menu Gaya: palet, warna Custom, Huruf, font Custom dari Google Fonts (pemeriksaan
// ketebalan memuat CSS Google Fonts sungguhan, ditahan sebentar supaya Memeriksa terlihat), Bentuk. Replika: pemilih warna
// Chrome, menu pilihan macOS, dan halaman font Google Fonts (studio.mjs). Jaringan ke worker Nikahin dan cdn.scalev.com
// dijawab tiruan lewat CDP Fetch. Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Jam beku 30 Nov 2026 19.42 WIB.
// CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright). `--uji`: tangkapan uji ke out/uji-nk-gaya.
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-template/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { googleFonts, googleFontsDaftar, studio } from "./studio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const PUBLIC = path.join(here, "..", "..", "public");
const NK = path.join(REPO, "nikahkit");
const VIDEO = "nk-gaya";
const SEKARANG = Date.parse("2026-11-30T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const UJI = process.argv.includes("--uji");

// ---- Data contoh ----
const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(NK, "build", "templates.json"), "utf8"));
const DESAIN = Object.fromEntries(PAKET_TPL.map((t) => [t.meta.id, t]));
const THUMB = (id) => `https://wedding-guestbook.nikahin.workers.dev/templates/thumb/${id}?v=1`;
const TEMPLATES = PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: THUMB(t.meta.id) }));
// Aset template di cdn.scalev.com (media.json tiap template) dilayani dari berkas lokalnya.
const ASET = {};
for (const id of fs.readdirSync(path.join(NK, "templates"))) {
  const f = path.join(NK, "templates", id, "media.json");
  if (!fs.existsSync(f)) continue;
  for (const [nama, m] of Object.entries(JSON.parse(fs.readFileSync(f, "utf8")))) ASET[m.url] = path.join(NK, "templates", id, "aset", nama);
}
// Isi undangan Rani & Dimas (bentuk = form Data undangan, dibaca order-data.js), dipasang lewat Pesanan masuk saat menyiapkan.
const DATA = { v: 1, paket: "Undangan Inti", preset: "islam",
  groom: { fullName: "Dimas Pratama, S.T.", nickname: "Dimas", childOrder: "pertama", father: "Joko Susilo", mother: "Ani Lestari" },
  bride: { fullName: "Rani Puspita, S.Psi.", nickname: "Rani", childOrder: "kedua", father: "Hadi Santoso", mother: "Sri Wahyuni" },
  events: [{ title: "Akad Nikah", start: "2027-02-14T08:00", end: "2027-02-14T10:00", place: "Masjid Al-Ikhlas", address: "Jl. Melati No. 12, Bandung" },
    { title: "Resepsi", start: "2027-02-14T11:00", end: "2027-02-14T14:00", place: "Gedung Serbaguna Sejahtera", address: "Jl. Melati No. 20, Bandung" }],
  accounts: [{ bank: "BCA", number: "1234567890", holder: "Rani Puspita" }] };
const ORDER_TEXT = `Halo, ini data undangan kami.\n\n*Pesanan*\nPaket: Undangan Inti\nDesain: Kencana\n\n#data-undangan ${JSON.stringify(DATA)}`;
const ORDERS = [{ id: "o-rani", couple: "Rani & Dimas", paket: "Desain Kencana · Undangan Inti", createdAt: new Date(SEKARANG - 9 * 36e5).toISOString(), usedAt: null }];
const GF_LINK = "https://fonts.google.com/specimen/Playfair+Display";
const AKSEN_BARU = "#E8C468"; // emas muda: terlalu terang di latar krem, jadi Kurang kontras muncul

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const favGf = (cx, cy) => `<text x="${cx - 7}" y="${cy + 5}" font-size="14" font-weight="700" fill="#4285f4">T</text><text x="${cx + 1}" y="${cy + 5}" font-size="12" font-weight="700" fill="#34a853">t</text>`;
const TAB = { studio: { title: "Landing Page Studio", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev }, gf: { title: "Playfair Display - Google Fonts", fav: favGf },
  gfDaftar: { title: "Browse Fonts - Google Fonts", fav: favGf } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  studio: { tabs: [TAB.lp, aktif(TAB.studio)], url: "app.scalev.com/pages/4877/edit" },
  gf: { tabs: [TAB.lp, TAB.studio, aktif(TAB.gf)], url: GF_LINK.slice(8) },
  "gf-daftar": { tabs: [TAB.lp, TAB.studio, aktif(TAB.gfDaftar)], url: "fonts.google.com" },
  "gf-pilih": { tabs: [TAB.lp, TAB.studio, aktif(TAB.gf)], url: GF_LINK.slice(8), pilih: true },
  "studio-2": { tabs: [TAB.lp, aktif(TAB.studio), TAB.gf], url: "app.scalev.com/pages/4877/edit" },
};
// Profil Chrome member (Tokomu): avatar T.
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, { ...o, avatar: "T" }), { url: o.url, studio: TAB.studio.title }, o.pilih]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: editor tiruan, berkas NikahKit, desain template, Google Fonts ----
const HTML = { "/studio": studio("Undangan Rani & Dimas"), "/gf": googleFonts, "/gf-daftar": googleFontsDaftar };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (HTML[url.pathname]) return kirim("text/html; charset=utf-8", HTML[url.pathname]);
  if (url.pathname === "/nk-main.js" || url.pathname === "/nk-canvas.js") return kirim("text/javascript", fs.readFileSync(path.join(NK, "dist", url.pathname.slice(1))));
  const ds = /^\/desain\/([a-z0-9-]+)$/.exec(url.pathname);
  if (ds && DESAIN[ds[1]]) return kirim("application/json", JSON.stringify(DESAIN[ds[1]]));
  const anim = /^\/anim\/(.+)$/.exec(url.pathname);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]][0]));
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
const tutup = () => { try { chrome.kill(); } catch {} };
process.on("exit", tutup);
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
  throw new Error(`tidak muncul: ${what}`);
};

// Jaringan keluar: jawaban tiruan. Pemeriksaan ketebalan font (satu CSS Google Fonts per ketebalan, ":wght@<angka>") ditahan
// selama `tahanFont`, lalu diteruskan ke Google Fonts sungguhan.
const b64 = (s) => Buffer.from(s).toString("base64");
const TIPE = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const berkas = (requestId, file) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"),
  responseHeaders: [{ name: "Content-Type", value: TIPE[path.extname(file)] || "application/octet-stream" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
let tahanFont = false;
const ditahan = [];
const lepasFont = async () => { tahanFont = false; for (const id of ditahan.splice(0)) await send("Fetch.continueRequest", { requestId: id }).catch(() => {}); };
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url), bersih = u.origin + u.pathname;
  try {
    if (u.hostname === "fonts.googleapis.com") {
      if (tahanFont && /:wght@\d+$/.test(decodeURIComponent(request.url))) return ditahan.push(requestId);
      return await send("Fetch.continueRequest", { requestId });
    }
    if (ASET[bersih] && fs.existsSync(ASET[bersih])) return await berkas(requestId, ASET[bersih]);
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.continueRequest", { requestId });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await berkas(requestId, file);
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify({ ok: true })),
      responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://cdn.scalev.com/*" }, { urlPattern: "https://fonts.googleapis.com/*" }] });

await send("Page.enable");
await send("DOM.enable");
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
// NikahKit (awalan "nk "), iframe pratinjau (awalan "pv "), dan halaman Google Fonts di atas editor (awalan "gf ");
// px CSS jendela, isi halaman mulai di y CHROME_TOP.
const KOTAK = `(spec) => {
  const out = {}, host = document.getElementById("nk-panel-host"), pv = document.getElementById("pv"), gf = document.getElementById("gf");
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    if (raw.startsWith("nk ")) { root = host && host.shadowRoot; raw = raw.slice(3); }
    else if (raw.startsWith("pv ")) { root = pv && pv.contentDocument; const b = pv.getBoundingClientRect(); dx = b.left; dy = b.top; raw = raw.slice(3); }
    else if (raw.startsWith("gf ")) { root = gf && gf.contentDocument; raw = raw.slice(3); }
    if (!root) continue;
    const isi = raw.startsWith("isi:"), [css, text] = (isi ? raw.slice(4) : raw).split("|");
    const cocok = (n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); };
    const el = [...root.querySelectorAll(css)].find(cocok);
    if (!el) continue;
    let b = el.getBoundingClientRect();
    if (isi) { const r = document.createRange(); r.selectNodeContents(el); b = r.getBoundingClientRect(); }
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
// Alamat terpilih di kolom alamat (sesudah diklik untuk disalin): sorotan biru di belakang tulisan alamat.
const PILIH_URL = `(url) => {
  const t = [...document.querySelectorAll("text")].find((n) => n.textContent.trim() === url), b = t.getBBox();
  const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  Object.entries({ x: b.x - 3, y: b.y - 1, width: b.width + 6, height: b.height + 2, rx: 3, fill: "#c2dbff" }).forEach(([k, v]) => r.setAttribute(k, v));
  t.parentNode.insertBefore(r, t);
  return true;
}`;
// Huruf dan gambar yang terlihat (juga di iframe pratinjau dan panel) sudah termuat, animasi UI selesai, lalu dua bingkai.
const settle = () => js(`(async () => {
  const docs = [document, document.getElementById("pv")?.contentDocument, document.getElementById("gf")?.contentDocument].filter(Boolean);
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

const OUT = UJI ? path.join(here, "..", "..", "out", "uji-nk-gaya") : path.join(PUBLIC, VIDEO, "layar");
if (!UJI) fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function foto(name, spec = {}, { tunggu = 700 } = {}) {
  await settle();
  await sleep(tunggu);
  // Pratinjau harus memakai huruf template sungguhan: tiap keluarga huruf pertama yang dipakai tulisan terlihat sudah termuat.
  if (Object.values(spec).includes("#pv")) {
    const gagal = await js(`(() => { const d = document.getElementById("pv").contentDocument, fam = new Set();
      for (const el of d.body.querySelectorAll("*")) { const b = el.getBoundingClientRect(); if (!b.width || b.top > innerHeight || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
        fam.add(getComputedStyle(el).fontFamily.split(",")[0].trim().replace(/^["']|["']$/g, "")); }
      const ada = (f) => [...d.fonts].some((x) => x.family.replace(/^["']|["']$/g, "") === f && x.status === "loaded");
      return [...fam].filter((f) => !/^(serif|sans-serif|cursive|monospace|system-ui)$/.test(f) && !ada(f)); })()`);
    if (gagal.length) throw new Error(`${name}: huruf pratinjau belum termuat: ${gagal.join(", ")}`);
  }
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)})`);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...ISI, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length && !UJI) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
async function bilah(...nama) {
  await ukuran(JENDELA.h);
  for (const n of nama) {
    await send("Page.navigate", { url: `${LOKAL}/anim/bilah-${n}` });
    await until(`document.readyState === "complete" && !!document.querySelector("svg")`, n);
    await settle();
    const [, spec, pilih] = ANIM["bilah-" + n];
    if (pilih) await js(`(${PILIH_URL})(${JSON.stringify(spec.url)})`);
    const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
    fs.writeFileSync(path.join(OUT, "bilah-" + n + ".png"), Buffer.from(r.data, "base64"));
    manifest.layar["bilah-" + n] = { kotak: await js(`(${KOTAK_SVG})(${JSON.stringify(spec)})`) };
  }
  await ukuran(VIEW);
}

// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
// "pemilih|teks": elemen pertama yang tulisannya memuat teks; "pemilih|=teks": yang tulisannya diawali teks.
const cariNk = (sel) => `(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; return [...r.querySelectorAll(css)].find((n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); }); })()`;
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel, ms);
const tanpaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, 30000);
const ketikNk = (sel, teks) => nk(`(() => { const el = r.querySelector(${JSON.stringify(sel)}); el.focus(); el.value = ${JSON.stringify(teks)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
// Gulir isi panel sampai elemen `sel` berada `jarak` px di bawah atas isi panel (0 = paling atas).
const gulirNk = (sel, jarak = 8) => nk(`(() => { const b = r.querySelector(".nk-panel__body"); if (!${JSON.stringify(sel)}) { b.scrollTop = 0; return true; }
  const el = ${cariNk(sel || "x")}; if (!el) throw new Error("tidak ada: ${sel}"); b.scrollTop += el.getBoundingClientRect().top - b.getBoundingClientRect().top - ${jarak}; return true; })()`);
const kotakNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; const b = el.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; })()`);
async function bukaStudio(cfg) {
  await send("Page.navigate", { url: `${LOKAL}/studio` });
  await until(`!!window.__NK__ && document.fonts.status === "loaded"`, "studio", 40000);
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
}
const panelSiap = () => adaNk(".nk-panel__body");
const REL = (label) => `nk .nk-rail button|${label}`;
const relKotak = (...labels) => Object.fromEntries(labels.map((l) => ["rel-" + l.toLowerCase(), REL(l)]));
const dump = async (n) => { if (UJI) fs.writeFileSync(path.join(OUT, n + ".html"), await nk(`r.innerHTML`)); };
// Tunggu pratinjau selesai dimuat ulang sesudah halaman ditulis. Satu aset luar yang lambat kadang menahan "complete"; sesudah
// 20 detik cukup "interactive" (gambar dan huruf yang terlihat tetap ditunggu settle() sebelum difoto).
const pvSiap = async () => {
  await sleep(600);
  await until(`document.getElementById("pv").contentDocument?.readyState === "complete"`, "pratinjau", 20000)
    .catch(() => until(`["interactive", "complete"].includes(document.getElementById("pv").contentDocument?.readyState)`, "pratinjau", 20000));
  await sleep(1200);
};
const tanpaToast = async () => { if (await nk(`!!r.querySelector(".nk-toast")`)) { await js(`(window.__app.store.toast.value = null, true)`); await tanpaNk(".nk-toast"); } };
const SUBTAB = (label) => `nk .nk-subtabs button|${label}`;
const AKSEN = "nk label.nk-color:nth-of-type(5)";

// ---- Persiapan: halaman undangan Rani & Dimas berisi Kencana (dipasang lewat panel, isi dari Pesanan masuk) ----
async function siapkan() {
  await bukaStudio({ buka: true, kreator: true, orders: ORDERS, orderText: ORDER_TEXT });
  await panelSiap();
  await adaNk(".nk-card|=Kencana");
  await klikNk(".nk-card|=Kencana");
  await until(`window.__doc().length > 2000`, "template terpasang", 30000);
  await pvSiap();
  await tanpaToast();
  await klikNk(".nk-inbox");
  await adaNk(".nk-orders__row");
  await klikNk(".nk-order|Dimas");
  await adaNk(".nk-toast", 30000);
  await pvSiap();
  const doc = await js(`window.__doc()`);
  if (!doc.includes("Rani") || !doc.includes("Dimas")) throw new Error("isi Rani & Dimas tidak terpasang");
  return doc;
}

async function rekam() {
  await bilah("studio", "gf-daftar", "gf", "gf-pilih", "studio-2");
  const doc = await siapkan();
  // Editor dibuka ulang sebagai member (bisnis Tokomu) dengan halaman yang sudah berisi; tab Code lalu tab NikahKit (halaman
  // buatan NikahKit bisa langsung terbuka di tab NikahKit, jadi tidak ditekan dua kali).
  await bukaStudio({ doc });
  await js(`document.getElementById("tabCode").click()`);
  await sleep(300);
  await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await pvSiap();
  await tanpaToast();
  await dump("awal");
  await foto("awal", { panel: "nk .nk-panel", pv: "#pv", simpan: "#simpan", ...relKotak("Gaya", "Template") }, { tunggu: 1500 });

  // A. Palet
  await klikNk(REL("Gaya").slice(3));
  await adaNk(".nk-subtabs");
  await dump("warna");
  await foto("warna", { subtabs: "nk .nk-subtabs", warna: SUBTAB("Warna"), huruf: SUBTAB("Huruf"), bentuk: SUBTAB("Bentuk"), custom: "nk .nk-h3|Custom", lead: "nk .nk-lead|Mulai dari",
    latar: "nk label.nk-color|Latar", aksen: AKSEN, panel: "nk .nk-panel", "rel-gaya": REL("Gaya") }, { tunggu: 1200 });
  await gulirNk(".nk-pal|Bawaan", 46);
  await dump("palet");
  await foto("palet", { bawaan: "nk .nk-pal|Bawaan", badge: "nk .nk-pal .nk-badge|Bawaan", terakota: "nk .nk-pal|=Terakota", grup: "nk .nk-h3|Earthy", body: "nk .nk-panel__body", pv: "#pv" });
  await klikNk(".nk-pal|=Terakota");
  await pvSiap();
  await foto("terakota", { terakota: "nk .nk-pal|=Terakota", pv: "#pv", body: "nk .nk-panel__body" }, { tunggu: 1200 });

  // B. Warna Custom
  await gulirNk("");
  await foto("custom", { custom: "nk .nk-h3|Custom", lead: "nk .nk-lead|Mulai dari", latar: "nk label.nk-color|Latar", aksen: AKSEN, kotakAksen: AKSEN + " input", pv: "#pv",
    warna5: "nk .nk-panel__body" });
  const [ix, iy, iw, ih] = await kotakNk(AKSEN.slice(3) + " input");
  const awalHex = await nk(`r.querySelector(${JSON.stringify(AKSEN.slice(3) + " input")}).value`);
  const pos = { x: Math.round(ix), y: Math.round(iy + ih + 252 + 6 > VIEW ? iy - 252 - 4 : iy + ih + 4) };
  await js(`window.pemilih(${JSON.stringify({ ...pos, hex: awalHex })})`);
  await foto("pemilih-0", { cp: "#cp", sv: "#cp .cp-sv", aksen: AKSEN, kotakAksen: AKSEN + " input" });
  await js(`window.pemilih(${JSON.stringify({ ...pos, hex: AKSEN_BARU.toLowerCase() })})`);
  await foto("pemilih-1", { cp: "#cp", sv: "#cp .cp-sv", hex: "#cp .cp-in" });
  await js(`window.pemilih(null)`);
  await nk(`(() => { const el = r.querySelector(${JSON.stringify(AKSEN.slice(3) + " input")}); el.value = ${JSON.stringify(AKSEN_BARU.toLowerCase())};
    el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`);
  await adaNk(".nk-changed|dipakai");
  await pvSiap();
  await dump("dipakai");
  await foto("dipakai", { custom: "nk .nk-h3|Custom", dipakai: "nk .nk-changed|dipakai", kode: AKSEN + " code", aksen: AKSEN, warn: "nk .nk-note--warn", kembali: "nk .nk-btn|Kembali ke palet bawaan",
    reset: "nk .nk-reset", pv: "#pv" }, { tunggu: 1200 });
  await klikNk(".nk-btn|Kembali ke palet bawaan");
  await tanpaNk(".nk-changed|dipakai");
  await pvSiap();
  await foto("kembali", { custom: "nk .nk-h3|Custom", aksen: AKSEN, huruf: SUBTAB("Huruf"), pv: "#pv" }, { tunggu: 1200 });

  // C. Huruf
  await klikNk(SUBTAB("Huruf").slice(3));
  await adaNk(".nk-h3|Pasangan font");
  await dump("huruf");
  await foto("huruf", { huruf: SUBTAB("Huruf"), ukuran: "nk .nk-seg[aria-label='Ukuran teks']", besar: "nk button[aria-label='Besar']", normal: "nk button[aria-label='Normal']",
    judulUkuran: "nk .nk-h3|Ukuran teks", pv: "#pv" }, { tunggu: 1200 });
  await klikNk("button[aria-label='Besar']");
  await pvSiap();
  await foto("besar", { besar: "nk button[aria-label='Besar']", ukuran: "nk .nk-seg[aria-label='Ukuran teks']", pv: "#pv" }, { tunggu: 1200 });
  await gulirNk(".nk-h3|Pasangan font");
  await dump("pasangan");
  await foto("pasangan", { judul: "nk .nk-h3|Pasangan font", romantis: "nk button.nk-font|Romantis:", body: "nk .nk-panel__body", pv: "#pv" });
  await klikNk("button.nk-font|Romantis:");
  await pvSiap();
  await foto("romantis", { romantis: "nk button.nk-font|Romantis:", pv: "#pv" }, { tunggu: 1500 });
  await gulirNk(".nk-h3|Ketebalan");
  await dump("ketebalan");
  await foto("ketebalan", { judul: "nk .nk-h3|Ketebalan", lead: "nk .nk-lead|Hanya ketebalan", teks: "nk .nk-field|Ketebalan teks", pilih: "nk .nk-field select", pv: "#pv" });
  const sel = await nk(`(() => { const s = r.querySelector(".nk-field select"), b = s.getBoundingClientRect(); return { b: [b.left, b.top, b.width, b.height], items: [...s.options].map((o) => o.text), pilih: s.options[s.selectedIndex].text,
    nilai: [...s.options].map((o) => o.value) }; })()`);
  const tebal = sel.items.findIndex((t) => t.startsWith("Tebal"));
  if (tebal < 0) throw new Error("Ketebalan teks tanpa Tebal: " + sel.items.join(", "));
  const iPilih = sel.items.indexOf(sel.pilih);
  await js(`window.menu(${JSON.stringify({ x: Math.round(sel.b[0] - 5), y: Math.round(sel.b[1] + sel.b[3] / 2 - (5 + iPilih * 22 + 11)), w: Math.round(sel.b[2] + 10), items: sel.items, pilih: sel.pilih, sorot: sel.items[tebal] })})`);
  await foto("menu", { mn: "#mn", tebal: `#mn div|${sel.items[tebal]}`, pilih: "nk .nk-field select" });
  await js(`window.menu(null)`);
  await nk(`(() => { const s = r.querySelector(".nk-field select"); s.value = ${JSON.stringify(sel.nilai[tebal])}; s.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`);
  await adaNk(".nk-h3|Ketebalan");
  await pvSiap();
  await foto("tebal", { pilih: "nk .nk-field select", teks: "nk .nk-field|Ketebalan teks", pv: "#pv" }, { tunggu: 1200 });

  // D. Font dari Google Fonts
  await gulirNk(".nk-h3|=Custom", 8);
  await dump("gf-tombol");
  await foto("gf-tombol", { custom: "nk .nk-h3|=Custom", lead: "nk .nk-lead|Salin link", buka: "nk a.nk-btn|Buka Google Fonts", judul: "nk label.nk-field|Font judul dan nama",
    input: "nk input[data-field='style.fonts.heading']", body: "nk .nk-panel__body" });
  // Tab baru Google Fonts: halaman replika di atas editor (editor tetap hidup di belakangnya), daftar font lalu halaman font.
  const gfBuka = async (src, cek) => {
    await js(`(() => { document.getElementById("gf")?.remove(); const f = document.createElement("iframe"); f.id = "gf"; f.src = ${JSON.stringify(src)};
      f.style.cssText = "position:absolute;inset:0;width:1280px;height:715px;border:0;z-index:100;background:#fff"; document.body.appendChild(f); return true; })()`);
    await until(`document.getElementById("gf").contentDocument?.readyState === "complete" && document.getElementById("gf").contentDocument.fonts.check(${JSON.stringify(cek)})`, "Google Fonts " + src, 30000);
  };
  await gfBuka("/gf-daftar", "44px 'Great Vibes'");
  await foto("gf-daftar", { playfair: "gf #kartu-playfair" }, { tunggu: 1500 });
  await gfBuka("/gf", "48px 'Playfair Display'");
  await foto("gf", { nama: "gf #nama", ketik: "gf #ketik", gaya: "gf #gaya", get: "gf #get" }, { tunggu: 1200 });
  await js(`(document.getElementById("gf").remove(), true)`);
  tahanFont = true;
  await ketikNk("input[data-field='style.fonts.heading']", GF_LINK);
  await adaNk(".nk-hint|Memeriksa ketebalan");
  await gulirNk(".nk-h3|=Custom", 8);
  await dump("gf-tempel");
  await foto("gf-tempel", { judul: "nk label.nk-field|Font judul dan nama", input: "nk input[data-field='style.fonts.heading']", periksa: "nk .nk-hint|Memeriksa ketebalan", dipakai: "nk .nk-changed|dipakai",
    pv: "#pv" }, { tunggu: 1000 });
  await lepasFont();
  await tanpaNk(".nk-hint|Memeriksa ketebalan");
  await pvSiap();
  await gulirNk(".nk-h3|=Custom", 8);
  await dump("gf-selesai");
  await foto("gf-selesai", { judul: "nk label.nk-field|Font judul dan nama", input: "nk input[data-field='style.fonts.heading']", dipakai: "nk .nk-changed|dipakai",
    kembali: "nk .nk-btn|Kembali ke pasangan bawaan", pv: "#pv" }, { tunggu: 2000 });
  await gulirNk("");
  await foto("gf-atas", { subtabs: "nk .nk-subtabs", bentuk: SUBTAB("Bentuk"), pv: "#pv" });

  // E. Bentuk
  await klikNk(SUBTAB("Bentuk").slice(3));
  await adaNk("button[aria-label='Lembut']");
  await dump("bentuk");
  await foto("bentuk", { bentuk: SUBTAB("Bentuk"), seg: "nk .nk-seg[aria-label='Bentuk sudut']", lembut: "nk button[aria-label='Lembut']", lengkung: "nk button[aria-label='Lengkung']",
    gerak: "nk .nk-seg[aria-label='Gerak saat digulir']", pv: "#pv" }, { tunggu: 1200 });
  await klikNk("button[aria-label='Lembut']");
  await pvSiap();
  await foto("lembut", { lembut: "nk button[aria-label='Lembut']", hidup: "nk button[aria-label='Hidup']", pv: "#pv" }, { tunggu: 1200 });
  await klikNk("button[aria-label='Hidup']");
  await pvSiap();
  await dump("hidup");
  await foto("hidup", { hidup: "nk button[aria-label='Hidup']", gerak: "nk .nk-seg[aria-label='Gerak saat digulir']", hint: "nk .nk-hint|muncul pelan", reset: "nk .nk-reset",
    simpan: "#simpan", terbitkan: "#terbitkan", pv: "#pv", panel: "nk .nk-panel", subtabs: "nk .nk-subtabs" }, { tunggu: 1200 });
  if (!UJI) fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
}

await ukuran(VIEW);
try { await rekam(); } finally {
  ws.close(); tutup(); server.close();
  fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
}
