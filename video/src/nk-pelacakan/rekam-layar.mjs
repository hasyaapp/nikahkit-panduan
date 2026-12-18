// node src/nk-pelacakan/rekam-layar.mjs [pelacakan|pengaturan|beranda ...]  →  public/nk-<video>/layar/*.png (isi web Safari
// iPhone 402 x 728, 3x) dan src/nk-<video>/layar.json (kotak elemen per layar, px CSS dari pojok kiri atas isi web). Tanpa
// argumen: ketiganya. Klip panduan tanpa narasi untuk halaman Pelacakan, Pengaturan undangan, dan Beranda.
// Yang asli: Dashboard pasangan hasil build (nikahkit/dist/marketing/dashboard.html) dengan profil Safari iPhone di alamat
// /kelola seperti link serah terima, mode PIN. API worker diganti tiruan lokal (bentuk /rekap = server/tamu-publik.mjs
// gatherWeddingData; /device-reset, /guest-pin, /open-all seperti server/akses-undangan.mjs), data contoh Rani & Dimas,
// Undangan khusus mode "+ PIN untuk HP baru" 2 perangkat, tanpa menyentuh produksi. Jam beku 25 Nov 2026 19.42 WIB.
// CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: data contoh dan penghubung Chrome disalin dari nk-dashboard-pengantin/rekam-layar.mjs; pindahkan ke alat/ saat
// seri selesai dibuat ulang.
import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const REPO = path.join(here, "..", "..", "..", "..");
const PUBLIC = path.join(here, "..", "..", "public");
const DASHBOARD = path.join(REPO, "nikahkit", "dist", "marketing", "dashboard.html");
const WORKER = /https:\/\/(?:wedding-guestbook\.nikahin\.workers\.dev|api\.nikahin\.id)/; // host API lama dan baru
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const HP = { width: 402, height: 728, deviceScaleFactor: 3, mobile: true };
const UA_HP = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const VIDEO = PILIH.length ? PILIH : ["pelacakan", "pengaturan", "beranda"];

// ---- Data contoh: 12 konfirmasi, 8 ucapan, 27 dari 40 tautan tamu dibuka (= nk-dashboard-pengantin) ----
const W = "365671", LINK = "https://tokomu.myscalev.com/rani-dimas", PIN = "482190";
const BUDI = "Budi Santoso";
const jam = (menit) => new Date(SEKARANG + menit * 6e4).toISOString();
const label = (s) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date(s));
const RSVP = [
  ["Om Hendra & Tante Lia", "hadir", 2, "Selamat ya Rani dan Dimas, semoga sakinah mawaddah warahmah.", "Keluarga", -35, "6281355512345"],
  ["Dewi Lestari", "hadir", 2, "Bahagia selalu kalian berdua! Sampai ketemu di hari H 🤍", "Sahabat", -80, "6282198765432"],
  [BUDI, "hadir", 1, "Barakallahu lakuma, lancar sampai hari H.", "Kantor", -150, ""],
  ["Sari Wulandari", "tidak", 1, "Maaf belum bisa hadir, doa terbaik untuk kalian.", "Sahabat", -260, "6285711223344"],
  ["Keluarga Besar Surya", "hadir", 4, "Selamat menempuh hidup baru, Nak.", "Keluarga", -400, ""],
  ["Andi Pratama", "hadir", 1, "Congrats bro Dimas!", "Kantor", -700, ""],
  ["Bu Ratna", "ragu", 1, "", "Tetangga", -900, "6281388776655"],
  ["Tim Marketing PT Sinar Jaya", "hadir", 3, "Selamat untuk Dimas dan Rani, semoga langgeng.", "Kantor", -1300, ""],
  ["Nadia Putri", "hadir", 1, "", "Sahabat", -1600, "6281299887766"],
  ["Pak RT Wijaya", "tidak", 1, "", "Tetangga", -2000, "6281377665544"],
  ["Fajar Nugroho", "hadir", 1, "", "Sahabat", -2600, "6285655443322"],
  ["Lina Marlina", "hadir", 1, "Cantik banget undangannya! Selamat ya 🎉", "Sahabat", -3100, ""],
].map(([name, attendance, guests_count, message, side, m, phone], i) => ({ id: 100 + i, wedding_id: W, name, phone, attendance, guests_count, session: "", message, side,
  arrival_time: "", reply_message: null, replied_at: null, is_visible: 1, created_at: jam(m), created_at_label: label(jam(m)), replied_at_label: "" }));
const KOMENTAR = RSVP.filter((r) => r.message).map((r) => ({ id: r.id, wedding_id: W, name: r.name, message: r.message, reply_message: null, replied_at: null, is_visible: 1,
  created_at: r.created_at, created_at_label: r.created_at_label, replied_at_label: "" }));
const ABJAD = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const kode = (name) => [...crypto.createHash("sha256").update(name.toLowerCase()).digest()].slice(0, 6).map((b) => ABJAD[b % ABJAD.length]).join("");
const AKSES = { mode: "pin", quota: 2 };
const state = { devices: 2, buka: false, pinTamu: "731904" };
function rekapData() {
  const TAMU = Array.from({ length: 40 }, (_, i) => {
    const buka = i < 27, m = -30 - i * 97, guest_name = (RSVP[i] && RSVP[i].name) || `Tamu ${i + 1}`;
    const devices = guest_name === BUDI ? state.devices : buka ? 1 : 0;
    return { wedding_id: W, token: kode(guest_name), guest_name, view_count: buka ? (guest_name === BUDI ? 4 : 1 + (i % 3)) : 0, first_viewed: buka ? jam(m - 60) : null,
      last_viewed: buka ? jam(m) : null, created_at: jam(-4400), device_quota: AKSES.quota, devices, last_viewed_label: buka ? label(jam(m)) : "", created_at_label: label(jam(-4400)) };
  });
  return { weddingId: W, open_all: state.buka, access: { ...AKSES, guest_pin: state.pinTamu }, event: { title: "Akad Nikah", start: "2027-02-14T08:00", tz: "+07:00" },
    summary: { total: 12, hadir: 9, tidak: 2, ragu: 1, total_orang: 17, checkin: 0, ucapan: KOMENTAR.length, views_total: TAMU.reduce((n, g) => n + g.view_count, 0), guests_opened: 27 },
    rsvp: RSVP, comments: KOMENTAR, guest_views: TAMU, checkins: [] };
}
function api(route, body) {
  if (route === "/sign-tokens") return { ok: true, weddingId: W, tokens: {}, ...(body.link ? { couple: "Rani & Dimas" } : {}) };
  if (route === "/rekap") return { ok: true, ...rekapData() };
  if (route === "/device-reset") { state.devices = 0; return { ok: true }; }
  if (route === "/guest-pin") { state.pinTamu = "258316"; return { ok: true, guest_pin: state.pinTamu }; }
  if (route === "/open-all") { state.buka = body.open === true; return { ok: true, open: state.buka }; }
  return { ok: true };
}

// ---- Server lokal: dashboard asli di /kelola dengan alamat worker diganti /api server ini ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname.startsWith("/api/")) {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(api(url.pathname.slice(4), raw ? JSON.parse(raw) : {}))); });
    return;
  }
  if (url.pathname === "/kelola") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(fs.readFileSync(DASHBOARD, "utf8").split(WORKER).join(`http://127.0.0.1:${server.address().port}/api`));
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
  `--window-size=${HP.width},${HP.height}`, "about:blank"], { stdio: "ignore" });
const tutup = () => { try { chrome.kill(); } catch {} server.close(); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); };
process.on("exit", () => { try { chrome.kill(); } catch {} });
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
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++seq;
  pending.set(i, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); return; }
});
const js = async (expr) => {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 80)}: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
  return r.result.value;
};
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  throw new Error(`tidak muncul: ${what}`);
};

await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${SEKARANG} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setFocusEmulationEnabled", { enabled: true });
await send("Emulation.setDeviceMetricsOverride", HP);
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
await send("Emulation.setUserAgentOverride", { userAgent: UA_HP, platform: "iPhone" });

// Kotak elemen: "pemilih", "share:pemilih" (iframe Kirim undangan), "rekap:pemilih" (iframe Tamu, ucapan, dan
// pengaturan), akhiran "|teks".
const KOTAK = `(spec) => {
  const out = {};
  const frame = (t) => [...document.querySelectorAll("iframe")].find((f) => f.title === t && !f.hidden);
  for (const [key, raw] of Object.entries(spec)) {
    let doc = document, dx = 0, dy = 0, sel = raw;
    const m = /^(share|rekap):(.*)$/.exec(raw);
    if (m) { const f = frame(m[1] === "share" ? "Kirim undangan" : "Tamu, ucapan, dan pengaturan"); if (!f) continue; doc = f.contentDocument; const b = f.getBoundingClientRect(); dx = b.left; dy = b.top; sel = m[2]; }
    const [css, text] = sel.split("|");
    const el = [...doc.querySelectorAll(css)].find((n) => (!text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)) && n.getBoundingClientRect().width);
    if (!el) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    out[key] = [b.left + dx, b.top + dy, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
let OUT, manifest;
async function foto(name, spec = {}, extra = {}) {
  await settle();
  await sleep(300);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)})`);
  const r = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...extra };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
const frameJs = (title) => (expr) => js(`(() => { const d = [...document.querySelectorAll("iframe")].find((f) => f.title === ${JSON.stringify(title)}).contentDocument; return (${expr})(d); })()`);
const share = frameJs("Kirim undangan"), rekap = frameJs("Tamu, ucapan, dan pengaturan");
const shareSiap = (cond, what) => until(`(() => { const f = [...document.querySelectorAll("iframe")].find((f) => f.title === "Kirim undangan" && !f.hidden); const d = f && f.contentDocument; return !!d && (${cond})(d); })()`, what);
const rekapSiap = (cond, what) => until(`(() => { const f = [...document.querySelectorAll("iframe")].find((f) => f.title === "Tamu, ucapan, dan pengaturan" && !f.hidden); const d = f && f.contentDocument; return !!d && document.getElementById("loading").hidden && (${cond})(d); })()`, what);
const tab = (t) => js(`document.querySelector('.tab[data-tab="${t}"]').click(), true`);
const RAIL = { beranda: '.tab[data-tab="beranda"]', kirim: '.tab[data-tab="kirim"]', tamu: '.tab[data-tab="tamu"]', ucapan: '.tab[data-tab="ucapan"]', harih: '.tab[data-tab="hari-h"]', me: "#meBtn" };
// Semua yang tergulir di iframe Tamu, ucapan, dan pengaturan kembali ke atas (gulir Beranda terbawa ke tab lain).
const keAtas = () => rekap(`(d) => { for (const el of [d.scrollingElement, ...d.querySelectorAll("*")]) if (el && el.scrollTop) el.scrollTop = 0; return true; }`);

// Avatar diketuk dengan sentuhan asli, bukan .click() skrip: fokus yang dipindah menu ke pilihan pertama tanpa cincin, seperti di HP.
const ketukAsli = async (css) => {
  const [x, y] = await js(`(() => { const r = document.querySelector(${JSON.stringify(css)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
};
const menuAkun = async () => { await ketukAsli("#meBtn"); await until(`!document.getElementById("meMenu").hidden`, "menu akun"); };
const lihat = (t) => rekapSiap(`(d) => d.getElementById("panelTitle").textContent === ${JSON.stringify(t)}`, t);
async function masuk() {
  state.devices = 2; state.buka = false; state.pinTamu = "731904";
  // PIN diingat per tab (sessionStorage): video berikutnya mulai dari gerbang lagi.
  await js(`(() => { try { sessionStorage.clear(); localStorage.clear(); } catch {} return true; })()`);
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/kelola?w=${W}&link=${encodeURIComponent(LINK)}` });
  await until(`!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang PIN");
  await js(`document.getElementById("pinInput").focus()`);
  await send("Input.insertText", { text: PIN });
  await js(`document.getElementById("gateSubmit").click()`);
  await rekapSiap(`(d) => { const v = d.getElementById("homeView"); return v && !v.hidden; }`, "Beranda");
  await sleep(2800); // toast "Berhasil masuk." hilang dulu
}
const BERANDA = { ...RAIL, judul: "rekap:#panelTitle", mundur: "rekap:#countdown", estimasi: "rekap:.attendance-card", refresh: "rekap:#refreshBtn", unduh: "rekap:#exportBtn" };

const JALAN = {
  // Pelacakan: menu akun > Pelacakan, saringan, detail Budi (Perangkat penuh), Buka kunci perangkat, PIN tamu > Ganti.
  async pelacakan() {
    await masuk();
    await foto("beranda", BERANDA);
    await menuAkun();
    await foto("akun-menu", { ...RAIL, menu: "#meMenu", pelacakan: '#meMenu [data-tab="pelacakan"]' });
    await js(`document.querySelector('#meMenu [data-tab="pelacakan"]').click(), true`);
    await lihat("Pelacakan");
    await sleep(800);
    await keAtas();
    const LACAK = { ...RAIL, judul: "rekap:#viewDescription", pin: "rekap:#guestPinBar", ganti: "rekap:#guestPinNew", saring: "rekap:#trackGroup",
      semua: 'rekap:#trackGroup [data-attend="semua"]', dibuka: 'rekap:#trackGroup [data-attend="dibuka"]', belum: 'rekap:#trackGroup [data-attend="belum-buka"]',
      penuh: 'rekap:#trackGroup [data-attend="penuh"]', budi: `rekap:#list [data-select]|${BUDI}`, baris: "rekap:#list [data-select]" };
    await foto("lacak", LACAK);
    console.log("  lacak:", await rekap(`(d) => [...d.querySelectorAll("#list [data-select]")].slice(0, 4).map((r) => r.innerText.replace(/\\s+/g, " ")).join(" | ")`));
    await rekap(`(d) => d.querySelector('#trackGroup [data-attend="belum-buka"]').click()`);
    await sleep(500);
    const { budi: _b, ...TANPA_BUDI } = LACAK;
    await foto("lacak-belum", TANPA_BUDI);
    console.log("  belum:", await rekap(`(d) => [...d.querySelectorAll("#list [data-select]")].slice(0, 3).map((r) => r.innerText.replace(/\\s+/g, " ")).join(" | ")`));
    await rekap(`(d) => d.querySelector('#trackGroup [data-attend="penuh"]').click()`);
    await sleep(500);
    await foto("lacak-penuh", LACAK);
    // Saringan kembali Semua (tak terlihat di HP selama detail terbuka): sesudah kunci dibuka, Budi tidak lagi Perangkat penuh.
    await rekap(`(d) => d.querySelector('#trackGroup [data-attend="semua"]').click()`);
    await sleep(400);
    await rekap(`(d) => [...d.querySelectorAll("#list [data-select]")].find((r) => r.textContent.includes(${JSON.stringify(BUDI)})).click()`);
    await rekapSiap(`(d) => (d.getElementById("detailTitle") || {}).textContent === ${JSON.stringify(BUDI)}`, "detail Budi");
    await sleep(800);
    // Gulir detail sampai Aktivitas undangan terlihat.
    await rekap(`(d) => { const h = [...d.querySelectorAll("#guestDetail .detail-section-title")].find((x) => /Aktivitas/.test(x.textContent)); h && h.scrollIntoView({ block: "start" }); return true; }`);
    await sleep(400);
    const DETAIL = { kembali: "rekap:[data-detail-back]", nama: "rekap:#detailTitle", menu: "rekap:[data-detail-menu]",
      aktivitas: "rekap:#guestDetail .detail-section-title|Aktivitas", status: "rekap:.detail-line|Perangkat penuh", perangkat: "rekap:.detail-line|Perangkat2/2" };
    await foto("lacak-detail", DETAIL);
    console.log("  detail:", await rekap(`(d) => d.getElementById("guestDetail").innerText.replace(/\\s+/g, " ").slice(0, 600)`));
    await rekap(`(d) => d.querySelector("[data-detail-menu]").click()`);
    await rekapSiap(`(d) => !d.getElementById("detailMenu").hidden`, "menu tamu");
    await foto("lacak-menu", { ...DETAIL, buka: 'rekap:[data-act="device-reset"]' });
    await rekap(`(d) => d.querySelector('[data-act="device-reset"]').click()`);
    await rekapSiap(`(d) => /Kunci perangkat dibuka/.test(d.getElementById("panelMsg").textContent)`, "kunci dibuka");
    await sleep(300);
    await foto("lacak-dibuka", { kembali: DETAIL.kembali, nama: DETAIL.nama, pesan: "rekap:#panelMsg", perangkat: "rekap:.detail-line|Perangkat0/2" },
      { pesan: await rekap(`(d) => d.getElementById("panelMsg").textContent`) });
    await sleep(2800);
    await rekap(`(d) => d.querySelector("[data-detail-back]").click()`);
    await sleep(500);
    await rekap(`(d) => d.querySelector('#trackGroup [data-attend="semua"]').click()`);
    await sleep(500);
    await keAtas();
    await foto("lacak-pin", LACAK);
    await rekap(`(d) => { d.defaultView.confirm = () => true; d.getElementById("guestPinNew").click(); }`);
    await rekapSiap(`(d) => /PIN tamu diganti/.test(d.getElementById("panelMsg").textContent)`, "PIN tamu diganti");
    await sleep(300);
    await foto("lacak-pin-baru", { ...LACAK, pesan: "rekap:#panelMsg" }, { pesan: await rekap(`(d) => d.getElementById("panelMsg").textContent`), pinTamu: state.pinTamu });
  },

  // Pengaturan undangan: menu akun > Pengaturan undangan, Buka untuk semua nyala lalu mati, Keluar.
  async pengaturan() {
    await masuk();
    await foto("beranda", BERANDA);
    await menuAkun();
    await foto("akun-menu", { ...RAIL, menu: "#meMenu", pengaturan: '#meMenu [data-tab="akun"]', keluar: "#logoutBtn" });
    await js(`document.querySelector('#meMenu [data-tab="akun"]').click(), true`);
    await rekapSiap(`(d) => !d.getElementById("settingsView").hidden`, "Pengaturan");
    await sleep(1200);
    const ATUR = { ...RAIL, judul: "rekap:#panelTitle", undangan: "rekap:#settingsWedding", lihat: "rekap:#settingsPreview", kirimAtur: "rekap:#settingsShare",
      akses: "rekap:.detail-section-title|Akses tamu", semua: "rekap:#openAllBtn", status: "rekap:#openAllState", keluar: "rekap:#settingsLogout" };
    await foto("pengaturan", ATUR);
    console.log("  pengaturan:", await rekap(`(d) => d.getElementById("settingsView").innerText.replace(/\\s+/g, " ")`));
    await rekap(`(d) => d.getElementById("openAllBtn").click()`);
    await rekapSiap(`(d) => d.getElementById("openAllState").textContent === "Aktif"`, "Buka untuk semua aktif");
    await sleep(300);
    await foto("semua-aktif", { ...ATUR, pesan: "rekap:#panelMsg" }, { pesan: await rekap(`(d) => d.getElementById("panelMsg").textContent`) });
    await sleep(2800);
    await rekap(`(d) => d.getElementById("openAllBtn").click()`);
    await rekapSiap(`(d) => d.getElementById("openAllState").textContent === "Mati" && /Kembali khusus tamu/.test(d.getElementById("panelMsg").textContent)`, "Buka untuk semua mati");
    await sleep(300);
    await foto("semua-mati", { ...ATUR, pesan: "rekap:#panelMsg" }, { pesan: await rekap(`(d) => d.getElementById("panelMsg").textContent`) });
    await sleep(2800);
    await menuAkun();
    await foto("akun-menu-2", { ...RAIL, menu: "#meMenu", keluar: "#logoutBtn" });
    await js(`document.getElementById("logoutBtn").click(), true`);
    await until(`!document.getElementById("gate").hidden`, "gerbang lagi");
    await sleep(600);
    await foto("keluar", { kartu: "#gateForm", judul: "#gateTitle", pin: "#pinInput", masuk: "#gateSubmit", pesan: "#gateMsg|Anda sudah keluar" },
      { gerbang: await js(`document.getElementById("gate").innerText.replace(/\\s+/g, " ")`) });
    console.log("  keluar:", manifest.layar.keluar.gerbang);
  },

  // Beranda: hitung mundur, estimasi, kartu angka, tombol cepat, grafik dan Kabar terbaru, Muat ulang dan Unduh CSV.
  async beranda() {
    await masuk();
    await foto("beranda", { ...BERANDA, stats: "rekap:#stats" });
    console.log("  beranda:", await rekap(`(d) => d.getElementById("homeView").innerText.replace(/\\s+/g, " ").slice(0, 900)`));
    const gulirKe = (sel) => rekap(`(d) => { const v = d.getElementById("homeView"), s = d.querySelector(${JSON.stringify(sel)}); let el = v; while (el && el.scrollHeight <= el.clientHeight + 2) el = el.parentElement; (el || d.scrollingElement).scrollTop += s.getBoundingClientRect().top - 70; return true; }`);
    await gulirKe("#stats");
    await foto("beranda-angka", { ...RAIL, stats: "rekap:#stats" });
    await gulirKe(".quick-actions");
    await foto("beranda-cepat", { ...RAIL, cepat: "rekap:.quick-actions", lihat: "rekap:#openInviteBtn", kirimCepat: "rekap:#shareInviteBtn", scan: "rekap:#checkinBtn" });
    await gulirKe("#trend");
    await foto("beranda-kabar", { ...RAIL, grafik: "rekap:#trend", kabar: "rekap:.section-heading|Kabar terbaru", semua: 'rekap:.section-heading [data-view="tamu"]' });
    await keAtas();
    await sleep(300);
    await foto("beranda-atas", BERANDA);
    await rekap(`(d) => { d.defaultView.URL.createObjectURL = () => "about:blank"; HTMLAnchorElement.prototype.click = function () {}; d.defaultView.HTMLAnchorElement.prototype.click = function () {}; d.getElementById("exportBtn").click(); }`);
    await rekapSiap(`(d) => /File CSV diunduh/.test(d.getElementById("panelMsg").textContent)`, "File CSV diunduh");
    await sleep(300);
    await foto("beranda-csv", { ...BERANDA, pesan: "rekap:#panelMsg" }, { pesan: await rekap(`(d) => d.getElementById("panelMsg").textContent`) });
  },
};

try {
  for (const v of VIDEO) {
    if (!JALAN[v]) throw new Error(`video tidak dikenal: ${v}`);
    OUT = path.join(PUBLIC, `nk-${v}`, "layar");
    fs.rmSync(OUT, { recursive: true, force: true });
    fs.mkdirSync(OUT, { recursive: true });
    manifest = { hp: [HP.width, HP.height], sekarang: new Date(SEKARANG).toISOString(), layar: {} };
    await JALAN[v]();
    fs.writeFileSync(path.join(SRC, `nk-${v}`, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
    console.log(`selesai nk-${v}: ${Object.keys(manifest.layar).length} layar`);
  }
} finally {
  ws.close();
  tutup();
}
