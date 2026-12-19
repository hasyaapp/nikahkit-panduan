// node src/nk-bagikan-undangan/rekam-layar.mjs [bagikan-undangan|pasang-dashboard|pin-dashboard|serahkan-ke-pasangan ...]
//   →  public/nk-<video>/layar/*.png (3x, tajam di render 4K) dan src/nk-<video>/layar.json. Tanpa argumen: keempat video.
// Jendela Chrome 1280 x 800: kotak elemen dalam px CSS jendela (y 0 = atas bilah tab, isi halaman mulai di y 85). Layar HP
// (Dashboard pasangan): isi peramban HP 390 x 724, kotak dalam px CSS isi itu.
// Yang asli: panel NikahKit di editor Scalev tiruan (replika.mjs), halaman Dashboard pasangan yang dipasangnya
// (nikahkit/dist/marketing/dashboard.html, juga di tab baru dan di HP), jendela PIN (nikahkit/dist/pin.html, chrome.runtime
// tiruan), undangan demo Rani & Dimas (template Garden Stroll dari R2, juga sebagai tab tamu dengan ?to=). Jaringan keluar
// dijawab tiruan lewat CDP Fetch: worker Nikahin (tanpa menyentuh produksi), musik YouTube dimatikan. Dasbor Scalev dan
// WhatsApp Web = replika (replika.mjs). Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Data contoh member
// Rina WO (bisnis Scalev sendiri, tokomu.myscalev.com). Jam beku 3 Des 2026 19.42 WIB. CHROME=<path> untuk browser lain
// (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-terbitkan/rekam-layar.mjs; pindahkan ke alat/ saat
// video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { favWa } from "../../../anim/ui/whatsapp.mjs";
import { DASH, DASH_ID, jawabPin, LINK, PIN, scalevLp, studio, tiruanEkstensi, W, waWeb } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const REPO = path.join(here, "..", "..", "..", "..");
const PUBLIC = path.join(here, "..", "..", "public");
const DIST = path.join(REPO, "nikahkit", "dist");
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const API = "https://api.nikahin.id"; // host API dashboard dan ekstensi sejak 17 Des; tanpa ini panggilannya sampai ke produksi
const DEMO = "https://assets.nikahin.workers.dev/brand-assets/templates/garden-stroll/demo.html";
const SEKARANG = Date.parse("2026-12-03T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const HP = { w: 390, h: 724 };
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const UA_HP = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const VIDEO = PILIH.length ? PILIH : ["bagikan-undangan", "pasang-dashboard", "pin-dashboard", "serahkan-ke-pasangan"];

// ---- Undangan demo Rani & Dimas sebagai halaman member: ID undangan contoh, ucapan dan RSVP tersambung ke worker ----
const undangan = (await (await fetch(DEMO)).text()).split('"weddingId":"contoh"').join(`"weddingId":"${W}"`)
  .replace("<body data-nk-demo ", "<body ").replace('<div class="inv-wishes__app" ', `<div class="inv-wishes__app" data-inv-endpoint="${WORKER}" data-inv-wedding="${W}" `);
if (!undangan.includes(`"weddingId":"${W}"`) || !undangan.includes(`data-inv-wedding="${W}"`) || undangan.includes("data-nk-demo ")) throw new Error("undangan demo berubah bentuk");
const ucapanWorker = () => ({ ok: true, comments: [], pagination: { total: 0 }, stats: { hadir: 0, hadir_orang: 0, ragu: 0 } });

// ---- Dashboard pasangan (dist/marketing/dashboard.html): undangan baru, Ringkasan undangan serba 0 ----
const COUPLE = "Rani & Dimas";
const REKAP = { rsvp: [], comments: [], guest_views: [], checkins: [], event: { title: "Akad Nikah", start: "2027-02-14T08:00", tz: "+07:00" },
  summary: { total_orang: 0, hadir: 0, ragu: 0, tidak: 0, total: 0, checkin: 0, ucapan: 0, guests_opened: 0, views_total: 0 } };
function apiPanel(route, body) {
  if (route === "/sign-tokens") return { ok: true, weddingId: W, tokens: {}, ...(body.link ? { couple: COUPLE } : {}) };
  if (route === "/rekap") return { ok: true, ...REKAP };
  return { ok: true };
}

// ---- Bilah atas Chrome per urutan tab (gambar panduan) ----
const TAB = { lp: { title: "Landing Pages", fav: favScalev }, studio: { title: "Landing Page Studio", fav: favScalev }, wa: { title: "WhatsApp", fav: favWa },
  tamu: { title: "Undangan Pernikahan Rani & Dimas" }, kelola: { title: "Kelola undangan" } };
const aktif = (t) => ({ ...t, active: true });
const ED_URL = (id) => `app.scalev.com/pages/${id}/edit`;
const BILAH = {
  lp: { tabs: [aktif(TAB.lp)], url: "app.scalev.com/pages" },
  "lp-2": { tabs: [aktif(TAB.lp), TAB.studio], url: "app.scalev.com/pages" },
  studio: { tabs: [TAB.lp, aktif(TAB.studio)], url: ED_URL(W) },
  "studio-dash": { tabs: [TAB.lp, aktif(TAB.studio)], url: ED_URL(DASH_ID) },
  "studio-tamu": { tabs: [TAB.lp, aktif(TAB.studio), TAB.tamu], url: ED_URL(W) },
  tamu: { tabs: [TAB.lp, TAB.studio, aktif(TAB.tamu)], url: "tokomu.myscalev.com/rani-dimas?to=Budi+Santoso" },
  kelola: { tabs: [TAB.lp, TAB.studio, aktif(TAB.kelola)], url: `tokomu.myscalev.com/kelola?w=${W}&link=https%3A%2F%2Ftokomu.myscalev.com%2Frani-dimas#beranda` },
  wa: { tabs: [TAB.lp, TAB.studio, aktif(TAB.wa)], url: "web.whatsapp.com" },
};
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

const PAKET_TPL = JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"));
const THUMB = (id) => `${WORKER}/templates/thumb/${id}?v=1`;
const TPL_DAFTAR = JSON.stringify(PAKET_TPL.map((t) => ({ ...t.meta, allowed: true, thumb: THUMB(t.meta.id) })));
// ---- Server lokal ----
const WA_LAYAR = {};
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  const p = url.pathname, tahap = url.searchParams.get("tahap") || "";
  if (p === "/studio") return kirim("text/html; charset=utf-8", studio(url.searchParams.get("judul") || "Undangan Rani &amp; Dimas"));
  if (p === "/lp") return kirim("text/html; charset=utf-8", scalevLp({ dash: url.searchParams.has("dash"), dashPub: url.searchParams.get("dash") === "pub" }));
  // Placeholder Nomor WhatsApp Profil merek = nomor contoh 0812 0000 0001.
  if (p === "/nk-main.js") return kirim("text/javascript", fs.readFileSync(path.join(DIST, "nk-main.js"), "utf8").replaceAll("0812 3456 7890", "0812 0000 0001"));
  if (p === "/marketing/dashboard.html") return kirim("text/html; charset=utf-8", fs.readFileSync(path.join(DIST, "marketing", "dashboard.html")));
  if (p === "/tpl/daftar") return kirim("application/json", TPL_DAFTAR);
  const tpl = /^\/tpl\/([a-z0-9-]+)$/.exec(p), entri = tpl && PAKET_TPL.find((t) => t.meta.id === tpl[1]);
  if (entri) return kirim("application/json", JSON.stringify(entri));
  if (p === "/ext/pin.html") return kirim("text/html; charset=utf-8", tiruanEkstensi(fs.readFileSync(path.join(DIST, "pin.html"), "utf8"), jawabPin(tahap)));
  const ext = /^\/ext\/([a-z0-9/.-]+\.(js|css|svg|png))$/.exec(p);
  if (ext && !ext[1].includes("..")) return kirim({ js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png" }[ext[2]], fs.readFileSync(path.join(DIST, ext[1])));
  if (p === "/undangan") return kirim("text/html; charset=utf-8", undangan);
  if (p.startsWith("/wa/") && WA_LAYAR[p.slice(4)]) return kirim("text/html; charset=utf-8", WA_LAYAR[p.slice(4)]);
  // Halaman Dashboard pasangan yang terpasang (tokomu.myscalev.com/kelola), API worker ke tiruan lokal.
  if (p === "/kelola") return kirim("text/html; charset=utf-8", fs.readFileSync(path.join(DIST, "marketing", "dashboard.html"), "utf8").split(/https:\/\/(?:wedding-guestbook\.nikahin\.workers\.dev|api\.nikahin\.id)/).join(`http://127.0.0.1:${server.address().port}/api`));
  if (p.startsWith("/api/")) {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(apiPanel(p.slice(4), raw ? JSON.parse(raw) : {}))); });
    return;
  }
  const anim = /^\/anim\/(.+)$/.exec(p);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]][0]));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const LOKAL = `http://127.0.0.1:${server.address().port}`;

const PW = path.join(process.env.HOME, "Library/Caches/ms-playwright");
const newest = fs.existsSync(PW) ? fs.readdirSync(PW).filter((d) => /^chromium-\d+$/.test(d)).sort((a, b) => b.split("-")[1] - a.split("-")[1])[0] : null;
const CHROME = process.env.CHROME || path.join(PW, newest ?? "chromium-missing", "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing");
const prof = fs.mkdtempSync("/tmp/layar-prof-");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  "--disable-web-security", "--autoplay-policy=no-user-gesture-required", `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
const tutup = () => { try { chrome.kill(); } catch {} server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); };
process.on("uncaughtException", (e) => { console.error(e); tutup(); process.exit(1); });
process.on("unhandledRejection", (e) => { console.error(e); tutup(); process.exit(1); });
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
  const r = await send("Page.captureScreenshot", { format: "png" }).catch(() => null);
  if (r) fs.writeFileSync("/tmp/layar-gagal-nk.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} (lihat /tmp/layar-gagal-nk.png)`);
};

// Jaringan keluar: jawaban tiruan.
const b64 = (s) => Buffer.from(s).toString("base64");
const jawabJson = (requestId, data) => send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(JSON.stringify(data)),
  responseHeaders: [{ name: "Content-Type", value: "application/json" }, { name: "Access-Control-Allow-Origin", value: "*" }] });
handlers["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const u = new URL(request.url);
  try {
    if (u.hostname === "wedding-guestbook.nikahin.workers.dev" || u.origin === API) {
      const th = /^\/templates\/thumb\/([a-z0-9-]+)$/.exec(u.pathname), file = th && path.join(REPO, "nikahkit", "templates", th[1], "thumb.jpg");
      if (th) return await send("Fetch.fulfillRequest", { requestId, responseCode: fs.existsSync(file) ? 200 : 404, body: fs.existsSync(file) ? fs.readFileSync(file).toString("base64") : "",
        responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }] });
      if (request.method === "OPTIONS") return await send("Fetch.fulfillRequest", { requestId, responseCode: 204, responseHeaders: [{ name: "Access-Control-Allow-Origin", value: "*" },
        { name: "Access-Control-Allow-Headers", value: "*" }, { name: "Access-Control-Allow-Methods", value: "GET,POST,OPTIONS" }] });
      return await jawabJson(requestId, ucapanWorker());
    }
    if (/youtube(-nocookie)?\.com$/.test(u.hostname)) return await send("Fetch.fulfillRequest", { requestId, responseCode: 200, body: b64(""), responseHeaders: [{ name: "Content-Type", value: "text/javascript" }] });
    return await send("Fetch.continueRequest", { requestId });
  } catch (err) { console.warn("tiruan", request.url, err.message); }
};
await send("Fetch.enable", { patterns: [{ urlPattern: WORKER + "/*" }, { urlPattern: API + "/*" }, { urlPattern: "*://*.youtube.com/*" }, { urlPattern: "*://*.youtube-nocookie.com/*" }] });

await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${SEKARANG} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
// Tangkapan diam: animasi muncul undangan (nk-aos) dan slide sampul dimatikan lewat pilihan sistem "kurangi gerakan".
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const ukuran = async (h) => {
  await send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
};
const hp = async () => {
  await send("Emulation.setDeviceMetricsOverride", { width: HP.w, height: HP.h, deviceScaleFactor: DSF, mobile: true });
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await send("Emulation.setUserAgentOverride", { userAgent: UA_HP, platform: "Linux armv8l" });
};

// Kotak elemen: "pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja. Awalan dokumen: "nk " (shadow root
// panel NikahKit), "pv " (pratinjau editor), "pin " (jendela PIN). dy = tinggi bilah Chrome di atas isi (0 untuk layar HP).
const KOTAK = `(spec, dy0) => {
  const out = {}, host = document.getElementById("nk-panel-host");
  const frame = (sel) => { const f = document.querySelector(sel); return f && f.contentDocument ? [f.contentDocument, f.getBoundingClientRect()] : [null]; };
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    const pre = /^(nk|pv|pin) /.exec(raw);
    if (pre) {
      raw = raw.slice(pre[0].length);
      if (pre[1] === "nk") root = host && host.shadowRoot;
      else { const [d, b] = frame({ pv: "#pv", pin: "#nk-pin-frame iframe" }[pre[1]]); root = d; if (b) { dx = b.left; dy = b.top; } }
    }
    if (!root) continue;
    const isi = raw.startsWith("isi:"), [css, text] = (isi ? raw.slice(4) : raw).split("|");
    const el = [...root.querySelectorAll(css)].find((n) => (!text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)) && n.getClientRects().length);
    if (!el) continue;
    let b = el.getBoundingClientRect();
    if (isi) { const r = el.ownerDocument.createRange(); r.selectNodeContents(el); b = r.getBoundingClientRect(); }
    if (!b.width || !b.height) continue;
    out[key] = [b.left + dx, b.top + dy + dy0, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
// Huruf dan gambar yang terlihat (juga di iframe dan panel) sudah termuat, dokumen iframe selesai dimuat, animasi UI
// selesai, lalu dua bingkai; paling lama 8 detik.
const settle = () => js(`(async () => {
  const docs = [document, ...[...document.querySelectorAll("iframe")].map((f) => { try { return f.contentDocument; } catch { return null; } }).filter(Boolean)];
  const host = document.getElementById("nk-panel-host")?.shadowRoot;
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const imgs = docs.flatMap((d) => [...d.images]).concat(host ? [...host.querySelectorAll("img")] : []);
  const anims = docs.flatMap((d) => d.getAnimations());
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...imgs.filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...docs.filter((d) => d !== document && d.readyState !== "complete").map((d) => new Promise((r) => d.defaultView.addEventListener("load", r))),
    ...anims.filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 8000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

let manifest, OUT, VID;
const mulai = (video) => {
  VID = "nk-" + video;
  OUT = path.join(PUBLIC, VID, "layar");
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, hp: [HP.w, HP.h], sekarang: new Date(SEKARANG).toISOString(), layar: {} };
};
const simpan = () => fs.writeFileSync(path.join(SRC, VID, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
// Tangkapan isi jendela (atau isi HP bila `ponsel`), kotak dari spec.
async function foto(name, spec = {}, { ponsel = false, tunggu = 300 } = {}) {
  await settle();
  await sleep(tunggu);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${ponsel ? 0 : CHROME_TOP})`);
  const [sx, sy] = await js(`[scrollX, scrollY]`);
  const clip = ponsel ? { x: sx, y: sy, width: HP.w, height: HP.h } : { x: sx, y: sy, width: JENDELA.w, height: VIEW };
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 } });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...(ponsel ? { hp: true } : {}) };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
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
const buka = async (url, siap, what) => { await send("Page.navigate", { url: LOKAL + url }); await until(siap, what); };

// ---- Editor dengan panel NikahKit ----
const nk = (expr) => js(`(() => { const r = document.getElementById("nk-panel-host").shadowRoot; return (${expr}); })()`);
const cariNk = (sel) => `[...r.querySelectorAll(${JSON.stringify(sel.split("|")[0])})].find((n) => ${JSON.stringify(sel.split("|")[1] || "")} === "" || n.textContent.replace(/\\s+/g, " ").trim().includes(${JSON.stringify(sel.split("|")[1] || "")}))`;
const klikNk = (sel) => nk(`(() => { const el = ${cariNk(sel)}; if (!el) throw new Error("tidak ada: ${sel}"); el.click(); return true; })()`);
const adaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!${cariNk(sel)}; })()`, sel, ms);
const tanpaNk = (sel, ms) => until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !${cariNk(sel)}; })()`, "hilang " + sel, ms);
const INFO_RANI = { publicUrl: LINK, slug: "rani-dimas", id: W, isNew: false };
const INFO_DASH = { publicUrl: DASH, slug: "kelola", id: DASH_ID, isNew: false };
// Undangan Rani & Dimas: halaman buatan NikahKit langsung membuka panel saat editor dimuat (nikahkit/src/main.jsx mount).
async function bukaStudio(cfg = {}) {
  await buka("/studio", `!!window.__NK__ && document.fonts.status === "loaded"`, "studio");
  await js(`window.boot(${JSON.stringify({ doc: undangan, info: INFO_RANI, dash: DASH, dirty: false, ...cfg })})`);
  await until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return document.documentElement.dataset.nkPanel === "open" && !!r && !!r.querySelector(".nk-rail__foot"); })()`, "panel");
  await until(`(() => { const d = document.getElementById("pv").contentDocument, i = d && d.querySelector(".inv-cover__img img"); return !!i && i.complete && i.naturalWidth > 0; })()`, "pratinjau", 40000);
  await sleep(2500);
}
const ED = { simpan: "#simpan", terbitkan: "#terbitkan", foot: "nk .nk-rail__foot", bagikan: "nk .nk-rail__tool[title=Bagikan]", pv: "#pv", tab: "#nk-tab-button" };
const BAGIKAN = { dialog: "nk .nk-dialog", nama: "nk #nk-share-guest", url: "nk .nk-share-url", lihat: "nk .nk-dialog a|Lihat sebagai tamu",
  salin: "nk .nk-dialog button|Salin tautan tamu", umum: "nk .nk-dialog button|Salin tautan umum" };
const bukaBagikan = async () => { await klikNk(".nk-rail__tool[title=Bagikan]"); await adaNk(".nk-dialog .nk-share-url"); };
const tutupBagikan = async () => { await klikNk(".nk-dialog .nk-panel__head button"); await tanpaNk(".nk-dialog .nk-share-url"); };
// Badan dialog Bagikan digulir sampai judul bagian `h3` di atas.
const gulirBagikan = (h3) => nk(`(() => { const b = r.querySelector(".nk-dialog .nk-panel__body"); const h = [...b.querySelectorAll("h3")].find((x) => x.textContent.includes(${JSON.stringify(h3)})); b.scrollTop = h.offsetTop - b.offsetTop - 12; return true; })()`);
const PENGANTIN = { pengantin: "nk .nk-dialog h3|Untuk pengantin", pinjudul: "nk .nk-dialog h3|PIN dashboard", kelola: "nk .nk-dialog button|Kelola PIN dashboard",
  pinhint: "nk .nk-dialog p|PIN hanya tampil" };
const ADA_DASH = { kirim: "nk .nk-dialog a|Kirim undangan", dashboard: "nk .nk-dialog a|Buka Dashboard", masuk: "nk .nk-dialog p|Masuk dengan PIN dashboard" };
// Kolom Nama tamu: isi diganti lewat ketikan (Input.insertText), seperti mengetik.
const fokusNama = (isi) => nk(`(() => { const el = r.querySelector("#nk-share-guest"); el.focus(); el.value = ${JSON.stringify(isi)}; el.dispatchEvent(new Event("input", { bubbles: true })); return true; })()`);
// Jendela PIN (pin-frame.js): tinggi kartu mengikuti isi, seperti pesan "height" dari pin.js (yang dikirim ke app.scalev.com).
const pinDoc = `document.querySelector("#nk-pin-frame iframe").contentDocument`;
const pinSiap = async (cek) => {
  await until(`(() => { const d = ${pinDoc}; return d && d.readyState === "complete" && ${cek}; })()`, "jendela PIN");
  await js(`(() => { const f = document.querySelector("#nk-pin-frame iframe"); f.parentElement.style.transition = "none"; f.parentElement.style.height = Math.ceil(f.contentDocument.body.offsetHeight) + "px"; return true; })()`);
};
const PINK = { kartu: "#nk-pin-frame > div", id: "pin #slugline", email: "pin #email", paket: "pin #license", pin: "pin #pincard", status: "pin #state", biz: "pin #biz",
  bizkartu: "pin .card|Bisnis yang dihubungkan", tutup: "#nk-pin-frame button[aria-label=Tutup]" };
const tutupPin = () => js(`document.querySelector("#nk-pin-frame button[aria-label=Tutup]").click(); true`);
async function bukaPin(cek) { await klikNk(".nk-dialog button|Kelola PIN dashboard"); await pinSiap(cek); }

// WhatsApp Web: pilih chat pengantin, pesan terisi, kirim.
async function whatsapp(pesan) {
  WA_LAYAR.awal = waWeb({});
  WA_LAYAR.draf = waWeb({ buka: "rani", draf: pesan });
  WA_LAYAR.terkirim = waWeb({ buka: "rani", gelembung: [{ teks: pesan, jam: "19.46" }] });
  await buka("/wa/awal", `document.readyState === "complete"`, "WhatsApp");
  await foto("wa-awal", { chat: "#chat-rani", daftar: ".daftar" });
  await buka("/wa/draf", `document.readyState === "complete"`, "WhatsApp draf");
  await foto("wa-draf", { input: "#input", kirim: "#kirim", chat: "#chat-rani" });
  await buka("/wa/terkirim", `document.readyState === "complete"`, "WhatsApp terkirim");
  await foto("wa-terkirim", { gelembung: "#gelembung", pin: "#gelembung code" });
}
// Klik ikon WhatsApp di jendela PIN: pesan serah terima asli (pin.js handover) dari alamat window.open.
async function klikWa(nama) {
  await js(`${pinDoc}.getElementById("handover").click()`);
  await pinSiap(`/WhatsApp dibuka/.test(d.getElementById("msg").textContent)`);
  manifest.pesan = new URL(await js(`document.querySelector("#nk-pin-frame iframe").contentWindow.__dibuka`)).searchParams.get("text");
  await foto(nama, { ...PINK, angka: "pin #pin", wa: "pin #handover", salin: "pin #copy", pesan: "pin #msg" });
}

// ---- HP: Dashboard pasangan dari tautan kedua, PIN, Masuk, Beranda ----
async function dashboardHp() {
  await hp();
  await buka(`/kelola?w=${W}&link=${encodeURIComponent(LINK)}`, `!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang PIN");
  const GERBANG = { pin: "#pinInput", masuk: "#gateSubmit", kartu: "#gate .card" };
  await foto("gerbang", GERBANG, { ponsel: true });
  await js(`document.getElementById("pinInput").focus()`);
  for (let i = 1; i <= 6; i++) {
    await send("Input.insertText", { text: PIN[i - 1] });
    await foto("gerbang-pin-" + i, GERBANG, { ponsel: true, tunggu: 100 });
  }
  await js(`document.getElementById("gateSubmit").click()`);
  await until(`document.getElementById("gate").hidden && document.getElementById("loading").hidden`, "Beranda");
  await sleep(2000);
  await foto("beranda", { kirim: ".tab[data-tab=kirim]", tamu: ".tab[data-tab=tamu]", ucapan: ".tab[data-tab=ucapan]", hariH: ".tab[data-tab=hari-h]" }, { ponsel: true });
  await ukuran(VIEW);
}

try {
  for (const v of VIDEO) {
    mulai(v);
    if (v === "bagikan-undangan") {
      await bilah("studio", "studio-tamu", "tamu");
      await bukaStudio({ dirty: true });
      await foto("editor", ED);
      await bukaBagikan();
      await foto("bagikan-belum", { ...ED, ...BAGIKAN, kuning: "nk .nk-dialog .nk-note--warn" });
      // Simpan & Terbitkan di editor Scalev (Simpan saja hanya draf): tombol berputar, lalu tayang; Bagikan dibuka ulang
      // tanpa tulisan kuning.
      await js(`window.proses(true, "terbitkan")`);
      await foto("bagikan-menyimpan", { ...ED, ...BAGIKAN });
      await js(`window.proses(false, "terbitkan"); window.atur({ dirty: false })`);
      await tutupBagikan();
      await bukaBagikan();
      await foto("bagikan", { ...ED, ...BAGIKAN });
      // Nama tamu: kosongkan, lalu ketik Budi Santoso.
      await fokusNama("");
      await foto("nama-0", BAGIKAN, { tunggu: 100 });
      const KETIK = ["Bu", "Budi", "Budi San", "Budi Santoso"];
      let sudah = "";
      for (const [i, s] of KETIK.entries()) {
        await send("Input.insertText", { text: s.slice(sudah.length) });
        sudah = s;
        await foto("nama-" + (i + 1), BAGIKAN, { tunggu: 100 });
      }
      manifest.tautanTamu = await nk(`r.querySelector(".nk-share-url").textContent`);
      // Tab tamu: undangan terbit dengan ?to=Budi+Santoso.
      await buka("/undangan?to=Budi+Santoso", `document.readyState === "complete" && !!document.querySelector(".inv-cover__open")`, "undangan tamu");
      await sleep(1500);
      await foto("tamu", { tamu: ".inv-cover__guest", nama: ".inv-cover__names", buka: ".inv-cover__open" }, { tunggu: 800 });
      // Kembali ke editor: Bagikan masih terbuka dengan nama Budi Santoso.
      await bukaStudio();
      await bukaBagikan();
      await fokusNama("Budi Santoso");
      await nk(`r.querySelector("#nk-share-guest").blur()`);
      await foto("kembali", { ...ED, ...BAGIKAN });
      await klikNk(".nk-dialog button|Salin tautan tamu");
      await adaNk(".nk-dialog p.nk-hint|Tersalin.");
      await foto("tersalin-tamu", { ...BAGIKAN, tersalin: "nk .nk-dialog p.nk-hint|Tersalin." }, { tunggu: 100 });
      await tanpaNk(".nk-dialog p.nk-hint|Tersalin.", 6000);
      await klikNk(".nk-dialog button|Salin tautan umum");
      await adaNk(".nk-dialog p.nk-hint|Tersalin.");
      await foto("tersalin-umum", { ...BAGIKAN, tersalin: "nk .nk-dialog p.nk-hint|Tersalin." }, { tunggu: 100 });
      await tanpaNk(".nk-dialog p.nk-hint|Tersalin.", 6000);
      await gulirBagikan("Undangan khusus");
      await foto("pengantin", { ...ED, ...PENGANTIN, ...ADA_DASH, khusus: "nk .nk-dialog h3|Undangan khusus", sakelar: "nk .nk-dialog .nk-switch" });
      // Belum ada Dashboard pasangan: tulisan kuning di Untuk pengantin.
      await bukaStudio({ dash: "" });
      await bukaBagikan();
      await gulirBagikan("Undangan khusus");
      await foto("pengantin-belum", { ...PENGANTIN, khusus: "nk .nk-dialog h3|Undangan khusus", pasang: "nk .nk-dialog .nk-note--warn|Pasang Dashboard pasangan dulu" });
    }

    if (v === "pasang-dashboard") {
      await bilah("studio", "lp", "studio-dash", "lp-2", "kelola");
      // Sebelum dipasang: Bagikan undangan menulis Pasang Dashboard pasangan dulu.
      await bukaStudio({ dash: "" });
      await bukaBagikan();
      await gulirBagikan("Untuk pengantin");
      await foto("belum", { ...ED, ...PENGANTIN, pasang: "nk .nk-dialog .nk-note--warn|Pasang Dashboard pasangan dulu" });
      // Landing Pages: halaman baru Dashboard Rina WO (draft) sudah dibuat.
      await buka("/lp?dash", `document.fonts.status === "loaded"`, "Landing Pages");
      await foto("lp", { buat: "#buat", baris: "#baris-dash", nama: "#nama-dash", slug: "#slug-dash", rani: "#baris-rani" });
      // Editor halaman kosong: tab NikahKit, Template, Marketing, kartu, dialog, Pasang.
      await buka("/studio?judul=Dashboard%20Rina%20WO", `!!window.__NK__ && document.fonts.status === "loaded"`, "studio kosong");
      await js(`window.boot(${JSON.stringify({ info: INFO_DASH, dash: "" })})`);
      await until(`!!document.getElementById("nk-tab-button")`, "tab NikahKit");
      await sleep(800);
      await foto("kode", { tab: "#nk-tab-button", judul: "#judul", simpan: "#simpan", terbitkan: "#terbitkan" });
      await js(`document.getElementById("nk-tab-button").click()`);
      await until(`(() => { const r = document.getElementById("nk-panel-host")?.shadowRoot; return !!r && !!r.querySelector("#nk-tab-template") && !!r.querySelector(".nk-seg"); })()`, "panel Template");
      const PANEL = { panel: "nk .nk-panel", template: "nk #nk-tab-template", marketing: "nk .nk-seg button[aria-label='Marketing']", pv: "#pv", simpan: "#simpan", terbitkan: "#terbitkan" };
      await foto("template", PANEL, { tunggu: 1200 });
      await klikNk(".nk-seg button[aria-label='Marketing']");
      await adaNk(".nk-card|Dashboard pasangan");
      const MK = { ...PANEL, profil: "nk details.nk-box", kartu: "nk .nk-card|Dashboard pasangan", kartu4: "nk .nk-cards" };
      await foto("marketing", MK, { tunggu: 1000 });
      // Kartu ada di bawah kotak Profil merek: isi panel digulir sampai keempat kartu terlihat.
      const keKartu = () => nk(`(() => { const b = r.querySelector(".nk-panel__body"), c = r.querySelector(".nk-cards"); b.scrollTop += c.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom + 16; return true; })()`);
      await keKartu();
      await foto("kartu", MK, { tunggu: 600 });
      await klikNk(".nk-card|Dashboard pasangan");
      await until(`!!document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-confirm[open]")`, "dialog Pasang");
      await foto("dialog", { ...MK, dialog: "nk .nk-confirm", tanya: "nk .nk-confirm__title", hint: "nk .nk-confirm .nk-hint", pasang: "nk .nk-confirm button|Pasang", batal: "nk .nk-confirm button|Batal" });
      await klikNk(".nk-confirm button|Pasang");
      await until(`window.__doc().includes('content="dashboard"')`, "Dashboard terpasang");
      await adaNk(".nk-toast");
      await sleep(2500);
      await keKartu();
      await foto("dipasang", { ...PANEL, toast: "nk .nk-toast", urungkan: "nk .nk-toast button|Urungkan", kartu: "nk .nk-card|Dashboard pasangan" }, { tunggu: 600 });
      await js(`(window.__app.store.toast.value = null, true)`);
      await tanpaNk(".nk-toast");
      await keKartu();
      await foto("dipakai", { ...PANEL, kartu: "nk .nk-card|Dashboard pasangan", dipakai: "nk .nk-card .nk-badge--ok" });
      await js(`window.proses(true)`);
      await foto("proses", PANEL);
      await js(`window.proses(false); window.atur({ dirty: false, dash: ${JSON.stringify(DASH)} })`);
      await foto("terbit", PANEL);
      // Cek di undangan: Landing Pages, Undangan Rani & Dimas, Bagikan, Untuk pengantin, Buka Dashboard.
      await buka("/lp?dash=pub", `document.fonts.status === "loaded"`, "Landing Pages");
      await foto("lp-2", { baris: "#baris-rani", nama: "#nama-rani", dash: "#baris-dash" });
      await bukaStudio();
      await foto("editor", ED);
      await bukaBagikan();
      await gulirBagikan("Untuk pengantin");
      await foto("pengantin", { ...ED, ...PENGANTIN, ...ADA_DASH });
      await buka(`/kelola?w=${W}&link=${encodeURIComponent(LINK)}#beranda`, `!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "Kelola undangan");
      await foto("kelola", { pin: "#pinInput", masuk: "#gateSubmit", kartu: "#gate .card" }, { tunggu: 800 });
    }

    if (v === "pin-dashboard") {
      await bilah("studio", "wa");
      await bukaStudio();
      await foto("editor", ED);
      await bukaBagikan();
      await foto("bagikan", { ...ED, ...BAGIKAN });
      await gulirBagikan("PIN dashboard");
      await foto("bagikan-pin", { ...ED, ...PENGANTIN });
      await bukaPin(`!d.getElementById("create").hidden && /Rina WO/.test(d.getElementById("biz").textContent) && /Tahunan/.test(d.getElementById("license").textContent)`);
      await foto("pin-belum", { ...PINK, buat: "pin #create" });
      await js(`${pinDoc}.getElementById("create").click()`);
      await pinSiap(`!d.getElementById("pin").hidden`);
      await foto("pin-dibuat", { ...PINK, angka: "pin #pin", wa: "pin #handover", salin: "pin #copy", pesan: "pin #msg" });
      await klikWa("pin-wa");
      await js(`${pinDoc}.getElementById("copy").click()`);
      await pinSiap(`/PIN tersalin/.test(d.getElementById("msg").textContent)`);
      await foto("pin-salin", { ...PINK, angka: "pin #pin", salin: "pin #copy", pesan: "pin #msg" });
      // Sudah punya PIN (dibuka lagi): Lihat PIN, Buat PIN baru.
      await js(`window.atur({ pin: "aktif" })`);
      await tutupPin();
      await bukaPin(`!d.getElementById("reveal").hidden`);
      await foto("pin-aktif", { ...PINK, lihat: "pin #reveal", baru: "pin #regen" });
      await js(`${pinDoc}.getElementById("reveal").click()`);
      await pinSiap(`!d.getElementById("pin").hidden`);
      await foto("pin-lihat", { ...PINK, angka: "pin #pin", wa: "pin #handover", baru: "pin #regen", pesan: "pin #msg" });
      await whatsapp(manifest.pesan);
    }

    if (v === "serahkan-ke-pasangan") {
      await bilah("studio", "wa");
      await bukaStudio();
      await foto("editor", ED);
      await bukaBagikan();
      await gulirBagikan("Untuk pengantin");
      await foto("bagikan-pin", { ...ED, ...PENGANTIN, ...ADA_DASH });
      await js(`window.atur({ pin: "aktif" })`);
      await bukaPin(`!d.getElementById("reveal").hidden`);
      await foto("pin-aktif", { ...PINK, lihat: "pin #reveal", baru: "pin #regen" });
      await js(`${pinDoc}.getElementById("reveal").click()`);
      await pinSiap(`!d.getElementById("pin").hidden`);
      await foto("pin-lihat", { ...PINK, angka: "pin #pin", wa: "pin #handover", pesan: "pin #msg" });
      await klikWa("pin-wa");
      // Belum punya PIN (untuk kalimat "Masih tertulis ..."): jendela dibuka ulang tanpa PIN.
      await js(`window.atur({ pin: "" })`);
      await tutupPin();
      await bukaPin(`!d.getElementById("create").hidden`);
      await foto("pin-belum", { ...PINK, buat: "pin #create" });
      await whatsapp(manifest.pesan);
      await dashboardHp();
    }
    simpan();
    console.log(`selesai ${VID}: ${Object.keys(manifest.layar).length} layar`);
  }
} finally {
  ws.close();
  tutup();
}
