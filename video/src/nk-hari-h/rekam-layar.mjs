// node src/nk-hari-h/rekam-layar.mjs  →  public/nk-hari-h/layar/*.png (isi web Safari iPhone 402 x 728, 3x) dan layar.json:
// kotak elemen per layar dalam px CSS (y 0 = bawah bilah status). Profil Safari iPhone dengan layar sentuh, seperti
// kirim-undangan/rekam-layar.mjs.
// Yang asli: Dashboard pasangan yang dipasang member di halaman Scalev-nya (nikahkit/dist/marketing/dashboard.html, hasil
// build, berisi Beranda, Tamu, dan Hari-H = halaman check-in) di alamat contoh tokomu.myscalev.com/kelola?w=&link=. API
// worker diganti tiruan lokal (bentuk jawaban = server/tamu-publik.mjs handleCheckin dan gatherWeddingData), data contoh
// Rani & Dimas, tanpa menyentuh produksi. Jam beku 14 Feb 2027 11.04 WIB (resepsi).
// Kamera: kamera tiruan Chrome (--use-fake-device-for-media-stream) membaca berkas Y4M yang digambar di sini (meja penerima
// tamu, HP tamu dengan QR masuk dari pembuat QR undangan asli nikahkit/sections/qr.js). Pemindai halaman yang asli membaca
// QR itu dan mengirimnya ke /checkin. Satu-satunya campur tangan: pembaca QR (BarcodeDetector/jsQR) baru dijalankan saat
// top.__pindai = true, supaya keadaan "QR di depan kamera, belum terbaca" bisa difoto. Gambar kamera diganti di antara
// Tutup kamera dan Buka kamera (perangkat tiruan membuka ulang berkasnya). CHROME=<path> untuk browser lain (bawaan: Brave).
// ponytail: penghubung Chrome (send/js/until/settle/KOTAK) disalin dari kreator-dashboard-hp/rekam-layar.mjs; pindahkan ke
// alat/ saat seri pasangan selesai dibuat ulang.
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import qrRuntime from "../../../../nikahkit/sections/qr.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "nk-hari-h", "layar");
const PANEL = path.join(REPO, "nikahkit", "dist", "marketing", "dashboard.html");
const WORKER = /https:\/\/(?:wedding-guestbook\.nikahin\.workers\.dev|api\.nikahin\.id)/; // host API lama dan baru
const MULAI = Date.parse("2027-02-14T11:04:00+07:00");
const HP = { width: 402, height: 728, deviceScaleFactor: 3, mobile: true };
const UA_HP = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";

// ---- Data contoh ----
const W = "365671", LINK = "https://tokomu.myscalev.com/rani-dimas", PIN = "123456";
// Kode tautan 6 huruf seperti worker, berpola jelas palsu (QR masuk berisi tautan contoh): TAMU22, TAMU23, ... urut nama
// pertama diminta, maks. 64.
const KODE_TAMU = new Map(), ANGKA = "23456789";
const kode = (name) => { const k = name.toLowerCase(), i = KODE_TAMU.size; if (!KODE_TAMU.has(k)) KODE_TAMU.set(k, "TAMU" + ANGKA[(i >> 3) & 7] + ANGKA[i & 7]); return KODE_TAMU.get(k); };
const linkTamu = (name) => { const u = new URL(LINK); u.searchParams.set("to", name); u.searchParams.set("u", kode(name)); return u.href; };
const DEWI = "Dewi Lestari", ANDI = "Bapak Andi & Ibu Rina";
// Daftar tamu impor (kategori dan jumlah orang di kartu hasil scan, guest_tokens 028).
const IMPOR = { [DEWI]: ["Sahabat", 2], [ANDI]: ["Keluarga", 2] };
// Jam virtual: berjalan dari MULAI sejak skrip dimulai (sama dengan jam halaman).
const T0 = Date.now(), sekarang = () => new Date(MULAI + (Date.now() - T0)).toISOString();
const jam = (menit) => new Date(MULAI + menit * 6e4).toISOString();
const label = (s) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date(s));
// RSVP Rani & Dimas (bentuk = gatherWeddingData), 14 konfirmasi.
const RSVP = [
  ["Om Hendra & Tante Lia", "hadir", 2, "Selamat ya Rani dan Dimas, semoga sakinah mawaddah warahmah.", "Keluarga", -9000],
  [DEWI, "hadir", 2, "Bahagia selalu kalian berdua! Sampai ketemu di hari H 🤍", "Sahabat", -8800],
  [ANDI, "hadir", 2, "Selamat menempuh hidup baru, Nak Rani.", "Keluarga", -8600],
  ["Budi Santoso", "hadir", 1, "Barakallahu lakuma, lancar sampai hari H.", "Kantor", -8400],
  ["Sari Wulandari", "tidak", 1, "Maaf belum bisa hadir, doa terbaik untuk kalian.", "Sahabat", -8200],
  ["Keluarga Besar Surya", "hadir", 4, "Selamat menempuh hidup baru, Nak.", "Keluarga", -8000],
  ["Andi Pratama", "hadir", 1, "Congrats bro Dimas!", "Kantor", -7000],
  ["Bu Ratna", "ragu", 1, "", "Tetangga", -6000],
  ["Tim Marketing PT Sinar Jaya", "hadir", 3, "Selamat untuk Dimas dan Rani, semoga langgeng.", "Kantor", -5000],
  ["Nadia Putri", "hadir", 1, "", "Sahabat", -4000],
  ["Pak RT Wijaya", "tidak", 1, "", "Tetangga", -3000],
  ["Fajar Nugroho", "hadir", 1, "", "Sahabat", -2600],
  ["Lina Marlina", "hadir", 1, "Cantik banget undangannya! Selamat ya 🎉", "Sahabat", -2000],
  ["Ayu Kartika", "hadir", 2, "", "Kantor", -1500],
].map(([name, attendance, guests_count, message, side, m], i) => ({ id: 100 + i, wedding_id: W, name, phone: "", attendance, guests_count, session: "", message, side,
  arrival_time: "", reply_message: null, replied_at: null, is_visible: 1, created_at: jam(m), created_at_label: label(jam(m)), replied_at_label: "" }));
const KOMENTAR = RSVP.filter((r) => r.message).map((r, i) => ({ id: 200 + i, wedding_id: W, name: r.name, message: r.message, reply_message: null, replied_at: null, is_visible: 1,
  created_at: r.created_at, created_at_label: r.created_at_label, replied_at_label: "" }));
const TAMU = RSVP.map((r, i) => ({ wedding_id: W, token: kode(r.name), guest_name: r.name, view_count: 1 + (i % 3), first_viewed: jam(-9500 + i * 300), last_viewed: jam(-1000 + i * 30),
  created_at: jam(-9600), device_quota: null, devices: 1, last_viewed_label: label(jam(-1000 + i * 30)), created_at_label: label(jam(-9600)) }));
// Check-in sebelum video dimulai (HP penerima tamu lain), lalu yang dicatat di video ini.
const AWAL = [["Om Hendra & Tante Lia", -24], ["Keluarga Besar Surya", -21], ["Budi Santoso", -17], ["Tim Marketing PT Sinar Jaya", -12], ["Nadia Putri", -8], ["Lina Marlina", -3]];
const CHECKIN = new Map(AWAL.map(([n, m]) => [kode(n), { token: kode(n), guest_name: n, first_at: jam(m), last_at: jam(m), count: 1, staff_name: null }]));
const rekap = () => {
  const checkins = [...CHECKIN.values()].sort((a, b) => b.first_at.localeCompare(a.first_at)).map((c) => ({ ...c, first_at_label: label(c.first_at) }));
  const hadir = RSVP.filter((r) => r.attendance === "hadir");
  return { ok: true, weddingId: W, open_all: false, access: null, event: { title: "Resepsi", start: "2027-02-14T11:00", tz: "+07:00" },
    summary: { total: RSVP.length, hadir: hadir.length, tidak: RSVP.filter((r) => r.attendance === "tidak").length, ragu: RSVP.filter((r) => r.attendance === "ragu").length,
      total_orang: hadir.reduce((n, r) => n + r.guests_count, 0), checkin: checkins.length, ucapan: KOMENTAR.length, views_total: TAMU.reduce((n, g) => n + g.view_count, 0), guests_opened: TAMU.length },
    rsvp: RSVP, comments: KOMENTAR, guest_views: TAMU, checkins };
};
// /checkin (= handleCheckin): tanpa nama/kode = tanda PIN benar (invalid_params); pindai ulang = already, jam pertama.
function checkin(b) {
  if (String(b.weddingId) !== W || ![PIN].includes(String(b.pin))) return { ok: false, error: "pin_invalid" };
  if (!b.to || !b.u) return { ok: false, error: "invalid_params" };
  if (b.u !== kode(b.to)) return { ok: false, error: "invalid_token" };
  const now = sekarang(), c = CHECKIN.get(b.u) || { token: b.u, guest_name: b.to, first_at: now, count: 0, staff_name: null };
  c.count++; c.last_at = now; CHECKIN.set(b.u, c);
  const [category, pax] = IMPOR[b.to] || [null, null];
  return { ok: true, name: b.to, already: c.count > 1, at: c.first_at, count: c.count, category, pax };
}
const dicatat = [];
function api(jalur, body) {
  if (jalur === "/sign-tokens") return String(body.pin) === PIN ? { ok: true, weddingId: W, tokens: {} } : { ok: false, error: "pin_invalid" };
  if (jalur === "/rekap") return rekap();
  if (jalur === "/checkin") { const r = checkin(body); if (body.to) dicatat.push(r); return r; }
  return { ok: true };
}

// ---- Gambar kamera (960 x 720, kamera belakang; jendela persegi menampilkan tengahnya): meja penerima tamu, HP tamu ----
globalThis.window = {};
qrRuntime.runtimes["nk-qr"]();
// QR masuk persis seperti nk-checkin (sections/checkin.js): hitam di atas putih, zona sunyi 4 modul.
function qrSvg(text) {
  const rows = window.NikahKit.qr(text), n = rows.length, s = n + 8;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (rows[y][x]) d += "M" + x + " " + y + "h1v1h-1z";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${s} ${s}" shape-rendering="crispEdges"><rect x="-4" y="-4" width="${s}" height="${s}" fill="#fff"/><path fill="#000" d="${d}"/></svg>`;
}
const LATAR = `<div style="position:absolute;inset:-40px;filter:blur(16px);
  background:radial-gradient(70px 70px at 140px 150px,rgba(255,236,190,.95),transparent 70%),radial-gradient(54px 54px at 820px 120px,rgba(255,232,180,.9),transparent 70%),
  radial-gradient(90px 90px at 700px 240px,rgba(255,244,214,.7),transparent 70%),radial-gradient(160px 120px at 150px 520px,rgba(214,150,160,.85),transparent 70%),
  radial-gradient(120px 100px at 230px 470px,rgba(240,236,226,.95),transparent 70%),radial-gradient(140px 110px at 860px 560px,rgba(196,170,120,.7),transparent 70%),
  linear-gradient(#c9b08c 0,#b9996f 52%,#efe7da 58%,#e3d8c6 100%)"></div>`;
function adegan(nama, redup) {
  const isi = !nama ? "" : `<div style="position:absolute;left:290px;top:58px;width:380px;height:760px;border-radius:56px;background:#1c1c1e;padding:13px;transform:rotate(-5deg);
      box-shadow:0 30px 60px rgba(40,25,10,.45)">
    <div style="position:relative;width:100%;height:100%;border-radius:44px;overflow:hidden;background:#eceae6;text-align:center">
      <div style="margin:96px 26px 0;padding:18px 0 16px;border-radius:22px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.12)">
        <div style="width:250px;margin:0 auto;border-radius:12px;overflow:hidden${redup ? ";filter:blur(5px)" : ""}">${qrSvg(linkTamu(nama))}</div>
        <div style="margin-top:12px;font:700 22px -apple-system,Helvetica,sans-serif;color:#3b2a1a">${nama.replace(/&/g, "&amp;")}</div>
      </div>
      ${redup ? `<div style="position:absolute;inset:0;background:rgba(10,8,6,.72)"></div><div style="position:absolute;left:-40px;top:120px;width:520px;height:90px;transform:rotate(-24deg);background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.28),rgba(255,255,255,0))"></div>` : ""}
    </div>
  </div>
  <div style="position:absolute;left:236px;top:560px;width:120px;height:210px;border-radius:60px;background:linear-gradient(90deg,#c98d68,#dca582);transform:rotate(-18deg);box-shadow:0 10px 24px rgba(60,30,10,.35)"></div>`;
  return `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;width:960px;height:720px;overflow:hidden;position:relative;background:#c9b08c}</style>${LATAR}${isi}`;
}
const KAMERA = { meja: adegan(""), dewi: adegan(DEWI), andi: adegan(ANDI, true) };

// ---- Server lokal: dashboard asli dengan alamat worker diganti /api server ini ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  if (url.pathname.startsWith("/api/")) {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => { res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }); res.end(JSON.stringify(api(url.pathname.slice(4), raw ? JSON.parse(raw) : {}))); });
    return;
  }
  if (url.pathname === "/kelola") return kirim("text/html; charset=utf-8", fs.readFileSync(PANEL, "utf8").split(WORKER).join(`http://127.0.0.1:${server.address().port}/api`));
  const k = /^\/kamera\/([a-z]+)$/.exec(url.pathname);
  if (k && KAMERA[k[1]]) return kirim("text/html; charset=utf-8", KAMERA[k[1]]);
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const LOKAL = `http://127.0.0.1:${server.address().port}`;

const CHROME = process.env.CHROME || "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
const prof = fs.mkdtempSync("/tmp/layar-prof-");
const Y4M = path.join(prof, "kamera.y4m");
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${prof}`, "--hide-scrollbars", "--force-color-profile=srgb", "--lang=id-ID",
  "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", `--use-file-for-fake-video-capture=${Y4M}`, "--autoplay-policy=no-user-gesture-required",
  `--window-size=${HP.width},${HP.height}`, "about:blank"], { stdio: "ignore" });
console.log("chrome pid", chrome.pid);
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
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  throw new Error(`tidak muncul: ${what}`);
};
const selesai = () => { try { ws.close(); } catch {} chrome.kill(); server.close(); };
process.on("uncaughtException", (e) => { console.error(e); selesai(); process.exit(1); });
process.on("unhandledRejection", (e) => { console.error(e); selesai(); process.exit(1); });

// Semua dokumen (juga iframe srcdoc): jam berjalan dari MULAI, pembaca QR menunggu top.__pindai.
await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${MULAI} - ${T0};
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
  const boleh = () => { try { return !!top.__pindai; } catch (_) { return true; } };
  if (globalThis.BarcodeDetector) { const d = BarcodeDetector.prototype.detect; BarcodeDetector.prototype.detect = function (s) { return boleh() ? d.call(this, s) : Promise.resolve([]); }; }
  let q; Object.defineProperty(globalThis, "jsQR", { configurable: true, get() { return q && ((...a) => (boleh() ? q(...a) : null)); }, set(v) { q = v; } });
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setFocusEmulationEnabled", { enabled: true });

// Gambar kamera: tangkapan adegan 960 x 720 → Y4M (2 bingkai). Ditulis ke berkas baru lalu dipindah ke Y4M (inode baru).
const Y4M_SIAP = {};
await send("Emulation.setDeviceMetricsOverride", { width: 960, height: 720, deviceScaleFactor: 1, mobile: false });
for (const nama of Object.keys(KAMERA)) {
  await send("Page.navigate", { url: `${LOKAL}/kamera/${nama}` });
  await until(`document.readyState === "complete"`, "kamera " + nama);
  await sleep(300);
  const png = path.join(prof, `kamera-${nama}.png`);
  fs.writeFileSync(png, Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64"));
  Y4M_SIAP[nama] = path.join(prof, `kamera-${nama}.y4m`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-loop", "1", "-i", png, "-frames:v", "2", "-r", "10", "-pix_fmt", "yuv420p", Y4M_SIAP[nama]]);
}
const kamera = (nama) => fs.copyFileSync(Y4M_SIAP[nama], Y4M);
kamera("meja");

await send("Emulation.setDeviceMetricsOverride", HP);
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
await send("Emulation.setUserAgentOverride", { userAgent: UA_HP, platform: "iPhone" });

// Kotak elemen (px CSS dari pojok kiri atas isi web): "pemilih", "ck:pemilih" (iframe Check-in tamu), "rekap:pemilih"
// (iframe Tamu, ucapan, dan pengaturan), akhiran "|teks".
const KOTAK = `(spec) => {
  const out = {};
  const frame = (t) => [...document.querySelectorAll("iframe")].find((f) => f.title === t && !f.hidden);
  for (const [key, raw] of Object.entries(spec)) {
    let doc = document, ox = 0, oy = 0, sel = raw, lo = 0, hi = innerHeight;
    const m = /^(ck|rekap):(.*)$/.exec(raw);
    if (m) { const f = frame(m[1] === "ck" ? "Check-in tamu" : "Tamu, ucapan, dan pengaturan"); if (!f) continue; doc = f.contentDocument; const b = f.getBoundingClientRect(); ox = b.left; oy = b.top; lo = b.top; hi = b.bottom; sel = m[2]; }
    const [css, text] = sel.split("|");
    const el = [...doc.querySelectorAll(css)].find((n) => (!text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)) && n.getBoundingClientRect().width > 0);
    if (!el) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    // Hanya bagian yang tampak: elemen di dalam iframe terpotong tepi iframe (misalnya tab bawah menutupi ujung daftar).
    const top = Math.max(b.top + oy, lo), bottom = Math.min(b.bottom + oy, hi);
    if (bottom <= top) continue;
    out[key] = [b.left + ox, top, b.width, bottom - top].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
const settle = () => js(`(async () => {
  const docs = [document, ...[...document.querySelectorAll("iframe")].map((f) => f.contentDocument).filter(Boolean)];
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...docs.flatMap((d) => [...d.images].filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); }))),
    ...docs.flatMap((d) => d.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {})))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);
const manifest = { hp: [HP.width, HP.height], mulai: new Date(MULAI).toISOString(), layar: {} };
async function foto(name, spec = {}) {
  await settle();
  await sleep(400);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)})`);
  const r = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
const tap = (sel) => js(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...document.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error(${JSON.stringify("tidak ada: " + sel)}); el.click(); return true; })()`);
const CK = `[...document.querySelectorAll("iframe")].find((f) => f.title === "Check-in tamu").contentDocument`;
const ck = (expr) => js(`(() => { const d = ${CK}; return (${expr})(d); })()`);
const ckSiap = (expr, what, ms) => until(`(() => { const f = [...document.querySelectorAll("iframe")].find((f) => f.title === "Check-in tamu" && !f.hidden); const d = f && f.contentDocument; return !!d && !!d.body && (${expr})(d); })()`, what, ms);
const rekapSiap = (what) => until(`(() => { const f = [...document.querySelectorAll("iframe")].find((f) => f.title === "Tamu, ucapan, dan pengaturan" && !f.hidden); return !!f && document.getElementById("loading").hidden && !!f.contentDocument.body && f.contentDocument.body.innerText.length > 50; })()`, "rekap " + what);
const REKAP = `[...document.querySelectorAll("iframe")].find((f) => f.title === "Tamu, ucapan, dan pengaturan").contentDocument`;
const rk = (expr) => js(`(() => { const d = ${REKAP}; return (${expr})(d); })()`);
// Video kamera benar-benar menampilkan gambar (bukan hitam): bingkai pertama sudah tiba.
const videoJalan = (what) => ckSiap(`(d) => { const v = d.getElementById("video"); return !v.hidden && v.readyState >= 2 && v.videoWidth > 0 && d.getElementById("cameraBtn").textContent === "Tutup kamera"; }`, what);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// 1. Masuk: link Kelola undangan dari pesan serah terima (w dan link lengkap: kolom Link undangan tidak muncul), PIN, Masuk.
const KELOLA = `/kelola?w=${W}&link=${encodeURIComponent(LINK)}`;
const GERBANG = { kartu: "#gate .card", judul: "#gateTitle", pin: "#pinInput", masuk: "#gateSubmit" };
await send("Page.navigate", { url: LOKAL + KELOLA });
await until(`!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang");
await foto("gerbang", GERBANG);
await js(`document.getElementById("pinInput").focus(), true`);
await send("Input.insertText", { text: PIN });
await foto("gerbang-pin", GERBANG);
await tap("#gateSubmit");
await until(`document.getElementById("gate").hidden`, "masuk");
await rekapSiap("beranda");
await sleep(2800); // toast masuk hilang
const RAIL = { rail: ".rail", beranda: `.rail [data-tab="beranda"]`, tamu: `.rail [data-tab="tamu"]`, harih: `.rail [data-tab="hari-h"]`, me: "#meBtn" };
await foto("beranda", { ...RAIL, datang: "rekap:.stat|Sudah datang" });

// 2. Hari-H: layar Scan tamu.
await tap(`.rail [data-tab="hari-h"]`);
await ckSiap(`(d) => !d.getElementById("scanner").hidden && document.getElementById("loading").hidden`, "Scan tamu");
await js(`document.activeElement && document.activeElement.blur(), true`);
const SCAN = { ...RAIL, judul: "ck:#scanTitle", tag: "ck:#weddingTag", kamera: "ck:#cameraBtn", label: "ck:.ck-label", kolom: "ck:.cbox", input: "ck:#linkInput", kirim: "ck:#manualSubmit" };
await foto("scan", SCAN);
console.log("  pembaca:", await ck(`(d) => d.defaultView.BarcodeDetector ? "BarcodeDetector" : typeof d.defaultView.jsQR`));

// 3. Buka kamera: meja penerima tamu (belum ada QR).
const KAM = { ...SCAN, stage: "ck:#stage", video: "ck:#video", aim: "ck:.ck-aim", pesan: "ck:#cameraMsg" };
await ck(`(d) => d.getElementById("cameraBtn").click()`);
await videoJalan("kamera meja");
await sleep(600);
await foto("kamera", KAM);

// 4. Tamu menunjukkan QR: kamera dibuka ulang dengan gambar HP Dewi; pembaca belum jalan.
const ulang = async (nama) => {
  await ck(`(d) => d.getElementById("cameraBtn").click()`);
  await ckSiap(`(d) => d.getElementById("cameraBtn").textContent === "Buka kamera"`, "kamera tertutup");
  await sleep(500);
  kamera(nama);
  await ck(`(d) => d.getElementById("cameraBtn").click()`);
  await videoJalan("kamera " + nama);
  await sleep(600);
};
await ulang("dewi");
await foto("kamera-qr", KAM);

// 5. Terbaca: kartu hijau Selamat datang, tamu masuk daftar Check-in di perangkat ini.
const HASIL = { ...KAM, hasil: "ck:#result", nama: "ck:#resultName", judulHasil: "ck:#resultTitle", info: "ck:#resultInfo" };
await js(`window.__pindai = true`);
await ckSiap(`(d) => d.getElementById("result").dataset.kind === "ok" && !d.getElementById("result").hidden`, "kartu hijau", 20000);
await js(`window.__pindai = false`);
await foto("kamera-ok", { ...HASIL, daftar: "ck:#recentBox" });
console.log("  hasil:", await ck(`(d) => d.getElementById("result").innerText.replace(/\\s+/g, " ")`));

// 6. QR yang sama dipindai lagi (kamera dibuka ulang, jadi pemindai lupa QR tadi): kartu kuning.
await ulang("dewi");
await js(`window.__pindai = true`);
await ckSiap(`(d) => d.getElementById("result").dataset.kind === "warn"`, "kartu kuning", 20000);
await js(`window.__pindai = false`);
await foto("kamera-warn", HASIL);
console.log("  hasil:", await ck(`(d) => d.getElementById("result").innerText.replace(/\\s+/g, " ")`));

// 7. QR redup tidak terbaca: tempel link tamu, tombol kirim hijau.
await ulang("andi");
await foto("kamera-redup", HASIL);
await ck(`(d) => { d.getElementById("linkInput").focus(); return true; }`);
await send("Input.insertText", { text: linkTamu(ANDI) });
await ck(`(d) => { const i = d.getElementById("linkInput"); i.scrollLeft = 0; i.setSelectionRange(0, 0); return true; }`);
await foto("tempel", HASIL);
await ck(`(d) => { d.getElementById("linkInput").blur(); d.getElementById("manualSubmit").click(); return true; }`);
await ckSiap(`(d) => d.getElementById("resultName").textContent === ${JSON.stringify(ANDI)} && d.getElementById("linkInput").value === ""`, "kartu Andi");
await foto("tempel-ok", { ...HASIL, daftar: "ck:#recentBox" });
console.log("  hasil:", await ck(`(d) => d.getElementById("result").innerText.replace(/\\s+/g, " ")`));

// 8. Daftar Check-in di perangkat ini (digulir), lalu Tutup kamera.
const gulir = await ck(`(d) => { const b = d.getElementById("recentBox"), w = d.defaultView, se = d.scrollingElement; se.scrollTop = se.scrollHeight; return [se.scrollTop, se.scrollHeight, w.innerHeight]; }`);
console.log("  gulir:", gulir);
await foto("daftar", { ...RAIL, daftar: "ck:#recentBox", judulDaftar: "ck:#recentTitle", andi: `ck:#recent .row|${ANDI}`, dewi: `ck:#recent .row|${DEWI}` });
await ck(`(d) => { d.scrollingElement.scrollTop = 0; return true; }`);
await sleep(300);
await foto("kamera-tutup", HASIL); // tepat sebelum Tutup kamera
await ck(`(d) => d.getElementById("cameraBtn").click()`);
await ckSiap(`(d) => d.getElementById("cameraBtn").textContent === "Buka kamera"`, "kamera tertutup");
await foto("tutup", { ...RAIL, kamera: "ck:#cameraBtn", daftar: "ck:#recentBox", hasil: "ck:#result" });

// 9. Selesai acara: menu akun (lingkaran inisial) > Keluar.
// Avatar diketuk dengan sentuhan asli, bukan .click() skrip: fokus yang dipindah menu ke pilihan pertama tanpa cincin, seperti di HP.
const ketukAsli = async (css) => {
  const [x, y] = await js(`(() => { const r = document.querySelector(${JSON.stringify(css)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
};
await ketukAsli("#meBtn");
await until(`!document.getElementById("meMenu").hidden`, "menu akun");
const MENU = { ...RAIL, menu: "#meMenu", who: "#meMenu .who", keluar: "#logoutBtn" };
await foto("menu", MENU);
await tap("#logoutBtn");
await until(`!document.getElementById("gate").hidden`, "keluar");
await js(`document.activeElement && document.activeElement.blur(), true`);
await foto("keluar", { ...GERBANG, pesan: "#gateMsg" });
console.log("  keluar:", await js(`document.getElementById("gateMsg").textContent`));

// 10. Pengantin: Beranda (Sudah datang) dan tab Tamu dengan saringan Sudah datang.
await js(`document.getElementById("pinInput").focus(), true`);
await send("Input.insertText", { text: PIN });
await tap("#gateSubmit");
await until(`document.getElementById("gate").hidden`, "masuk pengantin");
// Sesudah Keluar alamatnya masih #hari-h, jadi dashboard membuka Hari-H lagi; pengantin pindah ke Beranda.
await tap(`.rail [data-tab="beranda"]`);
await rekapSiap("beranda pengantin");
await sleep(2800);
await foto("beranda-datang", { ...RAIL, datang: "rekap:.stat|Sudah datang", muat: "rekap:#refreshBtn" });
console.log("  stat:", await rk(`(d) => [...d.querySelectorAll(".stat")].map((s) => s.innerText.replace(/\\s+/g, " ")).join(" | ")`));
await tap(`.rail [data-tab="tamu"]`);
await sleep(800);
await rekapSiap("tamu");
await foto("tamu", { ...RAIL, muat: "rekap:#refreshBtn" });
// Saringan Sudah datang ada di ujung kanan baris saringan: digeser dulu seperti jari menggeser baris itu.
await rk(`(d) => { d.querySelector('[data-attend="datang"]').scrollIntoView({ block: "nearest", inline: "end" }); return true; }`);
await sleep(600);
await foto("tamu-gulir", { ...RAIL, saringan: `rekap:[data-attend="datang"]` });
await rk(`(d) => { d.querySelector('[data-attend="datang"]').click(); return true; }`);
await sleep(800);
await foto("tamu-datang", { ...RAIL, saringan: `rekap:[data-attend="datang"]`, jam: `rekap:.chip.hadir|Datang`, muat: "rekap:#refreshBtn" });
console.log("  tamu datang:", await rk(`(d) => d.body.innerText.match(/Datang \\d\\d\\.\\d\\d/g)`));
console.log("  dicatat:", JSON.stringify(dicatat));

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
selesai();
await sleep(400);
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
