// node src/nk-buku-tamu/rekam-layar.mjs [buku-tamu|impor-csv ...]  →  public/nk-<video>/layar/*.png (3x, tajam di render 4K)
// dan src/nk-<video>/layar.json. Tanpa argumen: keduanya. Klip panduan tanpa narasi untuk halaman Buku Tamu dan Impor CSV.
// Jendela Chrome 1280 x 800: kotak dalam px CSS jendela (y 0 = atas bilah tab, isi halaman mulai di y 85).
// Yang asli: jendela Buku Tamu (nikahkit/dist/buku-tamu.html, chrome.runtime tiruan) di dasbor Scalev tiruan bisnis Rina WO
// (replika nk-staff-penerima-tamu). Tiruan menjawab seperti nk-bg.js -> worker /buku-tamu (bentuk = server/buku-tamu.mjs:
// list, detail, reply, moderate, bulkModerate, importGuests), data contoh. File CSV dipilih lewat CDP DOM.setFileInputFiles
// (jendela pilih file OS tidak difoto). Jam beku 12 Feb 2027 19.42 WIB. Tanpa menyentuh produksi.
// ponytail: penghubung Chrome (send/js/until/settle/KOTAK/foto) disalin dari nk-staff-penerima-tamu/rekam-layar.mjs;
// pindahkan ke alat/ saat seri NikahKit selesai dibuat ulang.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chrome as jendela, CHROME_TOP, favScalev } from "../../../anim/ui/kit.mjs";
import { LINK, DASH, scalev, tiruanEkstensi, W } from "../nk-staff-penerima-tamu/replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, "..");
const PUBLIC = path.join(here, "..", "..", "public");
const REPO = path.join(here, "..", "..", "..", "..");
const DIST = path.join(REPO, "nikahkit", "dist");
const SEKARANG = Date.parse("2027-02-12T19:42:00+07:00");
const JENDELA = { w: 1280, h: 800 }, VIEW = JENDELA.h - CHROME_TOP, DSF = 3;
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36";
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT
const PILIH = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const VIDEO = PILIH.length ? PILIH : ["buku-tamu", "impor-csv"];

// ---- Bilah atas Chrome ----
const BILAH = { lp: { tabs: [{ title: "Landing Pages", fav: favScalev, active: true }], url: "app.scalev.com/pages" } };
const ANIM = Object.fromEntries(Object.entries(BILAH).map(([nama, o]) => ["bilah-" + nama, jendela(0, 0, JENDELA.w, JENDELA.h, o)]));
const svgDoc = (markup) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}</style>` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${JENDELA.w} ${JENDELA.h}" width="${JENDELA.w}" height="${JENDELA.h}" font-family='${HURUF_ANIM}'>${markup}</svg>`;

// ---- Buku Tamu tiruan: tiga undangan Rina WO; Rani & Dimas sudah disebar (ucapan, RSVP, tautan personal contoh) ----
const tgl = (h, m) => new Date(Date.UTC(2027, 1, h, 0, m - 7 * 60)).toISOString(); // tanggal Februari 2027, menit WIB
const UCAPAN = [
  ["Dewi Lestari", "Selamat menempuh hidup baru, Rani dan Dimas! Semoga sakinah, mawadah, warahmah.", tgl(5, 19 * 60 + 12)],
  ["Om Hendra & Tante Lia", "Barakallahu lakuma. Doa terbaik untuk kalian berdua.", tgl(6, 20 * 60 + 5)],
  ["Sari Wulandari", "Ikut bahagia, sampai jumpa di resepsi ya.", tgl(8, 7 * 60 + 40)],
  ["Keluarga Besar Surya", "Selamat untuk kedua mempelai dan keluarga.", tgl(10, 9 * 60 + 18)],
  ["Budi", "Selamat bro Dimas! Langgeng terus.", tgl(11, 12 * 60 + 2)],
];
const RSVP = [["Dewi Lestari", "hadir", 2], ["Om Hendra & Tante Lia", "hadir", 2], ["Sari Wulandari", "hadir", 1], ["Keluarga Besar Surya", "hadir", 4], ["Budi", "ragu", 1], ["Andi Saputra", "tidak", 1]];
const UNDANGAN = [
  { nama: "Undangan Rani & Dimas", weddingId: W, published: true, url: LINK, dashboard: DASH, total: UCAPAN.length, tampil: UCAPAN.length, hadirOrang: 9, tidak: 1, ragu: 1 },
  { nama: "Undangan Sari & Bima", weddingId: "4790", published: true, url: "https://tokomu.myscalev.com/sari-bima", dashboard: DASH, total: 24, tampil: 24, hadirOrang: 86, tidak: 5, ragu: 3 },
  { nama: "Undangan Ayu & Fajar", weddingId: "4912", published: false, url: "https://tokomu.myscalev.com/ayu-fajar", dashboard: DASH, total: 0, tampil: 0, hadirOrang: 0, tidak: 0, ragu: 0 },
];
const TAUTAN = [["Dewi Lestari", "Sahabat", 2, 3, tgl(5, 19 * 60)], ["Om Hendra & Tante Lia", "Keluarga", 2, 1, tgl(6, 20 * 60)], ["Sari Wulandari", "Sahabat", 1, 2, tgl(8, 7 * 60)],
  ["Bapak Andi & Ibu Rina", "Kantor", 2, 0, null], ["Nadia Putri", "Sahabat", 1, 1, tgl(9, 10 * 60)]];
const DETAIL = {
  comments: UCAPAN.map(([name, message, createdAt], i) => ({ id: "c" + i, name, message, createdAt, visible: true, reply: "" })).reverse(),
  rsvp: RSVP.map(([name, attendance, guestsCount], i) => ({ id: "r" + i, name, attendance, guestsCount, createdAt: UCAPAN[Math.min(i, 4)][2], visible: true, side: i % 2 ? "Dimas" : "Rani",
    session: "", arrivalTime: "", message: "" })),
  invites: TAUTAN.map(([name, category, pax, views, lastViewed], i) => ({ name, token: "T" + (1000 + i), views, lastViewed, category, pax, phone: "" })),
};
// Ops seperti server/buku-tamu.mjs; detail hidup di jendela Buku Tamu (window.__d), confirm() dijawab OK.
const jawabBukuTamu = `(window.confirm = () => true, window.__d = ${JSON.stringify(DETAIL)}, (op, d) => {
  const D = window.__d, cari = (t, id) => D[t === "comment" ? "comments" : "rsvp"].find((x) => x.id === id);
  if (op === "status") return { ok: true, data: { email: "rina.wo@example.com" } };
  if (op === "list") return { ok: true, data: { undangan: ${JSON.stringify(UNDANGAN)} } };
  if (op === "detail") return { ok: true, data: JSON.parse(JSON.stringify(D)) };
  if (op === "reply") { cari(d.target, d.id).reply = d.reply_message; return { ok: true, data: { weddingId: d.weddingId } }; }
  if (op === "moderate") { if (d.action === "delete") D.comments = D.comments.filter((x) => x.id !== d.id); else cari(d.target, d.id).visible = d.action === "show"; return { ok: true, data: {} }; }
  if (op === "bulkModerate") { for (const it of d.items) { const x = cari(it.target, it.id); if (x) x.visible = d.action === "show"; } return { ok: true, data: { skipped: [] } }; }
  if (op === "importGuests") {
    let added = 0, updated = 0;
    for (const g of d.guests) {
      const ada = D.invites.find((i) => i.name.toLowerCase() === g.name.toLowerCase());
      if (ada) { Object.assign(ada, { category: g.category, pax: g.pax, phone: g.phone }); updated++; }
      else { D.invites.push({ name: g.name, token: "T" + (2000 + D.invites.length), views: 0, lastViewed: null, category: g.category, pax: g.pax, phone: g.phone }); added++; }
    }
    return { ok: true, data: { weddingId: d.weddingId, added, updated, skipped: [] } };
  }
  return { ok: true, data: {} };
})`;
const CSV_CONTOH = "nama;whatsapp;kategori;pax\nBudi Santoso;081200000001;Keluarga;2\nSiti Aminah;6281200000002;Kantor;1\nPak RT Joko;;Tetangga;\nRina;0812;Teman;1\n";

// ---- Server lokal ----
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x"), kirim = (type, body) => { res.writeHead(200, { "Content-Type": type }); res.end(body); };
  const p = url.pathname;
  if (p === "/sv") return kirim("text/html; charset=utf-8", scalev(url.searchParams.get("bt") ? "/ext/buku-tamu.html" : ""));
  if (p === "/ext/buku-tamu.html") return kirim("text/html; charset=utf-8", tiruanEkstensi(fs.readFileSync(path.join(DIST, "buku-tamu.html"), "utf8"), jawabBukuTamu));
  const ext = /^\/ext\/([a-z0-9/.-]+\.(js|css|svg|png))$/.exec(p);
  if (ext && !ext[1].includes("..")) return kirim({ js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png" }[ext[2]], fs.readFileSync(path.join(DIST, ext[1])));
  const anim = /^\/anim\/(.+)$/.exec(p);
  if (anim && ANIM[anim[1]]) return kirim("text/html; charset=utf-8", svgDoc(ANIM[anim[1]]));
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const LOKAL = `http://127.0.0.1:${server.address().port}`;
let sekarang = SEKARANG;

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
process.on("exit", () => chrome.kill()); // juga saat galat: browser tanpa jendela milik skrip ini ikut berhenti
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
  const r = await send("Page.captureScreenshot", { format: "png" }).catch(() => null);
  if (r) fs.writeFileSync("/tmp/layar-gagal-buku-tamu.png", Buffer.from(r.data, "base64"));
  throw new Error(`tidak muncul: ${what} (lihat /tmp/layar-gagal-buku-tamu.png)`);
};

await send("Page.enable");
// Jam beku di semua dokumen (juga iframe srcdoc); diganti saat pindah ke hari-H.
let jamId = null;
async function jam(ms) {
  sekarang = ms;
  if (jamId) await send("Page.removeScriptToEvaluateOnNewDocument", { identifier: jamId });
  jamId = (await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => {
  const D = Date, shift = ${ms} - D.now();
  class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + shift); } static now() { return D.now() + shift; } }
  globalThis.Date = F;
})();` })).identifier;
}
await jam(SEKARANG);
await send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Jakarta" });
await send("Emulation.setLocaleOverride", { locale: "id-ID" });
const ukuran = async (h) => {
  await send("Emulation.setDeviceMetricsOverride", { width: JENDELA.w, height: h, deviceScaleFactor: DSF, mobile: false });
  await send("Emulation.setTouchEmulationEnabled", { enabled: false });
  await send("Emulation.setUserAgentOverride", { userAgent: UA, platform: "MacIntel" });
};

// Kotak elemen: "pemilih" atau "pemilih|teks"; awalan "isi:" = kotak tulisannya saja, "sub:" = kotak potongan `teks` itu
// sendiri di dalam elemen. Awalan dokumen: "bt " (jendela Buku Tamu), "ck " (alat check-in di Dashboard pasangan).
const KOTAK = `(spec, dy0) => {
  const out = {};
  const frame = (sel) => { const f = [...document.querySelectorAll(sel)].find((f) => !f.hidden); return f && f.contentDocument ? [f.contentDocument, f.getBoundingClientRect()] : [null]; };
  for (const [key, raw0] of Object.entries(spec)) {
    let raw = raw0, root = document, dx = 0, dy = 0;
    const pre = /^(bt|ck) /.exec(raw);
    if (pre) {
      raw = raw.slice(pre[0].length);
      const [d, b] = frame({ bt: "#nk-buku-tamu-frame", ck: "iframe[title='Check-in tamu']" }[pre[1]]); root = d; if (b) { dx = b.left; dy = b.top; }
    }
    if (!root) continue;
    const mode = /^(isi|sub):/.exec(raw) ? raw.slice(0, 3) : "", [css, text] = (mode ? raw.slice(4) : raw).split("|");
    const el = [...root.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text));
    if (!el) continue;
    let b = el.getBoundingClientRect();
    const doc = el.ownerDocument, r = doc.createRange();
    if (mode === "isi") { r.selectNodeContents(el); b = r.getBoundingClientRect(); }
    if (mode === "sub") {
      const w = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) { const i = n.data.indexOf(text); if (i >= 0) { r.setStart(n, i); r.setEnd(n, i + text.length); b = r.getBoundingClientRect(); break; } }
    }
    if (!b.width || !b.height) continue;
    out[key] = [b.left + dx, b.top + dy + dy0, b.width, b.height].map((v) => Math.round(v * 10) / 10);
  }
  return out;
}`;
const settle = () => js(`(async () => {
  const docs = [document, ...[...document.querySelectorAll("iframe")].map((f) => { try { return f.contentDocument; } catch { return null; } }).filter(Boolean)];
  const seen = (i) => { const b = i.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.width > 0; };
  const ready = Promise.all([...docs.map((d) => d.fonts.ready), ...docs.flatMap((d) => [...d.images].filter((i) => !i.complete && seen(i)).map((i) => new Promise((r) => { i.addEventListener("load", r); i.addEventListener("error", r); }))),
    ...docs.flatMap((d) => d.getAnimations().filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {})))]);
  await Promise.race([ready, new Promise((r) => setTimeout(r, 6000))]);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  return true;
})()`);


let OUT, manifest;
async function foto(name, spec = {}, { tunggu = 300, extra = {} } = {}) {
  await settle();
  await js(`(() => { const d = document.getElementById("nk-buku-tamu-frame")?.contentDocument; if (d) ${TANDAI} return true; })()`);
  await sleep(tunggu);
  const kotak = await js(`(${KOTAK})(${JSON.stringify(spec)}, ${CHROME_TOP})`);
  const r = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.data, "base64"));
  const hilang = Object.keys(spec).filter((k) => !kotak[k]);
  manifest.layar[name] = { kotak, ...extra };
  console.log("layar", name, Object.keys(kotak).join(" "), hilang.length ? "TIDAK ADA: " + hilang.join(" ") : "");
  if (hilang.length) throw new Error(`${name}: kotak tidak ada: ${hilang.join(" ")}`);
}
const buka = async (url, siap, what) => { await send("Page.navigate", { url: LOKAL + url }); await until(siap, what); };
const bt = (expr) => js(`(() => { const d = document.getElementById("nk-buku-tamu-frame").contentDocument; return (${expr}); })()`);
const btSiap = (cek, what) => until(`(() => { const d = document.getElementById("nk-buku-tamu-frame")?.contentDocument; return !!d && d.readyState === "complete" && (${cek}); })()`, what);
// Baris ucapan dan tautan diberi data-nama (nama tamu) supaya pemilih bisa memilih tombol di baris tertentu.
const TANDAI = `for (const li of d.querySelectorAll("#comments li.item, #invites li.item")) { const s = li.querySelector("strong"); if (s) li.dataset.nama = s.textContent; }`;
const cariBt = (sel) => `(() => { ${TANDAI} const [css, text] = ${JSON.stringify(sel.split("|"))}; const el = [...d.querySelectorAll(css)].find((n) => !text || n.textContent.replace(/\\s+/g, " ").trim().includes(text)); if (!el) throw new Error(${JSON.stringify("tidak ada: " + sel)}); return el; })()`;
const klikBt = (sel) => bt(`(${cariBt(sel)}.click(), true)`);
// Gulir jendela Buku Tamu sampai elemen `sel` di atas (jarak `atas` px).
const gulirBt = (sel, atas = 12) => bt(`(() => { const el = ${cariBt(sel)}; d.defaultView.scrollBy(0, el.getBoundingClientRect().top - ${atas}); return true; })()`);
const KARTU = "#list button.card|Rani";
const ucapan = (nama) => `#comments li.item[data-nama="${nama}"]`;

async function bilahAtas() {
  await ukuran(JENDELA.h);
  for (const nama of Object.keys(BILAH)) {
    await buka(`/anim/bilah-${nama}`, `document.readyState === "complete" && !!document.querySelector("svg")`, nama);
    await settle();
    const r = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: JENDELA.w, height: CHROME_TOP, scale: 1 } });
    fs.writeFileSync(path.join(OUT, "bilah-" + nama + ".png"), Buffer.from(r.data, "base64"));
  }
  await ukuran(VIEW);
}
async function bukaDetail() {
  await buka("/sv?bt=1", `document.readyState === "complete"`, "Scalev Buku Tamu");
  await btSiap(`!!d.querySelector("#list button.card")`, "daftar undangan");
  await bt(`(d.defaultView.localStorage.clear(), true)`);
}
const DET = { judul: "bt #detail-title", ringkasan: "bt #bt-summary", cari: "bt #bt-q", saring: "bt #bt-filter", csv: "bt #bt-csv",
  tabUcapan: "bt #tab-comments", tabRsvp: "bt #tab-rsvp", tabTautan: "bt #tab-invites" };

const JALAN = {
  // Buku Tamu: menu, daftar undangan, detail (ringkasan, tab), Balas, Sembunyikan, pilih beberapa, Unduh CSV.
  async "buku-tamu"() {
    await buka("/sv", `document.readyState === "complete" && document.fonts.status === "loaded"`, "Landing Pages");
    await foto("lp", { menu: "#menu-bt" });
    await bukaDetail();
    await foto("daftar", { menu: "#menu-bt", kartu: "bt " + KARTU, cariUndangan: "bt #list-q" });
    await klikBt(KARTU);
    await btSiap(`!d.getElementById("detail").hidden && d.querySelectorAll("#comments li.item").length > 0`, "detail");
    await foto("detail", DET);
    console.log("  ringkasan:", await bt(`d.getElementById("bt-summary").innerText.replace(/\\s+/g, " ")`));
    // Daftar ucapan: gulir sampai tab di atas.
    await gulirBt("[role=tablist]");
    const DEWI = "bt " + ucapan("Dewi Lestari"), BUDI = "bt " + ucapan("Budi");
    const UC = { ...DET, dewi: DEWI, budi: BUDI, balas: `bt ${ucapan("Dewi Lestari")} .nk-row button|Balas`, ubah: `bt ${ucapan("Dewi Lestari")} .nk-row button|Ubah teks`,
      sembunyi: `bt ${ucapan("Budi")} .nk-row button|Sembunyikan`, hapus: `bt ${ucapan("Dewi Lestari")} .nk-row button|Hapus`, alatDewi: `bt ${ucapan("Dewi Lestari")} > .nk-row` };
    await foto("ucapan", UC);
    await klikBt(`${ucapan("Dewi Lestari")} .nk-row button|Balas`);
    await btSiap(`!!d.querySelector("#comments form.bt-form textarea[name=reply]")`, "form balasan");
    await bt(`(() => { const t = d.querySelector("#comments form.bt-form textarea[name=reply]"); t.value = "Aamiin, terima kasih doanya, Dewi! 🤍"; t.dispatchEvent(new Event("input", { bubbles: true })); t.blur(); return true; })()`);
    await gulirBt(ucapan("Dewi Lestari"), 200);
    await foto("balas", { ...DET, dewi: DEWI, kolom: "bt #comments form.bt-form textarea[name=reply]", simpan: "bt #comments form.bt-form button|Simpan balasan" });
    await klikBt("#comments form.bt-form button|Simpan balasan");
    await btSiap(`!!d.querySelector("#comments blockquote.reply")`, "balasan tampil");
    await gulirBt(ucapan("Dewi Lestari"), 200);
    await foto("dibalas", { ...DET, dewi: DEWI, balasan: "bt #comments blockquote.reply", ubahBalasan: `bt ${ucapan("Dewi Lestari")} .nk-row button|Ubah balasan` });
    await gulirBt("[role=tablist]");
    await foto("ucapan-2", { ...DET, sembunyi: UC.sembunyi, budi: BUDI });
    await klikBt(`${ucapan("Budi")} .nk-row button|Sembunyikan`);
    await btSiap(`/Disembunyikan/.test(${cariBt(ucapan("Budi"))}.textContent)`, "Budi disembunyikan");
    await foto("disembunyikan", { ...DET, label: `bt ${ucapan("Budi")} .badge|Disembunyikan`, tampilkan: `bt ${ucapan("Budi")} .nk-row button|Tampilkan`, budi: BUDI });
    // Pilih dua ucapan: bar aksi sekaligus.
    await bt(`(() => { for (const n of ["Sari Wulandari", "Keluarga Besar Surya"]) [...d.querySelectorAll("#comments li.item")].find((li) => li.textContent.includes(n)).querySelector(".pick input").click(); return true; })()`);
    await btSiap(`!d.getElementById("bt-bulk").hidden`, "bar aksi");
    await gulirBt("#bt-tools");
    await foto("pilih", { ...DET, bar: "bt #bt-bulk", jumlah: "bt #bt-picked", sari: "bt " + ucapan("Sari Wulandari") + " .pick", surya: "bt " + ucapan("Keluarga Besar Surya") + " .pick",
      balasSekaligus: "bt #bt-bulk-reply", hapusSekaligus: "bt #bt-bulk [data-bulk=delete]" });
    await klikBt("#bt-unpick");
    await bt(`(d.defaultView.scrollTo(0, 0), true)`);
    await sleep(300);
    // Saringan (isi <select> dicatat; daftar pilihan bawaan OS tidak difoto) lalu Unduh daftar tamu (CSV).
    manifest.saringan = await bt(`[...d.getElementById("bt-filter").options].map((o) => o.textContent)`);
    await foto("tools", DET);
    await bt(`(() => { d.defaultView.URL.createObjectURL = () => "about:blank"; d.defaultView.HTMLAnchorElement.prototype.click = function () { d.defaultView.__unduh = this.download; }; return true; })()`);
    await klikBt("#bt-csv");
    manifest.unduh = await bt(`d.defaultView.__unduh`);
    console.log("  saringan:", manifest.saringan.join(" | "), " unduh:", manifest.unduh);
  },

  // Impor CSV: tab Tautan personal, Impor daftar tamu (CSV), pratinjau (3 siap, 1 dilewati), Impor 3 tamu.
  async "impor-csv"() {
    await bukaDetail();
    await klikBt(KARTU);
    await btSiap(`!d.getElementById("detail").hidden && d.querySelectorAll("#comments li.item").length > 0`, "detail");
    await foto("detail", DET);
    await klikBt("#tab-invites");
    await btSiap(`!d.getElementById("invites-card").hidden`, "Tautan personal");
    await bt(`(d.activeElement && d.activeElement.blur(), true)`);
    await gulirBt("[role=tablist]");
    const TP = { ...DET, impor: "bt #bt-import-btn", kolom: "bt #invites-card .nk-hint|Kolom: nama", ringkas: "bt #invites-sum", daftar: "bt #invites", bapak: "bt #invites li.item|Bapak Andi" };
    await foto("tautan", TP);
    console.log("  tautan:", await bt(`d.getElementById("invites-card").innerText.replace(/\\s+/g, " ").slice(0, 400)`));
    const file = path.join(os.tmpdir(), "daftar-tamu.csv");
    fs.writeFileSync(file, CSV_CONTOH);
    await send("DOM.enable");
    // Masukan file di dalam iframe: cari lewat objek JS lalu setFileInputFiles dengan objectId.
    const { result } = await send("Runtime.evaluate", { expression: `document.getElementById("nk-buku-tamu-frame").contentDocument.getElementById("bt-import")` });
    await send("DOM.setFileInputFiles", { files: [file], objectId: result.objectId });
    await btSiap(`!!d.querySelector("#import-preview .bt-form")`, "pratinjau impor");
    await gulirBt("#invites-card", 12);
    const PR = { ...DET, impor: "bt #bt-import-btn", pratinjau: "bt #import-preview .bt-form", siap: "bt #import-preview strong", contoh: "bt #import-preview .bt-form > ul",
      lewat: "bt #import-preview .bt-meta|Baris", tetap: "bt #import-preview .nk-hint|Nama yang sudah ada", tombol: "bt #import-preview button|Impor", batal: "bt #import-preview button|Batal" };
    await foto("pratinjau", PR, { extra: { teks: await bt(`d.getElementById("import-preview").innerText.replace(/\\s+/g, " ")`) } });
    console.log("  pratinjau:", manifest.layar.pratinjau.teks);
    await klikBt("#import-preview button|Impor");
    await btSiap(`/tamu baru/.test(d.getElementById("msg").textContent)`, "hasil impor");
    await bt(`(d.defaultView.scrollTo(0, 0), true)`);
    await sleep(300);
    await foto("hasil", { ...DET, pesan: "bt #msg" }, { extra: { pesan: await bt(`d.getElementById("msg").textContent`) } });
    await gulirBt("[role=tablist]");
    await foto("hasil-daftar", { ...DET, ringkas: "bt #invites-sum", budi: "bt #invites li.item|Budi Santoso", siti: "bt #invites li.item|Siti Aminah", joko: "bt #invites li.item|Pak RT Joko" });
    console.log("  hasil:", manifest.layar.hasil.pesan, "|", await bt(`d.getElementById("invites-sum").textContent`));
  },
};

try {
  for (const v of VIDEO) {
    if (!JALAN[v]) throw new Error(`video tidak dikenal: ${v}`);
    OUT = path.join(PUBLIC, `nk-${v}`, "layar");
    fs.rmSync(OUT, { recursive: true, force: true });
    fs.mkdirSync(OUT, { recursive: true });
    manifest = { jendela: [JENDELA.w, JENDELA.h], bilah: CHROME_TOP, view: VIEW, layar: {} };
    await bilahAtas();
    await JALAN[v]();
    fs.writeFileSync(path.join(SRC, `nk-${v}`, "layar.json"), JSON.stringify(manifest, null, 1) + "\n");
    console.log(`selesai nk-${v}: ${Object.keys(manifest.layar).length} layar`);
  }
} finally {
  ws.close(); chrome.kill(); server.close();
}
