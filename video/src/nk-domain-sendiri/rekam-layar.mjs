// node src/nk-domain-sendiri/rekam-layar.mjs  →  public/nk-domain-sendiri/layar/*.png (3x, tajam di render 4K) dan layar.json:
// kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman mulai di y 85).
// Semua layar = replika HTML dengan data contoh (replika.mjs); bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs).
// CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-minta-kursi/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya dibuat.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { KOTAK_REPLIKA, REPLIKA } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "nk-domain-sendiri", "layar");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const favCf = (cx, cy) => `<path transform="translate(${cx - 12} ${cy + 6})" d="M0 0 a8 8 0 0 1 3 -14 a10 10 0 0 1 19 3 a6 6 0 0 1 2 11 z" fill="#f38020"/>`; // = anim/scenes/02-scalev.mjs favCf
const favUnd = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="8" fill="#8a6a45"/>`;
const TAB = { und: { title: "Rani & Dimas", fav: favUnd }, reg: { title: "Penyedia domain" }, cf: { title: "Cloudflare", fav: favCf }, cfz: { title: "namabrand.com | Cloudflare", fav: favCf },
  sv: { title: "Scalev", fav: favScalev } };
const aktif = (t) => ({ ...t, active: true });
const REG = "penyedia-domain › namabrand.com";
const BILAH = {
  lama: { tabs: [aktif(TAB.und)], url: "tokomu.myscalev.com/rani-dimas" },
  baru: { tabs: [aktif(TAB.und)], url: "undangan.namabrand.com/rani-dimas" },
  reg: { tabs: [aktif(TAB.reg)], url: REG },
  "cf-daftar": { tabs: [TAB.reg, aktif(TAB.cf)], url: "dash.cloudflare.com/sign-up" },
  "cf-ns": { tabs: [TAB.reg, aktif(TAB.cfz)], url: "dash.cloudflare.com" },
  "reg-ns": { tabs: [aktif(TAB.reg), TAB.cfz], url: REG + " › nameserver" },
  sv: { tabs: [TAB.reg, TAB.cfz, aktif(TAB.sv)], url: "app.scalev.com/dashboard" },
  "sv-set": { tabs: [TAB.reg, TAB.cfz, aktif(TAB.sv)], url: "app.scalev.com/settings" },
  "cf-dns": { tabs: [TAB.reg, aktif(TAB.cfz), TAB.sv], url: "dash.cloudflare.com" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: replika dan gambar panduan ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const anim = /^\/anim\/(.+)$/.exec(url.pathname), rep = /^\/replika\/(.+)$/.exec(url.pathname);
  if ((anim && ANIM[anim[1]]) || (rep && REPLIKA[rep[1]])) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(anim ? svgDoc(ANIM[anim[1]][0]) : REPLIKA[rep[1]]);
    return;
  }
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port;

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
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++seq;
  pending.set(i, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); } });
const js = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  throw new Error(`tidak muncul: ${what}`);
};
await send("Page.enable");
await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
const ukuran = (h) => send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });

// Kotak elemen halaman (pemilih CSS), px CSS jendela: isi halaman mulai di y CHROME_TOP.
const KOTAK = `(spec) => {
  const out = {};
  for (const [key, css] of Object.entries(spec)) {
    const el = document.querySelector(css);
    if (!el) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    out[key] = [b.left, b.top + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
// Kotak di gambar panduan: tulisan yang isinya persis sama.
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
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const ready = Promise.all([document.fonts.ready, ...[...document.images].filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); }))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, layar: {} };
async function foto(name, clip, kotak) {
  await settle();
  await sleep(250);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  manifest.layar[name] = { kotak };
  console.log("layar", name, Object.keys(kotak).join(" "));
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
try {
  // 1. Bilah atas Chrome (gambar panduan, jendela 1280 x 800, 85 baris atas).
  await ukuran(JENDELA.h);
  for (const [nama, [, spec]] of Object.entries(ANIM)) {
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/anim/${nama}` });
    await until(`document.readyState === "complete" && !!document.querySelector("svg")`, nama);
    await foto(nama, { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP }, await js(`(${KOTAK_SVG})(${JSON.stringify(spec)})`));
  }
  // 2. Replika, isi jendela 1280 x 715.
  await ukuran(VIEW);
  for (const nama of Object.keys(REPLIKA)) {
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/replika/${nama}` });
    await until(`document.readyState === "complete"`, nama);
    await foto(nama, { x: 0, y: 0, width: JENDELA.w, height: VIEW }, await js(`(${KOTAK})(${JSON.stringify(KOTAK_REPLIKA[nama])})`));
  }
  fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
  console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
} finally {
  ws.close(); chrome.kill(); server.close();
  fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
}
