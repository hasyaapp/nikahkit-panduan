// node src/nk-musik/rekam-layar.mjs [musik|lapisan]  →  public/nk-<video>/layar/*.png (3x, tajam di render 4K) dan
// src/nk-<video>/layar.json: kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi
// halaman mulai di y 85). Tanpa argumen: kedua video. `--uji`: hanya tangkapan uji ke out/uji-nk.
// Yang asli: panel NikahKit (nikahkit/dist/nk-main.js) di editor Scalev tiruan (studio.mjs) dengan undangan Kencana yang
// dipasang lewat panel itu sendiri (isi contoh bawaan NikahKit: Rani & Dimas), pratinjau = halaman hasil NikahKit. Halaman
// tonton YouTube, jendela Bagikan, dan pemutar tersemat = replika dengan data contoh (studio.mjs). Bisnis Scalev = milik
// member sendiri (Tokomu, tokomu.myscalev.com). Jaringan keluar ke worker Nikahin, cdn.scalev.com, gambar YouTube, dan
// youtube.com/embed dijawab tiruan lewat CDP Fetch (tanpa menyentuh produksi). Bilah atas Chrome = gambar panduan
// (panduan/anim/ui/kit.mjs). Jam beku 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain.
// Pratinjau Lapisan: Scalev asli menjaga posisi gulir pratinjau sesudah NikahKit menulis (host.scrollPreviewAfterRender);
// di sini pratinjau digulir ke bagian yang sedang dibahas sebelum difoto.
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-template/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { studio, youtube, ytEmbed, YT_ID, YT_LINK } from "./studio.mjs";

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
const VIDEO = (PILIH.length ? PILIH : ["musik", "lapisan"]).map((v) => "nk-" + v);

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
// Gambar video YouTube (contoh): lagu baru = foto prewedding contoh, lagu contoh bawaan undangan = foto lain.
const TMP = fs.mkdtempSync("/tmp/layar-nk-");
const GAMBAR = { "lagu.jpg": path.join(NK, "templates", "wana-lentera", "aset", "foto-cover.webp"), "contoh.jpg": path.join(NK, "templates", "wungu-kencana", "aset", "foto-duduk.webp") };
for (const [nama, src] of Object.entries(GAMBAR)) execFileSync("sips", ["-s", "format", "jpeg", "-Z", "1280", src, "--out", path.join(TMP, nama)], { stdio: "ignore" });

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const favYT = (cx, cy) => `<rect x="${cx - 8}" y="${cy - 6}" width="16" height="12" rx="3" fill="#ff0033"/><path d="M${cx - 2.5} ${cy - 3} l6 3 l-6 3 z" fill="#fff"/>`;
const TAB = { studio: { title: "Landing Page Studio", fav: favScalev }, lp: { title: "Landing Pages", fav: favScalev }, yt: { title: "Lagu pengiring untuk Rani & Dimas - YouTube", fav: favYT } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  yt: { tabs: [TAB.lp, TAB.studio, aktif(TAB.yt)], url: "youtube.com/watch?v=" + YT_ID },
  "studio-yt": { tabs: [TAB.lp, aktif(TAB.studio), TAB.yt], url: "app.scalev.com/pages/4877/edit" },
  studio: { tabs: [TAB.lp, aktif(TAB.studio)], url: "app.scalev.com/pages/4877/edit" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: editor tiruan, YouTube tiruan, berkas NikahKit, desain template, gambar contoh ----
const HTML = { "/studio": studio("Undangan Rani & Dimas"), "/yt": youtube("/gambar/lagu.jpg") };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (HTML[url.pathname]) return kirim("text/html; charset=utf-8", HTML[url.pathname]);
  if (url.pathname === "/nk-main.js" || url.pathname === "/nk-canvas.js") return kirim("text/javascript", fs.readFileSync(path.join(NK, "dist", url.pathname.slice(1))));
  const ds = /^\/desain\/([a-z0-9-]+)$/.exec(url.pathname);
  if (ds && DESAIN[ds[1]]) return kirim("application/json", JSON.stringify(DESAIN[ds[1]]));
  const gb = /^\/gambar\/([a-z]+\.jpg)$/.exec(url.pathname);
  if (gb && GAMBAR[gb[1]]) return kirim("image/jpeg", fs.readFileSync(path.join(TMP, gb[1])));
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

// Jaringan keluar: jawaban tiruan.
const b64 = (s) => Buffer.from(s).toString("base64");
const TIPE = { ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const berkas = (requestId, file) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: fs.readFileSync(file).toString("base64"),
  responseHeaders: [{ name: "Content-Type", value: TIPE[path.extname(file)] || "application/octet-stream" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
const html = (requestId, body) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(body), responseHeaders: [{ name: "Content-Type", value: "text/html; charset=utf-8" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url), bersih = u.origin + u.pathname;
  try {
    if (u.hostname === "i.ytimg.com") return await berkas(requestId, path.join(TMP, u.pathname.includes(YT_ID) ? "lagu.jpg" : "contoh.jpg"));
    if (u.hostname.endsWith("youtube.com") && u.pathname.startsWith("/embed/")) return await html(requestId, ytEmbed(`${LOKAL}/gambar/${u.pathname.includes(YT_ID) ? "lagu" : "contoh"}.jpg`));
    if (u.hostname.endsWith("youtube.com") || u.hostname.endsWith("youtube-nocookie.com")) return await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" });
    if (ASET[bersih] && fs.existsSync(ASET[bersih])) return await berkas(requestId, ASET[bersih]);
    if (u.hostname === "cdn.scalev.com") return await send("Fetch.continueRequest", { requestId });
    const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(NK, "templates", th[1], "thumb.jpg");
    if (file && fs.existsSync(file)) return await berkas(requestId, file);
    if (th) return await send("Fetch.continueRequest", { requestId });
    return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify({ ok: true })),
      responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: "https://wedding-guestbook.nikahin.workers.dev/*" }, { urlPattern: "https://api.nikahin.id/*" }, { urlPattern: "https://cdn.scalev.com/*" }, { urlPattern: "https://i.ytimg.com/*" },
  { urlPattern: "https://www.youtube.com/*" }, { urlPattern: "https://www.youtube-nocookie.com/*" }] });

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
await send("Emulation.setFocusEmulationEnabled", { enabled: true });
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
  OUT = UJI ? path.join(here, "..", "..", "out", "uji-nk", video) : path.join(PUBLIC, video, "layar");
  if (!UJI) fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function foto(name, spec = {}, { tunggu = 700, fokus = false } = {}) {
  // Tanpa cincin fokus sisa klik otomatis (kecuali layar yang memang memperlihatkan kolom aktif).
  if (!fokus) await js(`(() => { const h = document.getElementById("nk-panel-host")?.shadowRoot; h?.activeElement?.blur(); document.activeElement?.blur?.(); return true; })()`);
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
const cariNk = (sel) => `(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; return [...r.querySelectorAll(css)].find((n) => { const s = n.textContent.replace(/\\s+/g, " ").trim(); return !text || (text[0] === "=" ? s.startsWith(text.slice(1)) : s.includes(text)); }); })()`;
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel);
const tanpaNk = (sel) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, 30000);
const ketikNk = (sel, teks) => nk(`(() => { const el = r.querySelector(${JSON.stringify(sel)}); el.focus(); el.value = ${JSON.stringify(teks)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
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
const pvSiap = async () => { await sleep(600); await until(`document.getElementById("pv").contentDocument?.readyState === "complete"`, "pratinjau", 30000); await sleep(1500); };
const tanpaToast = () => js(`(window.__app.store.toast.value = null, true)`).then(() => tanpaNk(".nk-toast"));

// Undangan Kencana berisi contoh bawaan NikahKit (Rani & Dimas), dipasang lewat panel, lalu editor dibuka ulang dengan kodenya
// (seperti membuka halaman yang sudah jadi dari Landing Pages).
let DOC = null;
async function undangan() {
  if (!DOC) {
    await bukaStudio({ buka: true });
    await panelSiap();
    await adaNk(".nk-card|=Kencana");
    await klikNk(".nk-card|=Kencana");
    await until(`window.__doc().length > 2000`, "template terpasang", 30000);
    await sleep(1500);
    DOC = await js(`window.__doc()`);
  }
  // Halaman buatan NikahKit langsung terbuka di tab NikahKit (klik tab lagi = kembali ke Code).
  await bukaStudio({ doc: DOC });
  await panelSiap();
  await pvSiap();
  if (await nk(`!!r.querySelector(".nk-toast")`)) await tanpaToast();
}
const ED = { simpan: "#simpan", terbitkan: "#terbitkan", pv: "#pv", panel: "nk .nk-panel", urungkan: "nk button[aria-label^='Urungkan']" };

// ---- Video Pasang musik dari YouTube ----
async function videoMusik() {
  mulai("nk-musik");
  await bilah("yt", "studio-yt");
  await send("Page.navigate", { url: `${LOKAL}/yt` });
  await until(`document.readyState === "complete" && document.fonts.status === "loaded"`, "yt");
  const YT = { video: "#video", judul: "#judulLagu", bagikan: "#bagikan" };
  await foto("yt", YT);
  await js(`window.keadaan("dibagi")`);
  await foto("yt-bagi", { ...YT, dlg: "#dlg", tautan: "#tautan", salin: "#salin", mulai: "#mulai" });
  await js(`window.keadaan("dibagi disalin")`);
  await foto("yt-salin", { dlg: "#dlg", salin: "#salin", toast: "#toast" });

  await undangan();
  await dump("ed");
  await foto("ed", { ...ED, ...relKotak("Audio", "Template", "Konten") }, { tunggu: 1500 });
  await klikNk(REL("Audio").slice(3));
  await adaNk(".nk-player img");
  await dump("musik");
  const TAUTAN = "nk input[placeholder='https://youtu.be/...']", MULAI = "nk input[placeholder='0:00']";
  const MUSIK = { ...ED, tautan: TAUTAN, mulai: MULAI, petunjuk: "nk .nk-hint|YouTube, atau .mp3", pemutar: "nk .nk-player", coba: "nk .nk-player .nk-btn", cakram: "pv .nk-music__disc",
    putar: "nk .nk-toggle|Putar saat undangan dibuka", ulang: "nk .nk-toggle|Ulang terus", hapus: "nk .nk-btn|Hapus musik", judul: "nk .nk-panel h2|Musik",
    ...relKotak("Audio") };
  await foto("musik", MUSIK, { tunggu: 1500 });
  // Ctrl+A di kolom Tautan lagu: isinya terpilih.
  await nk(`(() => { const el = r.querySelector(${JSON.stringify(TAUTAN.slice(3))}); el.focus(); el.select(); return true; })()`);
  await foto("musik-pilih", { tautan: TAUTAN }, { fokus: true });
  await ketikNk(TAUTAN.slice(3), "");
  await sleep(500);
  const { pemutar, coba, hapus, cakram, ...KOSONG } = MUSIK;
  await foto("musik-kosong", KOSONG, { fokus: true });
  await ketikNk(TAUTAN.slice(3), YT_LINK);
  await until(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; const i = r.querySelector(".nk-player img"); return i && i.complete && i.naturalWidth > 0 && i.src.includes(${JSON.stringify(YT_ID)}); })()`, "gambar lagu", 20000);
  await pvSiap();
  await foto("musik-baru", MUSIK, { tunggu: 1000 });
  await ketikNk(MULAI.slice(3), "1:05");
  await adaNk(".nk-player .nk-btn|1:05");
  await pvSiap();
  await foto("musik-mulai", MUSIK, { tunggu: 1000 });
  await klikNk(".nk-player .nk-btn");
  await adaNk(".nk-player iframe");
  await sleep(1500);
  await foto("musik-putar", { ...MUSIK, hentikan: "nk .nk-player .nk-btn|Hentikan" }, { tunggu: 1200 });
  await klikNk(".nk-player .nk-btn|Hentikan");
  await adaNk(".nk-player img");
  await js(`document.activeElement && document.activeElement.blur && document.activeElement.blur(), true`);
  await nk(`(r.activeElement && r.activeElement.blur(), true)`);
  await foto("musik-henti", MUSIK, { tunggu: 1000 });
  simpanManifest("nk-musik");
}

// ---- Video Atur urutan bagian di Lapisan ----
const ROW = (label) => `nk .nk-sec-row|=${label}`;
const BAG = { galeri: "Galeri Foto", video: "Video", acara: "Rangkaian Acara", sampul: "Sampul", kaki: "Kaki Halaman", profil: "Profil Mempelai" };
// Pratinjau digulir supaya bagian `key` (data-nk-section) di atas, geser `dy`. Posisi dari offsetTop (tanpa transform animasi
// gulir templat yang belum jalan), dua kali karena gambar yang baru termuat bisa menggeser tata letak.
const gulirPv = async (key, dy = 0) => {
  for (let i = 0; i < 2; i++) {
    await js(`(() => { const d = document.getElementById("pv").contentDocument; const el = d.querySelector('[data-nk-section="${key}"]'); if (!el) throw new Error("bagian ${key} tidak ada di pratinjau");
      let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
      d.scrollingElement.style.scrollBehavior = "auto"; d.scrollingElement.scrollTop = y + ${dy}; return true; })()`);
    await sleep(1200);
  }
};
const gulirPanel = (y) => nk(`(() => { const b = r.querySelector(".nk-panel__body"); b.scrollTop = ${y === "bawah" ? "b.scrollHeight" : y}; return true; })()`).then(() => sleep(500));
const pvBagian = (...keys) => Object.fromEntries(keys.map((k) => ["pv-" + k, `pv [data-nk-section="${k}"]`]));
async function videoLapisan() {
  mulai("nk-lapisan");
  await bilah("studio");
  await undangan();
  await gulirPv("gallery");
  await foto("ed", { ...ED, ...relKotak("Lapisan", "Template", "Konten") }, { tunggu: 1500 });
  await klikNk(REL("Lapisan").slice(3));
  await adaNk(".nk-sec-row");
  await dump("lapisan");
  const BARIS = Object.fromEntries(Object.entries(BAG).map(([k, l]) => ["baris-" + k, ROW(l)]));
  const TOMBOL = { "naik-video": "nk button[aria-label='Naikkan Video']", "turun-galeri": "nk button[aria-label='Turunkan Galeri Foto']", "sakelar-video": "nk button[aria-label='Tampilkan Video']" };
  const LAP = { ...ED, lead: "nk .nk-lead|Bagian kosong", judul: "nk .nk-panel h2|Lapisan", ...relKotak("Lapisan") };
  const { "baris-kaki": _k, ...ATAS } = BARIS;
  await gulirPv("videos", -350);
  await foto("lap", { ...LAP, ...ATAS, ...TOMBOL, kunci: `nk .nk-sec-row|=Sampul`, gembok: "nk .nk-sec-row .nk-lock", ...pvBagian("gallery", "videos") }, { tunggu: 1200 });
  await gulirPanel("bawah");
  await foto("lap-bawah", { ...LAP, "baris-kaki": ROW(BAG.kaki), dock: "nk .nk-secs__foot", sakelarDock: "nk .nk-secs__foot .nk-switch" });
  await gulirPanel(0);
  await klikNk("button[aria-label='Naikkan Video']");
  await until(`window.__doc().indexOf('data-nk-section="videos"') < window.__doc().indexOf('data-nk-section="gallery"')`, "video naik");
  await pvSiap();
  await gulirPv("gallery", -350);
  await foto("lap-naik", { ...LAP, ...ATAS, ...TOMBOL, ...pvBagian("gallery", "videos") }, { tunggu: 1200 });
  await klikNk("button[aria-label='Turunkan Galeri Foto']");
  await until(`window.__doc().indexOf('data-nk-section="events"') < window.__doc().indexOf('data-nk-section="gallery"')`, "galeri turun");
  await pvSiap();
  await gulirPv("gallery", -350);
  await foto("lap-turun", { ...LAP, ...ATAS, ...TOMBOL, ...pvBagian("gallery", "events") }, { tunggu: 1200 });
  await klikNk("button[aria-label='Tampilkan Video']");
  await adaNk(".nk-sec-row|Disembunyikan");
  await pvSiap();
  await gulirPv("events", -260);
  await foto("lap-sembunyi", { ...LAP, ...ATAS, ...TOMBOL, disembunyikan: "nk .nk-sec-row small|Disembunyikan", ...pvBagian("events") }, { tunggu: 1200 });
  await klikNk("button[aria-label='Tampilkan Video']");
  await tanpaNk(".nk-sec-row|Disembunyikan");
  await pvSiap();
  await gulirPv("videos", -260);
  await foto("lap-tampil", { ...LAP, ...ATAS, ...TOMBOL, ...pvBagian("videos") }, { tunggu: 1200 });
  await gulirPanel("bawah");
  await foto("lap-bawah-ubah", { ...LAP, kembalikan: "nk .nk-btn|Kembalikan urutan template", "baris-kaki": ROW(BAG.kaki), dock: "nk .nk-secs__foot", sakelarDock: "nk .nk-secs__foot .nk-switch" });
  await klikNk(".nk-btn|Kembalikan urutan template");
  await tanpaNk(".nk-btn|Kembalikan urutan template");
  await pvSiap();
  await gulirPanel("bawah");
  await gulirPv("gallery");
  await foto("lap-awal", { ...LAP, "baris-kaki": ROW(BAG.kaki), dock: "nk .nk-secs__foot", sakelarDock: "nk .nk-secs__foot .nk-switch", ...pvBagian("gallery"), menuBawah: "pv .inv-dock" }, { tunggu: 1200 });
  await klikNk(".nk-secs__foot .nk-switch");
  await pvSiap();
  await gulirPanel("bawah");
  await gulirPv("gallery");
  await foto("lap-dock", { ...LAP, dock: "nk .nk-secs__foot", sakelarDock: "nk .nk-secs__foot .nk-switch" }, { tunggu: 1200 });
  simpanManifest("nk-lapisan");
}

try {
  await ukuran(VIEW);
  if (VIDEO.includes("nk-musik")) await videoMusik();
  if (VIDEO.includes("nk-lapisan")) await videoLapisan();
} finally {
  ws.close(); tutup(); server.close();
  fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
  fs.rmSync(TMP, { recursive: true, force: true });
}
