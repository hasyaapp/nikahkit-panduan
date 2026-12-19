// node src/nk-isi-mempelai-acara/rekam-layar.mjs [video ...]  →  public/<video>/layar/*.png (3x, tajam di render 4K) dan
// src/<video>/layar.json: kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman
// mulai di y 85). Video: nk-isi-mempelai-acara, nk-isi-cerita-galeri, nk-isi-rsvp-hadiah, nk-foto-dan-media; tanpa
// argumen: keempatnya.
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs), template Kenang Krisan dengan
// data contoh undangan baru (nikahkit/build/templates.json, aset dari nikahkit/templates/<id>/aset sesuai media.json),
// menu Konten, Media, jendela Pilih foto, dan unggah lewat input file panel. Yang replika: bingkai editor Scalev dan jendela
// pilih file macOS (studio.mjs). Data contoh: Rani & Dimas, merek Rina WO, toko tokomu.myscalev.com; foto klien = foto
// prewedding dari aset template. Jaringan keluar ke worker Nikahin dan cdn.scalev.com dijawab tiruan lewat CDP Fetch (tanpa
// menyentuh produksi). Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Jam beku 25 Nov 2026 19.42 WIB.
// CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright). `--uji`: tangkapan uji ke out/uji-<video>.
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-template/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { jendelaFile, studio } from "./studio.mjs";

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
const VIDEO = PILIH.length ? PILIH : ["nk-isi-mempelai-acara", "nk-isi-cerita-galeri", "nk-isi-rsvp-hadiah", "nk-foto-dan-media"];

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
// Foto kiriman klien (contoh): foto prewedding dari aset template lain, JPEG di folder sementara. Yang sudah ada di Media
// Scalev memakai alamat cdn.scalev.com/uploads/contoh/<nama>, dilayani dari folder ini (unggahan baru juga).
const TMP = fs.mkdtempSync("/tmp/layar-foto-");
const T = (id, f) => path.join(NK, "templates", id, "aset", f);
const FOTO = {
  "rani-dimas-1.jpg": T("wana-lentera", "foto-berdiri.webp"), "rani-dimas-2.jpg": T("wana-lentera", "foto-duduk.webp"),
  "rani-dimas-3.jpg": T("wastra-parang", "foto-cover.webp"), "rani-dimas-4.jpg": T("wana-lentera", "foto-wanita.webp"),
  "rani-dimas-5.jpg": T("wastra-parang", "foto-tangga.webp"), "rani-dimas-6.jpg": T("wana-lentera", "foto-cover.webp"),
};
for (const [nama, src] of Object.entries(FOTO)) execFileSync("sips", ["-s", "format", "jpeg", "-Z", "1200", src, "--out", path.join(TMP, nama)], { stdio: "ignore" });
const CDN = "https://cdn.scalev.com/uploads/contoh/";
const media = (...nama) => nama.map((n) => ({ url: CDN + n, filename: n, contentType: "image/jpeg" }));
const BERKAS = (...nama) => nama.map((n) => [n, "/foto/" + n]);

// ---- Bilah atas Chrome (gambar panduan) ----
const TAB = { studio: { title: "Landing Page Studio", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev } };
const BILAH = { studio: { tabs: [TAB.lp, { ...TAB.studio, active: true }], url: "app.scalev.com/pages/4877/edit" } };
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: editor tiruan, berkas NikahKit, desain template, foto contoh ----
const HTML = { "/studio": studio("Undangan Rani & Dimas") };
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
const tutup = () => { try { ws?.close(); } catch {} chrome.kill(); server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); fs.rmSync(TMP, { recursive: true, force: true }); };
let target, ws;
for (let i = 0; i < 300 && !target; i++) {
  await sleep(200);
  try { const port = fs.readFileSync(path.join(prof, "DevToolsActivePort"), "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { tutup(); throw new Error(`Chrome tidak siap: ${CHROME}`); }
ws = new WebSocket(target.webSocketDebuggerUrl);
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
    // Unggahan contoh: nama tanpa ekstensi (shrinkPhoto bisa mengganti .jpg ke .webp).
    if (bersih.startsWith(CDN)) { const stem = path.basename(u.pathname).replace(/\.[a-z0-9]+$/i, ""); return await berkas(requestId, path.join(TMP, stem + ".jpg")); }
    // Gambar sampul video YouTube klien (contoh): foto prewedding. Video contoh template tetap dari YouTube.
    if (u.hostname === "i.ytimg.com") return u.pathname.includes("/RaniDimas01/") ? await berkas(requestId, path.join(TMP, "rani-dimas-6.jpg")) : await send("Fetch.continueRequest", { requestId });
    if (ASET[bersih] && fs.existsSync(ASET[bersih])) return await berkas(requestId, ASET[bersih]);
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.continueRequest", { requestId });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await berkas(requestId, file);
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify({ ok: true })),
      responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://cdn.scalev.com/*" }, { urlPattern: "https://i.ytimg.com/*" }] });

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
let FILE_DIPILIH = [];
await send("Page.setInterceptFileChooserDialog", { enabled: true });
handlers["Page.fileChooserOpened"] = ({ backendNodeId }) => send("DOM.setFileInputFiles", { files: FILE_DIPILIH.map((n) => path.join(TMP, n)), backendNodeId });

// Kotak elemen ("pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja), dicari di dokumen, shadow root panel
// NikahKit (awalan "nk "), dan iframe pratinjau (awalan "pv "); px CSS jendela, isi halaman mulai di y CHROME_TOP.
// Kotak yang terpotong panel atau pratinjau dipangkas ke bagian yang terlihat.
const KOTAK = `(spec) => {
  const out = {}, host = document.getElementById("nk-panel-host"), pv = document.getElementById("pv");
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0, batas = null;
    if (raw.startsWith("nk ")) { root = host && host.shadowRoot; raw = raw.slice(3); }
    else if (raw.startsWith("pv ")) { root = pv && pv.contentDocument; batas = pv.getBoundingClientRect(); dx = batas.left; dy = batas.top; raw = raw.slice(3); }
    if (!root) continue;
    const isi = raw.startsWith("isi:"), [css, text] = (isi ? raw.slice(4) : raw).split("|");
    const cocok = (n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); };
    const el = [...root.querySelectorAll(css)].find(cocok);
    if (!el) continue;
    let b = el.getBoundingClientRect();
    if (isi) { const r = document.createRange(); r.selectNodeContents(el); b = r.getBoundingClientRect(); }
    let x0 = b.left + dx, y0 = b.top + dy, x1 = b.right + dx, y1 = b.bottom + dy;
    if (batas) { x0 = Math.max(x0, batas.left); y0 = Math.max(y0, batas.top); x1 = Math.min(x1, batas.right); y1 = Math.min(y1, batas.bottom); }
    if (x1 - x0 < 1 || y1 - y0 < 1) continue;
    out[key] = [x0, y0 + ${CHROME_TOP}, x1 - x0, y1 - y0].map((v) => Math.round(v * 10) / 10);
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
  OUT = UJI ? path.join(here, "..", "..", "out", "uji-" + video) : path.join(PUBLIC, video, "layar");
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function foto(name, spec = {}, { tunggu = 700 } = {}) {
  // Tombol rel atau tutup dialog yang terfokus lewat klik skrip tidak bercincin fokus saat diklik dengan mouse.
  await js(`(() => { const a = document.getElementById("nk-panel-host")?.shadowRoot?.activeElement; if (a && a.matches(".nk-rail button, .nk-dialog .nk-iconbtn")) a.blur(); return true; })()`);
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
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error(${JSON.stringify("tidak ada: " + sel)}); el.click(); return true; })()`);
const adaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel);
const tanpaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, 30000);
// Kolom Konten (data-field = jalur data): nilai diganti seperti diketik, lalu (bila `fokus`) kolom tetap fokus.
const isi = (field, nilai, { fokus = false } = {}) => nk(`(() => {
  const el = r.querySelector('[data-field="${field}"]'); if (!el) throw new Error("kolom tidak ada: ${field}");
  el.focus(); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, ${JSON.stringify(nilai)});
  el.dispatchEvent(new Event("input", { bubbles: true })); ${fokus ? "" : "el.blur();"} return true; })()`);
const fokus = (field) => nk(`(r.querySelector('[data-field="${field}"]').focus(), true)`);
const lepasFokus = () => nk(`(r.activeElement && r.activeElement.blur(), true)`);
// Pilihan (select) menurut label kolomnya.
const pilihNk = (label, nilai) => nk(`(() => {
  const f = [...r.querySelectorAll(".nk-field")].find((n) => n.querySelector("label")?.textContent.trim() === ${JSON.stringify(label)});
  const s = f && f.querySelector("select"); if (!s) throw new Error("pilihan tidak ada: ${label}");
  s.value = ${JSON.stringify(String(nilai))}; s.dispatchEvent(new Event("change", { bubbles: true })); return true; })()`);
// Gulir isi panel supaya elemen (pemilih nk tanpa awalan) ada `jarak` px di bawah atas panel.
const gulirNk = (sel, jarak = 8) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error(${JSON.stringify("tidak ada: " + sel)}); const pane = el.closest(".nk-panel__body");
  pane.scrollTop += el.getBoundingClientRect().top - pane.getBoundingClientRect().top - ${jarak}; return true; })()`);
// Grup Konten (akordeon) per label: buka bila tertutup.
const grup = (label) => `.nk-acc__head|=${label}`;
const bukaGrup = async (label) => { if (!(await nk(`${cariNk(grup(label))}.getAttribute("aria-expanded") === "true"`))) await klikNk(grup(label)); await sleep(300); };
const tutupGrup = async (label) => { if (await nk(`${cariNk(grup(label))}.getAttribute("aria-expanded") === "true"`)) await klikNk(grup(label)); await sleep(300); };
async function bukaStudio(cfg) {
  await send("Page.navigate", { url: `${LOKAL}/studio` });
  await until(`!!window.__NK__ && document.fonts.status === "loaded"`, "studio", 40000);
  await js(`window.boot(${JSON.stringify({ templates: TEMPLATES, ...cfg })})`);
  await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
}
const panelSiap = () => adaNk(".nk-panel__body");
// Rel kiri NikahKit: tombol menu per label.
const REL = (label) => `nk .nk-rail button|${label}`;
const klikRel = (label) => klikNk(REL(label).slice(3));
const relKotak = (...labels) => Object.fromEntries(labels.map((l) => ["rel-" + l.toLowerCase(), REL(l)]));

const dump = async (n) => { if (UJI) fs.writeFileSync(path.join(OUT, n + ".html"), await nk(`r.innerHTML`)); };
// Pratinjau dimuat ulang (srcdoc) sesudah tiap tulisan; Scalev asli mengembalikan posisi gulirnya, di sini posisi itu
// dipasang lagi lewat pvGulir.
const pvSiap = async () => { await sleep(600); await until(`document.getElementById("pv").contentDocument?.readyState === "complete"`, "pratinjau", 30000); await sleep(1200); };
let pvY = 0;
const pvGulir = async (sel, jarak = 0) => {
  pvY = await js(`(() => { const d = document.getElementById("pv").contentDocument, el = d.querySelector(${JSON.stringify(sel)}); if (!el) throw new Error("pratinjau tanpa ${sel}");
    const y = el.getBoundingClientRect().top + d.defaultView.scrollY - ${jarak}; d.defaultView.scrollTo(0, y); return d.defaultView.scrollY; })()`);
  await sleep(500);
};
const pvKembali = async () => { await js(`(document.getElementById("pv").contentWindow.scrollTo(0, ${pvY}), true)`); await sleep(500); };
const tanpaToast = () => js(`(window.__app.store.toast.value = null, true)`).then(() => tanpaNk(".nk-toast"));

// Halaman undangan Rani & Dimas yang baru dipasangi Kenang Krisan (data contoh undangan baru), dibuka ulang di editor
// dengan kodenya, panel NikahKit terbuka.
let DOC_KENANG;
async function halamanBaru(cfg = {}) {
  if (!DOC_KENANG) {
    await bukaStudio({ buka: true });
    await panelSiap();
    await adaNk(".nk-card|Kenang Krisan");
    await klikNk(".nk-card|Kenang Krisan");
    await until(`window.__doc().length > 2000`, "template terpasang", 30000);
    await sleep(1500);
    DOC_KENANG = await js(`window.__doc()`);
  }
  // Halaman buatan NikahKit langsung terbuka di tab NikahKit; bila belum, tab diklik.
  await bukaStudio({ doc: DOC_KENANG, ...cfg });
  await sleep(1200);
  if (!(await js(`(() => { const h = document.getElementById("nk-panel-host"); return !!h && h.getBoundingClientRect().width > 100; })()`))) await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await pvSiap();
}

// ---- Data klien (contoh): Rani & Dimas ----
const WANITA = { nickname: "Rani", fullName: "Rani Puspita, S.Psi.", childOrder: "Putri kedua", father: "Hadi Santoso", mother: "Sri Wahyuni", city: "Bandung", social: "@rani.puspita" };
const PRIA = { nickname: "Dimas", fullName: "Dimas Pratama, S.T.", childOrder: "Putra pertama", father: "Joko Susilo", mother: "Ani Lestari", city: "Bandung", social: "@dimas.pratama" };
const ACARA = [
  { title: "Akad Nikah", start: "2027-02-14T08:00", end: "2027-02-14T10:00", place: "Masjid Al-Ikhlas", address: "Jl. Contoh No. 2, Bandung", maps: "https://maps.google.com/?q=Masjid+Al-Ikhlas+Bandung" },
  { title: "Resepsi", start: "2027-02-14T11:00", end: "2027-02-14T14:00", place: "Gedung Serbaguna Sejahtera", address: "Jl. Contoh No. 3, Bandung", maps: "https://maps.google.com/?q=Gedung+Serbaguna+Sejahtera+Bandung" },
];
const SEMUA = ["rani-dimas-1.jpg", "rani-dimas-2.jpg", "rani-dimas-3.jpg", "rani-dimas-4.jpg", "rani-dimas-5.jpg", "rani-dimas-6.jpg"];
const isiSemua = async (dasar, data) => { for (const [k, v] of Object.entries(data)) await isi(`${dasar}.${k}`, v); };
const bar = (label) => `nk .nk-acc__bar|=${label}`;
const kolom = (field) => `nk [data-field="${field}"]`;
// Kotak satu kolom (label + isian) menurut data-field isiannya.
const kolomPenuh = async (field) => nk(`(() => { const f = r.querySelector('[data-field="${field}"]').closest(".nk-field"); f.setAttribute("data-kotak", "${field}"); return true; })()`).then(() => `nk [data-kotak="${field}"]`);
// Kotak satu kolom menurut labelnya (pilihan tanpa data-field).
const kolomPenuh2 = async (label) => nk(`(() => { const f = [...r.querySelectorAll(".nk-field")].find((n) => n.querySelector("label")?.textContent.trim() === ${JSON.stringify(label)});
  if (!f) throw new Error("kolom tidak ada: ${label}"); f.setAttribute("data-kotak", ${JSON.stringify(label)}); return true; })()`).then(() => `nk [data-kotak="${label}"]`);
// Elemen pratinjau terdalam di `lingkup` yang memuat `teks` dan setinggi minimal `minH` px (kartu acara, nama sampul).
const PV_CARI = (lingkup, teks, minH) => `(() => { const d = document.getElementById("pv").contentDocument, s = d.querySelector(${JSON.stringify(lingkup)});
  const cocok = [...s.querySelectorAll("*")].filter((n) => n.textContent.includes(${JSON.stringify(teks)}) && n.getBoundingClientRect().height >= ${minH});
  return cocok[cocok.length - 1] || null; })()`;
const pvKartu = async (lingkup, teks, minH = 0) => {
  const id = "k" + Math.random().toString(36).slice(2, 8);
  if (!(await js(`(() => { const el = ${PV_CARI(lingkup, teks, minH)}; if (!el) return false; el.setAttribute("data-kotak", "${id}"); return true; })()`))) throw new Error(`pratinjau tanpa ${teks}`);
  return `pv [data-kotak="${id}"]`;
};
const pvTeks = async (lingkup, teks, jarak = 0, minH = 0) => {
  await js(`(() => { const el = ${PV_CARI(lingkup, teks, minH)}, w = document.getElementById("pv").contentWindow; w.scrollTo(0, el.getBoundingClientRect().top + w.scrollY - ${jarak}); return true; })()`);
  await sleep(700);
};
// Buka grup Konten dan gulir panel sampai bilahnya di atas.
async function grupKonten(label) { await bukaGrup(label); await sleep(1500); await gulirNk(`.nk-acc__bar|=${label}`, 8); await pvSiap(); }

// Halaman Rani & Dimas yang Mempelai, Acara, dan hashtag-nya sudah diisi (titik awal tiga video lainnya).
let DOC_RANI;
async function halamanRani(cfg = {}) {
  if (!DOC_RANI) {
    await halamanBaru();
    await klikRel("Konten");
    await adaNk(grup("Mempelai"));
    await isiSemua("bride", WANITA);
    await isiSemua("groom", PRIA);
    await bukaGrup("Acara & Tanggal");
    for (const [i, e] of ACARA.entries()) await isiSemua(`events.${i}`, e);
    await klikNk(`button[aria-label="Hapus Ngunduh Mantu"]`);
    await bukaGrup("Sampul");
    await isi("cover.hashtag", "#RaniDimas");
    await sleep(1500);
    DOC_RANI = await js(`window.__doc()`);
  }
  await bukaStudio({ doc: DOC_RANI, ...cfg });
  await sleep(1200);
  if (!(await js(`(() => { const h = document.getElementById("nk-panel-host"); return !!h && h.getBoundingClientRect().width > 100; })()`))) await js(`document.getElementById("nk-tab-button").click()`);
  await panelSiap();
  await pvSiap();
}
const dumpPv = async (n, sel) => { if (UJI) fs.writeFileSync(path.join(OUT, n + ".pv.html"), await js(`document.getElementById("pv").contentDocument.querySelector(${JSON.stringify(sel)})?.outerHTML || ""`)); };
const SIMPAN = { simpan: "#simpan", kaki: "nk .nk-rail__foot" };
// Panel digulir sampai bilah grup `label` ada `jarak` px di bawah atas panel (grup sebelumnya masih terbuka), lalu difoto:
// pengguna menggulir dulu sebelum mengklik bilah itu.
async function keBar(nama, label, jarak = 420) { await gulirNk(`.nk-acc__bar|=${label}`, jarak); await sleep(500); await foto(nama, { bar: bar(label), pv: "#pv" }); }

// ---- Video Isi sampul, mempelai, dan acara ----
async function videoMempelai() {
  const V = "nk-isi-mempelai-acara";
  mulai(V);
  await bilah("studio");
  await halamanBaru();
  await foto("tpl", { ...relKotak("Konten"), panel: "nk .nk-panel" });
  await klikRel("Konten");
  await adaNk(grup("Mempelai"));
  await pvSiap();
  await dump("konten");
  await foto("konten", { catatan: "nk .nk-note--warn", bahasa: "nk .nk-field|Bahasa undangan", sampul: bar("Sampul"), mempelai: bar("Mempelai"), panel: "nk .nk-panel__body", pv: "#pv", ...relKotak("Konten") }, { tunggu: 1500 });
  await gulirNk("h3|Mempelai Wanita", 8);
  await fokus("bride.nickname");
  const NAMA = { nama: kolom("bride.nickname"), wanita: "nk h3|Mempelai Wanita", pv: "#pv" };
  await foto("nama-0", NAMA);
  await isi("bride.nickname", "Rani", { fokus: true });
  await pvSiap();
  await foto("nama-1", NAMA);
  const { nickname, ...sisa } = WANITA;
  await isiSemua("bride", sisa);
  await gulirNk('[data-field="bride.fullName"]', 34);
  await fokus("bride.mother");
  await pvSiap();
  await foto("wanita", { lengkap: await kolomPenuh("bride.fullName"), ayah: await kolomPenuh("bride.father"), ibu: await kolomPenuh("bride.mother"),
    ayahWafat: "nk .nk-toggle|Ayah sudah wafat", ibuWafat: "nk .nk-toggle|Ibu sudah wafat", pv: "#pv" });
  await isiSemua("groom", PRIA);
  await gulirNk("h3|Mempelai Pria", 8);
  await fokus("groom.nickname");
  await pvSiap();
  await pvTeks("#couple", "Dimas Pratama", 330);
  await foto("pria", { pria: "nk h3|Mempelai Pria", nama: kolom("groom.nickname"), lengkap: kolom("groom.fullName"), pv: "#pv" });
  await lepasFokus();
  await keBar("ke-acara", "Acara");
  await klikNk(grup("Acara & Tanggal"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Acara", 8);
  await pvSiap();
  await dump("acara");
  await dumpPv("acara", "#events");
  await foto("acara", { bar: bar("Acara"), zona: await kolomPenuh2("Zona waktu"), utama: await kolomPenuh2("Acara utama"), akad: "nk .nk-item|=Akad Nikah", pv: "#pv" });
  for (const [i, e] of ACARA.entries()) await isiSemua(`events.${i}`, e);
  await gulirNk(".nk-item__bar|Akad Nikah", 8);
  await fokus("events.0.place");
  await pvSiap();
  await foto("acara-isi", { akad: "nk .nk-item|=Akad Nikah", mulai: await kolomPenuh("events.0.start"), tempat: await kolomPenuh("events.0.place"), alamat: await kolomPenuh("events.0.address"),
    peta: await kolomPenuh("events.0.maps"), pv: "#pv" });
  await lepasFokus();
  await gulirNk(".nk-item__bar|Ngunduh Mantu", 120);
  await foto("hapus-0", { item: "nk .nk-item|=Ngunduh Mantu", hapus: `nk button[aria-label="Hapus Ngunduh Mantu"]`, pv: "#pv" });
  await klikNk(`button[aria-label="Hapus Ngunduh Mantu"]`);
  await pvSiap();
  await foto("hapus-1", { tambah: "nk .nk-btn|Tambah acara", resepsi: "nk .nk-item|=Resepsi", pv: "#pv" });
  await klikNk(".nk-btn|Tambah acara");
  await adaNk(".nk-item__bar|Acara 3");
  await gulirNk(".nk-item__bar|Acara 3", 60);
  await fokus("events.2.title");
  await pvSiap();
  await foto("tambah-1", { judul: "nk .nk-item__bar|Acara 3", nama: kolom("events.2.title"), item: "nk .nk-item|=Acara 3" });
  await isi("events.2.title", "Pengajian", { fokus: true });
  await pvSiap();
  await foto("tambah-2", { judul: "nk .nk-item__bar|Pengajian", nama: kolom("events.2.title") });
  await isi("events.2.start", "2027-02-13T19:00");
  await isi("events.2.end", "2027-02-13T18:00", { fokus: true });
  await pvSiap();
  await foto("jam-0", { mulai: kolom("events.2.start"), selesai: kolom("events.2.end"), galat: "nk .nk-err|Jam selesai", item: "nk .nk-item|=Pengajian" });
  await isi("events.2.end", "2027-02-13T21:00", { fokus: true });
  await isi("events.2.place", "Rumah Bpk. Hadi Santoso");
  await isi("events.2.address", "Jl. Contoh No. 1, Bandung");
  await fokus("events.2.end");
  await pvSiap();
  await dumpPv("jam-1", "#events");
  await pvTeks("#events", "Pengajian", 40, 100);
  await foto("jam-1", { mulai: kolom("events.2.start"), selesai: kolom("events.2.end"), item: "nk .nk-item|=Pengajian", pvAcara: await pvKartu("#events", "Pengajian", 100), pv: "#pv" });
  await lepasFokus();
  // Panel digulir ke atas supaya bilah Sampul terlihat, lalu Sampul diklik.
  await nk(`(r.querySelector(".nk-panel__body").scrollTop = 0, true)`);
  await sleep(600);
  await foto("naik", { sampul: bar("Sampul"), acara: bar("Acara"), pv: "#pv" });
  await klikNk(grup("Sampul"));
  await sleep(1500);
  await isi("cover.hashtag", "#RaniDimas");
  await pvSiap();
  await gulirNk(".nk-acc__bar|=Sampul", 8);
  await js(`(document.getElementById("pv").contentWindow.scrollTo(0, 0), true)`);
  await sleep(800);
  await dumpPv("sampul", "#cover");
  await foto("sampul", { bar: bar("Sampul"), foto: "nk .nk-photo|Foto sampul", ganti: "nk .nk-photo .nk-btn|Ganti foto", pvNama: await pvKartu("#cover", "Rani & Dimas"), pv: "#pv" });
  await tutupGrup("Sampul");
  await nk(`(r.querySelector(".nk-panel__body").scrollTop = 0, true)`);
  await sleep(600);
  await foto("terisi", { sampul: bar("Sampul"), mempelai: bar("Mempelai"), acara: bar("Acara"), ...SIMPAN, catatan: "nk .nk-note--warn" });
  simpanManifest(V);
}
// Isian di dalam panel menurut pemilih CSS (kolom tanpa data-field, misalnya Deskripsi foto di kolom foto).
const isiDi = (css, nilai, { fokus = false } = {}) => nk(`(() => {
  const el = r.querySelector(${JSON.stringify(css)}); if (!el) throw new Error(${JSON.stringify("tidak ada: " + css)});
  el.focus(); Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, ${JSON.stringify(nilai)});
  el.dispatchEvent(new Event("input", { bubbles: true })); ${fokus ? "" : "el.blur();"} return true; })()`);
// Konten dibuka (Mempelai terbuka seperti biasa), lalu Mempelai ditutup supaya semua bagian terlihat.
async function kontenTertutup(spec = {}) {
  await foto("tpl", { ...relKotak("Konten"), panel: "nk .nk-panel" });
  await klikRel("Konten");
  await adaNk(grup("Mempelai"));
  await pvSiap();
  await foto("konten", { mempelai: bar("Mempelai"), panel: "nk .nk-panel__body", pv: "#pv", ...relKotak("Konten") }, { tunggu: 1200 });
  await tutupGrup("Mempelai");
  await pvSiap();
}

// ---- Video Isi galeri foto, kisah cinta, dan video ----
async function videoCerita() {
  const V = "nk-isi-cerita-galeri";
  mulai(V);
  await bilah("studio");
  await halamanRani({ media: media(...SEMUA) });
  await kontenTertutup();
  await gulirNk(".nk-acc__bar|=Salam Pembuka", 8);
  await foto("daftar", { kisah: bar("Kisah Cinta"), galeri: bar("Galeri Foto"), video: bar("Video"), dress: bar("Dress Code"), susunan: bar("Susunan Acara"), panel: "nk .nk-panel__body" });
  await klikNk(grup("Galeri Foto"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Galeri Foto", 8);
  await pvSiap();
  await dump("galeri");
  await foto("galeri", { bar: bar("Galeri Foto"), jumlah: "nk .nk-label|Foto galeri", baris: "nk .nk-gallery-row", hapus: `nk button[aria-label="Hapus foto 1"]`, pv: "#pv" });
  while (await nk(`!!r.querySelector('button[aria-label="Hapus foto 1"]')`)) { await klikNk(`button[aria-label="Hapus foto 1"]`); await sleep(250); }
  await pvSiap();
  await foto("kosong", { jumlah: "nk .nk-label|Foto galeri", tambah: "nk .nk-btn|Tambah foto", pv: "#pv" });
  await klikNk(".nk-btn|Tambah foto");
  await adaNk(".nk-dialog .nk-media button");
  const FOTO_DLG = (n) => `nk .nk-dialog .nk-media button[aria-label="${n}"]`;
  const DLG = { dialog: "nk .nk-dialog", grid: "nk .nk-dialog .nk-media", unggah: "nk .nk-dialog .nk-btn|Unggah foto", pakai: "nk .nk-dialog__foot .nk-btn",
    ...Object.fromEntries(SEMUA.map((n, i) => ["f" + (i + 1), FOTO_DLG(n)])) };
  await dump("dialog");
  await foto("dialog-0", DLG, { tunggu: 1200 });
  const PILIH_GALERI = ["rani-dimas-1.jpg", "rani-dimas-2.jpg", "rani-dimas-3.jpg", "rani-dimas-5.jpg"];
  await klikNk(`.nk-dialog .nk-media button[aria-label="${PILIH_GALERI[0]}"]`);
  await foto("dialog-1", DLG);
  for (const n of PILIH_GALERI.slice(1)) await klikNk(`.nk-dialog .nk-media button[aria-label="${n}"]`);
  await foto("dialog-4", DLG);
  await klikNk(".nk-dialog__foot .nk-btn");
  await tanpaNk(".nk-dialog");
  await pvSiap();
  await pvGulir("#gallery", 20);
  await foto("galeri-isi", { jumlah: "nk .nk-label|Foto galeri", daftar: "nk .nk-gallery-list", pv: "#pv", pvGaleri: "pv #gallery" });
  await isi("gallery.0.alt", "Rani dan Dimas di hari lamaran", { fokus: true });
  await pvSiap();
  await dumpPv("galeri", "#gallery");
  await foto("deskripsi", { desk: kolom("gallery.0.alt"), fokus: `nk select[aria-label="Titik fokus foto 1"]`, naik: `nk button[aria-label="Naikkan foto 2"]`, hapus: `nk button[aria-label="Hapus foto 1"]`,
    baris: "nk .nk-gallery-row", petunjuk: "nk .nk-lead|Foto pertama tampil paling besar", pv: "#pv", pvGaleri: "pv #gallery" });
  await lepasFokus();
  await keBar("ke-kisah", "Kisah Cinta", 200);
  await klikNk(grup("Kisah Cinta"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Kisah Cinta", 8);
  await pvSiap();
  await foto("kisah-0", { bar: bar("Kisah Cinta"), momen: "nk .nk-item", pv: "#pv" });
  await isiSemua("stories.0", { when: "Juni 2019", title: "Pertama Bertemu", text: "Kami pertama bertemu di kampus di Bandung, lalu berteman selama dua tahun." });
  await fokus("stories.0.text");
  await pvSiap();
  await foto("kisah-1", { momen: "nk .nk-item", waktu: await kolomPenuh("stories.0.when"), judul: await kolomPenuh("stories.0.title"), cerita: await kolomPenuh("stories.0.text"), pv: "#pv" });
  await lepasFokus();
  await gulirNk(".nk-btn|Tambah momen", 300);
  await foto("kisah-2", { tambah: "nk .nk-btn|Tambah momen", video: bar("Video"), pv: "#pv" });
  await klikNk(grup("Video"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Video", 8);
  await pvSiap();
  await foto("video-0", { bar: bar("Video"), tautan: await kolomPenuh("videos.0.url"), tambah: "nk .nk-btn|Tambah video", pv: "#pv" });
  await isi("videos.0.url", "https://youtu.be/RaniDimas01", { fokus: true });
  await pvSiap();
  await dumpPv("video", "#videos");
  await foto("video-1", { tautan: await kolomPenuh("videos.0.url"), dress: bar("Dress Code"), pv: "#pv", pvVideo: "pv #videos" });
  await lepasFokus();
  await klikNk(grup("Dress Code"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Dress Code", 8);
  await pvSiap();
  await foto("dress", { bar: bar("Dress Code"), warna: "nk .nk-items", susunan: bar("Susunan Acara"), pv: "#pv" });
  await tutupGrup("Dress Code");
  await gulirNk(".nk-acc__bar|=Salam Pembuka", 8);
  await foto("terisi", { kisah: bar("Kisah Cinta"), galeri: bar("Galeri Foto"), video: bar("Video"), dress: bar("Dress Code"), susunan: bar("Susunan Acara"), ...SIMPAN });
  simpanManifest(V);
}

// ---- Video Isi RSVP, Amplop Digital, dan penutup ----
async function videoRsvp() {
  const V = "nk-isi-rsvp-hadiah";
  mulai(V);
  await bilah("studio");
  await halamanRani();
  await kontenTertutup();
  await gulirNk(".nk-acc__bar|=Susunan Acara", 8);
  await foto("daftar", { rsvp: bar("RSVP"), amplop: bar("Amplop Digital"), turut: bar("Turut Mengundang"), penutup: bar("Salam Penutup"), kaki: bar("Kaki Halaman"), panel: "nk .nk-panel__body" });
  await klikNk(grup("RSVP"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=RSVP", 8);
  await pvSiap();
  await dump("rsvp");
  await foto("rsvp", { bar: bar("RSVP"), catatan: "nk .nk-note|Tersambung", isiForm: await kolomPenuh2("Isi form"), tamu: await kolomPenuh2("Jumlah tamu paling banyak per undangan"), pv: "#pv" });
  await pilihNk("Jumlah tamu paling banyak per undangan", 2);
  await pvSiap();
  await gulirNk('h3|Tanyakan juga', 160);
  await foto("tanya", { tamu: await kolomPenuh2("Jumlah tamu paling banyak per undangan"), judul: "nk h3|Tanyakan juga", pihak: "nk .nk-toggle|Tamu dari pihak mana",
    sesi: "nk .nk-toggle|Acara yang dihadiri", wa: "nk .nk-toggle|Minta nomor WhatsApp tamu", pv: "#pv" });
  await keBar("ke-amplop", "Amplop Digital");
  await klikNk(grup("Amplop Digital"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Amplop Digital", 8);
  await pvSiap();
  await dumpPv("amplop", "#gifts");
  await foto("amplop-0", { bar: bar("Amplop Digital"), petunjuk: "nk .nk-lead|Tamu melihat rekening", rek: "nk .nk-item|=BCA", nomor: await kolomPenuh("gifts.accounts.0.number"), pv: "#pv" });
  await isi("gifts.accounts.0.holder", "Rani Puspita");
  // Nomor contoh harus tampak palsu: video 19 Des dengan "7310252588 a.n. Rani Puspita", alamat, dan nomor WhatsApp yang
  // tampak asli dihapus YouTube (Pedoman Komunitas, informasi identitas pribadi).
  await isi("gifts.accounts.0.number", "1234567890", { fokus: true });
  await pvSiap();
  await gulirNk(".nk-item__bar|BCA", 8);
  await foto("amplop-1", { rek: "nk .nk-item|=BCA", nomor: await kolomPenuh("gifts.accounts.0.number"), pemilik: await kolomPenuh("gifts.accounts.0.holder"), bank: await kolomPenuh("gifts.accounts.0.bank"), pv: "#pv" });
  await lepasFokus();
  await gulirNk(".nk-item__bar|Mandiri", 8);
  await foto("amplop-2", { rek2: "nk .nk-item|=Mandiri", hapus: `nk button[aria-label="Hapus Mandiri"]`, pv: "#pv" });
  await klikNk(`button[aria-label="Hapus Mandiri"]`);
  await pvSiap();
  await isi("gifts.addressName", "Rani Puspita");
  await isi("gifts.address", "Jl. Contoh No. 1, Bandung");
  await isi("gifts.whatsapp", "081200000000", { fokus: true });
  await pvSiap();
  await gulirNk('[data-field="gifts.whatsapp"]', 300);
  await foto("wa", { wa: await kolomPenuh("gifts.whatsapp"), kado: "nk h3|Kirim kado", tambah: "nk .nk-btn|Tambah rekening", turut: bar("Turut Mengundang"), pv: "#pv" });
  await lepasFokus();
  await klikNk(grup("Turut Mengundang"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Turut Mengundang", 8);
  await isi("families.groom", "Kel. Bpk. Bambang Susilo\nKel. Ibu Ratna Dewi");
  await isi("families.bride", "Kel. Bpk. Hasan Basri\nKel. Ibu Aminah\nKel. Bpk. Rahmat Hidayat", { fokus: true });
  await pvSiap();
  await gulirNk(".nk-acc__bar|=Turut Mengundang", 8);
  await foto("turut", { bar: bar("Turut Mengundang"), wanita: await kolomPenuh("families.bride"), pria: await kolomPenuh("families.groom"), pv: "#pv" });
  await lepasFokus();
  await keBar("ke-penutup", "Salam Penutup");
  await klikNk(grup("Salam Penutup"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Salam Penutup", 8);
  await pvSiap();
  await foto("penutup", { bar: bar("Salam Penutup"), ucapan: await kolomPenuh("closing.text"), foto: "nk .nk-photo|Foto penutup", pv: "#pv" });
  await keBar("ke-kaki", "Kaki Halaman");
  await klikNk(grup("Kaki Halaman"));
  await sleep(1500);
  await gulirNk(".nk-acc__bar|=Kaki Halaman", 8);
  await pvSiap();
  await dumpPv("kaki", "footer");
  await foto("kaki", { bar: bar("Kaki Halaman"), petunjuk: "nk .nk-lead|Dari Profil merek", merek: await kolomPenuh("footer.brand"), pv: "#pv", pvKaki: "pv footer" });
  // Nama brand dan WhatsApp pemesanan sekaligus terlihat.
  await gulirNk('[data-field="footer.brand"]', 60);
  await sleep(500);
  await foto("kaki-2", { merek: await kolomPenuh("footer.brand"), wa: await kolomPenuh("footer.whatsapp"), pv: "#pv", pvKaki: "pv footer" });
  await tutupGrup("Kaki Halaman");
  await gulirNk(".nk-acc__bar|=Susunan Acara", 8);
  await foto("simpan", { rsvp: bar("RSVP"), amplop: bar("Amplop Digital"), kaki: bar("Kaki Halaman"), ...SIMPAN });
  simpanManifest(V);
}

// ---- Video Unggah dan pasang foto ----
async function videoFoto() {
  const V = "nk-foto-dan-media";
  mulai(V);
  await bilah("studio");
  await halamanRani({ media: [], tahanUnggah: true });
  await foto("tpl", { ...relKotak("Media", "Konten"), panel: "nk .nk-panel" });
  await klikRel("Media");
  await adaNk(".nk-btn|Unggah foto");
  await dump("media");
  const STATUS = `nk p[role="status"]`;
  await foto("media", { unggah: "nk .nk-btn|Unggah foto", status: STATUS, kosong: "nk .nk-hint|Belum ada foto", panel: "nk .nk-panel", ...relKotak("Media") });
  const UNGGAH = SEMUA.slice(0, 4), FW = { fw: "#fw", buka: "#fwBuka", ...Object.fromEntries(SEMUA.map((_, i) => ["file" + i, "#file-" + i])) };
  await js(`window.lapis(${JSON.stringify(jendelaFile(BERKAS(...SEMUA)))})`);
  await foto("file-0", FW);
  await js(`window.lapis(${JSON.stringify(jendelaFile(BERKAS(...SEMUA), [0]))})`);
  await foto("file-1", FW);
  await js(`window.lapis(${JSON.stringify(jendelaFile(BERKAS(...SEMUA), [0, 1, 2, 3]))})`);
  await foto("file-4", FW);
  await js(`window.lapis("")`);
  // Unggah asli: tombol panel membuka pemilih file, empat foto dipasang lewat CDP; tiap foto ditahan sampai lepasUnggah().
  FILE_DIPILIH = UNGGAH;
  await klikNk(".nk-btn|Unggah foto");
  await adaNk(`p[role="status"]|Mengunggah 1 dari 4`);
  await foto("unggah-1", { status: STATUS, unggah: "nk .nk-btn|Unggah foto" });
  await js(`window.lepasUnggah()`);
  await adaNk(`p[role="status"]|Mengunggah 2 dari 4`);
  await until(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; const i = r.querySelector(".nk-media li img"); return i && i.complete && i.naturalWidth > 0; })()`, "foto 1", 30000);
  await foto("unggah-2", { status: STATUS, grid: "nk .nk-media", unggah: "nk .nk-btn|Unggah foto" });
  for (let i = 0; i < 3; i++) { await until(`window.lepasUnggah()`, "unggah " + (i + 2)); await sleep(300); }
  await adaNk(`p[role="status"]|Atau seret ke sini`);
  await until(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; const i = [...r.querySelectorAll(".nk-media li img")]; return i.length === 4 && i.every((x) => x.complete && x.naturalWidth > 0); })()`, "4 foto", 30000);
  await foto("selesai", { status: STATUS, grid: "nk .nk-media", unggah: "nk .nk-btn|Unggah foto" }, { tunggu: 1200 });
  await klikRel("Konten");
  await adaNk(grup("Mempelai"));
  await pvSiap();
  await foto("konten", { mempelai: bar("Mempelai"), panel: "nk .nk-panel__body", pv: "#pv", ...relKotak("Konten") });
  await gulirNk(".nk-photo", 8);
  await dump("foto-0");
  await foto("foto-0", { foto: "nk .nk-photo", ganti: "nk .nk-photo .nk-btn|Ganti foto", pv: "#pv", pvMempelai: "pv #couple" });
  await klikNk(".nk-photo .nk-btn");
  await adaNk(".nk-dialog .nk-media button");
  const DLG = { dialog: "nk .nk-dialog", grid: "nk .nk-dialog .nk-media", unggah: "nk .nk-dialog .nk-btn|Unggah foto", tautan: "nk .nk-dialog .nk-field|Atau tempel tautan",
    pakai: "nk .nk-dialog__foot .nk-btn", pilih: `nk .nk-dialog .nk-media button[aria-label="rani-dimas-4.jpg"]` };
  await foto("dialog-0", DLG, { tunggu: 1200 });
  await klikNk(`.nk-dialog .nk-media button[aria-label="rani-dimas-4.jpg"]`);
  await foto("dialog-1", DLG);
  await klikNk(".nk-dialog__foot .nk-btn");
  await tanpaNk(".nk-dialog");
  await pvSiap();
  await gulirNk(".nk-photo", 8);
  await foto("foto-1", { foto: "nk .nk-photo", thumb: "nk .nk-photo .nk-thumb", ganti: "nk .nk-photo .nk-btn|Ganti foto", pv: "#pv", pvMempelai: "pv #couple" });
  const DESK = ".nk-photo .nk-photo__meta input.nk-input";
  await isiDi(DESK, "Rani berkebaya merah", { fokus: true });
  await pvSiap();
  await gulirNk(".nk-photo", 8);
  await nk(`(r.querySelector(".nk-photo .nk-photo__meta .nk-field").setAttribute("data-kotak", "desk"), true)`);
  await foto("deskripsi", { desk: `nk [data-kotak="desk"]`, fokus: "nk .nk-photo .nk-seg", pv: "#pv" });
  await lepasFokus();
  await klikNk(`.nk-photo .nk-seg button[aria-label="Atas"]`);
  await pvSiap();
  await gulirNk(".nk-photo", 8);
  await foto("fokus", { fokus: "nk .nk-photo .nk-seg", atas: `nk .nk-photo .nk-seg button[aria-label="Atas"]`, pv: "#pv", pvMempelai: "pv #couple", ...SIMPAN });
  simpanManifest(V);
}

try {
  await ukuran(VIEW);
  await send("Emulation.setFocusEmulationEnabled", { enabled: true });
  if (VIDEO.includes("nk-isi-mempelai-acara")) await videoMempelai();
  if (VIDEO.includes("nk-isi-cerita-galeri")) await videoCerita();
  if (VIDEO.includes("nk-isi-rsvp-hadiah")) await videoRsvp();
  if (VIDEO.includes("nk-foto-dan-media")) await videoFoto();
} finally { tutup(); }
