// node src/nk-pasang-ekstensi/rekam-layar.mjs  →  layar video member NikahKit: Pasang ekstensi, Masuk dengan Google, Pilih paket,
// Bayar membership (public/<video>/layar/*.png, 3x untuk render 4K; kotak elemen di src/<video>/layar.json, px CSS jendela
// Chrome 1280 x 800: y 0 = atas bilah tab, isi halaman mulai di y 85; layar "penuh" = jendela aplikasi lain 1280 x 800).
// Halaman Cara pasang NikahKit = halaman asli (nikahkit/store/pasang/pasang.html) dengan API worker ditiru lokal (tanpa
// unduhan sungguhan) dan tanpa nomor versi. Panel NikahKit, jendela NikahKit, dan tabel Pilih paket = NikahKit asli
// (nikahkit/dist/nk-main.js dan pin.html) di editor Scalev replika dengan jawaban ekstensi tiruan. Selebihnya replika
// (replika.mjs). Bilah atas Chrome = gambar panduan (panduan/anim/ui/kit.mjs). Browser: CHROME=<path>, bawaan Brave.
// ponytail: penghubung Chrome (send/js/until/settle/foto) disalin dari kreator-buat-halaman/rekam-layar.mjs; pindahkan ke
// alat/ bersama seri lain.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favChrome, favScalev } from "../../../anim/ui/kit.mjs";
import { BAYAR, DASBOR, editor, EKSTENSI, EXPLORER, FINDER, GELEMBUNG, GOOGLE_POPUP, googlePasang, ID, KOTAK_BAYAR, KOTAK_DASBOR, KOTAK_EKSTENSI, KOTAK_EXPLORER,
  KOTAK_FINDER, NK_ISI, POPUP } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const PUB = path.join(here, "..", "..", "public");
const DIST = path.join(REPO, "nikahkit", "dist");
const PASANG = path.join(REPO, "nikahkit", "store", "pasang");
const WORKER = /https:\/\/(?:wedding-guestbook\.nikahin\.workers\.dev|api\.nikahin\.id)/; // host API lama dan baru
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const SERI = { pasang: "nk-pasang-ekstensi", masuk: "nk-masuk-google", pilih: "nk-pilih-paket", bayar: "nk-bayar-membership" };
const TRIO = ["masuk", "pilih", "bayar"];

const TEMPLATES = JSON.stringify(JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"))
  .map((t) => ({ ...t.meta, thumb: "data:image/jpeg;base64," + t.thumb, allowed: true })));

// ---- Bilah atas Chrome ----
const PASANG_URL = "assets.nikahin.workers.dev/brand-assets/nikahkit/pasang.html";
const T = { pasang: { title: "Cara pasang NikahKit · Nikahin" }, ext: { title: "Extensions", fav: favChrome }, scalev: { title: "Scalev", fav: favScalev },
  bayar: { title: "Tagihan · Nikahin", fav: favScalev } };
const on = (t) => ({ ...t, active: true });
const EXT_URL = "chrome://extensions";
// Ikon unduhan Chrome (sesudah unduhan selesai) di kiri ikon puzzle.
const UNDUH = { cx: JENDELA.w - 140, cy: 63 };
const ikonUnduh = `<circle cx="${UNDUH.cx}" cy="${UNDUH.cy}" r="16" fill="#d3e3fd"/><path d="M${UNDUH.cx} ${UNDUH.cy - 7}v11m-5 -5l5 5l5 -5M${UNDUH.cx - 6} ${UNDUH.cy + 8}h12" fill="none" stroke="#0b57d0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
// Kolom alamat sedang diketik: kotak putih bergaris biru, teks, dan kursor.
const ketik = (s) => `<rect x="124" y="46" width="${JENDELA.w - 256}" height="34" rx="17" fill="#fff" stroke="#0b57d0" stroke-width="2"/>` +
  `<text x="146" y="68" font-size="14" fill="#1f1f1f">${s}</text>` + `<rect x="${146 + Math.round(s.length * 7.6)}" y="54" width="1.5" height="18" fill="#0b57d0"/>`;
const BILAH = {
  pasang: [{ tabs: [on(T.pasang)], url: PASANG_URL }, ["pasang"]],
  google: [{ tabs: [on({ title: "Masuk - Akun Google" })], url: "accounts.google.com" }, ["pasang"]],
  "pasang-unduh": [{ tabs: [on(T.pasang)], url: PASANG_URL }, ["pasang"], ikonUnduh],
  ...Object.fromEntries(Array.from({ length: EXT_URL.length + 1 }, (_, n) => ["ketik-" + n, [{ tabs: [on(T.pasang)], url: "" }, ["pasang"], ikonUnduh + ketik(EXT_URL.slice(0, n))]])),
  ext: [{ tabs: [on(T.ext)], url: EXT_URL }, ["pasang"], ikonUnduh],
  "sv-home": [{ tabs: [T.ext, on(T.scalev)], url: "app.scalev.com/dashboard" }, ["pasang"], ikonUnduh],
  "sv-lp": [{ tabs: [T.ext, on(T.scalev)], url: "app.scalev.com/pages" }, ["pasang"], ikonUnduh],
  "sv-editor": [{ tabs: [T.ext, on(T.scalev)], url: `app.scalev.com/pages/${ID}` }, ["pasang"], ikonUnduh],
  editor: [{ tabs: [on(T.scalev)], url: `app.scalev.com/pages/${ID}` }, TRIO],
  bayar: [{ tabs: [T.scalev, on(T.bayar)], url: "nikahin.myscalev.com/pay/261130RWQPTK" }, ["pilih", "bayar"]],
  "editor-2": [{ tabs: [on(T.scalev), T.bayar], url: `app.scalev.com/pages/${ID}` }, ["bayar"]],
};
const PIN_SHIM = `(() => {
  const P = window.parent, runtime = { sendMessage: (m, cb) => { P.__pinAsk(m).then(cb); }, lastError: undefined };
  Object.defineProperty(window, "chrome", { configurable: true, writable: true, value: { runtime } });
  window.parent = { postMessage: (m) => P.postMessage(m, "*") };
})();`;
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal ----
const REPLIKA = { google: googlePasang, ...FINDER(NK_ISI(DIST)), ...EXPLORER, ...EKSTENSI, ...DASBOR, ...BAYAR };
const JENIS = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const TIRUAN = { "/reseller/nonce": { ok: true, nonce: "contoh" }, "/reseller/session": { ok: true, session: "contoh" }, "/install/download": { ok: true, version: "", url: "/kosong" } };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), p = url.pathname;
  const kirim = (type, body, kode = 200) => { res.writeHead(kode, { "Content-Type": type, "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" }); res.end(body); };
  if (req.method === "OPTIONS") return kirim("text/plain", "");
  if (p.startsWith("/api/")) { req.resume(); return kirim(JENIS[".json"], JSON.stringify(TIRUAN[p.slice(4)] || { ok: false, error: "tiruan" })); }
  if (p === "/kosong") { res.writeHead(204); return res.end(); }
  // Halaman pasang asli: worker diganti /api lokal, tanpa nomor versi (versi.json tidak ada), tanggal rilis contoh.
  if (p === "/brand-assets/nikahkit/pasang.html") return kirim(JENIS[".html"], fs.readFileSync(path.join(PASANG, "pasang.html"), "utf8").split(WORKER).join(ASAL + "/api")
    .replaceAll("{{VERSI}}", "").replaceAll("{{TANGGAL}}", "30 November 2026"));
  if (p === "/brand-assets/nikahkit/logo.png") return kirim(JENIS[".png"], fs.readFileSync(path.join(PASANG, "logo.png")));
  if (p === "/templates.json") return kirim(JENIS[".json"], TEMPLATES);
  if (p === "/editor") return kirim(JENIS[".html"], editor());
  if (p === "/popup") return kirim(JENIS[".html"], GOOGLE_POPUP);
  const anim = /^\/anim\/(.+)$/.exec(p), rep = /^\/replika\/(.+)$/.exec(p);
  if (anim && BILAH[anim[1]]) { const [o, , extra = ""] = BILAH[anim[1]]; return kirim(JENIS[".html"], svgDoc(jendela(0, 0, JENDELA.w, JENDELA.h, o) + extra)); }
  if (rep && REPLIKA[rep[1]]) return kirim(JENIS[".html"], REPLIKA[rep[1]]);
  // pin.html asli dengan pengganti chrome.runtime di awal <head> (bentuk jawaban = ext/nk-bg.js PIN_PAGE_OPS, dijawab __pinAsk
  // editor) dan parent tiruan untuk pesan tinggi/lebar/tutup pin.js (ditujukan ke https://app.scalev.com).
  if (p === "/nk/pin.html") return kirim(JENIS[".html"], fs.readFileSync(path.join(DIST, "pin.html"), "utf8").replace("<head>", `<head><script>${PIN_SHIM}</script>`));
  const nk = /^\/nk\/([\w./-]+)$/.exec(p), f = nk && path.join(DIST, nk[1]);
  if (f && f.startsWith(DIST) && fs.existsSync(f)) return kirim(JENIS[path.extname(f)] || "application/octet-stream", fs.readFileSync(f));
  kirim("text/plain", "", 404);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ASAL = `http://127.0.0.1:${server.address().port}`;

const CHROME = process.env.CHROME || "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const prof = fs.mkdtempSync("/tmp/layar-prof-nk-");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  "--no-first-run", "--disable-features=BraveRewards", `--window-size=${JENDELA.w},${JENDELA.h}`, "about:blank"], { stdio: "ignore" });
console.log("pid browser", chrome.pid);
const tutup = () => { try { chrome.kill(); } catch {} server.close(); };
process.on("exit", tutup);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 300 && !target; i++) {
  await sleep(200);
  try { const port = fs.readFileSync(path.join(prof, "DevToolsActivePort"), "utf8").split("\n")[0]; target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { tutup(); throw new Error(`Browser tidak siap: ${CHROME}`); }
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
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 60000) => {
  let galat = "";
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch((e) => { galat = e.message; return false; })) return;
  const r = await send("Page.captureScreenshot", { format: "png" }).catch(() => null);
  if (r) fs.writeFileSync("/tmp/nk-rekam-gagal.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} ${galat} (layar: /tmp/nk-rekam-gagal.png)`);
};

await send("Page.enable");
await send("Runtime.enable");
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.method === "Runtime.exceptionThrown") console.log("  galat halaman:", m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") console.log("  console.error:", m.params.args.map((a) => a.value ?? a.description).join(" "));
});
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
await send("Emulation.setFocusEmulationEnabled", { enabled: true });
const ukuran = (w, h) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: DSF, mobile: false });

// Kotak elemen ("pemilih" atau "pemilih|teks"; awalan "nk:" = panel NikahKit (shadow root), "pin:" = bingkai pin.html).
// dy: geser y (CHROME_TOP untuk isi halaman di bawah bilah, 0 untuk jendela penuh).
const KOTAK = `(spec, dy) => {
  const out = {}, frame = document.querySelector("#nk-pin-frame iframe"), fb = frame && frame.getBoundingClientRect();
  for (const [key, raw] of Object.entries(spec)) {
    const [, where = "", rest] = /^(?:(nk|pin):)?(.*)$/.exec(raw), [css, text] = rest.split("|");
    const root = where === "nk" ? document.getElementById("nk-panel-host").shadowRoot : where === "pin" ? frame && frame.contentDocument : document;
    const el = root && [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    const b = el.getBoundingClientRect(), x0 = where === "pin" ? fb.left : 0, y0 = where === "pin" ? fb.top : 0;
    if (!b.width || !b.height) continue;
    out[key] = [b.left + x0, b.top + y0 + dy, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
const settle = () => js(`(async () => {
  const docs = [document, document.getElementById("nk-panel-host")?.shadowRoot, document.querySelector("#nk-pin-frame iframe")?.contentDocument].filter(Boolean);
  const imgs = docs.flatMap((d) => [...d.querySelectorAll("img")]).filter((i) => !i.complete && i.getBoundingClientRect().width > 0);
  const ready = Promise.all([document.fonts.ready, ...docs.filter((d) => d.fonts).map((d) => d.fonts.ready), ...imgs.map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...document.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

const manifest = Object.fromEntries(Object.keys(SERI).map((k) => [k, { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, layar: {} }]));
for (const s of Object.values(SERI)) { fs.rmSync(path.join(PUB, s, "layar"), { recursive: true, force: true }); fs.mkdirSync(path.join(PUB, s, "layar"), { recursive: true }); }
// Satu tangkapan untuk beberapa video (seri: daftar kunci SERI). extra: data tambahan di layar.json (penuh, tinggi).
async function foto(seri, name, clip, kotak, extra = {}) {
  await settle();
  await sleep(250);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 }, captureBeyondViewport: false });
  for (const s of seri) {
    fs.writeFileSync(path.join(PUB, SERI[s], "layar", name + ".png"), Buffer.from(r.data, "base64"));
    manifest[s].layar[name] = { kotak, ...extra };
  }
  console.log(seri.join(","), name, Object.keys(kotak).join(" "));
}
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW }, PENUH = { x: 0, y: 0, width: JENDELA.w, height: JENDELA.h };
const buka = async (url, siap) => { await send("Page.navigate", { url: ASAL + url }); await until(siap, url); };
const ukur = (spec, dy = CHROME_TOP) => js(`(${KOTAK})(${JSON.stringify(spec)}, ${dy})`);
const SIAP = `document.readyState === "complete"`;

// 1. Bilah atas Chrome.
await ukuran(JENDELA.w, JENDELA.h);
for (const [nama, [o, seri]] of Object.entries(BILAH)) {
  await buka(`/anim/${nama}`, `${SIAP} && !!document.querySelector("svg")`);
  const kotak = { ...(o.url ? await js(`(${KOTAK_SVG})(${JSON.stringify({ url: o.url })})`) : {}), unduh: [UNDUH.cx - 17, UNDUH.cy - 17, 34, 34] };
  await foto(seri, "bilah-" + nama, { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP }, kotak);
}

// 2. Jendela penuh aplikasi lain: Finder dan File Explorer.
for (const nama of Object.keys(FINDER([]))) {
  await buka(`/replika/${nama}`, SIAP);
  await foto(["pasang"], nama, PENUH, await ukur(KOTAK_FINDER, 0), { penuh: true });
}
for (const nama of Object.keys(EXPLORER)) {
  await buka(`/replika/${nama}`, SIAP);
  await foto(["pasang"], nama, PENUH, await ukur(KOTAK_EXPLORER, 0), { penuh: true });
}
// Jendela Google terpisah (masuk NikahKit), 460 x 560.
await ukuran(POPUP.w, POPUP.h);
await buka("/popup", SIAP);
await foto(["masuk"], "google", { x: 0, y: 0, width: POPUP.w, height: POPUP.h }, await ukur({ akun: "#akun", email: "#email", lain: "#lain" }, 0));

// 3. Isi jendela Chrome 1280 x 715.
await ukuran(JENDELA.w, VIEW);
// Halaman pasang asli: pemutar langkah dijeda di langkah 3 (Developer mode) supaya tangkapannya tetap.
const PASANG_KOTAK = { judul: "h1", unduh: "#unduh", meta: "#unduhMsg", pemutar: "#pemutar", langkah: ".steps" };
const jeda = `(() => { const b = document.getElementById("play"); if (b.textContent.trim() === "Jeda") b.click(); document.querySelectorAll(".step")[2].click(); return true; })()`;
await buka("/brand-assets/nikahkit/pasang.html", `${SIAP} && document.fonts.status === "loaded"`);
await js(jeda);
await foto(["pasang"], "pasang", ISI, await ukur(PASANG_KOTAK));
await buka("/brand-assets/nikahkit/pasang.html?kembali=1#id_token=contoh", `${SIAP} && document.getElementById("unduhMsg").textContent.includes("dimulai")`);
await js(jeda);
await foto(["pasang"], "pasang-mulai", ISI, await ukur(PASANG_KOTAK));
await js(`document.body.insertAdjacentHTML("beforeend", ${JSON.stringify(GELEMBUNG)})`);
await foto(["pasang"], "pasang-gelembung", ISI, await ukur({ ...PASANG_KOTAK, gelembung: "#gelembung", folder: "#bukaFolder" }));
const KOTAK_REP = { google: { akun: "#akun" }, ...Object.fromEntries(Object.keys(EKSTENSI).map((k) => [k, KOTAK_EKSTENSI])), ...Object.fromEntries(Object.keys(DASBOR).map((k) => [k, KOTAK_DASBOR])),
  ...Object.fromEntries(Object.keys(BAYAR).map((k) => [k, KOTAK_BAYAR])) };
for (const nama of ["google", ...Object.keys(EKSTENSI), ...Object.keys(DASBOR)]) {
  await buka(`/replika/${nama}`, SIAP);
  await foto(["pasang"], nama, ISI, await ukur(KOTAK_REP[nama]));
}
for (const nama of Object.keys(BAYAR)) {
  await buka(`/replika/${nama}`, SIAP);
  await foto(["pilih", "bayar"], nama, ISI, await ukur(KOTAK_BAYAR));
}

// 4. Editor Scalev dengan NikahKit asli: keluar → gerbang → masuk Google → belum berlangganan → paket → tabel → bayar → aktif.
const nk = (css) => `!!document.getElementById("nk-panel-host")?.shadowRoot?.querySelector(${JSON.stringify(css)})`;
const nkKlik = (css, teks) => js(`[...document.getElementById("nk-panel-host").shadowRoot.querySelectorAll(${JSON.stringify(css)})].find((n) => ${JSON.stringify(teks || "")} === "" || n.textContent.includes(${JSON.stringify(teks || "")})).click()`);
const pin = (expr) => `(() => { const d = document.querySelector("#nk-pin-frame iframe")?.contentDocument; return !!d && (${expr}); })()`;
const pinKlik = (css) => js(`document.querySelector("#nk-pin-frame iframe").contentDocument.querySelector(${JSON.stringify(css)}).click()`);
const tenang = () => js(`new Promise((r) => setTimeout(r, 700))`);
const lepasFokus = () => js(`document.getElementById("nk-panel-host").shadowRoot.activeElement?.blur(); document.activeElement?.blur(); true`);
const ED = { nikahkit: "#nk-tab-button", settings: "#tab-Settings", tabs: "ul.sclv-tab-strip", region: ".region" };
const GERBANG = { ...ED, panel: "nk:.nk-panel", head: "nk:.nk-panel__head", note: "nk:.nk-note", google: "nk:.nk-gbtn", pilih: "nk:.nk-gate .nk-btn|Pilih paket", periksa: "nk:.nk-gate .nk-btn|Periksa lagi",
  chip: "nk:.nk-account" };
const KARTU = { kartu: "#nk-pin-frame > div", tutup: "#nk-pin-frame button[aria-label=Tutup]" };
const AKUN = { ...KARTU, email: "pin:#email", keluar: "pin:#logout", paket: "pin:#plan", license: "pin:#license", choose: "pin:#choose", paid: "pin:#paid", redeem: "pin:#redeemline",
  bisnis: "pin:section.card|Bisnis yang dihubungkan", biz: "pin:#biz", connect: "pin:#connect", msg: "pin:#msg" };
const SEMUA = ["pasang", ...TRIO];
await buka("/editor", `!!document.getElementById("nk-tab-button")`);
await foto(SEMUA, "ed-kode", ISI, await ukur(ED));
await js(`document.getElementById("nk-tab-button").click()`);
await until(nk(".nk-gbtn"), "gerbang NikahKit");
await lepasFokus();
await foto(SEMUA, "nk-gerbang", ISI, await ukur(GERBANG));
// Masuk dengan Google: jendela NikahKit sebentar "Memeriksa login...", lalu menunggu jendela Google.
await js(`window.__nk.tahanStatus = true`);
await nkKlik(".nk-gbtn");
await until(pin(`!d.getElementById("checking").hidden && d.fonts.status === "loaded"`), "Memeriksa login");
await tenang();
await foto(["masuk"], "nk-cek", ISI, await ukur({ ...KARTU, cek: "pin:#checking" }));
await js(`window.__nk.tahanStatus = false; window.__lepasStatus()`);
await until(pin(`d.getElementById("outhint")?.textContent.includes("jendela Google") && !d.getElementById("out").hidden`), "pin.html menunggu Google");
await tenang();
await foto(["masuk"], "nk-jendela", ISI, await ukur({ ...KARTU, hint: "pin:#outhint", login: "pin:#login", judul: "pin:#out .nk-h3" }));
const BELUM = { signedIn: true, license: "none", plan: null, features: [], wedding: { slug: "rani-dimas", assigned: true, owned: true } };
await js(`window.__nk.ent = ${JSON.stringify(BELUM)}; window.__lepasLogin()`);
await until(pin(`d.getElementById("license")?.textContent.includes("Belum berlangganan") && d.getElementById("biz")?.textContent.includes("Belum terhubung") && !d.getElementById("msg").hidden`), "jendela sudah masuk");
await tenang();
await foto(["masuk"], "nk-masuk", ISI, await ukur(AKUN));
await js(`document.querySelector("#nk-pin-frame button[aria-label=Tutup]").click()`);
await until(nk(".nk-gate .nk-btn") + ` && !document.getElementById("nk-pin-frame")`, "gerbang belum berlangganan");
await tenang();
await lepasFokus();
await foto(TRIO, "nk-belum", ISI, await ukur(GERBANG));
// Sesudah masuk: bisnis Scalev member sudah terhubung (Pilih paket dan Bayar), supaya editor terbuka sesudah Periksa lagi.
await js(`window.__nk.biz = [{ name: "Rina WO", username: "tokomu" }]`);
// Pilih paket di gerbang → jendela NikahKit (sudah masuk) dengan kartu Paket.
await nkKlik(".nk-gate .nk-btn", "Pilih paket");
await until(pin(`d.getElementById("license")?.textContent.includes("Belum berlangganan") && !d.getElementById("choose").hidden`), "kartu Paket");
await tenang();
await foto(["pilih", "bayar"], "nk-paket", ISI, await ukur(AKUN));
// Tabel Pilih paket (lebar 760), lalu digulir ke bawah di dalam jendela.
const TABEL = { ...KARTU, tabel: "pin:table.cmp", kepala: "pin:table.cmp thead", bulanan: "pin:thead th:nth-child(2)", tahunan: "pin:thead th:nth-child(3)", sekali: "pin:thead th:nth-child(4)",
  pBulanan: "pin:thead th:nth-child(2) .price", pTahunan: "pin:thead th:nth-child(3) .price", pSekali: "pin:thead th:nth-child(4) .price", tag: "pin:.tag",
  ...Object.fromEntries(Array.from({ length: 11 }, (_, i) => ["baris" + i, `pin:tbody tr:nth-child(${i + 1})`])),
  catatan: "pin:#compare > p.nk-hint", kembali: "pin:#back", btnBulanan: "pin:[data-plan=monthly]", btnTahunan: "pin:[data-plan=yearly]", btnSekali: "pin:[data-plan=otp]" };
await pinKlik("#choose");
await until(`document.querySelector("#nk-pin-frame > div").getBoundingClientRect().width > 700`, "tabel lebar");
await tenang();
await js(`document.querySelector("#nk-pin-frame iframe").contentDocument.activeElement?.blur(); true`);
await foto(["pilih", "bayar"], "nk-tabel", ISI, await ukur(TABEL));
const gulir = (y) => js(`(() => { const w = document.querySelector("#nk-pin-frame iframe").contentWindow; w.scrollTo(0, ${y}); return w.scrollY; })()`);
console.log("  gulir tabel", await gulir(99999), "px");
await tenang();
await foto(["pilih"], "nk-tabel-bawah", ISI, await ukur(TABEL));
await gulir(0);
// Pilih Tahunan → tab bayar (tiruan) dan jendela menunggu Cek pembayaran.
await pinKlik("[data-plan=yearly]");
await until(pin(`!d.getElementById("paid").hidden && d.getElementById("msg").textContent.includes("Cek pembayaran")`), "menunggu pembayaran");
await tenang();
await foto(["bayar"], "nk-tunggu", ISI, await ukur(AKUN));
await pinKlik("#paid");
await until(pin(`d.getElementById("msg").textContent.includes("belum tercatat")`), "pembayaran belum tercatat");
await tenang();
await foto(["bayar"], "nk-belum-tercatat", ISI, await ukur(AKUN));
await pinKlik("#choose");
await until(pin(`d.querySelector("[data-plan=yearly]").textContent.includes("Lanjutkan bayar") && !d.getElementById("compare").hidden`), "Lanjutkan bayar");
await tenang();
await js(`document.querySelector("#nk-pin-frame iframe").contentDocument.activeElement?.blur(); true`);
await foto(["bayar"], "nk-tabel-lanjut", ISI, await ukur(TABEL));
await pinKlik("#back");
await until(`document.querySelector("#nk-pin-frame > div").getBoundingClientRect().width < 500`, "kartu sempit lagi");
// Pembayaran tercatat: Cek pembayaran → Paket Tahunan aktif.
await js(`window.__nk.billing = { license: { plan: "yearly", tier: "pro", status: "active", periodEnd: "2027-11-30T12:42:00.000Z" }, pending: [] }`);
await pinKlik("#paid");
await until(pin(`d.getElementById("msg").textContent.includes("Langganan aktif")`), "langganan aktif");
await tenang();
await js(`document.querySelector("#nk-pin-frame iframe").contentDocument.activeElement?.blur(); true`);
await foto(["bayar"], "nk-aktif", ISI, await ukur(AKUN));
await js(`document.querySelector("#nk-pin-frame button[aria-label=Tutup]").click()`);
await until(`!document.getElementById("nk-pin-frame")`, "jendela tertutup");
await tenang();
await lepasFokus();
await foto(["bayar"], "nk-tutup", ISI, await ukur(GERBANG));
// Periksa lagi → editor NikahKit terbuka (panel Template), chip Tahunan.
await js(`window.__nk.ent = ${JSON.stringify({ signedIn: true, license: "active", plan: "yearly", daysLeft: 365, features: ["design"], wedding: { slug: "rani-dimas", assigned: true, owned: true } })}`);
await nkKlik(".nk-gate .nk-btn", "Periksa lagi");
await until(nk(".nk-account") + " && " + nk(".nk-card img"), "panel Template");
await js(`new Promise((r) => setTimeout(r, 1200))`);
await lepasFokus();
await foto(["bayar"], "nk-editor", ISI, await ukur({ ...ED, panel: "nk:.nk-panel", chip: "nk:.nk-account", rail: "nk:.nk-rail [role=tablist]", head: "nk:.nk-panel__head" }));

for (const [k, s] of Object.entries(SERI)) fs.writeFileSync(path.join(here, "..", s, "layar.json"), JSON.stringify(manifest[k], null, 1) + "\n");
ws.close();
tutup();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log("selesai:", Object.entries(manifest).map(([k, m]) => `${k} ${Object.keys(m.layar).length} layar`).join(", "));
