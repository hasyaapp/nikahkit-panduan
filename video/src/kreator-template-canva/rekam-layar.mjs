// node src/kreator-template-canva/rekam-layar.mjs  →  public/kreator-template-canva/layar/*.png (3x, tajam di render 4K) dan
// layar.json: kotak elemen per layar dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi halaman mulai di y 85).
// Prosesnya di Canva dan WhatsApp, jadi semua layar = replika HTML dengan data contoh (replika.mjs); bilah atas Chrome = gambar
// panduan (panduan/anim/ui/kit.mjs). CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome disalin dari kreator-minta-kursi/rekam-layar.mjs (hanya bagian replika); pindahkan ke alat/ bila
// video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP } from "../../../anim/ui/kit.mjs";
import { KOTAK_REPLIKA, REPLIKA } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(here, "..", "..", "public", "kreator-template-canva", "layar");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Bilah atas Chrome per urutan tab ----
const favCanva = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="8" fill="#7d2ae8"/><text x="${cx}" y="${cy + 4}" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">C</text>`;
const favWa = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="8" fill="#25d366"/><circle cx="${cx}" cy="${cy}" r="4" fill="none" stroke="#fff" stroke-width="1.6"/>`;
const TAB = { beranda: { title: "Beranda - Canva", fav: favCanva }, desain: { title: "Melati Senja dari Rina WO - Situs Web", fav: favCanva }, wa: { title: "WhatsApp", fav: favWa } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  beranda: { tabs: [aktif(TAB.beranda)], url: "canva.com" },
  desain: { tabs: [aktif(TAB.desain)], url: "canva.com/design/DAGm3l4T1Sa/edit" },
  wa: { tabs: [TAB.desain, aktif(TAB.wa)], url: "web.whatsapp.com" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, jendela(0, 0, JENDELA.w, JENDELA.h, o)]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  const anim = /^\/anim\/(.+)$/.exec(url.pathname), rep = /^\/replika\/(.+)$/.exec(url.pathname);
  if ((anim && ANIM[anim[1]]) || (rep && REPLIKA[rep[1]])) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(anim ? svgDoc(ANIM[anim[1]]) : REPLIKA[rep[1]]);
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
const ukuran = (h) => send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });

// Kotak elemen (pemilih CSS) dalam px CSS jendela: isi halaman mulai di y CHROME_TOP. Pemilih yang tidak ketemu = galat.
const KOTAK = `(spec) => {
  const out = {};
  for (const [key, css] of Object.entries(spec)) {
    const el = document.querySelector(css);
    if (!el) throw new Error("tidak ada " + css);
    const b = el.getBoundingClientRect();
    out[key] = [b.left, b.top + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
const settle = () => js(`(async () => {
  await Promise.race([Promise.all([document.fonts.ready, ...[...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; }))]), new Promise((r) => setTimeout(r, 4000))]);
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

await ukuran(JENDELA.h);
for (const nama of Object.keys(ANIM)) {
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/anim/${nama}` });
  await until(`document.readyState === "complete" && !!document.querySelector("svg")`, nama);
  await foto(nama, { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP }, {});
}
await ukuran(VIEW);
for (const nama of Object.keys(REPLIKA)) {
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/replika/${nama}` });
  await until(`document.readyState === "complete"`, nama);
  await foto(nama, { x: 0, y: 0, width: JENDELA.w, height: VIEW }, await js(`(${KOTAK})(${JSON.stringify(KOTAK_REPLIKA[nama])})`));
}

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log(`selesai: ${Object.keys(manifest.layar).length} layar`);
