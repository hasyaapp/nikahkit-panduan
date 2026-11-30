// Alat tangkap layar bersama video Terima undangan dan Bergabung (rekam-layar.mjs masing-masing): Chrome tanpa jendela
// 1280 x 800 (bilah tab + alat 85 = CHROME_TOP, isi 1280 x 715), tangkapan 3x, server lokal untuk gambar bilah Chrome
// (panduan/anim/ui/kit.mjs chrome()) dan replika HTML, ditambah rute tambahan (papan Kursi Kreator dengan API tiruan).
// Hasil: public/<video>/layar/*.png dan src/<video>/layar.json (kotak elemen per layar, px CSS jendela, y 0 = atas bilah).
// ponytail: penghubung Chrome disalin dari kreator-minta-kursi/rekam-layar.mjs; pindahkan ke alat/ bila seri lain ikut.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { chrome as jendela, CHROME_TOP } from "../../../anim/ui/kit.mjs";

export const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// Kotak elemen halaman ("pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja), px CSS jendela.
const KOTAK = `(spec) => {
  const out = {};
  for (const [key, raw] of Object.entries(spec)) {
    const isi = raw.startsWith("isi:"), [css, text] = (isi ? raw.slice(4) : raw).split("|");
    const el = [...document.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) throw new Error("kotak tidak ketemu: " + key + " = " + raw);
    const r = document.createRange();
    r.selectNodeContents(el);
    const b = isi ? r.getBoundingClientRect() : el.getBoundingClientRect();
    out[key] = [b.left, b.top + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
// Alamat di bilah Chrome: tulisan yang isinya persis sama.
const KOTAK_SVG = `(url) => { const t = [...document.querySelectorAll("text")].find((n) => n.textContent.trim() === url), b = t.getBoundingClientRect();
  return { url: [b.left, b.top, b.width, b.height].map((v) => Math.round(v * 10) / 10) }; }`;

// bilah: { nama: opsi chrome() }, replika: { nama: html }, rute(pathname) = { html } | { json } | null untuk tambahan.
export async function rekam({ out, manifestPath, bilah, replika, kotak, rute = () => null, lanjut }) {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://x"), m = /^\/(anim|replika)\/(.+)$/.exec(url.pathname);
    const r = m ? { html: m[1] === "anim" ? svgDoc(jendela(0, 0, JENDELA.w, JENDELA.h, bilah[m[2]])) : replika[m[2]] } : rute(url, server.address().port);
    if (!r || (r.html === undefined && r.json === undefined)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, r.json ? { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } : { "Content-Type": "text/html; charset=utf-8" });
    res.end(r.json ? JSON.stringify(r.json) : r.html);
    req.resume();
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const PORT = server.address().port;

  const PW = path.join(os.homedir(), "Library/Caches/ms-playwright");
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
  await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
  await send("Emulation.setLocaleOverride", { locale: "id-ID" });
  await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
  const ukuran = (h) => send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });
  // Huruf dan gambar yang terlihat sudah termuat, animasi UI selesai, lalu dua bingkai; paling lama 4 detik.
  const settle = () => js(`(async () => {
    const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
    const ready = Promise.all([document.fonts.ready, ...[...document.images].filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
      ...document.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
    await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return true;
  })()`);
  const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, layar: {} };
  const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
  async function foto(name, clip, k) {
    await settle();
    await sleep(250);
    const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 }, captureBeyondViewport: false });
    fs.writeFileSync(path.join(out, name + ".png"), Buffer.from(r.data, "base64"));
    manifest.layar[name] = { kotak: k };
    console.log("layar", name, Object.keys(k).join(" "));
  }
  const kotakDari = (spec) => js(`(${KOTAK})(${JSON.stringify(spec)})`);

  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  // 1. Bilah atas Chrome.
  await ukuran(JENDELA.h);
  for (const [nama, o] of Object.entries(bilah)) {
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/anim/${nama}` });
    await until(`document.readyState === "complete" && !!document.querySelector("svg")`, nama);
    await foto("bilah-" + nama, { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP }, await js(`(${KOTAK_SVG})(${JSON.stringify(o.url)})`));
  }
  // 2. Replika, isi jendela 1280 x 715.
  await ukuran(VIEW);
  for (const nama of Object.keys(replika)) {
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/replika/${nama}` });
    await until(`document.readyState === "complete"`, nama);
    await foto(nama, ISI, await kotakDari(kotak[nama] ?? {}));
  }
  // 3. Tambahan (papan asli).
  if (lanjut) await lanjut({ send, js, until, foto, kotakDari, settle, sleep, PORT, ISI });

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + "\n");
  ws.close(); chrome.kill(); server.close();
  fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
  console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${out}`);
}
