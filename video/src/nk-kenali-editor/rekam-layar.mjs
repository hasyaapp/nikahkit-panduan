// node src/nk-kenali-editor/rekam-layar.mjs [kenali-editor|pilih-template|izin-domain|edit-manual-dijeda|klik-di-pratinjau|urungkan-kosongkan]
// [--uji]  →  public/nk-<video>/layar/*.png (3x, tajam di render 4K) dan src/nk-<video>/layar.json: kotak elemen per layar dalam
// px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman mulai di y 85). Tanpa argumen: tiga video pertama.
// Tiga video terakhir = klip panduan tanpa narasi (Dijeda dan Lihat di kode, klik dan toolbar di pratinjau lewat
// nk-canvas.js, Urungkan/Ulangi dan Kosongkan); edit manual di tab Code ditiru lewat window.ubahManual (studio.mjs).
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs), katalog template dengan gambar
// kartunya (nikahkit/templates/<id>/thumb.jpg), desain Kenang Krisan terpasang di pratinjau (nikahkit/build/templates.json,
// aset dari nikahkit/templates/<id>/aset sesuai media.json), Konten, Bantuan dengan Izin domain (CSP). Replika dengan data
// contoh: daftar Landing Pages bisnis Rina WO, bingkai editor, tab Security. Jaringan keluar ke worker Nikahin,
// cdn.scalev.com, dan foto.contoh.com dijawab tiruan lewat CDP Fetch (tanpa menyentuh produksi). Bilah atas Chrome = gambar
// panduan (panduan/anim/ui/kit.mjs). Jam beku 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan: Chrome dari
// cache Playwright). `--uji`: tangkapan ke out/uji-nk, tanpa menulis layar.json.
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-template/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { IMG_DY, scalevLp, secIsi, studio } from "./studio.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const REPO = path.join(here, "..", "..", "..", "..");
const PUBLIC = path.join(here, "..", "..", "public");
const NK = path.join(REPO, "nikahkit");
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const UJI = process.argv.includes("--uji");
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const VIDEO = (PILIH.length ? PILIH : ["kenali-editor", "pilih-template", "izin-domain"]).map((v) => "nk-" + v);

// ---- Data contoh ----
const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(NK, "build", "templates.json"), "utf8"));
const DESAIN = Object.fromEntries(PAKET_TPL.map((t) => [t.meta.id, t]));
const THUMB = (id) => `https://wedding-guestbook.nikahin.workers.dev/templates/thumb/${id}?v=1`;
const TEMPLATES = PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: THUMB(t.meta.id) }));
const ASET = {};
for (const id of fs.readdirSync(path.join(NK, "templates"))) {
  const f = path.join(NK, "templates", id, "media.json");
  if (!fs.existsSync(f)) continue;
  for (const [nama, m] of Object.entries(JSON.parse(fs.readFileSync(f, "utf8")))) ASET[m.url] = path.join(NK, "templates", id, "aset", nama);
}
// Foto dari situs lain (contoh izin domain): foto prewedding dari aset template, disimpan sebagai JPEG di folder sementara.
const TMP = fs.mkdtempSync("/tmp/layar-nk-");
const FOTO_LUAR = "https://foto.contoh.com/rani-dimas.jpg";
execFileSync("sips", ["-s", "format", "jpeg", "-Z", "1600", path.join(NK, "templates", "wana-lentera", "aset", "foto-cover.webp"), "--out", path.join(TMP, "foto.jpg")], { stdio: "ignore" });
// Halaman berisi HTML lain (dialog Ganti isi halaman): kode dari tempat lain.
const DOC_LAIN = `<!DOCTYPE html>\n<html>\n<head>\n<title>Undangan Rani & Dimas</title>\n<style>body{font-family:Georgia,serif;text-align:center;padding:80px 24px;background:#faf6f0;color:#5a4632}</style>\n</head>\n<body>\n<h1>Rani &amp; Dimas</h1>\n<p>Sabtu, 14 Februari 2027</p>\n</body>\n</html>`;

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { studio: { title: "Landing Page Studio", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  lp: { tabs: [aktif(TAB.lp)], url: "app.scalev.com/pages" },
  studio: { tabs: [TAB.lp, aktif(TAB.studio)], url: "app.scalev.com/pages/4877/edit" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: editor tiruan, berkas NikahKit, desain template ----
const HTML = { "/lp": scalevLp, "/studio": studio("Undangan Rani & Dimas") };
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
console.log("chrome pid", chrome.pid);
const tutup = () => { try { chrome.kill(); } catch {} server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); fs.rmSync(TMP, { recursive: true, force: true }); };
process.on("exit", () => { try { chrome.kill(); } catch {} });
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

// Jaringan keluar: jawaban tiruan.
const b64 = (s) => Buffer.from(s).toString("base64");
const TIPE = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const berkas = (requestId, file) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"),
  responseHeaders: [{ name: "Content-Type", value: TIPE[path.extname(file)] || "application/octet-stream" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url), bersih = u.origin + u.pathname;
  try {
    if (u.hostname === "foto.contoh.com") return await berkas(requestId, path.join(TMP, "foto.jpg"));
    if (ASET[bersih] && fs.existsSync(ASET[bersih])) return await berkas(requestId, ASET[bersih]);
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.continueRequest", { requestId });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await berkas(requestId, file);
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify({ ok: true })),
      responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://cdn.scalev.com/*" }, { urlPattern: "https://foto.contoh.com/*" }] });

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
  OUT = UJI ? path.join(here, "..", "..", "out", "uji-nk", video) : path.join(PUBLIC, video, "layar");
  if (!UJI) fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function foto(name, spec = {}, { tunggu = 700, siap = true } = {}) {
  if (siap) await settle();
  await sleep(tunggu);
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
    const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
    fs.writeFileSync(path.join(OUT, "bilah-" + n + ".png"), Buffer.from(r.data, "base64"));
    manifest.layar["bilah-" + n] = { kotak: await js(`(${KOTAK_SVG})(${JSON.stringify(ANIM["bilah-" + n][1])})`) };
  }
  await ukuran(VIEW);
}
const simpanManifest = (video) => { if (!UJI) fs.writeFileSync(path.join(SRC, video, "layar.json"), JSON.stringify(manifest, null, 1) + "\n"); };

// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
const cariNk = (sel) => `(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; return [...r.querySelectorAll(css)].find((n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); }); })()`;
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel, ms);
const tanpaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, 30000);
const ketikNk = (sel, teks) => nk(`(() => { const el = r.querySelector(${JSON.stringify(sel)}); el.focus(); el.value = ${JSON.stringify(teks)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
// Baris versi ekstensi di Bantuan disembunyikan (aturan panduan: tanpa nomor versi ekstensi).
const tanpaVersi = () => nk(`(() => { if (!r.getElementById("nk-tanpa-versi")) { const s = document.createElement("style"); s.id = "nk-tanpa-versi"; s.textContent = ".nk-update{display:none!important}"; r.appendChild(s); } return true; })()`);
async function bukaStudio(cfg) {
  await send("Page.navigate", { url: `${LOKAL}/studio` });
  await until(`!!window.__NK__ && document.fonts.status === "loaded"`, "studio", 40000);
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
  await tanpaVersi();
}
const panelSiap = () => adaNk(".nk-panel__body", 30000);
const pvSiap = async () => { await sleep(600); await until(`document.getElementById("pv").contentDocument?.readyState === "complete"`, "pratinjau", 30000); await sleep(1500); };
const tanpaToast = async () => { if (await nk(`!!r.querySelector(".nk-toast")`)) { await js(`(window.__app.store.toast.value = null, true)`); await tanpaNk(".nk-toast"); } };
const REL = (label) => `nk .nk-rail__tab|${label}`;
const MENU6 = ["Template", "Gaya", "Audio", "Media", "Lapisan", "Konten"];
const relKotak = (...labels) => Object.fromEntries(labels.map((l) => ["rel-" + l.toLowerCase(), REL(l)]));
const ALAT = { menu: "nk .nk-rail [role=tablist]", alat: "nk .nk-rail__tools", bagikan: "nk .nk-rail__tool[title=Bagikan]", urung: "nk .nk-rail__pair", ukuran: "nk .nk-rail__tool[data-device]",
  klik: "nk .nk-rail__tool[aria-pressed]", kosongkan: "nk .nk-rail__tool[title='Kosongkan halaman']", bantuan: "nk .nk-rail__tool[title=Bantuan]", foot: "nk .nk-rail__foot" };
const ED = { simpan: "#simpan", terbitkan: "#terbitkan", pv: "#pv", tabNk: "#nk-tab-button" };
// Pasang Kenang Krisan lewat panel (halaman kosong), kembalikan kode halaman dan izin domain yang tercatat.
async function pasangKenang(cfg = {}) {
  await bukaStudio({ buka: true, ...cfg });
  await panelSiap();
  await adaNk(".nk-card|Kenang Krisan");
  await klikNk(".nk-card|Kenang Krisan");
  await until(`window.__doc().length > 2000`, "template terpasang", 30000);
  await sleep(1500);
}
const dump = async (n) => { if (UJI) fs.writeFileSync(path.join(OUT, n + ".html"), await nk(`r.innerHTML`)); };
const railBawah = async (bawah) => { await nk(`(r.querySelector(".nk-rail").scrollTop = ${bawah ? 9999 : 0}, true)`); await sleep(300); };

// ---- Kenali editor ----
async function videoKenali() {
  mulai("nk-kenali-editor");
  await bilah("lp", "studio");
  await send("Page.navigate", { url: `${LOKAL}/lp` });
  await until(`document.readyState === "complete"`, "lp");
  await foto("lp", { baris: "#baris-undangan", nama: "#nama-undangan", menu: "#menuLp" });
  await bukaStudio({ tahanAkses: true });
  const { panel: _p, ...ED0 } = ED;
  await foto("kode", { strip: ".sclv-tab-strip", tabCode: "#tabCode", tabMedia: "#tabMedia", tabSecurity: "#tabSecurity", tabSettings: "#tabSettings", ...ED0, mode: ".top .mode" });
  await js(`document.getElementById("nk-tab-button").click()`);
  await adaNk(".nk-note|Memeriksa akses");
  await foto("cek", { cek: "nk .nk-note|Memeriksa akses", panel: "nk .nk-panel", tabNk: "#nk-tab-button" });
  await js(`window.lepasAkses()`);
  await panelSiap();
  await adaNk(".nk-card|Kenang Krisan");
  await dump("tpl");
  await foto("tpl", { panel: "nk .nk-panel", kartu: "nk .nk-card|Kenang Krisan", ...ALAT, ...relKotak(...MENU6) }, { tunggu: 1500 });
  await klikNk(".nk-card|Kenang Krisan");
  await until(`window.__doc().length > 2000`, "template terpasang", 30000);
  await pvSiap();
  await tanpaToast();
  await dump("kenang");
  await foto("kenang", { panel: "nk .nk-panel", kartu: "nk .nk-card|Kenang Krisan", inbox: "nk .nk-inbox", akun: "nk .nk-account", kepala: "nk .nk-panel__head", ...ED, ...ALAT, ...relKotak(...MENU6) }, { tunggu: 1500 });
  // Rel kiri lebih tinggi dari jendela: digulir ke bawah supaya Kosongkan dan Bantuan terlihat.
  await railBawah(true);
  await foto("alat", { ...ED, ...ALAT, ...relKotak("Lapisan", "Konten") }, { tunggu: 600 });
  await railBawah(false);
  await klikNk(REL("Konten").slice(3));
  await adaNk(".nk-acc__head|Mempelai");
  // Konten membuka bagian Mempelai sendiri; ditutup dulu supaya daftar bagian terlihat utuh, lalu dibuka lagi dengan klik.
  await js(`(window.__app.store.openGroup.value = "", true)`);
  await sleep(600);
  await dump("konten");
  await foto("konten", { panel: "nk .nk-panel", body: "nk .nk-panel__body", mempelai: "nk .nk-acc__head|Mempelai", terisi: "nk .nk-acc__head .nk-badge--ok", ...relKotak("Konten") }, { tunggu: 1200 });
  await klikNk(".nk-acc__head|Mempelai");
  await adaNk("[data-field='bride.fullName']");
  await pvSiap();
  await nk(`(r.querySelector("[data-field='bride.fullName']").scrollIntoView({ block: "center" }), true)`);
  await sleep(400);
  await foto("mempelai", { nama: "nk [data-field='bride.fullName']", mempelai: "nk .nk-acc__head|Mempelai", ...ED, ...ALAT }, { tunggu: 1200 });
  // Dua ketikan: "Rani Puspita" (pratinjau berubah), lalu gelarnya (status Menulis..., lalu Tersimpan). Menulis... tampil
  // 400 ms sebelum NikahKit menulis ke kode halaman; ditangkap seketika.
  const KETIK = { nama: "nk [data-field='bride.fullName']", pvNama: "pv [data-nk-f='bride.fullName']", ...ED, ...ALAT };
  for (const [teks, n] of [["Rani Puspita", ""], ["Rani Puspita, S.Psi.", "-2"]]) {
    await ketikNk("[data-field='bride.fullName']", teks);
    await foto("menulis" + n, KETIK, { tunggu: 0, siap: false });
    await until(`window.__doc().includes(${JSON.stringify(teks)})`, "nama tertulis", 10000);
    await pvSiap();
    await adaNk(".nk-rail__foot|Tersimpan");
    await foto("tersimpan" + n, KETIK, { tunggu: 1500 });
  }
  simpanManifest("nk-kenali-editor");
}

// ---- Pilih template ----
async function videoPilih() {
  mulai("nk-pilih-template");
  await bilah("studio");
  await bukaStudio({});
  await foto("kode", { ...ED, strip: ".sclv-tab-strip" });
  await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await adaNk(".nk-card|Kenang Krisan");
  await dump("tpl");
  const TPL = { seg: "nk .nk-seg", segTemplate: "nk .nk-seg button[title=Template]", segMarketing: "nk .nk-seg button[title=Marketing]", cari: "nk .nk-input", chips: "nk .nk-chips",
    adat: "nk .nk-chip|Adat", floral: "nk .nk-chip|Floral", daftar: "nk .nk-cards", kartu: "nk .nk-card|Kenang Krisan", body: "nk .nk-panel__body", ...ED, ...relKotak(...MENU6) };
  await foto("tpl", TPL, { tunggu: 1500 });
  await nk(`(r.querySelector(".nk-panel__body").scrollTop = 620, true)`);
  await sleep(800);
  await foto("gulir", { body: "nk .nk-panel__body", ...ED }, { tunggu: 1500 });
  await nk(`(r.querySelector(".nk-panel__body").scrollTop = 0, true)`);
  await klikNk(".nk-card|Kenang Krisan");
  await until(`window.__doc().length > 2000`, "template terpasang", 30000);
  await pvSiap();
  await tanpaToast();
  await dump("kenang");
  await foto("kenang", { kartu: "nk .nk-card|Kenang Krisan", dipakai: "nk .nk-card .nk-badge--ok|Dipakai", ...ED, ...ALAT, ...relKotak(...MENU6) }, { tunggu: 1500 });
  await klikNk(REL("Konten").slice(3));
  await adaNk(".nk-note--warn|isian masih contoh");
  await dump("konten");
  await foto("konten", { catatan: "nk .nk-note--warn|isian masih contoh", tombol: "nk .nk-note--warn .nk-linkbtn", ...ED, ...ALAT, ...relKotak("Konten") }, { tunggu: 1200 });
  // Halaman berisi HTML lain: catatan kuning di panel, lalu dialog Ganti isi halaman sesudah kartu diklik.
  await bukaStudio({ doc: DOC_LAIN });
  await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await adaNk(".nk-card|Kenang Krisan");
  await klikNk(".nk-card|Kenang Krisan");
  await adaNk(".nk-confirm[open]");
  await dump("dialog");
  await foto("dialog", { dialog: "nk .nk-confirm", ganti: "nk .nk-confirm button|Ganti", batal: "nk .nk-confirm button|Batal", ...ED }, { tunggu: 1200 });
  simpanManifest("nk-pilih-template");
}

// ---- Izin domain ----
async function videoIzin() {
  mulai("nk-izin-domain");
  await bilah("studio");
  // Undangan Kenang Krisan dengan foto sampul dari situs lain (foto.contoh.com), seperti ditempel lewat Konten.
  await pasangKenang();
  await js(`(window.__app.store.edit((d) => { d.content.cover.photo = { url: ${JSON.stringify(FOTO_LUAR)} }; }), true)`);
  await until(`window.__doc().includes("foto.contoh.com")`, "foto luar tertulis", 10000);
  await sleep(1000);
  const doc = await js(`window.__doc()`), semua = await js(`window.__izin()`);
  console.log("izin tercatat:", semua.join(", "));
  // Izin lain sudah ada sejak undangan pertama ditulis; foto.contoh.com ditolak Scalev (Perlu ditambah manual). Satu izin
  // (yang terakhir) belum ada, supaya status Ditambahkan otomatis juga terlihat.
  const lain = semua.filter((k) => !k.includes("foto.contoh.com"));
  const izin = lain.slice(0, -1);
  const SEC0 = secIsi({});
  await bukaStudio({ doc, izin, manual: ["https://foto.contoh.com"], sec: SEC0 });
  await panelSiap();
  await pvSiap();
  await tanpaToast();
  await adaNk(".nk-note--warn|Izinkan di tab Security", 10000).catch(() => console.warn("catatan Izinkan tidak muncul"));
  await dump("panel");
  await railBawah(true);
  await foto("panel", { catatan: "nk .nk-note--warn|Izinkan di tab Security", ...ED, ...ALAT }, { tunggu: 1500 });
  await klikNk(".nk-rail__tool[title=Bantuan]");
  await adaNk(".nk-dialog .nk-security");
  await sleep(800);
  await dump("bantuan");
  await foto("bantuan", { dialog: "nk .nk-dialog", cek: "nk .nk-checks", ...ED, ...ALAT }, { tunggu: 1200 });
  const keCsp = () => nk(`(() => { const b = r.querySelector(".nk-dialog .nk-panel__body"), s = r.querySelector(".nk-security"); b.scrollTop = s.offsetTop - b.offsetTop - 12; return b.scrollTop; })()`);
  // Tombol Periksa ulang dan Salin di bawah daftar: digulir sampai tombol dan pesan statusnya terlihat.
  const keTombol = () => nk(`(() => { const b = r.querySelector(".nk-dialog .nk-panel__body"), a = r.querySelector(".nk-security .nk-share-actions");
    b.scrollTop += a.getBoundingClientRect().bottom - (b.getBoundingClientRect().bottom - 80); return b.scrollTop; })()`);
  console.log("gulir Bantuan", await keCsp());
  const CSP = { judul: "nk #nk-sec-title", manual: "nk .nk-csp li|foto.contoh.com", status: "nk .nk-csp li .nk-badge--todo", sudah: "nk .nk-csp li .nk-badge--ok|Sudah diizinkan",
    baris2: "nk .nk-csp li|youtube-nocookie", ...ED };
  await foto("csp", CSP, { tunggu: 1200 });
  await keTombol();
  const TOMBOL = { salin: "nk .nk-security button|Salin", periksa: "nk .nk-security button|Periksa ulang", ...ED };
  await foto("tombol", TOMBOL, { tunggu: 600 });
  await klikNk(".nk-security button|Salin domain kurang");
  await adaNk(".nk-security .nk-hint|Tersalin");
  console.log("salinan:", JSON.stringify(await js(`window.__clip`)));
  await foto("tersalin", { ...TOMBOL, pesan: "nk .nk-security .nk-hint|Tersalin" }, { tunggu: 600 });
  // Bantuan ditutup dulu (kalau tidak, dialognya masih terbuka saat tab NikahKit dibuka lagi).
  await klikNk(".nk-dialog .nk-panel__head .nk-iconbtn");
  await tanpaNk(".nk-dialog");
  // Tab Security (replika): NikahKit menutup panelnya sendiri.
  await js(`document.getElementById("tabSecurity").click()`);
  await sleep(500);
  await foto("security", { tabSecurity: "#tabSecurity", connect: "#selConnect", panel: "#sec", ...ED });
  await js(`window.sec(null, ${IMG_DY})`);
  await foto("gambar", { select: "#selImage", ...ED });
  await js(`window.sec(${JSON.stringify(secIsi({ picker: { value: "" } }))}, ${IMG_DY})`);
  await foto("pilih", { select: "#selImage", cari: "#pickCari", ...ED });
  await js(`window.sec(${JSON.stringify(secIsi({ picker: { value: "https://foto.contoh.com" } }))}, ${IMG_DY})`);
  await foto("tempel", { select: "#selImage", cari: "#pickCari", opsi: "#pickOpsi", cek: "#pickCek", ...ED });
  await js(`window.sec(${JSON.stringify(secIsi({ gambar: 1, picker: { value: "https://foto.contoh.com", ticked: true } }))}, ${IMG_DY})`);
  await js(`window.izinkan("img_src https://foto.contoh.com")`);
  await foto("centang", { select: "#selImage", cari: "#pickCari", opsi: "#pickOpsi", cek: "#pickCek", ...ED });
  await js(`window.sec(${JSON.stringify(secIsi({ gambar: 1 }))}, ${IMG_DY})`);
  await js(`window.proses(true)`);
  await foto("proses", { select: "#selImage", ...ED }, { tunggu: 300 });
  await js(`window.proses(false)`);
  await foto("terbit", { select: "#selImage", ...ED });
  // Kembali ke tab NikahKit, Bantuan lagi (memeriksa sendiri saat dibuka), lalu Periksa ulang.
  await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await sleep(600);
  await railBawah(true);
  await foto("nikahkit", { ...ED, ...ALAT }, { tunggu: 800 });
  await klikNk(".nk-rail__tool[title=Bantuan]");
  await adaNk(".nk-dialog .nk-security");
  await sleep(800);
  await keCsp();
  // Bantuan memeriksa sendiri saat dibuka: foto.contoh.com sudah Sudah diizinkan.
  const { status, ...OK } = CSP;
  await foto("bantuan-2", OK, { tunggu: 1200 });
  await keTombol();
  await foto("tombol-2", TOMBOL, { tunggu: 600 });
  await klikNk(".nk-security button|Periksa ulang");
  await adaNk(".nk-security .nk-hint|Diperiksa ulang");
  await foto("diperiksa", { ...TOMBOL, salin: "nk .nk-security button|Salin daftar domain", pesan: "nk .nk-security .nk-hint|Diperiksa ulang" }, { tunggu: 600 });
  await keCsp();
  await dump("periksa");
  await foto("periksa", OK, { tunggu: 800 });
  simpanManifest("nk-izin-domain");
}

// ---- Klip tanpa narasi: Edit manual dan Dijeda, Klik di pratinjau, Urungkan dan Kosongkan ----
// Penunjuk sungguhan (CDP Input) di koordinat isi jendela; layar.json menambah CHROME_TOP.
const tikus = (type, x, y) => send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" ? "none" : "left", clickCount: type === "mouseMoved" ? 0 : 1 });
const tunjuk = (x, y) => tikus("mouseMoved", x, y);
const klikXY = async (x, y) => { await tunjuk(x, y); await tikus("mousePressed", x, y); await tikus("mouseReleased", x, y); };
// Titik tengah elemen pratinjau (pemilih CSS di dokumen iframe), koordinat isi jendela.
const pvTitik = (sel) => js(`(() => { const pv = document.getElementById("pv"), b = pv.getBoundingClientRect(), el = pv.contentDocument.querySelector(${JSON.stringify(sel)});
  if (!el) throw new Error("pratinjau tidak ada: " + ${JSON.stringify(sel)}); const r = el.getBoundingClientRect(); return [b.left + r.left + r.width / 2, b.top + r.top + r.height / 2]; })()`);
const pvKe = async (sel, jarak = 40) => { await js(`(() => { const w = document.getElementById("pv").contentWindow, el = w.document.querySelector(${JSON.stringify(sel)});
  w.scrollTo(0, el.getBoundingClientRect().top + w.scrollY - ${jarak}); return true; })()`); await sleep(700); };
const kanvasSiap = () => until(`window.__app.store.canvasStatus.value === "on"`, "kanvas pratinjau", 20000);
const PV_KANVAS = { hover: "pv [data-nk-canvas] > div:nth-child(1)", pilih: "pv [data-nk-canvas] > div:nth-child(2)", label: "pv [data-nk-canvas] > div:nth-child(3)",
  toolbar: "pv [data-nk-canvas] [role=toolbar]", isi: "pv [data-nk-canvas] button[title='Isi bagian ini']", naik: "pv [data-nk-canvas] button[title='Pindahkan bagian ini ke atas']",
  turun: "pv [data-nk-canvas] button[title='Pindahkan bagian ini ke bawah']", sembunyi: "pv [data-nk-canvas] button[title='Sembunyikan bagian ini']" };
// Kotak yang tidak selalu ada (lapisan kanvas tersembunyi) tidak membuat foto gagal: hanya yang ada yang dicatat.
const ada = async (spec) => { const k = await js(`(${KOTAK})(${JSON.stringify(spec)})`); return Object.fromEntries(Object.entries(spec).filter(([n]) => k[n])); };
// Kenang Krisan terpasang, data contoh templatenya (mempelai, hashtag) diganti Rani & Dimas (persiapan, tidak direkam).
const RANI = { nickname: "Rani", fullName: "Rani Puspita", childOrder: "Putri kedua", father: "Hadi Santoso", mother: "Sri Wahyuni", city: "Bandung", social: "@rani.puspita" };
const DIMAS = { nickname: "Dimas", fullName: "Dimas Pratama, S.T.", childOrder: "Putra pertama", father: "Joko Susilo", mother: "Ani Lestari", city: "Bandung", social: "@dimas.pratama" };
async function pasangRani() {
  await pasangKenang();
  await js(`(window.__app.store.edit((d) => { Object.assign(d.content.bride, ${JSON.stringify(RANI)}); Object.assign(d.content.groom, ${JSON.stringify(DIMAS)});
    d.content.cover.hashtag = "#RaniDimas"; }), true)`);
  await until(`window.__doc().includes(">Dimas<") && window.__doc().includes("#RaniDimas")`, "nama Rani & Dimas", 10000);
}
const pvAtas = async () => { await js(`(document.getElementById("pv").contentWindow.scrollTo(0, 0), true)`); await sleep(600); };

async function videoDijeda() {
  mulai("nk-edit-manual-dijeda");
  await bilah("studio");
  await pasangRani();
  await pvSiap();
  await tanpaToast();
  await klikNk(REL("Konten").slice(3));
  await adaNk("[data-field='bride.fullName']");
  await pvSiap();
  // Kode diubah di tab Code (tulisan kecil di sampul), lalu kamu mengetik di NikahKit: NikahKit tidak menulis, kaki rel Dijeda.
  await js(`window.ubahManual("Undangan Pernikahan", "Pernikahan Kami", 'class="inv-cover__kicker"')`);
  await adaNk(".nk-note--warn|Kode diubah di tab Code");
  const st = await js(`({ fase: window.__app.store.phase.value, drift: window.__app.store.drift.value })`);
  if (st.fase !== "ready" || !st.drift) throw new Error("bukan Dijeda: " + JSON.stringify(st));
  await ketikNk("[data-field='bride.fullName']", "Rani Puspita, S.Psi.");
  await adaNk(".nk-rail__foot|Dijeda");
  await nk(`(r.activeElement && r.activeElement.blur(), r.querySelector(".nk-panel__body").scrollTop = 0, true)`);
  await railBawah(true);
  await pvSiap();
  await pvAtas();
  const DJ = { catatan: "nk .nk-note--warn|Kode diubah di tab Code", lihat: "nk .nk-note--warn button|Lihat di kode", timpa: "nk .nk-note--warn button|Timpa dengan NikahKit",
    foot: "nk .nk-rail__foot", kicker: "pv .inv-cover__kicker", ...ED };
  await dump("dijeda");
  await foto("dijeda", DJ, { tunggu: 1200 });
  await klikNk(".nk-note--warn button|Lihat di kode");
  await until(`!!document.querySelector("#kode mark")`, "tanda di kode");
  await foto("kode", { tanda: "#kode mark", baris: "#kode div.hl", tabCode: "#tabCode", kode: "#kode", ...ED }, { tunggu: 800 });
  await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await railBawah(true);
  await pvAtas();
  await foto("kembali", DJ, { tunggu: 1000 });
  await klikNk(".nk-note--warn button|Timpa dengan NikahKit");
  await tanpaNk(".nk-note--warn|Kode diubah di tab Code");
  await until(`window.__doc().includes("Rani Puspita, S.Psi.") && !window.__doc().includes("Pernikahan Kami")`, "ditimpa", 10000);
  await pvSiap();
  await adaNk(".nk-rail__foot|Tersimpan");
  await railBawah(true);
  await pvAtas();
  await foto("timpa", { foot: "nk .nk-rail__foot", panel: "nk .nk-panel__body", kicker: "pv .inv-cover__kicker", ...ED }, { tunggu: 1200 });
  simpanManifest("nk-edit-manual-dijeda");
}

async function videoKlik() {
  mulai("nk-klik-di-pratinjau");
  await bilah("studio");
  await pasangRani();
  await pvSiap();
  await tanpaToast();
  await kanvasSiap();
  await sleep(800);
  console.log("kolom sampul:", await js(`[...document.getElementById("pv").contentDocument.querySelectorAll("[data-nk-section=cover] [data-nk-f]")].map((n) => n.getAttribute("data-nk-f") + "=" + n.textContent.trim().slice(0, 30)).join(" | ")`));
  await railBawah(true);
  await foto("awal", { klik: ALAT.klik, panel: "nk .nk-panel", ...ED }, { tunggu: 1000 });
  // Arahkan ke hashtag di sampul: garis biru dan label Sampul · klik untuk mengisi.
  const TAG = "[data-nk-section=cover] [data-nk-f='cover.hashtag']";
  const [hx, hy] = await pvTitik(TAG);
  await tunjuk(hx - 60, hy - 120);
  await sleep(200);
  await tunjuk(hx, hy);
  await sleep(600);
  await foto("tunjuk", { ...(await ada(PV_KANVAS)), tag: "pv " + TAG, ...ED }, { tunggu: 400 });
  await klikXY(hx, hy);
  await adaNk("[data-field='cover.hashtag']");
  await sleep(800);
  const fokus = await nk(`r.activeElement?.getAttribute("data-field") || ""`);
  if (fokus !== "cover.hashtag") throw new Error("kursor tidak di Hashtag: " + fokus);
  await foto("form", { kolom: "nk [data-field='cover.hashtag']", grup: "nk .nk-acc__head|Sampul", tag: "pv " + TAG, ...(await ada(PV_KANVAS)), ...ED }, { tunggu: 600 });
  await nk(`(() => { const el = r.querySelector("[data-field='cover.hashtag']"); el.value = "#RaniDimasBahagia"; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
  await foto("menulis", { kolom: "nk [data-field='cover.hashtag']", foot: "nk .nk-rail__foot", ...ED }, { tunggu: 0, siap: false });
  await until(`window.__doc().includes("#RaniDimasBahagia")`, "hashtag tertulis", 10000);
  await pvSiap();
  await kanvasSiap();
  await adaNk(".nk-rail__foot|Tersimpan");
  await foto("ketik", { kolom: "nk [data-field='cover.hashtag']", foot: "nk .nk-rail__foot", tag: "pv " + TAG, ...ED }, { tunggu: 1200 });
  // Bagian lain: Salam Pembuka. Klik memilihnya, toolbar Isi, panah, Sembunyikan muncul.
  await nk(`(r.activeElement && r.activeElement.blur(), true)`);
  const SEK = "[data-nk-section=opening]";
  await pvKe(SEK, 60);
  const [sx, sy] = await pvTitik(SEK);
  await tunjuk(sx, sy);
  await sleep(500);
  await foto("tunjuk-2", { ...(await ada(PV_KANVAS)), bagian: "pv " + SEK, ...ED }, { tunggu: 300 });
  await klikXY(sx, sy);
  await sleep(1200);
  await dump("toolbar");
  await foto("toolbar", { ...(await ada(PV_KANVAS)), toolbar: PV_KANVAS.toolbar, sembunyi: PV_KANVAS.sembunyi, bagian: "pv " + SEK, grup: "nk .nk-acc__head|Salam Pembuka", ...ED }, { tunggu: 500 });
  const [bx, by] = await pvTitik("[data-nk-canvas] button[title='Sembunyikan bagian ini']");
  await klikXY(bx, by);
  await adaNk(".nk-toast|disembunyikan");
  await pvSiap();
  await pvKe("[data-nk-section=couple]", 60);
  await foto("sembunyi", { toast: "nk .nk-toast", urungkan: "nk .nk-toast button|Urungkan", ...ED }, { tunggu: 800 });
  await klikNk(".nk-toast button|Urungkan");
  await tanpaNk(".nk-toast");
  await pvSiap();
  await kanvasSiap();
  await pvKe(SEK, 60);
  await foto("kembali", { bagian: "pv " + SEK, ...ED }, { tunggu: 800 });
  simpanManifest("nk-klik-di-pratinjau");
}

async function videoUrungkan() {
  mulai("nk-urungkan-kosongkan");
  await bilah("studio");
  await pasangRani();
  await pvSiap();
  await tanpaToast();
  await klikNk(REL("Konten").slice(3));
  await adaNk("[data-field='groom.nickname']");
  await nk(`(r.querySelector("[data-field='groom.nickname']").scrollIntoView({ block: "center" }), true)`);
  await pvSiap();
  const NAMA = { kolom: "nk [data-field='groom.nickname']", urung: "nk .nk-rail__pair .nk-iconbtn[title^=Urungkan]", ulang: "nk .nk-rail__pair .nk-iconbtn[title^=Ulangi]",
    pair: ALAT.urung, pvNama: "pv .inv-cover [data-nk-f='bride.nickname']", ...ED };
  // Salah ketik: Dimaz.
  await ketikNk("[data-field='groom.nickname']", "Dimaz");
  await until(`window.__doc().includes(">Dimaz<")`, "Dimaz tertulis", 10000);
  await nk(`(r.activeElement && r.activeElement.blur(), true)`);
  await pvSiap();
  await pvAtas();
  await adaNk(".nk-rail__foot|Tersimpan");
  await foto("salah", NAMA, { tunggu: 1200 });
  await klikNk(".nk-rail__pair .nk-iconbtn[title^=Urungkan]");
  await until(`!window.__doc().includes(">Dimaz<")`, "Dimas kembali", 10000);
  await pvSiap();
  await pvAtas();
  await foto("urung", NAMA, { tunggu: 1200 });
  await klikNk(".nk-rail__pair .nk-iconbtn[title^=Ulangi]");
  await until(`window.__doc().includes(">Dimaz<")`, "Dimaz lagi", 10000);
  await pvSiap();
  await pvAtas();
  await foto("ulang", NAMA, { tunggu: 1200 });
  await klikNk(".nk-rail__pair .nk-iconbtn[title^=Urungkan]");
  await until(`!window.__doc().includes(">Dimaz<")`, "Dimas lagi", 10000);
  await pvSiap();
  await pvAtas();
  // Kosongkan: di bawah rel (digulir), dialog, lalu halaman kosong dengan pesan Urungkan.
  await railBawah(true);
  await foto("rel", { kosongkan: ALAT.kosongkan, ...ED }, { tunggu: 1000 });
  await klikNk(".nk-rail__tool[title='Kosongkan halaman']");
  await adaNk(".nk-dialog|Kosongkan halaman?");
  await dump("dialog");
  await foto("dialog", { dialog: "nk .nk-dialog", pesan: "nk .nk-dialog .nk-note--warn", kosongkan: "nk .nk-dialog .nk-btn--danger", ...ED }, { tunggu: 800 });
  await klikNk(".nk-dialog .nk-btn--danger");
  await adaNk(".nk-toast|Halaman dikosongkan");
  await pvSiap();
  await railBawah(false);
  await foto("kosong", { toast: "nk .nk-toast", urungkan: "nk .nk-toast button|Urungkan", panel: "nk .nk-panel", ...relKotak("Template"), ...ED }, { tunggu: 1000 });
  await klikNk(".nk-toast button|Urungkan");
  await until(`window.__doc().length > 2000`, "undangan kembali", 10000);
  await tanpaNk(".nk-toast");
  await pvSiap();
  await foto("kembali", { panel: "nk .nk-panel", ...ED }, { tunggu: 1200 });
  simpanManifest("nk-urungkan-kosongkan");
}

try {
  await ukuran(VIEW);
  if (VIDEO.includes("nk-kenali-editor")) await videoKenali();
  if (VIDEO.includes("nk-pilih-template")) await videoPilih();
  if (VIDEO.includes("nk-izin-domain")) await videoIzin();
  if (VIDEO.includes("nk-edit-manual-dijeda")) await videoDijeda();
  if (VIDEO.includes("nk-klik-di-pratinjau")) await videoKlik();
  if (VIDEO.includes("nk-urungkan-kosongkan")) await videoUrungkan();
} finally {
  ws.close();
  tutup();
}
