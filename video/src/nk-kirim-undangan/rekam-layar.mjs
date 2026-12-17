// node src/nk-kirim-undangan/rekam-layar.mjs  →  public/nk-kirim-undangan/layar/*.png (isi web Safari iPhone 402 x 728, 3x)
// dan layar.json (kotak elemen per layar, px CSS dari pojok kiri atas isi web; pesan = teks pesan dari tombol kirim). Yang
// asli: Dashboard pasangan yang dipasang member di halaman Scalev-nya (nikahkit/dist/marketing/dashboard.html hasil build),
// dibuka dengan profil Safari iPhone di /kelola seperti link serah terima, mode PIN, lalu tab Kirim dijalankan sesuai
// panduan/docs/pasangan/kirim-undangan.mdx. API worker diganti tiruan lokal (bentuk sama dengan nk-dashboard-pengantin),
// data contoh Rani & Dimas, nomor tamu jelas contoh (0812 3456 7890 dan pola sejenis), tanpa menyentuh produksi. Gambar
// pratinjau tautan = pratinjau.jpg (sama dengan nk-dashboard-pengantin). Jam beku 25 Nov 2026 19.42 WIB.
// CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle/KOTAK) disalin dari nk-dashboard-pengantin/rekam-layar.mjs; pindahkan
// ke alat/ saat seri selesai dibuat ulang.
import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "nk-kirim-undangan", "layar");
const DASHBOARD = path.join(REPO, "nikahkit", "dist", "marketing", "dashboard.html");
const WORKER = /https:\/\/(?:wedding-guestbook\.nikahin\.workers\.dev|api\.nikahin\.id)/; // host API lama dan baru
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
const HP = { width: 402, height: 728, deviceScaleFactor: 3, mobile: true };
const UA_HP = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";

// ---- Data contoh ----
const W = "365671", LINK = "https://tokomu.myscalev.com/rani-dimas", PIN = "482190", COUPLE = "Rani & Dimas";
const OG = "https://tokomu.myscalev.com/og/rani-dimas.jpg";
// Daftar pertama berisi satu baris hanya nomor (kotak kuning "baris tanpa nama dilewati"); daftar kedua sudah dibetulkan.
const BARIS = [
  "Keluarga Besar Surya",
  "Bapak Andi & Ibu Rina - 081234567890",
  "Dewi Lestari - 081211112222 - Sahabat - 2",
  "Om Hendra & Tante Lia - 081233334444 - Keluarga - 2",
  "Sari Wulandari - 081255556666 - Sahabat",
];
const TANPA_NAMA = "081277778888", BUDI = "Budi - 081277778888 - Kantor";
const TAMU_SALAH = [...BARIS, TANPA_NAMA].join("\n"), TAMU_BENAR = [...BARIS, BUDI].join("\n");
const PILIH = "Dewi Lestari", BERIKUT = "Keluarga Besar Surya";
const ABJAD = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const kode = (name) => [...crypto.createHash("sha256").update(name.toLowerCase()).digest()].slice(0, 6).map((b) => ABJAD[b % ABJAD.length]).join("");
const jam = (menit) => new Date(SEKARANG + menit * 6e4).toISOString();
const REKAP = {
  weddingId: W, open_all: false, access: null, event: { title: "Akad Nikah", start: "2027-02-14T08:00", tz: "+07:00" },
  summary: { total: 0, hadir: 0, tidak: 0, ragu: 0, total_orang: 0, checkin: 0, ucapan: 0, views_total: 0, guests_opened: 0 },
  rsvp: [], comments: [], guest_views: [], checkins: [], generated_at: jam(0),
};
const PREVIEW = { image: OG, title: "Undangan Pernikahan Rani & Dimas", description: "Minggu, 14 Februari 2027. Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberi doa restu." };
let tokenDiminta = 0;
function api(route, body) {
  if (route === "/sign-tokens") {
    const names = Array.isArray(body.names) ? body.names : [];
    if (names.length) tokenDiminta++;
    return { ok: true, weddingId: W, tokens: Object.fromEntries(names.map((n) => [n, kode(n)])), ...(body.link && !names.length ? { couple: COUPLE, preview: PREVIEW } : {}) };
  }
  if (route === "/rekap") return { ok: true, ...REKAP };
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

// Kotak elemen: "pemilih" atau "share:pemilih" (iframe Kirim undangan), akhiran "|teks".
const KOTAK = `(spec) => {
  const out = {};
  const frame = (t) => [...document.querySelectorAll("iframe")].find((f) => f.title === t && !f.hidden);
  for (const [key, raw] of Object.entries(spec)) {
    let doc = document, dx = 0, dy = 0, sel = raw;
    const m = /^share:(.*)$/.exec(raw);
    if (m) { const f = frame("Kirim undangan"); if (!f) continue; doc = f.contentDocument; const b = f.getBoundingClientRect(); dx = b.left; dy = b.top; sel = m[1]; }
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
const share = (expr) => js(`(() => { const d = [...document.querySelectorAll("iframe")].find((f) => f.title === "Kirim undangan").contentDocument; return (${expr})(d); })()`);
const shareSiap = (cond, what) => until(`(() => { const f = [...document.querySelectorAll("iframe")].find((f) => f.title === "Kirim undangan" && !f.hidden); const d = f && f.contentDocument; return !!d && (${cond})(d); })()`, what);
const toast = () => share(`(d) => d.getElementById("status").textContent`);
// Toast halaman Kirim tampil 2,5 detik (catatan tempel 6 detik); tunggu sampai hilang supaya layar bersih.
const tanpaToast = () => shareSiap(`(d) => d.getElementById("status").dataset.show !== "true"`, "toast hilang", 10000).then(() => sleep(400));
const isi = (id, value) => share(`(d) => { const el = d.getElementById(${JSON.stringify(id)}); el.value = ${JSON.stringify(value)}; el.dispatchEvent(new Event("input", { bubbles: true })); el.scrollTop = 0; el.blur(); return true; }`);
const gulirChat = (ke) => share(`(d) => { const c = d.getElementById("chat"); c.scrollTop = ${ke === "atas" ? 0 : "c.scrollHeight"}; return c.scrollTop; }`);
const RAIL = { kirim: '.tab[data-tab="kirim"]' };
const BAWAH = { tpls: "share:.tpls-clip", status: "share:#msgReady", kotak: "share:.cbox", kirim: "share:#sendBtn", periksa: "share:#msgHint",
  muslim: 'share:[data-template="muslim"]', formal: 'share:[data-template="formal"]' };
const baris = (nama) => `share:#guestBody .row|${nama}`;
const DAFTAR = { cari: "share:.search", semua: 'share:[data-filter="all"]', belum: 'share:[data-filter="pending"]', terkirim: 'share:[data-filter="sent"]', fab: "share:#fabAdd",
  dewi: baris(PILIH), surya: baris(BERIKUT), daftar: "share:#guestBody", belumLabel: `share:#guestBody .row|${PILIH}` };
const klikBaris = (nama) => share(`(d) => [...d.querySelectorAll("#guestBody .row")].find((r) => r.textContent.includes(${JSON.stringify(nama)})).click()`);

try {
  // 1. Masuk dashboard dengan PIN (dari link serah terima), Beranda.
  const KELOLA = `/kelola?w=${W}&link=${encodeURIComponent(LINK)}`;
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}${KELOLA}` });
  await until(`!!document.getElementById("pinInput") && !document.getElementById("gate").hidden`, "gerbang PIN");
  await js(`document.getElementById("pinInput").focus()`);
  await send("Input.insertText", { text: PIN });
  await js(`document.getElementById("gateSubmit").click()`);
  await until(`document.getElementById("gate").hidden && document.getElementById("loading").hidden`, "dashboard");
  await sleep(2800);
  await foto("beranda", RAIL);

  // 2. Tab Kirim kosong, panel Tambah tamu, daftar dengan baris tanpa nama (kotak kuning), daftar dibetulkan, Simpan.
  await js(`document.querySelector('.tab[data-tab="kirim"]').click(), true`);
  await shareSiap(`(d) => { const e = d.getElementById("empty"); return e && !e.hidden && /Belum ada tamu/.test(e.textContent) && document.getElementById("loading").hidden; }`, "Kirim kosong");
  await tanpaToast();
  await foto("kirim-kosong", { ...RAIL, judul: "share:.side > .bar .title", fab: "share:#fabAdd", kosong: "share:#empty" });
  await share(`(d) => d.getElementById("fabAdd").click()`);
  await shareSiap(`(d) => !d.getElementById("addDrawer").hidden`, "panel Tambah tamu");
  await share(`(d) => d.getElementById("guests").blur()`);
  const TAMBAH = { judul: "share:#addDrawer .title", kolom: "share:#guests", label: 'share:label[for="guests"]', petunjuk: "share:#addDrawer .hint", simpan: "share:#generate", csv: 'share:#addDrawer label[for="csvFile"]' };
  await foto("tambah-kosong", TAMBAH);
  await isi("guests", TAMU_SALAH);
  await shareSiap(`(d) => !d.getElementById("pasteWarn").hidden`, "kotak kuning");
  await foto("tambah-salah", { ...TAMBAH, kuning: "share:#pasteWarn" }, { kuning: await share(`(d) => d.getElementById("pasteWarn").textContent`) });
  await isi("guests", TAMU_BENAR);
  await shareSiap(`(d) => d.getElementById("pasteWarn").hidden`, "kotak kuning hilang");
  await foto("tambah-isi", TAMBAH);
  await share(`(d) => d.getElementById("generate").click()`);
  await shareSiap(`(d) => d.querySelectorAll("#guestBody .row").length === 6 && d.getElementById("addDrawer").hidden && /tamu siap/.test(d.getElementById("status").textContent)`, "daftar tamu");
  if (!tokenDiminta) throw new Error("Simpan daftar tidak meminta /sign-tokens");
  await foto("daftar-toast", { ...DAFTAR, toast: "share:#status" }, { toast: await toast() });
  await tanpaToast();
  await foto("daftar", DAFTAR);

  // 3. Cari tamu, ketuk Dewi Lestari: pratinjau pesan dengan kartu tautan.
  await isi("search", "Dewi");
  await foto("daftar-cari", { cari: "share:.search", dewi: baris(PILIH) });
  await klikBaris(PILIH);
  await isi("search", "");
  await shareSiap(`(d) => !d.getElementById("chat").hidden && d.querySelector("#thread .lp img") && d.querySelector("#thread .lp img").complete`, "percakapan tamu");
  await gulirChat("atas");
  const CHAT = { nama: "share:#chatName", sub: "share:#chatSub", menu: 'share:#chatBar [aria-controls="chatMenu"]', kembali: "share:#chatBar [data-back]",
    gelembung: "share:#thread .bubble", kartu: "share:#thread .lp", link: "share:#thread .bubble a", hari: "share:#thread .day" };
  await foto("chat", CHAT);
  console.log("  chat:", await share(`(d) => d.getElementById("thread").innerText.replace(/\\s+/g, " ").slice(0, 300)`));

  // 4. Bagian bawah: teks pengantar, status, kotak pesan, daftar periksa. Pilih formal.
  await gulirChat("bawah");
  await foto("chat-bawah", BAWAH, { status: await share(`(d) => d.getElementById("msgReady").textContent`) });
  await share(`(d) => d.querySelector('[data-template="formal"]').click()`);
  await shareSiap(`(d) => d.querySelector('[data-template="formal"]').getAttribute("aria-pressed") === "true"`, "formal");
  await gulirChat("atas");
  await foto("chat-formal", { ...CHAT, toast: "share:#status" });
  await tanpaToast();
  await gulirChat("bawah");
  await foto("chat-formal-bawah", BAWAH);

  // 5. [link-undangan] terhapus: status merah, tombol kirim mati. Geser baris tombol, + [link-undangan]: hijau lagi.
  const posisi = await share(`(d) => { const m = d.getElementById("message"), i = m.value.indexOf("[link-undangan]"); m.value = m.value.slice(0, i) + m.value.slice(i + 15);
    m.selectionStart = m.selectionEnd = i; m.dispatchEvent(new Event("input", { bubbles: true })); m.blur(); return i; }`);
  if (posisi < 0) throw new Error("[link-undangan] tidak ada di pesan");
  await shareSiap(`(d) => d.getElementById("msgReady").dataset.state === "no" && d.getElementById("sendBtn").disabled`, "status merah");
  await gulirChat("bawah");
  await foto("chat-hapus", BAWAH, { status: await share(`(d) => d.getElementById("msgReady").textContent`) });
  await share(`(d) => { const t = d.querySelector(".tpls"); t.style.scrollBehavior = "auto"; t.scrollLeft = t.scrollWidth; return t.scrollLeft; }`);
  await sleep(500);
  const SISIP = { ...BAWAH, sisip: 'share:[data-token="[link-undangan]"]', nama: 'share:[data-token="[nama]"]', pasangan: 'share:[data-token="[pasangan]"]' };
  await foto("chat-geser", SISIP);
  await share(`(d) => { d.getElementById("message").selectionStart = d.getElementById("message").selectionEnd = ${posisi}; d.querySelector('[data-token="[link-undangan]"]').click(); d.getElementById("message").blur(); return true; }`);
  await shareSiap(`(d) => d.getElementById("msgReady").dataset.state === "ok" && !d.getElementById("sendBtn").disabled`, "status hijau");
  await gulirChat("bawah");
  await foto("chat-sisip", SISIP, { status: await share(`(d) => d.getElementById("msgReady").textContent`) });
  const pesanFormal = await share(`(d) => d.getElementById("message").value`);
  if (!/\[link-undangan\]/.test(pesanFormal)) throw new Error("[link-undangan] tidak kembali");

  // 6. Kirim lewat WhatsApp (window.open dicatat, tidak dibuka): Terkirim, lalu menu tamu (Tandai belum dikirim).
  await share(`(d) => { d.defaultView.open = (u) => { d.defaultView.__wa = u; return null; }; d.getElementById("sendBtn").click(); }`);
  await shareSiap(`(d) => d.querySelector("#thread .day").textContent.startsWith("Terkirim")`, "Terkirim");
  const wa = await share(`(d) => d.defaultView.__wa`);
  manifest.wa = wa;
  manifest.pesan = new URL(wa).searchParams.get("text");
  manifest.nomor = new URL(wa).searchParams.get("phone");
  await gulirChat("atas");
  await foto("chat-terkirim", { ...CHAT, toast: "share:#status" }, { toast: await toast() });
  await tanpaToast();
  await foto("chat-terkirim-bersih", CHAT);
  await share(`(d) => d.querySelector('#chatBar [aria-controls="chatMenu"]').click()`);
  await shareSiap(`(d) => !d.getElementById("chatMenu").hidden`, "menu tamu");
  await foto("chat-menu", { menu: "share:#chatMenu", tandai: 'share:#chatMenu [data-act="toggle-sent"]', titik: 'share:#chatBar [aria-controls="chatMenu"]' },
    { tandai: await share(`(d) => d.getElementById("toggleSentLabel").textContent`), isi: await share(`(d) => d.getElementById("chatMenu").innerText.replace(/\\n+/g, " | ")`) });
  await share(`(d) => { d.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); if (!d.getElementById("chatMenu").hidden) d.body.click(); return true; }`);
  await shareSiap(`(d) => d.getElementById("chatMenu").hidden`, "menu tertutup");

  // 7. Kembali ke daftar: Dewi Terkirim. Saringan Belum dikirim. Tamu berikutnya tanpa nomor.
  await share(`(d) => d.querySelector("#chatBar [data-back]").click()`);
  await shareSiap(`(d) => !!d.querySelector("#guestBody .row .tick")`, "daftar lagi");
  await sleep(800);
  await foto("daftar-terkirim", DAFTAR);
  await share(`(d) => d.querySelector('[data-filter="pending"]').click()`);
  await shareSiap(`(d) => d.querySelectorAll("#guestBody .row").length === 5`, "saringan Belum dikirim");
  await sleep(600);
  await foto("daftar-belum", { cari: DAFTAR.cari, belum: DAFTAR.belum, surya: DAFTAR.surya, daftar: DAFTAR.daftar });
  await klikBaris(BERIKUT);
  await shareSiap(`(d) => !d.getElementById("chat").hidden && d.getElementById("chatName").textContent === ${JSON.stringify(BERIKUT)}`, "percakapan Surya");
  await gulirChat("atas");
  await foto("surya", { ...CHAT, link: "share:#thread .bubble a" });
  await gulirChat("bawah");
  await foto("surya-bawah", BAWAH, { status: await share(`(d) => d.getElementById("msgReady").textContent`) });
  await share(`(d) => { d.defaultView.__wa = null; d.getElementById("sendBtn").click(); }`);
  await shareSiap(`(d) => d.querySelector("#thread .day").textContent.startsWith("Terkirim")`, "Surya Terkirim");
  const wa2 = await share(`(d) => d.defaultView.__wa`);
  manifest.waSurya = wa2;
  manifest.pesanSurya = new URL(wa2).searchParams.get("text");
  if (new URL(wa2).searchParams.get("phone")) throw new Error("Surya seharusnya tanpa nomor");
  await tanpaToast();
  await share(`(d) => d.querySelector("#chatBar [data-back]").click()`);
  await shareSiap(`(d) => d.querySelectorAll("#guestBody .row").length === 4`, "daftar Belum dikirim tinggal 4");
  await sleep(800);
  await foto("daftar-belum-2", { cari: DAFTAR.cari, belum: DAFTAR.belum, terkirim: DAFTAR.terkirim, daftar: DAFTAR.daftar });
  console.log("  belum:", await share(`(d) => d.getElementById("guestBody").innerText.replace(/\\s+/g, " ")`));

  fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
  console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
} finally {
  ws.close();
  tutup();
}
