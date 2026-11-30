// CHROME=<path> node src/nk-staff-penerima-tamu/rekam-layar.mjs  →  public/nk-staff-penerima-tamu/layar/*.png (3x, tajam di
// render 4K) dan layar.json. Jendela Chrome 1280 x 800: kotak dalam px CSS jendela (y 0 = atas bilah tab, isi halaman mulai
// di y 85). Layar HP: isi web Safari iPhone 402 x 728 (di antara bilah status 62 dan bilah Safari 84, seperti
// kreator-dashboard-hp), kotak dalam px CSS isi web itu.
// Yang asli: jendela Buku Tamu (nikahkit/dist/buku-tamu.html, chrome.runtime tiruan) di dasbor Scalev tiruan bisnis Rina WO,
// dan Dashboard pasangan yang dipasang member di tokomu.myscalev.com/kelola (nikahkit/dist/marketing/dashboard.html, hasil
// build, berisi alat check-in) dengan API worker diganti tiruan lokal: /checkin menjawab seperti server/tamu-publik.mjs
// (tanpa tamu = invalid_params, tanda kode staff benar; dengan tamu = tercatat). Dasbor Scalev dan WhatsApp Web = replika
// (replika.mjs). Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Jam beku: 12 Feb 2027 19.42 WIB (kode dibuat),
// 14 Feb 2027 07.48 WIB (hari-H di HP). Tanpa menyentuh produksi.
// ponytail: penghubung Chrome (send/js/until/settle/KOTAK) disalin dari kreator-terbitkan/rekam-layar.mjs; pindahkan ke alat/
// saat seri NikahKit selesai dibuat ulang.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { favWa } from "../../../anim/ui/whatsapp.mjs";
import { DASH, jawabBukuTamu, KODE, LINK, scalev, STAFF, tiruanEkstensi, W, waWeb } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "nk-staff-penerima-tamu", "layar");
const DIST = path.join(REPO, "nikahkit", "dist");
const DASHBOARD = path.join(DIST, "marketing", "dashboard.html");
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const DIBUAT = Date.parse("2027-02-12T19:42:00+07:00"), HARI_H = Date.parse("2027-02-14T07:48:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const HP = { width: 402, height: 728, deviceScaleFactor: DSF, mobile: true };
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const UA_HP = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
// Tamu yang dipindai Dewi (QR undangan khusus = link tamu ?to=<nama>&u=<token>).
const TAMU = { nama: "Om Hendra & Tante Lia", kategori: "Keluarga", pax: 2 };
const LINK_TAMU = `${LINK}?to=${encodeURIComponent(TAMU.nama)}&u=T1000`;

// ---- Bilah atas Chrome per urutan tab ----
const TAB = { lp: { title: "Landing Pages", fav: favScalev }, wa: { title: "WhatsApp", fav: favWa } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  lp: { tabs: [aktif(TAB.lp)], url: "app.scalev.com/pages" },
  wa: { tabs: [TAB.lp, aktif(TAB.wa)], url: "web.whatsapp.com" },
  "lp-2": { tabs: [aktif(TAB.lp), TAB.wa], url: "app.scalev.com/pages" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, jendela(0, 0, JENDELA.w, JENDELA.h, o)]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- API worker tiruan untuk Dashboard pasangan ----
let sekarang = DIBUAT;
function api(route, body) {
  if (route === "/checkin") return body.to && body.u ? { ok: true, name: TAMU.nama, category: TAMU.kategori, pax: TAMU.pax, already: false, at: new Date(sekarang + 2 * 6e4).toISOString() }
    : { ok: false, error: "invalid_params" };
  return { ok: true };
}

// ---- Server lokal ----
const WA_LAYAR = {};
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  const p = url.pathname, bt = url.searchParams.get("bt");
  if (p === "/sv") return kirim("text/html; charset=utf-8", scalev(bt ? "/ext/buku-tamu.html?tahap=" + bt : ""));
  if (p === "/ext/buku-tamu.html") return kirim("text/html; charset=utf-8", tiruanEkstensi(fs.readFileSync(path.join(DIST, "buku-tamu.html"), "utf8"),
    jawabBukuTamu(url.searchParams.get("tahap"), new Date(DIBUAT + 6e4).toISOString())));
  const ext = /^\/ext\/([a-z0-9/.-]+\.(js|css|svg|png))$/.exec(p);
  if (ext && !ext[1].includes("..")) return kirim({ js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png" }[ext[2]], fs.readFileSync(path.join(DIST, ext[1])));
  if (p.startsWith("/wa/") && WA_LAYAR[p.slice(4)]) return kirim("text/html; charset=utf-8", WA_LAYAR[p.slice(4)]);
  if (p === "/kelola") return kirim("text/html; charset=utf-8", fs.readFileSync(DASHBOARD, "utf8").split(WORKER).join(`http://127.0.0.1:${server.address().port}/api`));
  if (p.startsWith("/api/")) {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => { res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }); res.end(JSON.stringify(api(p.slice(4), raw ? JSON.parse(raw) : {}))); });
    return;
  }
  const anim = /^\/anim\/(.+)$/.exec(p);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]]));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const LOKAL = `http://127.0.0.1:${server.address().port}`;

const PW = path.join(process.env.HOME, "Library/Caches/ms-playwright");
const newest = fs.existsSync(PW) ? fs.readdirSync(PW).filter((d) => /^chromium-\d+$/.test(d)).sort((a, b) => b.split("-")[1] - a.split("-")[1])[0] : null;
const CHROME = process.env.CHROME || path.join(PW, newest ?? "chromium-missing", "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
const prof = fs.mkdtempSync("/tmp/layar-prof-");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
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
process.on("exit", () => chrome.kill()); // juga saat galat: browser tanpa jendela milik skrip ini ikut berhenti
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++seq;
  pending.set(i, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); } });
const js = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  const r = await send("Page.captureScreenshot", { format: "png" }).catch(() => null);
  if (r) fs.writeFileSync("/tmp/layar-gagal-staff.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} (lihat /tmp/layar-gagal-staff.png)`);
};

await send("Page.enable");
// Jam beku di semua dokumen (juga iframe srcdoc); diganti saat pindah ke hari-H.
let jamId = null;
async function jam(ms) {
  sekarang = ms;
  if (jamId) await send("Page.removeScriptToEvaluateOnNewDocument", { identifier: jamId });
  jamId = (await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${ms} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
})();` })).identifier;
}
await jam(DIBUAT);
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
const ukuran = async (h) => {
  await send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
};
const hp = async () => {
  await send("Emulation.setDeviceMetricsOverride", HP);
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await send("Emulation.setUserAgentOverride", { userAgent: UA_HP, platform: "iPhone" });
};

// Kotak elemen: "pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja, "sub:" = kotak potongan `teks` itu
// sendiri di dalam elemen. Awalan dokumen: "bt " (jendela Buku Tamu), "ck " (alat check-in di Dashboard pasangan).
const KOTAK = `(spec, dy0) => {
  const out = {};
  const frame = (sel) => { const f = [...document.querySelectorAll(sel)].find((f) => !f.hidden); return f && f.contentDocument ? [f.contentDocument, f.getBoundingClientRect()] : [null]; };
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    const pre = /^(bt|ck) /.exec(raw);
    if (pre) {
      raw = raw.slice(pre[0].length);
      const [d, b] = frame({ bt: "#nk-buku-tamu-frame", ck: "iframe[title='Check-in tamu']" }[pre[1]]); root = d; if (b) { dx = b.left; dy = b.top; }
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
const settle = () => js(`(async () => {
  const docs = [document, ...[...document.querySelectorAll("iframe")].map((f) => { try { return f.contentDocument; } catch { return null; } }).filter(Boolean)];
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...docs.flatMap((d) => [...d.images].filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); }))),
    ...docs.flatMap((d) => d.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {})))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 6000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, hp: [HP.width, HP.height], layar: {} };
// Tangkapan isi jendela (atau isi web HP bila `ponsel`), kotak dari spec.
async function foto(name, spec = {}, { ponsel = false, tunggu = 300 } = {}) {
  await settle();
  await sleep(tunggu);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${ponsel ? 0 : CHROME_TOP})`);
  const r = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...(ponsel ? { hp: true } : {}) };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
const buka = async (url, siap, what) => { await send("Page.navigate", { url: LOKAL + url }); await until(siap, what); };
const bt = (expr) => js(`(() => { const d = document.getElementById("nk-buku-tamu-frame").contentDocument; return (${expr}); })()`);
const btSiap = (cek, what) => until(`(() => { const d = document.getElementById("nk-buku-tamu-frame")?.contentDocument; return !!d && d.readyState === "complete" && (${cek}); })()`, what);
const klikBt = (sel) => bt(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...d.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error(${JSON.stringify("tidak ada: " + sel)}); el.click(); return true; })()`);

// 1. Bilah atas Chrome (gambar panduan, 85 baris atas jendela 1280 x 800).
await ukuran(JENDELA.h);
for (const nama of Object.keys(BILAH)) {
  await buka(`/anim/bilah-${nama}`, `document.readyState === "complete" && !!document.querySelector("svg")`, nama);
  await settle();
  const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
  fs.writeFileSync(path.join(OUT, "bilah-" + nama + ".png"), Buffer.from(r.data, "base64"));
}
await ukuran(VIEW);

// 2. Scalev Landing Pages (Dashboard pasangan terpasang di /kelola), lalu Buku Tamu.
await buka("/sv", `document.readyState === "complete" && document.fonts.status === "loaded"`, "Landing Pages");
await foto("lp", { menu: "#menu-bt", kelola: "#baris-kelola", rani: "#baris-rani" });
const KARTU = "#list button.card|Rani";
await buka("/sv?bt=baru", `document.readyState === "complete"`, "Scalev Buku Tamu");
await btSiap(`!!d.querySelector("#list button.card")`, "daftar undangan");
await foto("bt-daftar", { menu: "#menu-bt", kartu: "bt " + KARTU, nama: "bt #list button.card strong|Rani" });
await klikBt(KARTU);
await btSiap(`!d.getElementById("detail").hidden && d.querySelectorAll("#comments li.item").length > 0`, "detail");
const DET = { judul: "bt #detail-title", ringkasan: "bt #bt-summary", staffBaris: "bt #bt-staff summary", staff: "bt isi:#bt-staff summary" };
await foto("bt-detail", DET);

// 3. Staff penerima tamu: buka, + Tambah staff, ketik nama, Buat kode.
await bt(`(d.getElementById("bt-staff").open = true, true)`);
await btSiap(`/Belum ada staff/.test(d.getElementById("staff-body").textContent)`, "Staff penerima tamu");
const BODY = { ...DET, hint: "bt isi:#staff-body p.nk-hint|Staff masuk check-in", tambah: "bt #staff-body button|+ Tambah staff" };
await foto("bt-staff", { ...BODY, belum: "bt isi:#staff-body p|Belum ada staff." });
await klikBt("#staff-body button|+ Tambah staff");
await btSiap(`!!d.querySelector("#staff-body form input[name=name]")`, "Nama staff");
const FORM = { ...DET, nama: "bt #staff-body form input[name=name]", label: "bt #staff-body form label.bt-field span", buat: "bt #staff-body form button|Buat kode" };
await bt(`(d.querySelector("#staff-body form input[name=name]").focus(), true)`);
await foto("bt-form", FORM);
for (let i = 1; i <= STAFF.length; i++) {
  await send("Input.insertText", { text: STAFF[i - 1] });
  await foto("bt-ketik-" + i, FORM, { tunggu: 100 });
}
await klikBt("#staff-body form button|Buat kode");
await btSiap(`/Kode untuk/.test(d.getElementById("staff-body").textContent)`, "kode staff");
await bt(`(d.activeElement && d.activeElement.blur(), true)`);
const KODE_K = { ...DET, kotak: "bt #staff-body .bt-form", baris: "bt isi:#staff-body .bt-form p|Kode untuk", kode: "bt #staff-body .bt-form p strong", sekali: "bt isi:#staff-body .bt-form p.nk-hint|Kode hanya tampil",
  salinKode: "bt #staff-body .bt-form button|Salin kode", kirimWa: "bt #staff-body .bt-form button|Kirim lewat WA", salinPesan: "bt #staff-body .bt-form button|Salin pesan",
  daftar: "bt #staff-body ul li.item|" + STAFF, cabut: "bt #staff-body ul button|Cabut" };
await foto("bt-kode", KODE_K);
await klikBt("#staff-body .bt-form button|Kirim lewat WA");
const dibuka = await bt(`d.defaultView.__dibuka`);
manifest.pesan = new URL(dibuka).searchParams.get("text");
console.log("  pesan:\n" + manifest.pesan);

// 4. WhatsApp Web: pesan siap kirim, pilih Dewi, kirim.
WA_LAYAR.awal = waWeb({});
WA_LAYAR.draf = waWeb({ buka: "dewi", draf: manifest.pesan });
WA_LAYAR.terkirim = waWeb({ buka: "dewi", gelembung: [{ teks: manifest.pesan, jam: "19.44" }] });
await buka("/wa/awal", `document.readyState === "complete"`, "WhatsApp");
await foto("wa-awal", { chat: "#chat-dewi", daftar: ".daftar" });
await buka("/wa/draf", `document.readyState === "complete"`, "WhatsApp draf");
await foto("wa-draf", { input: "#input", kirim: "#kirim", chat: "#chat-dewi", tautan: "#input a", kode: "sub:#input|" + KODE });
await buka("/wa/terkirim", `document.readyState === "complete"`, "WhatsApp terkirim");
await foto("wa-terkirim", { gelembung: "#gelembung" });

// 5. Sesudah acara: Buku Tamu lagi, Dewi terdaftar, Cabut lalu OK (confirm dijawab OK oleh tiruan).
await buka("/sv?bt=ada", `document.readyState === "complete"`, "Scalev Buku Tamu (ada staff)");
await btSiap(`!!d.querySelector("#list button.card")`, "daftar undangan");
await klikBt(KARTU);
await btSiap(`!d.getElementById("detail").hidden && d.querySelectorAll("#comments li.item").length > 0`, "detail");
await bt(`(d.getElementById("bt-staff").open = true, true)`);
await btSiap(`!!d.querySelector("#staff-body ul li.item")`, "daftar staff");
await foto("bt-staff-ada", { ...BODY, daftar: "bt #staff-body ul li.item|" + STAFF, dibuat: "bt #staff-body ul li.item p.bt-meta", cabut: "bt #staff-body ul button|Cabut" });
await klikBt("#staff-body ul button|Cabut");
await btSiap(`/Belum ada staff/.test(d.getElementById("staff-body").textContent)`, "dicabut");
await foto("bt-dicabut", { ...BODY, belum: "bt isi:#staff-body p|Belum ada staff." });

// 6. HP Dewi di hari-H: Dashboard pasangan dari tautan check-in, kode staff, Masuk, Hari-H, satu tamu dipindai.
await jam(HARI_H);
await hp();
const KELOLA = new URL(manifest.pesan.match(/https:\/\/\S+/)[0]);
if (KELOLA.origin + KELOLA.pathname !== DASH) throw new Error("tautan check-in bukan Dashboard pasangan: " + KELOLA);
await buka("/kelola" + KELOLA.search + KELOLA.hash, `!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang");
const GERBANG = { kartu: "#gateForm", judul: "#gateTitle", label: "label[for=pinInput]", pin: "#pinInput", masuk: "#gateSubmit" };
await foto("gerbang", GERBANG, { ponsel: true });
await js(`(document.getElementById("pinInput").focus(), true)`);
for (let i = 1; i <= KODE.length; i++) {
  await send("Input.insertText", { text: KODE[i - 1].toLowerCase() });
  await foto("gerbang-" + i, GERBANG, { ponsel: true, tunggu: 80 });
}
await js(`(document.getElementById("gateSubmit").click(), true)`);
const ckDoc = `[...document.querySelectorAll("iframe")].find((f) => f.title === "Check-in tamu" && !f.hidden)?.contentDocument`;
await until(`(() => { const d = ${ckDoc}; return document.getElementById("gate").hidden && document.getElementById("loading").hidden && !!d && !d.getElementById("scanner").hidden; })()`, "Hari-H");
await js(`(document.activeElement && document.activeElement.blur(), true)`);
const HARIH = { rail: ".rail", harih: `.rail [data-tab="hari-h"]`, judul: "ck #scanTitle", kamera: "ck #cameraBtn", tempel: "ck .cbox", tag: "ck #weddingTag" };
await foto("harih", HARIH, { ponsel: true, tunggu: 600 });
await js(`(() => { const d = ${ckDoc}; d.getElementById("linkInput").value = ${JSON.stringify(LINK_TAMU)}; d.getElementById("manualSubmit").click(); return true; })()`);
await until(`(() => { const d = ${ckDoc}; return !d.getElementById("result").hidden && !d.getElementById("recentBox").hidden; })()`, "hasil check-in");
await js(`(() => { const d = ${ckDoc}; d.activeElement && d.activeElement.blur(); return true; })()`);
await foto("harih-ok", { ...HARIH, hasil: "ck #result", baru: "ck #recentBox" }, { ponsel: true, tunggu: 600 });
console.log("  hasil:", await js(`${ckDoc}.getElementById("result").innerText.replace(/\\s+/g, " ")`));

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
