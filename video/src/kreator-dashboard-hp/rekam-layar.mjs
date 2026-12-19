// node src/kreator-dashboard-hp/rekam-layar.mjs  →  public/kreator-dashboard-hp/layar/*.png (3x) dan layar.json: kotak
// elemen per layar dalam px CSS. HP: isi web Safari iPhone 402 x 728 (di antara bilah status 62 dan bilah Safari 84),
// profil Safari iPhone dengan layar sentuh, seperti kirim-undangan/rekam-layar.mjs. Laptop: jendela Chrome 1280 x 800
// (isi 1280 x 715 dari y 85, bilah atas = gambar panduan kit.mjs).
// Yang asli: konsol.nikahin.id/?kreator (server/pages/panel/scalev_panel.html hasil build, berisi Beranda, Tamu, Ucapan;
// disajikan di / dengan tes hostname KONSOL dianggap benar) dan papan Kursi Kreator (server/pages/kreator-nikahin/
// scalev_kreator-nikahin.html), dengan API worker diganti tiruan lokal: kembali dari Google ke / (#id_token contoh,
// /reseller/session), daftar undangan Kreator (/kreator/undangan, bentuk = server/
// konsol-tim.mjs KREATOR_OVERVIEW_SQL), PIN pasangan (/reseller/pin), isi undangan (/rekap, bentuk = server/tamu-publik.mjs
// gatherWeddingData). Pilih akun Google = replika (replika.mjs). Data contoh Rina WO dan Rani & Dimas, tanpa menyentuh
// produksi. Jam beku 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kreator-minta-kursi/rekam-layar.mjs; pindahkan ke alat/
// saat video berikutnya memakainya juga.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP } from "../../../anim/ui/kit.mjs";
import { KOTAK_REPLIKA, REPLIKA } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "kreator-dashboard-hp", "layar");
const PANEL = path.join(REPO, "server", "pages", "panel", "scalev_panel.html");
const PAPAN = path.join(REPO, "server", "pages", "kreator-nikahin", "scalev_kreator-nikahin.html");
const WORKER = "https://api.nikahin.id";
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const HP = { width: 402, height: 728, deviceScaleFactor: 3, mobile: true };
const UA_HP = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP;
const UA_MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Data contoh ----
const PIN = "123456";
const iso = (s) => new Date(s).toISOString();
const jam = (menit) => new Date(SEKARANG + menit * 6e4).toISOString();
const label = (s) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date(s));
// Undangan buatan Rina WO di bisnis Nikahin (terakhir aktif lebih dulu). Ayu & Fajar baru dibuat: belum ada aktivitas, PIN belum dibuat.
const UNDANGAN = [
  { wedding_id: "4877", label: "Undangan Rani & Dimas", url: "https://nikahin.id/rani-dimas", terdaftar: 1, rsvp: 12, hadir: 9, tidak: 2, ragu: 1, orang: 17, komentar: 8, tamu: 40, tamu_buka: 27, terakhir: jam(-27) },
  { wedding_id: "4912", label: "Undangan Ayu & Fajar", url: "https://nikahin.id/ayu-fajar", terdaftar: 0, rsvp: 0, hadir: 0, tidak: 0, ragu: 0, orang: 0, komentar: 0, tamu: 0, tamu_buka: 0, terakhir: jam(-312) },
  { wedding_id: "4703", label: "Undangan Dewi & Arya", url: "https://nikahin.id/dewi-arya", terdaftar: 1, rsvp: 86, hadir: 71, tidak: 9, ragu: 6, orang: 142, komentar: 41, tamu: 150, tamu_buka: 132, terakhir: iso("2026-11-22T20:10:00+07:00") },
];
// Isi undangan Rani & Dimas untuk Beranda, Tamu, Ucapan (12 konfirmasi, 8 ucapan, 27 dari 40 tamu membuka).
const RSVP = [
  ["Om Hendra & Tante Lia", "hadir", 2, "Selamat ya Rani dan Dimas, semoga sakinah mawaddah warahmah.", "Keluarga", -35],
  ["Dewi Lestari", "hadir", 2, "Bahagia selalu kalian berdua! Sampai ketemu di hari H 🤍", "Sahabat", -80],
  ["Budi Santoso", "hadir", 1, "Barakallahu lakuma, lancar sampai hari H.", "Kantor", -150],
  ["Sari Wulandari", "tidak", 1, "Maaf belum bisa hadir, doa terbaik untuk kalian.", "Sahabat", -260],
  ["Keluarga Besar Surya", "hadir", 4, "Selamat menempuh hidup baru, Nak.", "Keluarga", -400],
  ["Andi Pratama", "hadir", 1, "Congrats bro Dimas!", "Kantor", -700],
  ["Bu Ratna", "ragu", 1, "", "Tetangga", -900],
  ["Tim Marketing PT Sinar Jaya", "hadir", 3, "Selamat untuk Dimas dan Rani, semoga langgeng.", "Kantor", -1300],
  ["Nadia Putri", "hadir", 1, "", "Sahabat", -1600],
  ["Pak RT Wijaya", "tidak", 1, "", "Tetangga", -2000],
  ["Fajar Nugroho", "hadir", 1, "", "Sahabat", -2600],
  ["Lina Marlina", "hadir", 1, "Cantik banget undangannya! Selamat ya 🎉", "Sahabat", -3100],
].map(([name, attendance, guests_count, message, side, m], i) => ({ id: 100 + i, wedding_id: "4877", name, phone: "", attendance, guests_count, session: "", message, side,
  arrival_time: "", reply_message: null, replied_at: null, is_visible: 1, created_at: jam(m), created_at_label: label(jam(m)), replied_at_label: "" }));
const KOMENTAR = RSVP.filter((r) => r.message).map((r, i) => ({ id: 200 + i, wedding_id: "4877", name: r.name, message: r.message, reply_message: null, replied_at: null, is_visible: 1,
  created_at: r.created_at, created_at_label: r.created_at_label, replied_at_label: "" }));
const TAMU = Array.from({ length: 40 }, (_, i) => {
  const buka = i < 27, m = -30 - i * 97;
  return { wedding_id: "4877", token: "T" + String(1000 + i), guest_name: (RSVP[i] && RSVP[i].name) || `Tamu ${i + 1}`, view_count: buka ? 1 + (i % 3) : 0,
    first_viewed: buka ? jam(m - 60) : null, last_viewed: buka ? jam(m) : null, created_at: jam(-4400), device_quota: null, devices: buka ? 1 : 0,
    last_viewed_label: buka ? label(jam(m)) : "", created_at_label: label(jam(-4400)) };
});
const REKAP = {
  weddingId: "4877", open_all: false, access: null, event: { title: "Akad Nikah", start: "2027-02-14T08:00", tz: "+07:00" },
  summary: { total: 12, hadir: 9, tidak: 2, ragu: 1, total_orang: 17, checkin: 0, ucapan: KOMENTAR.length, views_total: TAMU.reduce((n, g) => n + g.view_count, 0), guests_opened: 27 },
  rsvp: RSVP, comments: KOMENTAR, guest_views: TAMU, checkins: [],
};
// Papan Kursi Kreator: Rina WO sedang memegang kursi (bentuk = server/kursi-kreator.mjs, seperti kreator-minta-kursi).
const masked = (e) => { const [u, d] = e.split("@"); return u.slice(0, 2) + "***@" + d; };
const pemegang = ([name, email, aktif], you) => ({ name, email: masked(email), you, state: "active", since: jam(-180), lastActive: jam(aktif), replaceableAt: jam(aktif + 30) });
const PAPAN_DATA = { capacity: 4, others: 1, free: 0, idleMinutes: 30, inviteMinutes: 5, rejected: [], lastRun: jam(-0.3), paused: false, admin: false, queue: [],
  holders: [pemegang(["Dewi Lestari", "dewi.lestari@example.com", -12], false), pemegang(["Nadia Putri", "nadia.putri@example.com", -3], false), pemegang(["Rina WO", "rina.wo@example.com", 0], true)] };

let dimintaRekap = 0;
function api(jalur) {
  if (jalur === "/kreator/status") return { ok: true, ...PAPAN_DATA };
  if (jalur === "/kreator/me") return { ok: true, email: "rina.wo@example.com", allowed: true, kreator: { state: "active" }, ...PAPAN_DATA };
  if (jalur === "/reseller/nonce") return { ok: true, nonce: "contoh" };
  if (jalur === "/reseller/session") return { ok: true, session: "sesi-contoh", email: "rina.wo@example.com", nama: "Rina WO" };
  if (jalur === "/kreator/undangan") return { ok: true, weddings: UNDANGAN };
  if (jalur === "/reseller/pin") return { ok: true, pin: PIN };
  if (jalur === "/rekap") { dimintaRekap++; return { ok: true, ...REKAP }; }
  return { ok: true };
}

// ---- Bilah atas Chrome laptop ----
const ANIM = { "bilah-laptop": jendela(0, 0, JENDELA.w, JENDELA.h, { tabs: [{ title: "Undangan", active: true }], url: "konsol.nikahin.id/?kreator" }) };
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Server lokal: halaman asli dengan alamat worker diganti /api server ini. Panel: KONSOL benar (pintu Kreator hanya di
// konsol.nikahin.id) dan API konsol = asal halaman, di sini juga /api. ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  const lokal = (f) => fs.readFileSync(f, "utf8").split(WORKER).join(`http://127.0.0.1:${server.address().port}/api`)
    .replace('location.hostname === "konsol.nikahin.id"', "true").replace("if (KONSOL) API = location.origin;", 'if (KONSOL) API = location.origin + "/api";');
  if (url.pathname.startsWith("/api/")) {
    req.resume();
    res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify(api(url.pathname.slice(4))));
    return;
  }
  if (url.pathname === "/") return kirim("text/html; charset=utf-8", lokal(PANEL));
  if (url.pathname === "/kreator-nikahin") return kirim("text/html; charset=utf-8", lokal(PAPAN));
  const anim = /^\/anim\/(.+)$/.exec(url.pathname), rep = /^\/replika\/(.+)$/.exec(url.pathname);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]]));
  if (rep && REPLIKA[rep[1]]) return kirim("text/html; charset=utf-8", REPLIKA[rep[1]]);
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port, LOKAL = `http://127.0.0.1:${PORT}`;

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
const until = async (expr, what, ms = 20000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr).catch(() => false)) return;
  throw new Error(`tidak muncul: ${what}`);
};

// Semua dokumen (juga iframe srcdoc): jam tetap. ?sesi = papan sudah masuk Google (seperti kreator-minta-kursi); #id_token =
// kembali dari Google ke / lewat pintu Kreator (nonce dan pintu di sessionStorage, seperti sesudah google()).
await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${SEKARANG} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
  try {
    if (new URLSearchParams(location.search).has("sesi")) sessionStorage.setItem("nikahin:kreator-session", "contoh");
    if (/id_token=/.test(location.hash)) { sessionStorage.setItem("kelola_undangan_nonce", "contoh"); sessionStorage.setItem("kelola_undangan_pintu", "kreator"); }
  } catch {}
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Browser.grantPermissions", { origin: LOKAL, permissions: ["clipboardReadWrite", "clipboardSanitizedWrite"] });
await send("Emulation.setFocusEmulationEnabled", { enabled: true });
const hp = async () => {
  await send("Emulation.setDeviceMetricsOverride", HP);
  await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await send("Emulation.setUserAgentOverride", { userAgent: UA_HP, platform: "iPhone" });
};
const laptop = async (h = VIEW) => {
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setUserAgentOverride", { userAgent: UA_MAC, platform: "MacIntel" });
  await send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: 3, mobile: false });
};

// Kotak elemen (px CSS dari pojok kiri atas isi web, + dy): "pemilih", "rekap:pemilih" (di iframe Tamu, ucapan, dan
// pengaturan), akhiran "|teks".
const KOTAK = `(spec, dy) => {
  const out = {};
  const frame = [...document.querySelectorAll("iframe")].find((f) => f.title === "Tamu, ucapan, dan pengaturan" && !f.hidden);
  for (const [key, raw] of Object.entries(spec)) {
    let doc = document, ox = 0, oy = 0, sel = raw;
    if (raw.startsWith("rekap:")) { if (!frame) continue; doc = frame.contentDocument; const b = frame.getBoundingClientRect(); ox = b.left; oy = b.top; sel = raw.slice(6); }
    const [css, text] = sel.split("|");
    const el = [...doc.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    out[key] = [b.left + ox, b.top + oy + dy, b.width, b.height].map((v) => Math.round(v * 10) / 10);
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
const manifest = { hp: [HP.width, HP.height], jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
// HP: kotak relatif isi web (y 0 = bawah bilah status); laptop (dy = CHROME_TOP): relatif jendela Chrome.
async function foto(name, spec = {}, dy = 0) {
  await settle();
  await sleep(400);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${dy})`);
  const r = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
const tap = (sel) => js(`(() => { const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...document.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error(${JSON.stringify("tidak ada: " + sel)}); el.click(); return true; })()`);
const rekapSiap = (view) => until(`(() => { const f = [...document.querySelectorAll("iframe")].find((f) => f.title === "Tamu, ucapan, dan pengaturan" && !f.hidden); return !!f && document.getElementById("loading").hidden && !!f.contentDocument.body && f.contentDocument.body.innerText.length > 50; })()`, "rekap " + view);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// 1. Papan Kursi Kreator di HP: kursi milikmu, Kelola undangan terlihat.
await hp();
await send("Page.navigate", { url: `${LOKAL}/kreator-nikahin?sesi=1` });
await until(`document.getElementById("sUsed").textContent !== "-" && !!document.querySelector("#me .more a")`, "papan");
await js(`(() => { const a = [...document.querySelectorAll("#me .more a")].find((n) => n.textContent.includes("Kelola undangan")); scrollTo(0, Math.max(0, a.getBoundingClientRect().top + scrollY - 420)); return true; })()`);
await foto("papan", { kelola: "#me .more a|Kelola undangan", milikmu: "#meText b|Kursi milikmu" });

// 2. konsol.nikahin.id/?kreator: gerbang, Pilih akun Google (replika), daftar undangan.
await send("Page.navigate", { url: `${LOKAL}/?kreator` });
await until(`!document.getElementById("kreatorGate").hidden`, "gerbang Kreator");
await js(`document.activeElement && document.activeElement.blur(), true`);
await foto("gerbang", { kartu: "#kreatorGate", judul: "#kreatorTitle", masuk: "#kreatorBtn" });
await send("Page.navigate", { url: `${LOKAL}/replika/google` });
await until(`document.readyState === "complete"`, "google");
await foto("google", KOTAK_REPLIKA.google);
await send("Page.navigate", { url: `${LOKAL}/#id_token=contoh` });
await until(`document.querySelectorAll("#chatsList .row").length === ${UNDANGAN.length}`, "daftar undangan");
await js(`document.activeElement && document.activeElement.blur(), true`);
const BARIS = (n) => `#chatsList .row|${n}`;
await foto("daftar", { judul: "#chatsTitle", daftar: "#chatsList", rani: BARIS("Rani & Dimas"), raniNama: `#chatsList .row[data-wedding="4877"] .nm`, raniJam: `#chatsList .row[data-wedding="4877"] .tm`,
  raniRingkas: `#chatsList .row[data-wedding="4877"] .pv`, ayu: BARIS("Ayu & Fajar"), ayuRingkas: `#chatsList .row[data-wedding="4912"] .pv`, ayuPin: `#chatsList .row[data-wedding="4912"] .nopin`,
  rail: ".rail", undangan: `.rail [data-tab="undangan"]` });
console.log("  ringkasan:", await js(`[...document.querySelectorAll("#chatsList .row")].map((r) => r.innerText.replace(/\\s+/g, " ")).join(" | ")`));

// 3. Undangan Rani & Dimas: Beranda, Tamu, Ucapan, menu akun, Lihat PIN pasangan.
await tap(`#chatsList .row[data-wedding="4877"]`);
await rekapSiap("beranda");
const RAIL = { rail: ".rail", undangan: `.rail [data-tab="undangan"]`, beranda: `.rail [data-tab="beranda"]`, tamu: `.rail [data-tab="tamu"]`, ucapan: `.rail [data-tab="ucapan"]`, me: "#meBtn" };
await foto("beranda", RAIL);
await tap(`.rail [data-tab="tamu"]`);
await sleep(800);
await rekapSiap("tamu");
await foto("tamu", RAIL);
await tap(`.rail [data-tab="ucapan"]`);
await sleep(800);
await rekapSiap("ucapan");
await foto("ucapan", RAIL);
// Avatar diketuk dengan sentuhan asli, bukan .click() skrip: fokus yang dipindah menu ke pilihan pertama tanpa cincin, seperti di HP.
const ketukAsli = async (css) => {
  const [x, y] = await js(`(() => { const r = document.querySelector(${JSON.stringify(css)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
};
await ketukAsli("#meBtn");
await until(`!document.getElementById("meMenu").hidden`, "menu akun");
const MENU = { menu: "#meMenu", who: "#meMenu .who", pelacakan: `#meMenu [data-tab="pelacakan"]`, pengaturan: `#meMenu [data-tab="akun"]`, pin: "#pinBtn", keluar: "#logoutBtn", me: "#meBtn" };
await foto("menu", MENU);
await tap("#pinBtn");
await until(`document.getElementById("pinText").textContent.includes("${PIN}")`, "PIN pasangan");
await foto("pin", { ...MENU, pinTeks: "#pinText" });
console.log("  pin:", await js(`document.getElementById("pinText").textContent`));

// 4. Laptop: daftar di samping Beranda undangan yang dibuka, Pelacakan di lajur kiri.
await laptop(JENDELA.h);
await send("Page.navigate", { url: `${LOKAL}/anim/bilah-laptop` });
await until(`document.readyState === "complete" && !!document.querySelector("svg")`, "bilah laptop");
await settle();
const bilah = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
fs.writeFileSync(path.join(OUT, "bilah-laptop.png"), Buffer.from(bilah.data, "base64"));
await laptop();
await js("sessionStorage.clear(), true").catch(() => {});
await send("Page.navigate", { url: `${LOKAL}/#id_token=contoh` });
await until(`document.querySelectorAll("#chatsList .row").length === ${UNDANGAN.length}`, "daftar undangan laptop");
await tap(`#chatsList .row[data-wedding="4877"]`);
await rekapSiap("laptop");
await js(`document.activeElement && document.activeElement.blur(), true`);
await foto("laptop", { daftar: "#chats", rani: `#chatsList .row[data-wedding="4877"]`, pelacakan: `.rail [data-tab="pelacakan"]`, frames: "#frames" }, CHROME_TOP);

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
