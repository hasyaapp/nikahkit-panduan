// node src/kreator-buat-halaman/rekam-layar.mjs  →  layar video Buat halaman (public/kreator-buat-halaman/layar, layar.json di sini) dan
// Masuk ke NikahKit (public/kreator-masuk/layar, src/kreator-masuk/layar.json): keduanya memakai editor Scalev yang sama.
// Gambar 3x (tajam di render 4K); kotak elemen dalam px CSS jendela Chrome 1280 x 800 (y 0 = atas bilah tab, isi mulai y 85).
// Dasbor dan editor Scalev serta jendela Google = replika HTML (replika.mjs). Panel NikahKit dan jendela akunnya = NikahKit
// asli: nikahkit/dist/nk-main.js dipasang di editor replika dengan host tiruan, pin.html asli dari nikahkit/dist di dalam
// bingkainya, jawaban ekstensi ditiru (tanpa akun dan tanpa worker produksi). Bilah atas Chrome = gambar panduan
// (panduan/anim/ui/kit.mjs). CHROME=<path> untuk browser (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle/foto) disalin dari kreator-minta-kursi/rekam-layar.mjs; pindahkan ke
// alat/ bersama seri lain.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { editor, GOOGLE_POPUP, ID, KOTAK_REPLIKA, POPUP, REPLIKA, SLUG } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const PUB = path.join(here, "..", "..", "public");
const DIST = path.join(REPO, "nikahkit", "dist");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// Katalog template untuk panel Template: metadata paket build dengan gambar katalognya (worker memberi URL, di sini data:).
const TEMPLATES = JSON.stringify(JSON.parse(fs.readFileSync(path.join(REPO, "nikahkit", "build", "templates.json"), "utf8"))
  .map((t) => ({ ...t.meta, thumb: "data:image/jpeg;base64," + t.thumb, allowed: true })));

// ---- Bilah atas Chrome (satu tab Scalev; alamat per langkah) ----
const tab = [{ title: "Scalev", fav: favScalev, active: true }];
const BILAH = { dasbor: "app.scalev.com/dashboard", lp: "app.scalev.com/pages", baru: "app.scalev.com/pages/new", simpan: `app.scalev.com/pages/${ID}` };
// Kotak di gambar bilah: seluruh alamat (url) dan ID halaman di ujungnya (id, hanya bila alamatnya berangka).
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, url]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, { tabs: tab, url }),
  { url, ...(/\d$/.test(url) && { id: url + "#" + ID }) }]]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: replika, editor dengan NikahKit, berkas nikahkit/dist di /nk/ ----
// pin.html asli disajikan dengan satu skrip di depan pin.js: chrome.runtime tiruan (diteruskan ke __pinAsk editor, asal
// yang sama) dan parent tiruan supaya pesan tinggi/tutup pin.js (ditujukan ke https://app.scalev.com) sampai ke editor ini.
// Di dalam halaman, bukan lewat CDP, supaya terpasang di setiap bingkai pin (bingkai kedua kadang terlewat).
const PIN_STUB = `<script>(() => {
  const P = window.parent, runtime = { sendMessage: (m, cb) => { P.__pinAsk(m).then(cb); }, lastError: undefined };
  try { Object.defineProperty(window, "chrome", { configurable: true, writable: true, value: { runtime } }); }
  catch { Object.defineProperty(window.chrome, "runtime", { configurable: true, value: runtime }); }
  window.parent = { postMessage: (m) => P.postMessage(m, "*") };
})();</script>`;
const JENIS = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), p = url.pathname;
  const kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (p === "/templates.json") return kirim(JENIS[".json"], TEMPLATES);
  if (p === "/editor") return kirim(JENIS[".html"], editor(JSON.parse(url.searchParams.get("o") || "{}")));
  if (p === "/google") return kirim(JENIS[".html"], GOOGLE_POPUP);
  const anim = /^\/anim\/(.+)$/.exec(p), rep = /^\/replika\/(.+)$/.exec(p);
  if (anim && ANIM[anim[1]]) return kirim(JENIS[".html"], svgDoc(ANIM[anim[1]][0]));
  if (rep && REPLIKA[rep[1]]) return kirim(JENIS[".html"], REPLIKA[rep[1]]);
  const nk = /^\/nk\/([\w./-]+)$/.exec(p), f = nk && path.join(DIST, nk[1]);
  if (f && f.startsWith(DIST) && fs.existsSync(f)) return kirim(JENIS[path.extname(f)] || "application/octet-stream",
    nk[1] === "pin.html" ? fs.readFileSync(f, "utf8").replace('<script src="pin.js">', PIN_STUB + '<script src="pin.js">') : fs.readFileSync(f));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ASAL = `http://127.0.0.1:${server.address().port}`;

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
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
// Huruf Google di replika dan pin.html bisa lambat: tunggu sampai 60 detik.
const until = async (expr, what, ms = 60000) => {
  let galat = "";
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch((e) => { galat = e.message; return false; })) return;
  throw new Error(`tidak muncul: ${what} ${galat}`);
};

// Galat halaman dicetak supaya kegagalan NikahKit terlihat.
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

// Kotak elemen ("pemilih" atau "pemilih|teks"; awalan "nk:" = di dalam panel NikahKit (shadow root), "pin:" = di dalam
// bingkai pin.html; "isi:" di depannya = kotak isinya saja (teks dan ikon), bukan selebar/setinggi bloknya, misalnya tab
// setinggi baris tab), px CSS jendela: isi halaman mulai di y CHROME_TOP.
const KOTAK = `(spec) => {
  const out = {}, frame = document.querySelector("#nk-pin-frame iframe"), fb = frame && frame.getBoundingClientRect();
  for (const [key, raw] of Object.entries(spec)) {
    const [, isi, where = "", rest] = /^(isi:)?(?:(nk|pin):)?(.*)$/.exec(raw), [css, text] = rest.split("|");
    const root = where === "nk" ? document.getElementById("nk-panel-host").shadowRoot : where === "pin" ? frame && frame.contentDocument : document;
    const el = root && [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    let b = el.getBoundingClientRect();
    if (isi) { const r = el.ownerDocument.createRange(); r.selectNodeContents(el); b = r.getBoundingClientRect(); }
    const dx = where === "pin" ? fb.left : 0, dy = where === "pin" ? fb.top : 0;
    if (!b.width || !b.height) continue;
    out[key] = [b.left + dx, b.top + dy + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
// Kotak tulisan di gambar panduan yang isinya persis `label`; "label#bagian" = kotak huruf-huruf `bagian` saja di tulisan itu.
const KOTAK_SVG = `(spec) => {
  const out = {}, texts = [...document.querySelectorAll("text")];
  for (const [key, raw] of Object.entries(spec)) {
    const [label, bagian] = raw.split("#"), t = texts.find((n) => n.textContent.replace(/\\s+/g, " ").trim() === label);
    if (!t) continue;
    let b = t.getBoundingClientRect();
    if (bagian) {
      const i = label.lastIndexOf(bagian), a = t.getExtentOfChar(i), z = t.getExtentOfChar(i + bagian.length - 1);
      b = { x: a.x, y: Math.min(a.y, z.y), width: z.x + z.width - a.x, height: Math.max(a.height, z.height) };
    }
    out[key] = [b.x, b.y, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
// Huruf dan gambar (juga di panel dan bingkai pin) termuat, animasi UI selesai (juga di shadow root panel NikahKit, yang
// masuk dengan geser 12 px, dan di bingkai pin), lalu dua bingkai; paling lama 4 detik.
const settle = () => js(`(async () => {
  const docs = [document, document.getElementById("nk-panel-host")?.shadowRoot, document.querySelector("#nk-pin-frame iframe")?.contentDocument].filter(Boolean);
  const imgs = docs.flatMap((d) => [...d.querySelectorAll("img")]).filter((i) => !i.complete && i.getBoundingClientRect().width > 0);
  const anim = docs.flatMap((d) => d.getAnimations()).filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity);
  const ready = Promise.all([document.fonts.ready, ...docs.filter((d) => d.fonts).map((d) => d.fonts.ready), ...imgs.map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...anim.map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);

const SERI = { buat: "kreator-buat-halaman", masuk: "kreator-masuk" };
const manifest = Object.fromEntries(Object.keys(SERI).map((k) => [k, { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, layar: {} }]));
for (const s of Object.values(SERI)) { fs.rmSync(path.join(PUB, s, "layar"), { recursive: true, force: true }); fs.mkdirSync(path.join(PUB, s, "layar"), { recursive: true }); }
// Tangkapan layar, lalu kotaknya diukur dari DOM pada keadaan yang sama (sesudah semua animasi selesai), dua kali: sebelum
// dan sesudah tangkapan. Kotak yang bergeser di antaranya berarti layar belum diam: galat, bukan sorotan yang meleset.
async function foto(seri, name, clip, ukurKotak) {
  await settle();
  await sleep(250);
  const kotak = await ukurKotak();
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 } });
  await sleep(300);
  const lagi = await ukurKotak();
  for (const [k, b] of Object.entries(kotak)) if (!lagi[k] || b.some((v, i) => Math.abs(v - lagi[k][i]) > 0.5)) throw new Error(`kotak ${name}.${k} bergeser: ${b} → ${lagi[k]}`);
  fs.writeFileSync(path.join(PUB, SERI[seri], "layar", name + ".png"), Buffer.from(r.data, "base64"));
  manifest[seri].layar[name] = { kotak };
  console.log(seri, name, Object.keys(kotak).join(" "));
}
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
const buka = async (url, siap) => { await send("Page.navigate", { url: ASAL + url }); await until(siap, url); };
const ukur = (spec) => js(`(${KOTAK})(${JSON.stringify(spec)})`);
const ketik = async (teks) => { for (const c of teks) await send("Input.insertText", { text: c }); };

// 1. Bilah atas Chrome.
await ukuran(JENDELA.w, JENDELA.h);
for (const [nama, [, spec]] of Object.entries(ANIM)) {
  await buka(`/anim/${nama}`, `document.readyState === "complete" && !!document.querySelector("svg")`);
  const kotak = () => js(`(${KOTAK_SVG})(${JSON.stringify(spec)})`);
  for (const s of Object.keys(SERI)) if (s === "buat" || nama === "bilah-simpan") await foto(s, nama, { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP }, kotak);
}

// 2. Jendela Google (latar tembus pandang di luar halaman tidak perlu: halaman tepat seukuran jendela).
await ukuran(POPUP.w, POPUP.h);
await buka("/google", `document.readyState === "complete"`);
await foto("masuk", "google", { x: 0, y: 0, width: POPUP.w, height: POPUP.h }, () => ukur({ akun: "#akun", email: "#email" }));

// 3. Dasbor Scalev bisnis Nikahin.
await ukuran(JENDELA.w, VIEW);
for (const nama of Object.keys(REPLIKA)) {
  await buka(`/replika/${nama}`, `document.readyState === "complete"`);
  await foto("buat", nama, ISI, () => ukur(KOTAK_REPLIKA[nama]));
}

// 4. Editor halaman baru (NikahKit terpasang, panel tertutup): Code, Settings, Slug diketik, sesudah Simpan.
const EDITOR_SIAP = `!!document.getElementById("nk-tab-button")`;
const ED = { jalur: "isi:#jalur", settings: "isi:#tab-Settings", code: "isi:#tab-Code", nikahkit: "isi:#nk-tab-button", simpan: "#simpan", terbit: "#terbit", region: ".region", tabs: "ul.sclv-tab-strip" };
await buka(`/editor?o=${encodeURIComponent(JSON.stringify({ tab: "Code" }))}`, EDITOR_SIAP);
await foto("buat", "ed-kode-baru", ISI, () => ukur(ED));
const SET = { ...ED, domain: "#domain", nama: "#nama", slug: "#slug" };
await buka(`/editor?o=${encodeURIComponent(JSON.stringify({ tab: "Settings" }))}`, EDITOR_SIAP);
await foto("buat", "ed-settings", ISI, () => ukur(SET));
await js(`document.getElementById("slug").focus()`);
await foto("buat", "ed-slug-0", ISI, () => ukur(SET));
for (let i = 1; i <= SLUG.length; i++) { await ketik(SLUG[i - 1]); await foto("buat", "ed-slug-" + i, ISI, () => ukur(SET)); }
await buka(`/editor?o=${encodeURIComponent(JSON.stringify({ tab: "Settings", slug: SLUG, simpan: true }))}`, EDITOR_SIAP);
await foto("buat", "ed-simpan", ISI, () => ukur({ ...SET, kini: "#kini" }));

// 5. Masuk ke NikahKit: editor halaman tersimpan, tab NikahKit, gerbang, Masuk dengan Google, panel, jendela akun.
// Jawaban worker untuk Kreator tanpa paket di bisnis Nikahin (hak Kreator, keputusan founder 17 Des "3A"): plan "kreator" (Pro di sana).
const AKTIF = { signedIn: true, features: ["design"], license: "active", plan: "kreator", daysLeft: null, kreatorOnly: true, kreator: { state: "active" }, wedding: { slug: SLUG, assigned: true, owned: true } };
const nk = (css) => `!!document.getElementById("nk-panel-host")?.shadowRoot?.querySelector(${JSON.stringify(css)})`;
const pin = (expr) => `(() => { const d = document.querySelector("#nk-pin-frame iframe")?.contentDocument; return !!d && (${expr}); })()`;
await buka(`/editor?o=${encodeURIComponent(JSON.stringify({ tab: "Code", nk: true }))}`, EDITOR_SIAP);
await foto("masuk", "ed-kode", ISI, () => ukur(ED));
await js(`document.getElementById("nk-tab-button").click()`);
await until(nk(".nk-gbtn"), "gerbang NikahKit");
const GERBANG = { nikahkit: "isi:#nk-tab-button", panel: "nk:.nk-panel", head: "nk:.nk-panel__head", note: "nk:.nk-note", google: "nk:.nk-gbtn", tutup: "nk:.nk-panel__head .nk-iconbtn" };
await foto("masuk", "nk-gerbang", ISI, () => ukur(GERBANG));
await js(`document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-gbtn").click()`);
await sleep(1500);
await until(pin(`d.getElementById("outhint")?.textContent.includes("jendela Google") && !d.getElementById("out").hidden`), "pin.html menunggu Google");
await foto("masuk", "nk-jendela", ISI, () => ukur({ kartu: "#nk-pin-frame > div", hint: "pin:#outhint", login: "pin:#login", judul: "pin:#out .nk-h3" }));
await js(`window.__nk.ent = ${JSON.stringify(AKTIF)}; window.__lepasLogin()`);
await until(`!document.getElementById("nk-pin-frame")`, "jendela NikahKit menutup sendiri");
await until(nk(".nk-account") + " && " + nk(".nk-card img"), "panel Template");
await js(`new Promise((r) => setTimeout(r, 800))`);
const PANEL = { panel: "nk:.nk-panel", chip: "nk:.nk-account", rail: "nk:.nk-rail [role=tablist]", template: "nk:#nk-tab-template", media: "nk:#nk-tab-media",
  gaya: "nk:#nk-tab-style", konten: "nk:#nk-tab-content", head: "nk:.nk-panel__head", nikahkit: "isi:#nk-tab-button" };
// Tab Template mendapat fokus papan ketik saat panel pertama dibuka; dengan klik tetikus cincinnya tidak tampil.
await js(`document.getElementById("nk-panel-host").shadowRoot.activeElement?.blur()`);
await foto("masuk", "nk-template", ISI, () => ukur(PANEL));
await js(`document.getElementById("nk-panel-host").shadowRoot.querySelector(".nk-account").click()`);
await sleep(1500);
await until(pin(`d.getElementById("license")?.textContent.includes("Kreator Nikahin") && d.getElementById("biz")?.textContent.includes("Belum terhubung")`), "jendela akun");
await js(`new Promise((r) => setTimeout(r, 600))`);
await foto("masuk", "nk-akun", ISI, () => ukur({ kartu: "#nk-pin-frame > div", tutup: "#nk-pin-frame button[aria-label=Tutup]", email: "pin:#email", paket: "pin:#plan",
  bisnis: "pin:section.card|Bisnis yang dihubungkan", hubungkan: "pin:#connect", ...PANEL }));

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest.buat, null, 1) + "\n");
fs.writeFileSync(path.join(here, "..", "kreator-masuk", "layar.json"), JSON.stringify(manifest.masuk, null, 1) + "\n");
ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log("selesai:", Object.entries(manifest).map(([k, m]) => `${k} ${Object.keys(m.layar).length} layar`).join(", "));
