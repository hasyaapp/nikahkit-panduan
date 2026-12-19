// node src/nk-dashboard-pengantin/rekam-layar.mjs  →  public/nk-dashboard-pengantin/layar/*.png (isi web Safari iPhone
// 402 x 728, 3x) dan layar.json (kotak elemen per layar, px CSS dari pojok kiri atas isi web; wa = tautan WhatsApp dari
// tombol kirim). Yang asli: Dashboard pasangan yang dipasang member di halaman Scalev-nya sendiri
// (nikahkit/dist/marketing/dashboard.html hasil build, berisi Beranda, Kirim, Tamu, Ucapan, Hari-H), dibuka dengan profil
// Safari iPhone di alamat /kelola seperti link serah terima (nikahkit/ext/pin.js), mode PIN. API worker diganti tiruan
// lokal (bentuk /rekap = server/tamu-publik.mjs gatherWeddingData, /sign-tokens dan /reply seperti kirim-undangan dan
// kreator-dashboard-hp), data contoh Rani & Dimas, tanpa menyentuh produksi. Gambar pratinjau tautan = pratinjau.jpg
// (potongan sampul demo Garden Stroll dari kirim-undangan). Jam beku 25 Nov 2026 19.42 WIB.
// CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle/KOTAK) disalin dari kreator-dashboard-hp/rekam-layar.mjs; pindahkan
// ke alat/ saat seri selesai dibuat ulang.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "nk-dashboard-pengantin", "layar");
const DASHBOARD = path.join(REPO, "nikahkit", "dist", "marketing", "dashboard.html");
const WORKER = /https:\/\/(?:wedding-guestbook\.nikahin\.workers\.dev|api\.nikahin\.id)/; // host API lama dan baru
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const HP = { width: 402, height: 728, deviceScaleFactor: 3, mobile: true };
const UA_HP = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";

// ---- Data contoh ----
const W = "365671", LINK = "https://tokomu.myscalev.com/rani-dimas", PIN = "123456", COUPLE = "Rani & Dimas";
const OG = "https://tokomu.myscalev.com/og/rani-dimas.jpg";
const TAMU_KIRIM = [
  "Keluarga Besar Surya",
  "Bapak Andi & Ibu Rina - 081200000001",
  "Dewi Lestari - 081200000002 - Sahabat - 2",
  "Om Hendra & Tante Lia - 081200000003 - Keluarga - 2",
  "Sari Wulandari - 081200000004 - Sahabat",
].join("\n");
const PILIH = "Dewi Lestari";
const iso = (s) => new Date(s).toISOString();
const jam = (menit) => new Date(SEKARANG + menit * 6e4).toISOString();
const label = (s) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }).format(new Date(s));
// 12 konfirmasi, 8 ucapan (satu sudah dibalas), 27 dari 40 tamu membuka.
const RSVP = [
  ["Om Hendra & Tante Lia", "hadir", 2, "Selamat ya Rani dan Dimas, semoga sakinah mawaddah warahmah.", "Keluarga", -35, "6281200000003"],
  ["Dewi Lestari", "hadir", 2, "Bahagia selalu kalian berdua! Sampai ketemu di hari H 🤍", "Sahabat", -80, "6281200000002"],
  ["Budi Santoso", "hadir", 1, "Barakallahu lakuma, lancar sampai hari H.", "Kantor", -150, ""],
  ["Sari Wulandari", "tidak", 1, "Maaf belum bisa hadir, doa terbaik untuk kalian.", "Sahabat", -260, "6281200000004"],
  ["Keluarga Besar Surya", "hadir", 4, "Selamat menempuh hidup baru, Nak.", "Keluarga", -400, ""],
  ["Andi Pratama", "hadir", 1, "Congrats bro Dimas!", "Kantor", -700, ""],
  ["Bu Ratna", "ragu", 1, "", "Tetangga", -900, "6281200000005"],
  ["Tim Marketing PT Sinar Jaya", "hadir", 3, "Selamat untuk Dimas dan Rani, semoga langgeng.", "Kantor", -1300, ""],
  ["Nadia Putri", "hadir", 1, "", "Sahabat", -1600, "6281200000006"],
  ["Pak RT Wijaya", "tidak", 1, "", "Tetangga", -2000, "6281200000007"],
  ["Fajar Nugroho", "hadir", 1, "", "Sahabat", -2600, "6281200000008"],
  ["Lina Marlina", "hadir", 1, "Cantik banget undangannya! Selamat ya 🎉", "Sahabat", -3100, ""],
].map(([name, attendance, guests_count, message, side, m, phone], i) => {
  const balas = name === "Budi Santoso" ? "Aamiin, terima kasih doanya, Mas Budi!" : null;
  return { id: 100 + i, wedding_id: W, name, phone, attendance, guests_count, session: "", message, side, arrival_time: "", reply_message: balas, replied_at: balas ? jam(m + 20) : null,
    is_visible: 1, created_at: jam(m), created_at_label: label(jam(m)), replied_at_label: balas ? label(jam(m + 20)) : "" };
});
// Ucapan = cermin baris RSVP berucapan (id sama, seperti wedding_comments di server).
const KOMENTAR = RSVP.filter((r) => r.message).map((r) => ({ id: r.id, wedding_id: W, name: r.name, message: r.message, reply_message: r.reply_message, replied_at: r.replied_at, is_visible: 1,
  created_at: r.created_at, created_at_label: r.created_at_label, replied_at_label: r.replied_at_label }));
// Kode tautan tamu: contoh berpola jelas palsu TAMU22, TAMU23, ... (6 huruf dari abjad worker, urut nama pertama diminta; maks. 64).
const KODE_TAMU = new Map(), ANGKA = "23456789";
const kode = (name) => { const k = name.toLowerCase(), i = KODE_TAMU.size; if (!KODE_TAMU.has(k)) KODE_TAMU.set(k, "TAMU" + ANGKA[(i >> 3) & 7] + ANGKA[i & 7]); return KODE_TAMU.get(k); };
const TAMU = Array.from({ length: 40 }, (_, i) => {
  const buka = i < 27, m = -30 - i * 97, guest_name = (RSVP[i] && RSVP[i].name) || `Tamu ${i + 1}`;
  return { wedding_id: W, token: kode(guest_name), guest_name, view_count: buka ? 1 + (i % 3) : 0, first_viewed: buka ? jam(m - 60) : null, last_viewed: buka ? jam(m) : null,
    created_at: jam(-4400), device_quota: null, devices: buka ? 1 : 0, last_viewed_label: buka ? label(jam(m)) : "", created_at_label: label(jam(-4400)) };
});
const REKAP = {
  weddingId: W, open_all: false, access: null, event: { title: "Akad Nikah", start: "2027-02-14T08:00", tz: "+07:00" },
  summary: { total: 12, hadir: 9, tidak: 2, ragu: 1, total_orang: 17, checkin: 0, ucapan: KOMENTAR.length, views_total: TAMU.reduce((n, g) => n + g.view_count, 0), guests_opened: 27 },
  rsvp: RSVP, comments: KOMENTAR, guest_views: TAMU, checkins: [],
};
const PREVIEW = { image: OG, title: "Undangan Pernikahan Rani & Dimas", description: "Minggu, 14 Februari 2027. Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberi doa restu." };
let rekapDiminta = 0, balasan = null;
function api(route, body) {
  if (route === "/sign-tokens") {
    const names = Array.isArray(body.names) ? body.names : [];
    return { ok: true, weddingId: W, tokens: Object.fromEntries(names.map((n) => [n, kode(n)])), ...(body.link && !names.length ? { couple: COUPLE, preview: PREVIEW } : {}) };
  }
  if (route === "/rekap") { rekapDiminta++; return { ok: true, ...REKAP }; }
  if (route === "/reply") { balasan = body; return { ok: true }; }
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
    // Contoh nomor di placeholder Tambah tamu diganti nomor contoh 0812000000xx (seperti TAMU_KIRIM).
    res.end(fs.readFileSync(DASHBOARD, "utf8").split(WORKER).join(`http://127.0.0.1:${server.address().port}/api`)
      .replaceAll("081234567890", "081200000001").replaceAll("082198765432", "081200000002"));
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
const OG_JPEG = fs.readFileSync(path.join(OUT, "pratinjau.jpg"));
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++seq;
  pending.set(i, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); return; }
  // Gambar pratinjau tautan (https, seperti dari Scalev) dilayani dari pratinjau.jpg.
  if (m.method === "Fetch.requestPaused") send("Fetch.fulfillRequest", { requestId: m.params.requestId, responseCode: 200,
    responseHeaders: [{ name: "Content-Type", value: "image/jpeg" }], body: OG_JPEG.toString("base64") });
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
await send("Fetch.enable", { patterns: [{ urlPattern: OG.replace(/[^/]*$/, "*") }] });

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
const manifest = { hp: [HP.width, HP.height], sekarang: new Date(SEKARANG).toISOString(), layar: {} };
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

try {
  // 1. Gerbang PIN dari link serah terima (?w= dan link), PIN diketik satu per satu, Masuk.
  const KELOLA = `/kelola?w=${W}&link=${encodeURIComponent(LINK)}`;
  manifest.kelola = `https://tokomu.myscalev.com${KELOLA}`;
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}${KELOLA}` });
  await until(`!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang PIN");
  const GERBANG = { kartu: "#gateForm", judul: "#gateTitle", pin: "#pinInput", masuk: "#gateSubmit", ingat: "#gate .lock" };
  await foto("gerbang", GERBANG);
  await js(`document.getElementById("pinInput").focus()`);
  for (let i = 1; i <= 6; i++) {
    await send("Input.insertText", { text: PIN[i - 1] });
    await foto("gerbang-pin-" + i, GERBANG);
  }
  console.log("  gerbang:", await js(`document.getElementById("gate").innerText.replace(/\\s+/g, " ")`));
  await js(`document.getElementById("gateSubmit").click()`);
  await rekapSiap(`(d) => { const v = d.getElementById("homeView"); return v && !v.hidden; }`, "Beranda");
  if (!rekapDiminta) throw new Error("Beranda tidak meminta /rekap");
  // Toast "Berhasil masuk." hilang dulu (2,5 detik).
  await sleep(2800);
  const BERANDA = { ...RAIL, mundur: "rekap:#countdown", estimasi: "rekap:.attendance-card", stats: "rekap:#stats" };
  await foto("beranda", BERANDA);
  console.log("  beranda:", await rekap(`(d) => d.getElementById("homeView").innerText.replace(/\\s+/g, " ").slice(0, 400)`));
  // Gulir Beranda sampai empat kartu angka terlihat utuh.
  await rekap(`(d) => { const v = d.getElementById("homeView"), s = d.getElementById("stats"); let el = v; while (el && el.scrollHeight <= el.clientHeight + 2) el = el.parentElement; (el || d.scrollingElement).scrollTop += s.getBoundingClientRect().top - 80; return true; }`);
  await foto("beranda-gulir", { ...RAIL, stats: "rekap:#stats" });
  await keAtas();

  // 2. Tab Kirim: kosong, panel Tambah tamu, daftar ditempel, Simpan daftar.
  await tab("kirim");
  await shareSiap(`(d) => { const e = d.getElementById("empty"); return e && !e.hidden && document.getElementById("loading").hidden; }`, "Kirim kosong");
  // Toast "Berhasil masuk." dari halaman Kirim hilang dulu (2,5 detik) supaya layar bersih.
  await sleep(2800);
  await foto("kirim-kosong", { ...RAIL, fab: "share:#fabAdd", kosong: "share:#empty" });
  await share(`(d) => d.getElementById("fabAdd").click()`);
  await shareSiap(`(d) => !d.getElementById("addDrawer").hidden`, "panel Tambah tamu");
  await share(`(d) => d.getElementById("guests").blur()`);
  const TAMBAH = { kolom: "share:#guests", label: 'share:label[for="guests"]', simpan: "share:#generate" };
  await foto("tambah-kosong", TAMBAH);
  await share(`(d) => { const ta = d.getElementById("guests"); ta.value = ${JSON.stringify(TAMU_KIRIM)}; ta.dispatchEvent(new Event("input", { bubbles: true })); ta.scrollTop = 0; ta.blur(); }`);
  await foto("tambah-isi", TAMBAH);
  await share(`(d) => d.getElementById("generate").click()`);
  await shareSiap(`(d) => d.querySelectorAll("#guestBody .row").length === 5 && d.getElementById("addDrawer").hidden && /tamu siap/.test(d.getElementById("status").textContent)`, "daftar tamu");
  const DAFTAR = { ...RAIL, fab: "share:#fabAdd", toast: "share:#status", dewi: `share:#guestBody .row|${PILIH}`, belum: 'share:[data-filter="pending"]', terkirim: 'share:[data-filter="sent"]' };
  await foto("daftar-toast", DAFTAR, { toast: await share(`(d) => d.getElementById("status").textContent`) });
  await sleep(2800);
  const { toast: _t, ...DAFTAR_BERSIH } = DAFTAR;
  await foto("daftar", DAFTAR_BERSIH);

  // 3. Percakapan Dewi Lestari: pratinjau pesan dengan kartu tautan, lalu bawah (Siap dikirim, tombol kirim).
  await share(`(d) => [...d.querySelectorAll("#guestBody .row")].find((r) => r.textContent.includes(${JSON.stringify(PILIH)})).click()`);
  await shareSiap(`(d) => !d.getElementById("chat").hidden && d.querySelector("#thread .lp img") && d.querySelector("#thread .lp img").complete`, "percakapan tamu");
  const CHAT = { gelembung: "share:#thread .bubble", kartu: "share:#thread .lp", link: "share:#thread .bubble a", nama: "share:#chatName" };
  await share(`(d) => { d.getElementById("chat").scrollTop = 0; }`);
  await foto("chat", CHAT);
  manifest.gulirLink = await share(`(d) => { const c = d.getElementById("chat"), a = d.querySelector("#thread .bubble a"); c.scrollTop = a.offsetTop - c.clientHeight / 2; return c.scrollTop; }`);
  await foto("chat-link", CHAT);
  await share(`(d) => { const c = d.getElementById("chat"); c.scrollTop = c.scrollHeight; }`);
  await foto("chat-bawah", { status: "share:#msgReady", kirim: "share:#sendBtn" }, { status: await share(`(d) => d.getElementById("msgReady").textContent`) });

  // 4. Tombol kirim: WhatsApp dibuka (dicatat, tidak dibuka), tamu langsung Terkirim; kembali ke daftar.
  await share(`(d) => { d.defaultView.open = (u) => { d.defaultView.__wa = u; return null; }; d.getElementById("sendBtn").click(); }`);
  await shareSiap(`(d) => d.querySelector("#thread .day").textContent.startsWith("Terkirim")`, "Terkirim");
  const wa = await share(`(d) => d.defaultView.__wa`);
  manifest.wa = wa;
  manifest.pesan = new URL(wa).searchParams.get("text");
  await sleep(2800);
  await share(`(d) => d.querySelector("#chatBar [data-back]").click()`);
  await shareSiap(`(d) => d.getElementById("chat").hidden || !!d.querySelector("#guestBody .row .tick")`, "daftar lagi");
  await sleep(1200);
  await foto("daftar-terkirim", DAFTAR_BERSIH);

  // 5. Tab Tamu: daftar, saringan Hadir, cari "Dewi", detail.
  await tab("tamu");
  await rekapSiap(`(d) => d.querySelectorAll("#list [data-select]").length > 0 && !d.getElementById("recordsLayout").hidden`, "tab Tamu");
  await sleep(800);
  await keAtas();
  const TAMU_K = { ...RAIL, judul: "rekap:#viewDescription", hadir: 'rekap:.fbtn[data-attend="hadir"]', cari: "rekap:.search-wrap", pills: "rekap:#attendGroup" };
  await foto("tamu", TAMU_K);
  console.log("  saringan:", await rekap(`(d) => [...d.querySelectorAll("#attendGroup .fbtn")].map((b) => b.textContent.trim()).join(" | ")`));
  await rekap(`(d) => d.querySelector('.fbtn[data-attend="hadir"]').click()`);
  await sleep(500);
  await foto("tamu-hadir", TAMU_K);
  await rekap(`(d) => { const s = d.getElementById("searchInput"); s.focus(); s.value = "Dewi"; s.dispatchEvent(new Event("input", { bubbles: true })); s.blur(); }`);
  await sleep(600);
  await foto("tamu-cari", { ...TAMU_K, dewi: `rekap:#list [data-select]|${PILIH}` });
  await rekap(`(d) => [...d.querySelectorAll("#list [data-select]")].find((r) => r.textContent.includes(${JSON.stringify(PILIH)})).click()`);
  await rekapSiap(`(d) => !!d.getElementById("detailTitle")`, "detail tamu");
  await sleep(800);
  await foto("tamu-detail", { kembali: "rekap:[data-detail-back]", nama: "rekap:#detailTitle", rsvp: "rekap:#guestDetail .bubble.in", info: "rekap:#guestDetail .info .detail-group" });
  console.log("  detail:", await rekap(`(d) => d.getElementById("guestDetail").innerText.replace(/\\s+/g, " ").slice(0, 500)`));
  await rekap(`(d) => d.querySelector("[data-detail-back]").click()`);
  await sleep(500);

  // 6. Tab Ucapan: daftar, buka ucapan Om Hendra, Tulis balasan, ketik, kirim.
  await tab("ucapan");
  await rekapSiap(`(d) => d.querySelectorAll("#list [data-select]").length > 0`, "tab Ucapan");
  await rekap(`(d) => { const s = d.getElementById("searchInput"); if (s.value) { s.value = ""; s.dispatchEvent(new Event("input", { bubbles: true })); } return true; }`);
  await sleep(800);
  await keAtas();
  const HENDRA = "Om Hendra & Tante Lia", BALAS = "Terima kasih doanya, Om dan Tante! Ditunggu kehadirannya 🤍";
  const UCAPAN = { ...RAIL, judul: "rekap:#viewDescription", hendra: `rekap:#list [data-select]|${HENDRA}` };
  await foto("ucapan", UCAPAN);
  console.log("  ucapan:", await rekap(`(d) => [...d.querySelectorAll("#list [data-select]")].map((r) => r.innerText.replace(/\\s+/g, " ")).join(" | ")`));
  await rekap(`(d) => [...d.querySelectorAll("#list [data-select]")].find((r) => r.textContent.includes(${JSON.stringify(HENDRA)})).click()`);
  await rekapSiap(`(d) => !!d.querySelector('[data-act="reply"]')`, "detail ucapan");
  await sleep(800);
  await foto("ucapan-detail", { kembali: "rekap:[data-detail-back]", nama: "rekap:#detailTitle", tulis: 'rekap:[data-act="reply"]' });
  await rekap(`(d) => d.querySelector('[data-act="reply"]').click()`);
  await rekapSiap(`(d) => !!d.querySelector('textarea[id^="replyText-"]')`, "kolom balasan");
  await rekap(`(d) => { const t = d.querySelector('textarea[id^="replyText-"]'); t.value = ${JSON.stringify(BALAS)}; t.dispatchEvent(new Event("input", { bubbles: true })); t.blur(); }`);
  await sleep(400);
  await foto("ucapan-ketik", { kolom: 'rekap:textarea[id^="replyText-"]', kirim: 'rekap:[data-act="save-reply"]' });
  await rekap(`(d) => d.querySelector('[data-act="save-reply"]').click()`);
  await rekapSiap(`(d) => /Balasan berhasil disimpan/.test(d.getElementById("panelMsg").textContent)`, "Balasan berhasil disimpan");
  if (!balasan || balasan.reply_message !== BALAS) throw new Error("/reply tidak diminta dengan balasan");
  await sleep(500);
  await foto("ucapan-tersimpan", { toast: "rekap:#panelMsg", ubah: 'rekap:[data-act="reply"]', balasan: "rekap:#guestDetail .bubble.out" },
    { toast: await rekap(`(d) => d.getElementById("panelMsg").textContent`) });
  // Kembali ke daftar Ucapan: ucapan itu kini Sudah dibalas; tab Hari-H terlihat di bawah.
  await sleep(2800);
  await rekap(`(d) => d.querySelector("[data-detail-back]").click()`);
  await sleep(600);
  await keAtas();
  await rekap(`(d) => { d.activeElement && d.activeElement.blur(); return true; }`);
  await foto("ucapan-dibalas", { ...UCAPAN, hendra: `rekap:#list [data-select]|${HENDRA}` });
  console.log("  dibalas:", await rekap(`(d) => [...d.querySelectorAll("#list [data-select]")][0].innerText.replace(/\\s+/g, " ")`));

  fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
  console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
} finally {
  ws.close();
  tutup();
}
