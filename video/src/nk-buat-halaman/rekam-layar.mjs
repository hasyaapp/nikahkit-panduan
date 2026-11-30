// node src/nk-buat-halaman/rekam-layar.mjs [hubungkan|buat|terbit|slug ...]  →  layar empat video NikahKit member:
// public/nk-<video>/layar/*.png (3x, tajam di render 4K) dan src/nk-<video>/layar.json. Tanpa argumen: keempatnya.
// Kotak elemen dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi mulai y 85); jendela Scalev terpisah
// (sv-*) dalam px gambarnya sendiri (480 x 640). Dasbor dan editor Scalev serta jendela Scalev = replika HTML
// (replika.mjs). Panel NikahKit dan jendela NikahKit (pin.html) = NikahKit asli dari nikahkit/dist di editor replika,
// jawaban ekstensi ditiru (tanpa akun dan tanpa worker produksi). Undangan di pratinjau = undangan demo Rani & Dimas
// (template Garden Stroll dari R2) dengan ID contoh. Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs).
// Browser: CHROME=<path>, bawaan Brave.
// ponytail: penghubung Chrome (send/js/until/settle/foto) disalin dari kreator-buat-halaman/rekam-layar.mjs; pindahkan ke
// alat/ bersama seri lain.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { editor, ID, JENDELA_SCALEV, KOTAK_JENDELA, KOTAK_REPLIKA, POPUP, REPLIKA, SLUG, SLUG_LAMA, DOMAIN } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const REPO = path.join(here, "..", "..", "..", "..");
const PUB = path.join(here, "..", "..", "public");
const DIST = path.join(REPO, "nikahkit", "dist");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const SERI = { hubungkan: "nk-hubungkan-scalev", buat: "nk-buat-halaman", terbit: "nk-simpan-terbitkan", slug: "nk-ubah-slug" };
const PILIH = process.argv.slice(2).filter((a) => SERI[a]);
const JALAN = PILIH.length ? PILIH : Object.keys(SERI);

// Katalog template: metadata paket build dengan gambar katalognya (worker memberi URL, di sini data:); desain per id.
const PAKET = JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"));
const TEMPLATES = JSON.stringify(PAKET.map((t) => ({ ...t.meta, thumb: "data:image/jpeg;base64," + t.thumb, allowed: true })));
// Undangan demo Rani & Dimas sebagai halaman member: ID undangan contoh, ucapan dan RSVP tersambung ke worker seperti
// halaman terbit (data-inv-endpoint; pratinjau editor membuangnya sendiri dan menulis "Ucapan & RSVP aktif setelah terbit").
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const DEMO = "https://assets.nikahin.workers.dev/brand-assets/templates/garden-stroll/demo.html";
// R2 kadang memutus sambungan: coba sampai lima kali.
const ambil = async (url) => { for (let i = 1; ; i++) { try { return await (await fetch(url)).text(); } catch (e) { if (i >= 5) throw e; await new Promise((r) => setTimeout(r, 3000)); } } };
const UNDANGAN = (await ambil(DEMO)).split('"weddingId":"contoh"').join(`"weddingId":"${ID}"`)
  .replace("<body data-nk-demo ", "<body ").replace('<div class="inv-wishes__app" ', `<div class="inv-wishes__app" data-inv-endpoint="${WORKER}" data-inv-wedding="${ID}" `);
if (!UNDANGAN.includes(`"weddingId":"${ID}"`) || !UNDANGAN.includes(`data-inv-wedding="${ID}"`) || UNDANGAN.includes("data-nk-demo ")) throw new Error("undangan demo berubah bentuk");

// ---- Bilah atas Chrome (satu tab Scalev; alamat per langkah) ----
const tab = [{ title: "Scalev", fav: favScalev, active: true }];
const BILAH = { dasbor: "app.scalev.com/dashboard", lp: "app.scalev.com/pages", baru: "app.scalev.com/pages/new", simpan: `app.scalev.com/pages/${ID}` };
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, url]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, { tabs: tab, url }), { url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: replika, editor dengan NikahKit, berkas nikahkit/dist di /nk/ ----
const JENIS = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const EDITOR = {};
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), p = url.pathname;
  const kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (p === "/templates.json") return kirim(JENIS[".json"], TEMPLATES);
  if (p === "/nk/pin.html") return kirim(JENIS[".html"], fs.readFileSync(path.join(DIST, "pin.html"), "utf8").replace("<script", `<script>(() => {
  const P = window.parent, runtime = { sendMessage: (m, cb) => { P.__pinAsk(m).then(cb); }, lastError: undefined };
  try { Object.defineProperty(window, "chrome", { configurable: true, writable: true, value: { runtime } }); }
  catch { Object.defineProperty(window.chrome, "runtime", { configurable: true, value: runtime }); }
  window.parent = { postMessage: (m) => P.postMessage(m, "*") };
})();</script><script`));
  const tpl = /^\/tpl\/([a-z0-9-]+)$/.exec(p), entri = tpl && PAKET.find((t) => t.meta.id === tpl[1]);
  if (entri) return kirim(JENIS[".json"], JSON.stringify(entri));
  if (p === "/editor") return kirim(JENIS[".html"], EDITOR[url.searchParams.get("k")]);
  const anim = /^\/anim\/(.+)$/.exec(p), rep = /^\/replika\/(.+)$/.exec(p), sv = /^\/jendela\/(.+)$/.exec(p);
  if (anim && ANIM[anim[1]]) return kirim(JENIS[".html"], svgDoc(ANIM[anim[1]][0]));
  if (rep && REPLIKA[rep[1]]) return kirim(JENIS[".html"], REPLIKA[rep[1]]);
  if (sv && JENDELA_SCALEV[sv[1]]) return kirim(JENIS[".html"], JENDELA_SCALEV[sv[1]]);
  const nk = /^\/nk\/([\w./-]+)$/.exec(p), f = nk && path.join(DIST, nk[1]);
  if (f && f.startsWith(DIST) && fs.existsSync(f)) return kirim(JENIS[path.extname(f)] || "application/octet-stream", fs.readFileSync(f));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ASAL = `http://127.0.0.1:${server.address().port}`;

const CHROME = process.env.CHROME || "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const prof = fs.mkdtempSync("/tmp/layar-prof-nk-");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  "--no-first-run", "--no-default-browser-check", `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
console.log("browser pid", chrome.pid);
const selesai = () => { try { chrome.kill(); } catch {} server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); };
process.on("uncaughtException", (e) => { console.error(e); selesai(); process.exit(1); });
process.on("unhandledRejection", (e) => { console.error(e); selesai(); process.exit(1); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 300 && !target; i++) {
  await sleep(200);
  try { const port = fs.readFileSync(path.join(prof, "DevToolsActivePort"), "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { selesai(); throw new Error(`browser tidak siap: ${CHROME}`); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0;
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++seq;
  pending.set(i, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); } });
ws.addEventListener("close", () => { console.error("browser terputus"); selesai(); process.exit(1); });
const js = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 60000) => {
  let galat = "";
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch((e) => { galat = e.message; return false; })) return;
  const r = await send("Page.captureScreenshot", { format: "png" }).catch(() => null);
  if (r) fs.writeFileSync("/tmp/layar-nk-gagal.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} ${galat} (lihat /tmp/layar-nk-gagal.png)`);
};

// pin.html di bingkai editor: chrome.runtime tiruan (diteruskan ke __pinAsk editor, asal yang sama) dan parent tiruan
// supaya pesan tinggi/tutup pin.js (ditujukan ke https://app.scalev.com) sampai ke editor lokal ini. Disisipkan langsung
// di HTML yang disajikan (lihat server): lewat Page.addScriptToEvaluateOnNewDocument, Brave kadang tidak menjalankannya
// di bingkai, dan pin.js lalu menulis Masuk ke NikahKit.
await send("Page.enable");
await send("Runtime.enable");
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.method === "Runtime.exceptionThrown") console.log("  galat halaman:", m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
});
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${Date.parse("2026-12-03T19:42:00+07:00")} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
})();` });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
await send("Emulation.setFocusEmulationEnabled", { enabled: true });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const ukuran = (w, h) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: DSF, mobile: false });

// Kotak elemen ("pemilih" atau "pemilih|teks"; awalan "nk:" = di dalam panel NikahKit (shadow root), "pin:" = di dalam
// bingkai pin.html, "pv:" = di dalam pratinjau), px CSS jendela: isi halaman mulai di y dy (CHROME_TOP, 0 untuk jendela Scalev).
const KOTAK = `(spec, dy0) => {
  const out = {}, fr = { pin: document.querySelector("#nk-pin-frame iframe"), pv: document.getElementById("pv") };
  for (const [key, raw] of Object.entries(spec)) {
    const [, where = "", rest] = /^(?:(nk|pin|pv):)?(.*)$/.exec(raw), [css, text] = rest.split("|");
    const f = fr[where], root = where === "nk" ? document.getElementById("nk-panel-host")?.shadowRoot : f ? f.contentDocument : document;
    const el = root && [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    const b = el.getBoundingClientRect(), fb = f ? f.getBoundingClientRect() : { left: 0, top: 0 };
    if (!b.width || !b.height) continue;
    out[key] = [b.left + fb.left, b.top + fb.top + dy0, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
const KOTAK_SVG = `(spec) => {
  const out = {}, texts = [...document.querySelectorAll("text")];
  for (const [key, label] of Object.entries(spec)) {
    const t = texts.find((n) => n.textContent.replace(/\\s+/g, " ").trim() === label);
    if (t) out[key] = [...Object.values(t.getBoundingClientRect().toJSON()).slice(0, 4)].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
// Huruf dan gambar (juga di panel, bingkai pin, dan pratinjau) termuat, termasuk gambar latar CSS undangan dan dokumen
// bingkai yang belum selesai dimuat (pratinjau dimuat ulang tiap kali NikahKit menulis), animasi UI selesai, lalu dua
// bingkai; paling lama 12 detik.
const settle = () => js(`(async () => {
  const fr = [document.querySelector("#nk-pin-frame iframe"), document.getElementById("pv")].map((f) => { try { return f && f.contentDocument; } catch { return null; } });
  const docs = [document, document.getElementById("nk-panel-host")?.shadowRoot, ...fr].filter(Boolean);
  const imgs = docs.flatMap((d) => [...d.querySelectorAll("img")]).filter((i) => !i.complete && i.getBoundingClientRect().width > 0);
  const latar = fr.filter(Boolean).flatMap((d) => [...d.querySelectorAll("*")].flatMap((el) => [getComputedStyle(el).backgroundImage, getComputedStyle(el, "::before").backgroundImage, getComputedStyle(el, "::after").backgroundImage]))
    .flatMap((b) => [...b.matchAll(/url\\("?([^")]+)"?\\)/g)].map((m) => m[1]));
  const ready = Promise.all([document.fonts.ready, ...docs.filter((d) => d.fonts).map((d) => d.fonts.ready), ...imgs.map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...fr.filter((d) => d && d.readyState !== "complete").map((d) => new Promise((r) => d.defaultView.addEventListener("load", r))),
    ...[...new Set(latar)].map((u) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = u; })),
    ...document.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 12000))]);
  await new Promise((r) => setTimeout(r, 300));
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

const manifest = {};
const mulai = (k) => {
  const v = SERI[k];
  fs.rmSync(path.join(PUB, v, "layar"), { recursive: true, force: true });
  fs.mkdirSync(path.join(PUB, v, "layar"), { recursive: true });
  manifest[k] = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, popup: [POPUP.w, POPUP.h], layar: {} };
};
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
// Pratinjau dimuat ulang tiap kali NikahKit menulis ke editor; bila dokumennya berganti selama ditunggu atau difoto,
// gambar latarnya bisa belum tergambar: foto diulang (paling banyak empat kali).
async function foto(k, name, spec = {}, { clip = ISI, dy = CHROME_TOP, tunggu = 250 } = {}) {
  let r, kotak;
  for (let n = 0; n < 4; n++) {
    await js(`(() => { window.__pvDoc = document.getElementById("pv")?.contentDocument || null; return true; })()`);
    await settle();
    await sleep(tunggu);
    kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${dy})`);
    r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 } });
    if (await js(`(document.getElementById("pv")?.contentDocument || null) === window.__pvDoc`)) break;
    console.log("  pratinjau dimuat ulang, foto diulang:", name);
  }
  fs.writeFileSync(path.join(PUB, SERI[k], "layar", name + ".png"), Buffer.from(r.data, "base64"));
  manifest[k].layar[name] = { kotak };
  const hilang = Object.keys(spec).filter((x) => !kotak[x]);
  console.log(k, name, hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${k} ${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
const buka = async (url, siap) => { await send("Page.navigate", { url: ASAL + url }); await until(siap, url); };
const ketik = async (teks) => { for (const c of teks) await send("Input.insertText", { text: c }); };
async function bilah(k, ...nama) {
  await ukuran(JENDELA.w, JENDELA.h);
  for (const n of nama) {
    await buka(`/anim/bilah-${n}`, `document.readyState === "complete" && !!document.querySelector("svg")`);
    await foto(k, "bilah-" + n, {}, { clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP }, dy: 0 });
    manifest[k].layar["bilah-" + n].kotak = await js(`(${KOTAK_SVG})(${JSON.stringify(ANIM["bilah-" + n][1])})`);
  }
  await ukuran(JENDELA.w, VIEW);
}

// ---- Editor ----
const ENT = {
  // Bisnis Scalev belum terhubung: halaman ini belum terbukti milik akun (App.jsx GATE.unassigned).
  gerbang: { signedIn: true, features: ["design"], license: "active", plan: "yearly", daysLeft: 352, wedding: { slug: ID, assigned: false } },
  // Halaman baru yang belum disimpan (tanpa ID): menu selain Template dan Media terkunci, "Simpan halaman di Scalev dulu."
  baru: { signedIn: true, features: ["design"], license: "active", plan: "yearly", daysLeft: 352, wedding: null },
  milik: { signedIn: true, features: ["design"], license: "active", plan: "yearly", daysLeft: 352,
    wedding: { slug: ID, assigned: true, owned: true, dashboard: `https://${DOMAIN}/dashboard` } },
};
let nEditor = 0;
const EDITOR_SIAP = `!!document.getElementById("nk-tab-button")`;
async function bukaEditor(o) {
  const k = "e" + ++nEditor;
  EDITOR[k] = editor(o);
  await buka(`/editor?k=${k}`, EDITOR_SIAP);
}
const nkAda = (css) => `!!document.getElementById("nk-panel-host")?.shadowRoot?.querySelector(${JSON.stringify(css)})`;
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
const klikNk = (sel) => nk(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...r.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const lepasFokus = () => js(`(() => { document.getElementById("nk-panel-host")?.shadowRoot?.activeElement?.blur(); document.activeElement?.blur(); return true; })()`);
const pinAda = (expr) => `(() => { const d = document.querySelector("#nk-pin-frame iframe")?.contentDocument; return !!d && d.readyState === "complete" && (${expr}); })()`;
const pinTinggi = () => js(`(() => { const f = document.querySelector("#nk-pin-frame iframe"); f.parentElement.style.transition = "none"; f.parentElement.style.height = Math.ceil(f.contentDocument.body.offsetHeight + 0) + "px"; return true; })()`);
// Undangan buatan NikahKit: panel terbuka sendiri saat editor dimuat (menu Template); tunggu kaki rel Tersimpan, sampul
// pratinjau, dan huruf undangan. Menu Konten tidak dibuka: ia memilih bagian Mempelai, menggulir pratinjau, dan menaruh
// bilah alat kanvas di atas undangan.
async function bukaUndangan(o) {
  await bukaEditor({ doc: UNDANGAN, ...o });
  await until(`document.documentElement.dataset.nkPanel === "open" && /Tersimpan/.test(document.getElementById("nk-panel-host")?.shadowRoot?.querySelector(".nk-rail__foot")?.textContent || "")`, "panel undangan");
  await until(`(() => { const d = document.getElementById("pv").contentDocument, i = d && d.querySelector(".inv-cover__img img"); return !!i && i.complete && i.naturalWidth > 0 && d.fonts.status === "loaded"; })()`, "pratinjau", 40000);
  await sleep(2500);
}
const ED = { nikahkit: "#nk-tab-button", settings: "#tab-Settings", simpan: "#simpan", terbit: "#terbit" };
const RAIL = { rail: "nk:.nk-rail [role=tablist]", template: "nk:#nk-tab-template", media: "nk:#nk-tab-media", gaya: "nk:#nk-tab-style", konten: "nk:#nk-tab-content",
  panel: "nk:.nk-panel", chip: "nk:.nk-account", foot: "nk:.nk-rail__foot", bagikan: "nk:.nk-rail__tool[title=Bagikan]" };
const BAGIKAN = { dialog: "nk:.nk-dialog", salin: "nk:.nk-dialog button|Salin tautan umum", url: "nk:.nk-share-url", tutup: "nk:.nk-dialog .nk-panel__head button" };
const bukaBagikan = async () => { await klikNk(".nk-rail__tool[title=Bagikan]"); await until(nkAda(".nk-dialog .nk-share-url"), "Bagikan"); };
// "Tersalin." hilang lagi 2,2 detik sesudah klik (App.jsx ShareDialog); jeda itu dilewati supaya tulisannya tetap tampil saat difoto.
const salin = async () => {
  await js(`(() => { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => (ms === 2200 ? 0 : st(f, ms, ...a)); return true; })()`);
  await klikNk(".nk-dialog button|Salin tautan umum");
  await until(`/Tersalin/.test(document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-dialog").textContent)`, "Tersalin");
};
const PIN = { kartu: "#nk-pin-frame > div", bizkartu: "pin:section.card|Bisnis yang dihubungkan", biz: "pin:#biz", connect: "pin:#connect", paket: "pin:#plan",
  tutup: "#nk-pin-frame button[aria-label=Tutup]" };

for (const k of JALAN) {
  mulai(k);
  if (k === "hubungkan") {
    await bilah(k, "simpan");
    // Jendela Scalev terpisah: Login (belum ada sesi Scalev), Login terisi, layar izin.
    await ukuran(POPUP.w, POPUP.h);
    for (const nama of Object.keys(JENDELA_SCALEV)) {
      await buka(`/jendela/${nama}`, `document.readyState === "complete"`);
      await foto(k, nama, KOTAK_JENDELA[nama], { clip: { x: 0, y: 0, width: POPUP.w, height: POPUP.h }, dy: 0 });
    }
    await ukuran(JENDELA.w, VIEW);
    await bukaEditor({ tab: "Code", nk: { id: ID, slug: SLUG, ent: ENT.gerbang } });
    await foto(k, "ed-kode", ED);
    await js(`document.getElementById("nk-tab-button").click()`);
    await until(nkAda(".nk-gate .nk-btn"), "gerbang Hubungkan");
    const GERBANG = { ...ED, note: "nk:.nk-note", hubungkan: "nk:.nk-gate button|Hubungkan bisnis Scalev", periksa: "nk:.nk-gate button|Periksa lagi", chip: "nk:.nk-account", panel: "nk:.nk-panel" };
    await lepasFokus();
    await foto(k, "nk-gerbang", GERBANG);
    await klikNk(".nk-gate button|Hubungkan bisnis Scalev");
    await until(pinAda(`/Belum terhubung/.test(d.getElementById("biz").textContent) && /Tahunan/.test(d.getElementById("license").textContent)`), "jendela NikahKit");
    await pinTinggi();
    await foto(k, "pin-belum", { ...PIN, email: "pin:#email" });
    await js(`document.querySelector("#nk-pin-frame iframe").contentDocument.getElementById("connect").click()`);
    await until(pinAda(`d.getElementById("connect").disabled`), "menunggu Scalev");
    await foto(k, "pin-proses", PIN);
    await js(`window.__lepasScalev()`);
    await until(pinAda(`/Bisnis Scalev terhubung/.test(d.getElementById("msg").textContent) && !d.getElementById("connect").disabled`), "Bisnis Scalev terhubung");
    await pinTinggi();
    await foto(k, "pin-terhubung", { ...PIN, pesan: "pin:#msg" });
    await js(`document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); true`);
    await until(`!document.getElementById("nk-pin-frame")`, "jendela NikahKit tertutup");
    await lepasFokus();
    await foto(k, "nk-gerbang-2", GERBANG);
    await js(`window.__nk.ent = ${JSON.stringify(ENT.milik)}; true`);
    await klikNk(".nk-gate button|Periksa lagi");
    await until(nkAda(".nk-rail") + " && " + nkAda(".nk-card img"), "editor NikahKit");
    await sleep(1200);
    await lepasFokus();
    await foto(k, "nk-template", { ...ED, ...RAIL });
    await klikNk(".nk-account");
    await until(pinAda(`/Rina WO/.test(d.getElementById("biz").textContent) && /Tahunan/.test(d.getElementById("license").textContent)`), "jendela NikahKit terhubung");
    await pinTinggi();
    await foto(k, "pin-ulang", { ...PIN, chip: "nk:.nk-account" });
  }

  if (k === "buat") {
    await bilah(k, "dasbor", "lp", "baru", "simpan");
    for (const nama of Object.keys(REPLIKA)) {
      await buka(`/replika/${nama}`, `document.readyState === "complete"`);
      await foto(k, nama, KOTAK_REPLIKA[nama]);
    }
    const BARU = { ...ED, jalur: "#jalur", code: "#tab-Code", tabs: "ul.sclv-tab-strip" };
    await bukaEditor({ tab: "Code", nk: { ent: ENT.baru } });
    await foto(k, "ed-kode-baru", BARU);
    await js(`document.getElementById("nk-tab-button").click()`);
    await until(nkAda(".nk-rail") + " && " + nkAda(".nk-card img"), "panel halaman baru");
    await sleep(1200);
    await lepasFokus();
    await foto(k, "ed-nk-kunci", { ...BARU, ...RAIL, audio: "nk:#nk-tab-audio" });
    const SET = { ...ED, domain: "#domain", nama: "#nama", slug: "#slug" };
    await bukaEditor({ tab: "Settings", nk: { ent: ENT.baru } });
    await foto(k, "ed-settings", SET);
    await js(`document.getElementById("slug").focus()`);
    await foto(k, "ed-slug-0", SET);
    for (let i = 1; i <= SLUG.length; i++) { await ketik(SLUG[i - 1]); await foto(k, "ed-slug-" + i, SET, { tunggu: 60 }); }
    await bukaEditor({ tab: "Settings", slug: SLUG, kini: SLUG, nk: { id: ID, slug: SLUG, ent: ENT.milik } });
    await foto(k, "ed-simpan", { ...SET, kini: "#kinibaris" });
    await js(`document.getElementById("nk-tab-button").click()`);
    await until(nkAda(".nk-rail") + " && " + nkAda(".nk-card img"), "panel sesudah simpan");
    await sleep(1200);
    await lepasFokus();
    await foto(k, "ed-nk-template", { ...ED, ...RAIL });
  }

  if (k === "terbit") {
    await bilah(k, "simpan");
    await bukaUndangan({ tab: "Code", nk: { id: ID, slug: SLUG, ent: ENT.milik, dirty: true } });
    await lepasFokus();
    await foto(k, "editor", { ...ED, ...RAIL });
    await bukaBagikan();
    await lepasFokus();
    await foto(k, "bagikan-belum", { ...ED, ...BAGIKAN, kuning: "nk:.nk-dialog .nk-note--warn" });
    await klikNk(".nk-dialog .nk-panel__head button");
    await sleep(400);
    await lepasFokus();
    await foto(k, "editor-2", { ...ED, ...RAIL });
    await js(`window.__proses(true)`);
    await foto(k, "proses", ED);
    await js(`window.__proses(false); window.__nk.dirty = false; true`);
    await bukaBagikan();
    await lepasFokus();
    await foto(k, "bagikan", { ...ED, ...BAGIKAN });
    await salin();
    await foto(k, "bagikan-tersalin", { ...ED, ...BAGIKAN, tersalin: "nk:.nk-dialog p.nk-hint|Tersalin." }, { tunggu: 100 });
    await klikNk(".nk-dialog .nk-panel__head button");
    await js(`(() => { const d = document.getElementById("pv").contentDocument, n = [...d.querySelectorAll("[data-inv-state]")].find((x) => !x.hidden && /setelah terbit/.test(x.textContent));
      d.defaultView.scrollTo(0, n.getBoundingClientRect().top + d.defaultView.scrollY - 260); return true; })()`);
    await sleep(1500);
    await lepasFokus();
    await foto(k, "pratinjau", { ...ED, ...RAIL, catatan: "pv:[data-inv-state]|setelah terbit" });
  }

  if (k === "slug") {
    await bilah(k, "simpan");
    const SET = { ...ED, domain: "#domain", slug: "#slug", kini: "#kinibaris" };
    await bukaUndangan({ tab: "Code", nk: { id: ID, slug: SLUG_LAMA, ent: ENT.milik } });
    await lepasFokus();
    await foto(k, "editor", { ...ED, ...RAIL });
    // Tab Settings: klik tab bawaan Scalev menutup panel NikahKit (main.jsx onNative).
    await bukaUndangan({ tab: "Settings", slug: SLUG_LAMA, kini: SLUG_LAMA, nk: { id: ID, slug: SLUG_LAMA, ent: ENT.milik } });
    await js(`document.getElementById("tab-Settings").click()`);
    await until(`document.documentElement.dataset.nkPanel !== "open"`, "panel tertutup");
    await lepasFokus();
    await foto(k, "set-lama", SET);
    await js(`(() => { const s = document.getElementById("slug"); s.focus(); s.select(); return true; })()`);
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Backspace", code: "Backspace", windowsVirtualKeyCode: 8 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Backspace", code: "Backspace", windowsVirtualKeyCode: 8 });
    await foto(k, "set-kosong", SET);
    for (let i = 1; i <= SLUG.length; i++) { await ketik(SLUG[i - 1]); await foto(k, "set-slug-" + i, SET, { tunggu: 60 }); }
    await js(`window.__proses(true)`);
    await foto(k, "set-proses", SET);
    await bukaUndangan({ tab: "Settings", slug: SLUG, kini: SLUG, nk: { id: ID, slug: SLUG, ent: ENT.milik } });
    await js(`document.getElementById("tab-Settings").click()`);
    await until(`document.documentElement.dataset.nkPanel !== "open"`, "panel tertutup");
    await lepasFokus();
    await foto(k, "set-terbit", SET);
    await js(`document.getElementById("nk-tab-button").click()`);
    await until(`document.documentElement.dataset.nkPanel === "open"`, "panel terbuka lagi");
    await sleep(800);
    await lepasFokus();
    await foto(k, "nk-panel", { ...ED, ...RAIL });
    await bukaBagikan();
    await lepasFokus();
    await foto(k, "bagikan", { ...ED, ...BAGIKAN });
    await salin();
    await foto(k, "bagikan-tersalin", { ...ED, ...BAGIKAN, tersalin: "nk:.nk-dialog p.nk-hint|Tersalin." }, { tunggu: 100 });
  }
  fs.writeFileSync(path.join(SRC, SERI[k], "layar.json"), JSON.stringify(manifest[k], null, 1) + "\n");
  console.log(`selesai ${SERI[k]}: ${Object.keys(manifest[k].layar).length} layar`);
}
selesai();
process.exit(0);
