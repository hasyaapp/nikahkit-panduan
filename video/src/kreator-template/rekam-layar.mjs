// node src/kreator-template/rekam-layar.mjs [template|isi-pesanan]  →  public/kreator-<video>/layar/*.png (3x, tajam di
// render 4K) dan src/kreator-<video>/layar.json: kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas
// bilah tab, isi halaman mulai di y 85). Tanpa argumen: kedua video.
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs), katalog template dengan gambar
// kartunya (nikahkit/templates/<id>/thumb.jpg), desain template terpasang di pratinjau (nikahkit/build/templates.json, aset
// dari nikahkit/templates/<id>/aset sesuai media.json), unggah Media lewat input file panel, Pesanan masuk dan isi
// undangan dari pesanan (order-data.js). Data contoh: Rani & Dimas, Rina WO, foto contoh dari aset template. Jaringan keluar
// ke worker Nikahin dan cdn.scalev.com dijawab tiruan lewat CDP Fetch (tanpa menyentuh produksi). Bilah atas Chrome = gambar
// panduan (panduan/anim/ui/kit.mjs). Jam beku 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan: Chrome dari
// cache Playwright). `--uji`: hanya tangkapan uji ke out/uji.
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-landing/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { execFileSync, spawn } from "node:child_process";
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
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const UJI = process.argv.includes("--uji");
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const VIDEO = (PILIH.length ? PILIH : ["template", "isi-pesanan"]).map((v) => "kreator-" + v);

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
// Foto kiriman klien (contoh): foto prewedding dari aset template, disimpan sebagai JPEG di folder sementara.
const TMP = fs.mkdtempSync("/tmp/layar-foto-");
const FOTO = { "rani-dimas-prewedding.jpg": path.join(NK, "templates", "wana-lentera", "aset", "foto-cover.webp"), "rani-dimas-2.jpg": path.join(NK, "templates", "wungu-kencana", "aset", "foto-duduk.webp") };
for (const [nama, src] of Object.entries(FOTO)) execFileSync("sips", ["-s", "format", "jpeg", "-Z", "1600", src, "--out", path.join(TMP, nama)], { stdio: "ignore" });
const UNGGAH = "https://cdn.scalev.com/uploads/contoh/rani-dimas-prewedding.jpg";

// Pesanan dari form Data undangan (bentuk = server/pesanan-masuk.mjs: couple, paket "Desain <nama> · <paket>"; teks =
// pesan form dengan baris #data-undangan, dibaca order-data.js). Satu pesanan baru, satu yang sudah dipakai.
const DATA = { v: 1, paket: "Undangan Inti", preset: "islam",
  groom: { fullName: "Dimas Pratama, S.T.", nickname: "Dimas", childOrder: "pertama", father: "Joko Susilo", mother: "Ani Lestari" },
  bride: { fullName: "Rani Puspita, S.Psi.", nickname: "Rani", childOrder: "kedua", father: "Hadi Santoso", mother: "Sri Wahyuni" },
  events: [{ title: "Akad Nikah", start: "2027-02-14T08:00", end: "2027-02-14T10:00", place: "Masjid Al-Ikhlas", address: "Jl. Melati No. 12, Bandung" },
    { title: "Resepsi", start: "2027-02-14T11:00", end: "2027-02-14T14:00", place: "Gedung Serbaguna Sejahtera", address: "Jl. Melati No. 20, Bandung" }],
  accounts: [{ bank: "BCA", number: "1234567890", holder: "Rani Puspita" }] };
const ORDER_TEXT = `Halo, ini data undangan kami.\n\n*Pesanan*\nPaket: Undangan Inti\nDesain: Kencana\n\n#data-undangan ${JSON.stringify(DATA)}`;
// Nama pasangan ditulis wanita dulu, seperti narasi dan panduan (pesanan.mjs KR_ROW "Rani & Dimas").
const ORDERS = [{ id: "o-rani", couple: "Rani & Dimas", paket: "Desain Kencana · Undangan Inti", createdAt: new Date(SEKARANG - 9 * 36e5).toISOString(), usedAt: null },
  { id: "o-sari", couple: "Sari & Bima", paket: "Desain Kenang Krisan · Undangan Inti", createdAt: new Date(SEKARANG - 6 * 864e5).toISOString(), usedAt: new Date(SEKARANG - 5 * 864e5).toISOString() }];

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { studio: { title: "Landing Page Studio", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev }, kursi: { title: "Kursi Kreator · Nikahin", fav: favScalev } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  lp: { tabs: [TAB.kursi, aktif(TAB.lp)], url: "app.scalev.com/pages" },
  studio: { tabs: [TAB.kursi, TAB.lp, aktif(TAB.studio)], url: "app.scalev.com/pages/4877/edit" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: editor tiruan, berkas NikahKit, desain template, foto contoh ----
const HTML = { "/lp": scalevLp, "/studio": studio("Undangan Rani & Dimas") };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (HTML[url.pathname]) return kirim("text/html; charset=utf-8", HTML[url.pathname]);
  if (url.pathname === "/nk-main.js" || url.pathname === "/nk-canvas.js") return kirim("text/javascript", fs.readFileSync(path.join(NK, "dist", url.pathname.slice(1))));
  const ds = /^\/desain\/([a-z0-9-]+)$/.exec(url.pathname);
  if (ds && DESAIN[ds[1]]) return kirim("application/json", JSON.stringify(DESAIN[ds[1]]));
  const ft = /^\/foto\/([a-z0-9-]+\.jpg)$/.exec(url.pathname);
  if (ft && FOTO[ft[1]]) return kirim("image/jpeg", fs.readFileSync(path.join(TMP, ft[1])));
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

// Jaringan keluar: jawaban tiruan.
const b64 = (s) => Buffer.from(s).toString("base64");
const TIPE = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const berkas = (requestId, file) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"),
  responseHeaders: [{ name: "Content-Type", value: TIPE[path.extname(file)] || "application/octet-stream" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url), bersih = u.origin + u.pathname;
  try {
    if (bersih === UNGGAH) return await berkas(requestId, path.join(TMP, "rani-dimas-prewedding.jpg"));
    if (ASET[bersih] && fs.existsSync(ASET[bersih])) return await berkas(requestId, ASET[bersih]);
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.continueRequest", { requestId });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await berkas(requestId, file);
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify({ ok: true })),
      responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://cdn.scalev.com/*" }] });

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
// Pilih file: Unggah foto membuka pemilih file; Chrome tanpa jendela menyerahkannya ke sini, lalu foto contoh dipasang.
await send("Page.setInterceptFileChooserDialog", { enabled: true });
handlers["Page.fileChooserOpened"] = ({ backendNodeId }) => send("DOM.setFileInputFiles", { files: [path.join(TMP, "rani-dimas-prewedding.jpg")], backendNodeId });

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
  OUT = UJI ? path.join(here, "..", "..", "out", "uji-template") : path.join(PUBLIC, video, "layar");
  if (!UJI) fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function foto(name, spec = {}, { tunggu = 700 } = {}) {
  await settle();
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
// "pemilih|teks": elemen pertama yang tulisannya memuat teks; "pemilih|=teks": yang tulisannya diawali teks.
const cariNk = (sel) => `(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; return [...r.querySelectorAll(css)].find((n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); }); })()`;
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel);
const tanpaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, 30000);
const ketikNk = (sel, teks) => nk(`(() => { const el = r.querySelector(${JSON.stringify(sel)}); el.focus(); el.value = ${JSON.stringify(teks)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
async function bukaStudio(cfg) {
  await send("Page.navigate", { url: `${LOKAL}/studio` });
  await until(`!!window.__NK__ && document.fonts.status === "loaded"`, "studio", 40000);
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, unggah: UNGGAH, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
}
const panelSiap = () => adaNk(".nk-panel__body");
const pratinjau = (teks) => until(`(() => { const d = document.getElementById("pv").contentDocument; return !!d && !!d.body && d.body.textContent.includes(${JSON.stringify(teks)}); })()`, "pratinjau " + teks, 30000);
// Rel kiri NikahKit: tombol menu per label.
const REL = (label) => `nk .nk-rail button|${label}`;
const relKotak = (...labels) => Object.fromEntries(labels.map((l) => ["rel-" + l.toLowerCase(), REL(l)]));

const dump = async (n) => { if (UJI) fs.writeFileSync(path.join(OUT, n + ".html"), await nk(`r.innerHTML`)); };
// Tunggu pratinjau selesai dimuat ulang sesudah halaman ditulis.
const pvSiap = async () => { await sleep(600); await until(`document.getElementById("pv").contentDocument?.readyState === "complete"`, "pratinjau", 30000); await sleep(1200); };
const TOAST = "nk .nk-toast";
// Toast panel ditutup lewat store (mount() mengembalikan { store }), seperti toast yang habis waktunya.
const tanpaToast = () => js(`(window.__app.store.toast.value = null, true)`).then(() => tanpaNk(".nk-toast"));
async function pasangKenang(cfg = {}) {
  await bukaStudio({ buka: true, ...cfg });
  await panelSiap();
  await adaNk(".nk-card|Kenang Krisan");
  await settle();
}

// ---- Video Pilih template dan unggah foto ----
async function videoTemplate() {
  mulai("kreator-template");
  await bilah("lp", "studio");
  await send("Page.navigate", { url: `${LOKAL}/lp` });
  await until(`document.readyState === "complete"`, "lp");
  await foto("lp", { baris: "#baris-undangan", nama: "#nama-undangan" });
  await bukaStudio({});
  await foto("kode", { tabNk: "#nk-tab-button", simpan: "#simpan", terbitkan: "#terbitkan" });
  await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await adaNk(".nk-card|Kenang Krisan");
  await dump("tpl");
  await foto("tpl", { panel: "nk .nk-panel", daftar: "nk .nk-cards", kartu: "nk .nk-card|Kenang Krisan", cari: "nk .nk-input", pv: "#pv",
    ...relKotak("Template", "Gaya", "Audio", "Media", "Lapisan", "Konten") }, { tunggu: 1500 });
  await klikNk(".nk-card|Kenang Krisan");
  await until(`window.__doc().length > 2000`, "template terpasang", 30000);
  await pvSiap();
  await dump("kenang");
  await foto("kenang", { kartu: "nk .nk-card|Kenang Krisan", pv: "#pv", ...relKotak("Gaya", "Audio", "Media", "Lapisan", "Konten") }, { tunggu: 1500 });
  if (await nk(`!!r.querySelector(".nk-toast")`)) await tanpaToast();
  await klikNk(REL("Media").slice(3));
  await adaNk(".nk-btn|Unggah foto");
  await dump("media");
  const MEDIA = { unggah: "nk .nk-btn|Unggah foto", kosong: "nk .nk-hint|Belum ada foto", panel: "nk .nk-panel", "rel-media": REL("Media") };
  await foto("media", MEDIA);
  await js(`window.jendelaFile(0)`);
  await foto("file-0", { fw: "#fw", file: "#file-0", buka: "#fwBuka" });
  await js(`window.jendelaFile(1)`);
  await foto("file-1", { fw: "#fw", file: "#file-0", buka: "#fwBuka" });
  await js(`window.jendelaFile(null)`);
  // Unggah asli: tombol panel membuka pemilih file, foto contoh dipasang lewat CDP (Page.fileChooserOpened).
  await klikNk(".nk-btn|Unggah foto");
  await adaNk(".nk-media li img");
  await until(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; const i = r.querySelector(".nk-media li img"); return i && i.complete && i.naturalWidth > 0 && !r.querySelector(".nk-btn[disabled]"); })()`, "foto terunggah", 30000);
  await dump("unggah");
  await foto("unggah", { foto: "nk .nk-media li", unggah: "nk .nk-btn|Unggah foto", simpan: "#simpan", terbitkan: "#terbitkan", panel: "nk .nk-panel", inbox: "nk .nk-inbox" }, { tunggu: 1500 });
  simpanManifest("kreator-template");
}

// ---- Video Isi undangan dari Pesanan masuk ----
async function videoPesanan() {
  mulai("kreator-isi-pesanan");
  await bilah("studio");
  // Halaman klien yang sudah dipasangi Kenang Krisan (dipasang lewat panel, lalu editor dibuka ulang dengan kodenya).
  await pasangKenang();
  await klikNk(".nk-card|Kenang Krisan");
  await until(`window.__doc().length > 2000`, "template terpasang", 30000);
  await sleep(1500);
  const doc = await js(`window.__doc()`);
  await bukaStudio({ doc, orders: ORDERS, orderText: ORDER_TEXT, tahan: true });
  await pvSiap();
  // Halaman buatan NikahKit langsung terbuka di tab NikahKit; tab Code mengembalikan sidebar (seperti dibuka dari daftar).
  await js(`document.getElementById("tabCode").click()`);
  await sleep(500);
  await foto("kode", { tabNk: "#nk-tab-button", simpan: "#simpan", pv: "#pv", judul: "#judul" }, { tunggu: 1500 });
  await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await adaNk(".nk-inbox__count");
  await dump("buka");
  await foto("buka", { inbox: "nk .nk-inbox", hitung: "nk .nk-inbox__count", panel: "nk .nk-panel" }, { tunggu: 1500 });
  await klikNk(".nk-inbox");
  await adaNk(".nk-orders__row");
  await dump("inbox");
  const BARIS = { baris: "nk .nk-orders__row|Rani", nama: "nk .nk-order__name|Rani", meta: "nk .nk-order__meta|Kencana", baru: "nk .nk-badge--todo",
    baris2: "nk .nk-orders__row|Sari", daftar: "nk .nk-orders", dialog: "nk .nk-dialog", lead: "nk .nk-lead", judul: "#judul" };
  await foto("inbox", BARIS, { tunggu: 1200 });
  await klikNk(".nk-order|Dimas");
  await adaNk(".nk-badge--off");
  const { baru, ...MEMUAT } = BARIS;
  await foto("memuat", { ...MEMUAT, memuat: "nk .nk-badge--off" });
  await js(`window.lepasTahan()`);
  await adaNk(".nk-toast");
  await pvSiap();
  await dump("terisi");
  await foto("terisi", { toast: TOAST, urungkan: "nk .nk-toast button|Urungkan", pv: "#pv", panel: "nk .nk-panel", ...relKotak("Template", "Konten") }, { tunggu: 1500 });
  await tanpaToast();
  await klikNk(REL("Template").slice(3));
  await adaNk(".nk-card|Kenang Krisan");
  await dump("tpl");
  await foto("tpl", { kartu: "nk .nk-card|Kenang Krisan", cari: "nk .nk-input", "rel-template": REL("Template") }, { tunggu: 1500 });
  await ketikNk(".nk-input", "Kencana");
  await sleep(1500);
  await dump("cari");
  await foto("cari", { cari: "nk .nk-input", kartu: "nk .nk-card|=Kencana", daftar: "nk .nk-cards" }, { tunggu: 1200 });
  await klikNk(".nk-card|=Kencana");
  await adaNk(".nk-toast|Template diganti");
  await pvSiap();
  await foto("kencana", { toast: TOAST, kartu: "nk .nk-card|=Kencana", pv: "#pv" }, { tunggu: 1500 });
  await tanpaToast();
  await foto("kencana-bersih", { pv: "#pv", ...relKotak("Media", "Konten", "Lapisan") });
  await klikNk(REL("Lapisan").slice(3));
  await sleep(800);
  await dump("lapisan");
  await foto("lapisan", { panel: "nk .nk-panel", body: "nk .nk-panel__body", simpan: "#simpan", "rel-lapisan": REL("Lapisan"), kisah: "nk .nk-sec-row|Kisah Cinta",
    sakelar: "nk .nk-switch[aria-label='Tampilkan Kisah Cinta']" }, { tunggu: 1200 });
  simpanManifest("kreator-isi-pesanan");
}

await ukuran(VIEW);
if (VIDEO.includes("kreator-template")) await videoTemplate();
if (VIDEO.includes("kreator-isi-pesanan")) await videoPesanan();

ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
fs.rmSync(TMP, { recursive: true, force: true });
