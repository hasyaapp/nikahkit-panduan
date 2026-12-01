// node src/nk-produk-harga/rekam-layar.mjs  →  public/nk-produk-harga/layar/*.png (3x, tajam di render 4K) dan layar.json:
// kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman mulai di y 85).
// Semua layar = replika HTML dengan data contoh (replika.mjs); bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs).
// Kotak diukur dari setiap elemen ber-id di replika. CHROME=<path> untuk browser lain (bawaan: Brave).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari nk-domain-sendiri/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya dibuat.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { DOMAIN, REPLIKA, SLUG } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "nk-produk-harga", "layar");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Bilah atas Chrome (gambar panduan): tab Scalev dan tab halaman produk toko ----
const favToko = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="7.5" fill="#fff" stroke="#374151" stroke-width="1.6"/><text x="${cx}" y="${cy + 3.5}" font-size="9" font-weight="700" fill="#374151" text-anchor="middle">R</text>`;
const SV = { title: "Scalev", fav: favScalev }, TK = { title: "Undangan Digital", fav: favToko };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  toko: { tabs: [SV, aktif(TK)], url: `${DOMAIN}/p/${SLUG}` },
  "toko-co": { tabs: [SV, aktif({ ...TK, title: "Checkout" })], url: `${DOMAIN}/s/checkout` },
  "sv-pm": { tabs: [aktif(SV), TK], url: "app.scalev.com/setting/payment-method" },
  "sv-bisnis": { tabs: [aktif(SV), TK], url: "app.scalev.com/setting/business" },
  "sv-verif": { tabs: [aktif(SV), TK], url: "app.scalev.com/setting/business/verification" },
  "sv-prod": { tabs: [aktif(SV), TK], url: "app.scalev.com/products" },
  "sv-baru": { tabs: [aktif(SV), TK], url: "app.scalev.com/products/add" },
  "sv-det": { tabs: [aktif(SV), TK], url: "app.scalev.com/products/523456" },
  "sv-bundel": { tabs: [aktif(SV), TK], url: "app.scalev.com/bundles" },
  "sv-bundel-baru": { tabs: [aktif(SV), TK], url: "app.scalev.com/bundles/add" },
  "sv-toko": { tabs: [aktif(SV), TK], url: "app.scalev.com/store/104512" },
  "sv-studio": { tabs: [aktif(SV), TK], url: "app.scalev.com/store/104512/detail-page-builder" },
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

const CHROME = process.env.CHROME || "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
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

// Kotak setiap elemen ber-id yang tampak, px CSS jendela: isi halaman mulai di y CHROME_TOP.
const KOTAK = `(() => {
  const out = {};
  for (const el of document.querySelectorAll("[id]")) {
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height || b.bottom <= 0 || b.top >= innerHeight) continue;
    out[el.id] = [b.left, b.top + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
})()`;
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
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  manifest.layar[name] = { kotak };
  console.log("layar", name, Object.keys(kotak).length);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
try {
  // 1. Bilah atas Chrome (gambar panduan, jendela 1280 x 800, 85 baris atas).
  await ukuran(JENDELA.h);
  for (const [nama, [, spec]] of Object.entries(ANIM)) {
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/anim/${nama}` });
    await until(`document.readyState === "complete" && !!document.querySelector("svg")`, nama);
    await settle(); await sleep(250);
    await foto(nama, { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP }, await js(`(${KOTAK_SVG})(${JSON.stringify(spec)})`));
  }
  // 2. Replika, isi jendela 1280 x 715.
  await ukuran(VIEW);
  for (const nama of Object.keys(REPLIKA)) {
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/replika/${nama}` });
    await until(`document.readyState === "complete"`, nama);
    await settle(); await sleep(250);
    await foto(nama, { x: 0, y: 0, width: JENDELA.w, height: VIEW }, await js(KOTAK));
  }
  fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
  console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
} finally {
  ws.close(); chrome.kill(); server.close();
  fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
}
