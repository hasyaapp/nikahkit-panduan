// npm run layar:kreator-minta-kursi  →  public/kreator-minta-kursi/layar/*.png (2x) dan layar.json: kotak elemen per layar
// dalam px CSS jendela Chrome 1440 x 900 (y 0 = atas bilah tab, isi halaman mulai di bawah bilah Chrome, y 85).
// Papan Kursi Kreator asli (server/pages/kreator-nikahin/scalev_kreator-nikahin.html, hasil build) dibuka di Chrome tanpa
// jendela, 1440 x 815, dengan API worker diganti tiruan lokal per keadaan kursi (bentuk jawaban = server/kursi-kreator.mjs,
// tanpa menyentuh produksi). Bilah atas Chrome, Pilih akun Google, email undangan Scalev di Gmail, dan Landing Pages Scalev
// (tampilan baru) = gambar animasi panduan (panduan/anim), jadi video dan panduan menunjukkan layar yang sama. Jam beku
// 25 Nov 2026 19.42 WIB. CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
// ponytail: penghubung Chrome (send/js/until/settle) disalin dari kirim-undangan/rekam-layar.mjs; pindahkan ke alat/ saat
// video ketiga dibuat.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { scenes } from "../../../anim/scenes/01-gabung.mjs";
import { PHOTO_DEFS } from "../../../anim/ui/invitation.mjs";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const OUT = path.join(here, "..", "..", "public", "kreator-minta-kursi", "layar");
const PAPAN = path.join(REPO, "server", "pages", "kreator-nikahin", "scalev_kreator-nikahin.html");
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
// Jendela Chrome di layar MacBook: 1440 x 900, bilah tab + alat 85 (CHROME_TOP), isi halaman 1440 x 815, seperti animasi panduan.
const JENDELA = { w: 1440, h: 900 }, VIEW = JENDELA.h - CHROME_TOP;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
// Huruf akar SVG panduan (panduan/anim/lib.mjs FONT).
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`;

// ---- Papan tiruan: Rina WO (data contoh panduan) minta kursi saat empat kursi penuh ----
const masked = (e) => { const [u, d] = e.split("@"); return u.slice(0, 2) + "***@" + d; }; // = server/shared.mjs masked
const iso = (menit) => new Date(SEKARANG + menit * 6e4).toISOString();
const SAYA = { name: "Rina WO", email: "rina.wo@gmail.com" };
// Pemegang kursi lain: [nama, email, terakhir aktif (menit dari sekarang)]; kursi bisa digantikan 30 menit sesudahnya.
const LAIN = [["Dewi Lestari", "dewi.lestari@gmail.com", -12], ["Sari Wulandari", "sari.wulandari@gmail.com", -25], ["Nadia Putri", "nadia.putri@gmail.com", -3]];
const pemegang = ([name, email, aktif]) => ({ name, email: masked(email), you: false, state: "active", since: iso(-180), lastActive: iso(aktif), replaceableAt: iso(aktif + 30) });
const saya = (o) => ({ name: SAYA.name, email: masked(SAYA.email), you: true, since: iso(0), ...o });
const papanDari = (holders, queue, others = 1) => ({ capacity: 4, others, free: Math.max(0, 4 - holders.length - others), idleMinutes: 30, inviteMinutes: 5, holders, queue,
  rejected: [], lastRun: new Date(SEKARANG - 20e3).toISOString(), paused: false, admin: false });
const DIUNDANG_SAMPAI = SEKARANG + 5 * 6e4;
const KEADAAN = {
  keluar: { papan: papanDari(LAIN.map(pemegang), []) },
  antre: { papan: papanDari(LAIN.map(pemegang), [{ ...saya({}), position: 1, queuedAt: iso(0), estimate: iso(5) }]), kreator: { state: "queued", position: 1 } },
  // Kursi Sari (diam 30 menit) pindah ke Rina: undangan Scalev terkirim, 5 menit untuk diterima.
  diundang: { papan: papanDari([pemegang(LAIN[0]), pemegang(LAIN[2]), saya({ state: "invited", lastActive: null, replaceableAt: new Date(DIUNDANG_SAMPAI).toISOString() })], []), kreator: { state: "invited" } },
  aktif: { papan: papanDari([pemegang(LAIN[0]), pemegang(LAIN[2]), saya({ state: "active", lastActive: iso(0), replaceableAt: iso(30) })], []), kreator: { state: "active" } },
  lepas: { papan: papanDari([pemegang(LAIN[0]), pemegang(LAIN[2])], []), kreator: { state: "none" } },
};
let keadaan = "keluar";
function api(jalur) {
  const k = KEADAAN[keadaan];
  if (jalur === "/kreator/status") return { ok: true, ...k.papan };
  if (jalur === "/kreator/me" || jalur === "/kreator/request") return { ok: true, email: SAYA.email, allowed: true, kreator: k.kreator ?? { state: "none" }, ...k.papan };
  return { ok: false, error: "tiruan" };
}

// ---- Gambar panduan: bilah atas Chrome per tab, dan layar di luar Nikahin ----
const KURSI_URL = "nikahin.id/kreator-nikahin"; // domain contoh video = nikahin.id (keputusan founder 30 Nov)
const TAB = { kursi: { title: "Kursi Kreator · Nikahin", fav: favScalev }, gmail: { title: "Gmail" }, scalev: { title: "Scalev", fav: favScalev } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  kursi: { tabs: [aktif(TAB.kursi)], url: KURSI_URL },
  google: { tabs: [{ title: "accounts.google.com", active: true }], url: "accounts.google.com" },
  gmail: { tabs: [TAB.kursi, aktif(TAB.gmail)], url: "mail.google.com" },
  "kursi-gmail": { tabs: [aktif(TAB.kursi), TAB.gmail], url: KURSI_URL },
  scalev: { tabs: [TAB.kursi, TAB.gmail, aktif(TAB.scalev)], url: "app.scalev.com/pages" },
  "kursi-scalev": { tabs: [aktif(TAB.kursi), TAB.gmail, TAB.scalev], url: KURSI_URL },
};
// [svg, kotak]: kotak = teks yang dicari di gambar ("teks" = kotak tulisannya, "tombol:teks" = persegi terkecil di bawahnya).
const S = scenes;
const ANIM = {
  ...Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, [jendela(0, 0, JENDELA.w, JENDELA.h, o), { url: o.url }]])),
  // Google Pilih akun di tab yang sama (gabung-kreator-kursi-minta).
  google: [S["gabung-kreator-kursi-minta"].els.google.svg, { judul: "Pilih akun", nama: "Rina WO", email: SAYA.email }],
  // Email undangan Scalev di Gmail (gabung-kreator-terima-undangan).
  gmail: [S["gabung-kreator-terima-undangan"].base[1], { subjek: "You are invited to join Scalev", terima: "tombol:Terima Undangan" }],
  // Landing Pages bisnis Nikahin untuk Kreator, dasbor Scalev baru (gabung-kreator-buat-halaman), di bawah bilah Chrome.
  scalev: [`<g transform="translate(0 ${CHROME_TOP})">${S["gabung-kreator-buat-halaman"].els.lp.svg}</g>`, { buat: "tombol:+ Create Landing Page" }],
};
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${PHOTO_DEFS}${markup}</svg>`;

// ---- Server lokal: papan dengan alamat worker diganti /api server ini, dan gambar panduan ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname.startsWith("/api/")) {
    res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify(api(url.pathname.slice(4))));
    req.resume();
    return;
  }
  if (url.pathname === "/kreator-nikahin") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(fs.readFileSync(PAPAN, "utf8").split(WORKER).join(`http://127.0.0.1:${server.address().port}/api`));
    return;
  }
  const anim = /^\/anim\/(.+)$/.exec(url.pathname);
  if (anim && ANIM[anim[1]]) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(svgDoc(ANIM[anim[1]][0]));
    return;
  }
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const PORT = server.address().port;

// Chrome dari cache Playwright, seperti anim/frames.mjs; CHROME=<path> untuk browser lain.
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

// Jam beku (globalThis.__jam, bawaan 19.42 WIB): hitung mundur undangan maju hanya bila __jam dimajukan. ?sesi = sudah masuk
// dengan Google (sesi papan di sessionStorage, seperti sesudah finishGoogle).
await send("Page.enable");
await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date;
  globalThis.__jam = ${SEKARANG};
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(globalThis.__jam); } static now() { return globalThis.__jam; } }
  globalThis.Date = F;
  try { if (new URLSearchParams(location.search).has("sesi")) sessionStorage.setItem("nikahin:kreator-session", "contoh"); else sessionStorage.removeItem("nikahin:kreator-session"); } catch {}
})();` });
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
const ukuran = (h) => send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: 2, mobile: false });

// Kotak elemen halaman ("pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja, bukan selebar bloknya), px
// CSS jendela: isi halaman mulai di y CHROME_TOP.
const KOTAK = `(spec) => {
  const out = {};
  for (const [key, raw] of Object.entries(spec)) {
    const isi = raw.startsWith("isi:"), [css, text] = (isi ? raw.slice(4) : raw).split("|");
    const el = [...document.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    const r = document.createRange();
    r.selectNodeContents(el);
    const b = isi ? r.getBoundingClientRect() : el.getBoundingClientRect();
    if (!b.width || !b.height) continue;
    out[key] = [b.left, b.top + ${CHROME_TOP}, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
// Kotak di gambar panduan: tulisan yang isinya persis sama; "tombol:" = persegi terkecil yang memuat tengah tulisan itu.
const KOTAK_SVG = `(spec) => {
  const out = {}, texts = [...document.querySelectorAll("text")];
  for (const [key, raw] of Object.entries(spec)) {
    const tombol = raw.startsWith("tombol:"), label = tombol ? raw.slice(7) : raw;
    const t = texts.find((n) => n.textContent.replace(/\\s+/g, " ").trim() === label);
    if (!t) continue;
    let b = t.getBoundingClientRect();
    if (tombol) {
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      b = [...document.querySelectorAll("rect")].map((n) => n.getBoundingClientRect())
        .filter((r) => r.left <= cx && r.right >= cx && r.top <= cy && r.bottom >= cy && r.width < 640 && r.height < 120)
        .sort((p, q) => p.width * p.height - q.width * q.height)[0] || b;
    }
    out[key] = [b.left, b.top, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
// Huruf dan gambar yang terlihat sudah termuat, animasi UI selesai, lalu dua bingkai; paling lama 4 detik.
const settle = () => js(`(async () => {
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const ready = Promise.all([document.fonts.ready, ...[...document.images].filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); })),
    ...document.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 4000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);
const manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, sekarang: new Date(SEKARANG).toISOString(), layar: {} };
// Tangkapan setinggi isi jendela; lebih tinggi dari itu = seluruh halaman (video menggulirnya sendiri), tinggi dicatat.
async function foto(name, clip, kotak) {
  await settle();
  await sleep(250);
  const r = await send("Page.captureScreenshot", { format: "png", clip: { ...clip, scale: 1 }, captureBeyondViewport: clip.height > VIEW });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  manifest.layar[name] = { kotak, ...(clip.height > VIEW ? { tinggi: clip.height } : {}) };
  console.log("layar", name, Object.keys(kotak).join(" "));
}
const ISI = { x: 0, y: 0, width: JENDELA.w, height: VIEW };
async function papan(name, k, spec, { sesudah, penuh } = {}) {
  keadaan = k;
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/kreator-nikahin${k === "keluar" ? "" : "?sesi=1"}` });
  await until(`document.getElementById("sUsed").textContent !== "-"` + (k === "keluar" ? "" : ` && !!document.querySelector("#me .more, #me [data-ask]")`), `papan ${k}`);
  if (sesudah) await js(sesudah);
  await settle();
  await foto(name, penuh ? { ...ISI, height: await js("document.documentElement.scrollHeight") } : ISI, await js(`(${KOTAK})(${JSON.stringify(spec)})`));
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// 1. Gambar panduan: jendela 1440 x 900; bilah = 85 baris atas, layar = isi di bawahnya.
await ukuran(JENDELA.h);
for (const [nama, [, spec]] of Object.entries(ANIM)) {
  await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/anim/${nama}` });
  await until(`document.readyState === "complete" && !!document.querySelector("svg")`, nama);
  const kotak = await js(`(${KOTAK_SVG})(${JSON.stringify(spec)})`);
  const bilah = nama.startsWith("bilah-");
  await foto(nama, bilah ? { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP } : { x: 0, y: CHROME_TOP, width: JENDELA.w, height: VIEW }, kotak);
}

// 2. Papan Kursi Kreator per keadaan, isi jendela 1440 x 815.
await ukuran(VIEW);
const KARTU = { kartu: "#me", teks: "#meText", tombol: "#me .actions .btn" };
const STAT = { terpakai: ".stat|kursi terpakai", antre: ".stat|orang antre", kosong: ".stat|kursi kosong" };
await papan("papan", "keluar", { ...KARTU, ...STAT, judul: "h1", minta: "#googleBtn" });
await papan("antre", "antre", { ...KARTU, ...STAT, nomor: "#meText b", baris: ".queue tr.you" });
// Undangan terkirim: hitung mundur 4:52 lalu turun satu detik per gambar (diundang-1 sampai -6).
for (let i = 1; i <= 6; i++) {
  if (i === 1) await papan("diundang-1", "diundang", { ...KARTU, terkirim: "#meText b|Undangan terkirim", sisa: "#meText .count", gmail: "#me .actions .btn|Buka Gmail", baris: ".holders tr.you" },
    { sesudah: `globalThis.__jam = ${DIUNDANG_SAMPAI - 292e3}; new Promise((r) => setTimeout(r, 1200))` });
  else {
    await js(`globalThis.__jam += 1000; new Promise((r) => setTimeout(r, 1100))`);
    await foto("diundang-" + i, ISI, manifest.layar["diundang-1"].kotak);
  }
  console.log("  sisa waktu", await js(`document.querySelector("#meText .count").textContent`));
}
const LINK = { kelola: "#me .more a|Kelola undangan", pasang: "#me .more a|Pasang NikahKit", keluar: "#me .more button|Keluar dari bisnis" };
await papan("milikmu", "aktif", { ...KARTU, milikmu: "#meText b|Kursi milikmu", landing: "#me .actions .btn|Buka Landing Pages", ...LINK, baris: ".holders tr.you" });
// Kursi dilepas: seluruh halaman, supaya video bisa menggulir sampai bagian Aturan.
await papan("lepas", "lepas", { ...KARTU, ...STAT, belum: "#meText b|Belum memegang kursi", minta: "#me [data-ask]",
  "judul-aturan": "h2|Aturan", aturan: "#rules", "aturan-3": "#rules li:nth-child(3)", "aturan-3-isi": "isi:#rules li:nth-child(3)" }, { penuh: true });

fs.writeFileSync(path.join(here, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
ws.close(); chrome.kill(); server.close();
fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
console.log(`selesai: ${Object.keys(manifest.layar).length} layar → ${path.relative(REPO, OUT)}`);
