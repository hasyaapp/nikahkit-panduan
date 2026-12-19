// Halaman tangkapan untuk video Buku Tamu, Simpan & Terbitkan, dan Serahkan undangan (rekam-layar.mjs), isi jendela Chrome
// 1280 x 715. Yang asli di dalamnya: panel NikahKit (nikahkit/dist/nk-main.js, mode uji __NK_TEST__ seperti
// tools/demo-nikahkit.js), jendela Buku Tamu (nikahkit/dist/buku-tamu.html) dan jendela PIN (nikahkit/dist/pin.html) dengan
// chrome.runtime tiruan yang menjawab seperti nk-bg.js (data contoh, tanpa worker), undangan demo Rani & Dimas, dan
// Dashboard pasangan. Replika dengan data contoh: bingkai editor Scalev (ukuran panduan/anim/ui/kit.mjs scalevEditor pada
// 1280 x 715, disalin dari kreator-landing/studio.mjs), dasbor Scalev (Landing Pages bisnis Nikahin, ukuran 8 Nov dari
// kit.mjs scalevApp, menu Buku Tamu seperti nikahkit/src/buku-tamu-menu.js), dan WhatsApp Web (tata letak umum, warna
// panduan/anim/ui/whatsapp.mjs, bukan diukur).
// ponytail: bingkai editor dan dasbor disalin dari kreator-landing/studio.mjs; satukan di ui/ bila video Kreator lain
// memakainya.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const KEPALA = `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono&display=swap" rel="stylesheet">`;
const DASAR = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}svg{display:block;flex:none}`;

// ---- Data contoh (sama dengan kirim-undangan/rekam-layar.mjs) ----
export const W = "365671", LINK = "https://nikahin.id/rani-dimas", DASH = "https://nikahin.id/dashboard", PIN = "123456", COUPLE = "Rani & Dimas";
export const EMAIL = "rina.wo@example.com";

// ---- Editor Scalev (Landing Page Studio, HTML Mode) dengan panel NikahKit asli ----
const STUDIO_CSS = `${DASAR}body{background:#f3f5f9}
.top{position:absolute;left:0;top:0;right:0;height:44px;background:#4497ca;color:#fff;display:flex;align-items:center;font-size:12px}
.top .x{width:52px;display:grid;place-items:center}.top .lg{width:24px;height:24px;border-radius:50%;background:#fff;display:grid;place-items:center;margin-right:10px}
.top .lg i{width:12px;height:12px;border-radius:50%;background:#4497ca}.top .dot{width:3px;height:3px;border-radius:50%;background:#fff;margin:0 8px}
.top .va{margin-left:auto;height:24px;border:1px solid rgba(255,255,255,.6);border-radius:4px;padding:0 10px;display:grid;place-items:center;font-size:11px;font-weight:500}
.top .u{margin:0 10px 0 14px}.top .av{width:24px;height:24px;border-radius:50%;background:#fff;color:#4497ca;display:grid;place-items:center;font-size:11px;font-weight:500;margin-right:16px}
#studio-editor-sidebar{position:absolute;left:0;top:44px;width:400px;bottom:0;background:#fff;border-right:1px solid #dcdfe4;display:flex;flex-direction:column}
.sclv-tab-strip{position:relative;display:flex;margin:0;padding:0 0 0 8px;list-style:none;height:48px;border-bottom:1px solid #dcdfe4;flex:none}
.sclv-tab-strip li{display:flex;height:100%}
.sclv-tab-strip button{position:relative;display:flex;align-items:center;height:100%;padding:0 8px 2px;border:0;background:none;font:500 12px/18px Roboto,sans-serif;color:#5b6675}
.sclv-tab-strip button.on{font-weight:700;color:#0f161e}
.sclv-tab-strip>span{position:absolute;left:22px;bottom:0;width:28px;height:5px;border-radius:4px 4px 0 0;background:linear-gradient(125.35deg,#09afed 48.15%,#66d1f9 101.2%)}
.region{position:relative;flex:1;overflow:hidden}
.kode{position:absolute;inset:0;padding:10px 0;font:12px/19px "Roboto Mono",monospace;color:#223548;overflow:hidden;white-space:pre}
.kode div{display:flex}.kode b{width:44px;flex:none;text-align:right;padding-right:14px;color:#a0a8b3;font-weight:400}.kode .t{color:#1d6fd6}
.main{position:absolute;left:400px;right:0;top:44px;bottom:0}
.alat{height:48px;background:#fff;border-bottom:1px solid #dcdfe4;display:flex;align-items:center;padding:0 0 0 20px;gap:14px;color:#414042}
.sendiri{height:30px;border:1px solid #15c15d;background:#e8f9ef;border-radius:4px;padding:0 8px;display:flex;align-items:center;font-size:13px;color:#1f7a3f;white-space:nowrap}
.alih{display:flex;align-items:center;height:33px;border:1px solid #dcdfe4;border-radius:4px;background:#f6f9fc;padding:0 3px;gap:2px;margin-left:12px}
.alih span{width:28px;height:26px;display:grid;place-items:center;border-radius:3px}.alih span.on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.cari{width:35px;height:27px;border:2px solid #dcdfe4;border-radius:4px;display:grid;place-items:center}
#simpan{margin-left:auto;height:34px;border:2px solid #e8ebef;border-radius:4px;padding:0 8px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;color:#0f161e;background:#fff}
#terbitkan{height:34px;border-radius:4px;padding:0 10px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;color:#fff;background:#0899cf;margin:0 8px 0 -6px}
#terbitkan i{display:none;width:15px;height:15px;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;border-radius:50%}
#terbitkan.proses{background:#6cc3e4}#terbitkan.proses svg,#simpan.proses svg{display:none}#terbitkan.proses i{display:block}
.pv{position:absolute;left:0;right:0;top:48px;bottom:0;display:grid;justify-items:center;padding-top:14px}
.pv iframe{width:390px;height:609px;border:0;background:#fff;box-shadow:0 0 0 1px rgba(16,24,40,.06)}`;

function kodeHtml(doc) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return doc.split("\n").slice(0, 34).map((l, i) => `<div><b>${i + 1}</b><span>${esc(l.slice(0, 60)).replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9]*)/g, '<span class="t">$1</span>')}</span></div>`).join("");
}

// Halaman editor. Data dipasang lewat window.boot(cfg) dari rekam-layar.mjs: doc (HTML undangan), buka (tab NikahKit),
// dirty (Perubahan belum disimpan di Scalev). Jawaban ekstensi (nk-bridge -> nk-bg) dengan data contoh Kreator aktif di
// bisnis Nikahin: hak Kreator (plan "kreator", server/shared.mjs licenseOf), Dashboard Nikahin (/dashboard).
export const studio = (judul) => `${KEPALA}<style>${STUDIO_CSS}</style></head><body>
<div class="top"><div class="x">${ik(L.X, 18, "#fff")}</div><div class="lg"><i></i></div>Landing Page Studio<span class="dot"></span><span>${judul}</span>
<div class="va">View analytics</div><span class="u">Rina</span><div class="av">R</div></div>
<div id="studio-editor-sidebar">
  <ul class="sclv-tab-strip"><li><button type="button" class="on">Code</button></li><li><button type="button">Media</button></li><li><button type="button">Security</button></li><li><button type="button">Settings</button></li><span></span></ul>
  <div class="region"><div class="kode" id="kode"></div></div>
</div>
<div class="main">
  <div class="alat">${ik(L.PanelLeft, 20, "#414042", 1.8)}${ik(L.Lock, 18, "#414042", 1.8)}<div class="sendiri">Only you are editing this page</div>
    <div class="alih"><span>${ik(L.Monitor, 15, "#414042", 1.8)}</span><span>${ik(L.Tablet, 15, "#414042", 1.8)}</span><span class="on">${ik(L.Smartphone, 15, "#414042", 1.8)}</span></div>
    <div class="cari">${ik(L.Search, 15, "#414042", 2)}</div>
    <div id="simpan">Simpan${ik(L.FileText, 15, "#0f161e", 2)}</div><div id="terbitkan">Simpan &amp; Terbitkan${ik(L.Rocket, 15, "#fff", 2)}<i></i></div></div>
  <div class="pv" id="pvwrap" data-device="mobile"><iframe id="pv" title="HTML Mode preview"></iframe></div>
</div>
<script>window.__NK_TEST__ = true; Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.resolve() } });</script>
<script src="/nk-main.js"></script>
<script>
const kodeHtml = ${kodeHtml.toString()};
let doc = "", subs = [], past = [], future = [], devSubs = [], cfg = {};
const pv = document.getElementById("pv");
function show() { document.getElementById("kode").innerHTML = kodeHtml(doc); pv.srcdoc = doc; }
const fire = (o) => subs.forEach((f) => f(o));
const host = {
  getDocument: () => doc,
  applyEdits(edits, origin) { past.push(doc); future.length = 0; edits.forEach((e) => { doc = doc.slice(0, e.from) + e.insert + doc.slice(e.to); }); show(); fire(origin); },
  undo() {}, redo() {},
  history: () => ({ undo: 0, redo: 0 }),
  getDevice: () => "mobile", setDevice() {}, onDeviceChange: () => () => {},
  getPageInfo: () => ({ publicUrl: ${JSON.stringify(LINK)}, slug: "rani-dimas", id: ${JSON.stringify(W)}, isNew: false }),
  getBusiness: () => ({ id: "C7EGW2K4UYDHVSIU", member: true, name: "Nikahin" }),
  isDirty: () => !!cfg.dirty,
  scrollPreviewAfterRender() {}, revealSource() {}, fillPageMeta() {},
  onDocumentChange(f) { subs.push(f); return () => {}; },
  ensureCsp: () => "added",
  listMedia: () => [], hasMoreMedia: () => false, loadMedia: () => Promise.resolve(), onMediaChange: () => () => {},
  uploadMedia: () => Promise.reject(new Error("tiruan")),
  locateTabStrip: () => document.querySelector(".sclv-tab-strip"),
  locatePanelRegion: () => document.querySelector(".region"),
  locateSidebar: () => document.getElementById("studio-editor-sidebar"),
  locateSocialPreview: () => null
};
async function jawab(op, d) {
  if (op === "getEntitlements") return { signedIn: true, features: ["design"], license: "active", plan: "kreator", daysLeft: null, kreatorOnly: true, kreator: { state: "active" },
    wedding: { slug: ${JSON.stringify(W)}, assigned: true, owned: true, dashboard: ${JSON.stringify(DASH)} } };
  // Katalog dan desain template dari nikahkit/build/templates.json (rekam-layar.mjs /tpl), seperti worker /reseller/template(s).
  if (op === "listTemplates") return { templates: await (await fetch("/tpl/daftar")).json() };
  if (op === "getTemplate") return await (await fetch("/tpl/" + encodeURIComponent(d.id))).json();
  if (op === "getBrand") return null;
  if (op === "getUpdate") return { current: "1.0.0", latest: "1.0.0", available: false, store: true };
  if (op === "listOrders") return { link: "", orders: [] };
  // = nk-bg.js openPin: pin.html?w=<ID>&link=<alamat publik>&couple=<nama panggilan>.
  if (op === "openPin") return { url: location.origin + "/ext/pin.html?" + new URLSearchParams({ w: d.weddingId, ...(d.link && { link: d.link }), ...(d.couple && { couple: d.couple }) }) + (cfg.pin ? "&tahap=" + cfg.pin : "") };
  return {};
}
window.addEventListener("message", async (e) => {
  const m = e.data;
  if (e.source !== window || !m || m.nk !== "nk-ext") return;
  const data = await jawab(m.op, m.data || {});
  window.postMessage({ nk: "nk-ext-reply", id: m.id, ok: true, status: 200, data }, location.origin);
});
window.boot = (c) => {
  cfg = c;
  doc = c.doc;
  show();
  window.__app = window.__NK__.mount(host, window.__NK__.E);
  return true;
};
window.atur = (c) => { Object.assign(cfg, c); return true; };
window.proses = (on) => { document.getElementById("terbitkan").classList.toggle("proses", on); return true; };
</script></body></html>`;

// ---- Dasbor Scalev bisnis Nikahin: Landing Pages, atau Buku Tamu (iframe buku-tamu.html di atas <main>) ----
const SV_CSS = `${DASAR}body{background:#f3f5f9;color:#0f161e}
.sb{position:absolute;left:0;top:0;bottom:0;width:240px;background:#fff;border-right:1px solid #e8ebef}
.biz{display:flex;align-items:center;gap:10px;margin:12px 10px 0;padding:8px;border-radius:8px;height:52px}.biz .a{width:34px;height:34px;border-radius:50%;background:#1f2937;color:#fff;display:grid;place-items:center;font-weight:600;font-size:15px}
.biz b{display:block;font-size:14px}.biz small{font-size:11px;color:#5b6675;display:flex;align-items:center;gap:4px}
.carimenu{margin:10px 12px;height:38px;border:1px solid #e8ebef;border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:13px;color:#989898}
.m{display:flex;align-items:center;gap:12px;height:37px;margin:2px 8px;padding:0 12px;border-radius:6px;font-size:14px;color:#414042}.m.on{background:#e8f6fb;color:#0899cf}
.tb{position:absolute;left:240px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid #e8ebef;display:flex;align-items:center;padding:0 24px;gap:14px}
.tb h1{font-size:19px;font-weight:600;margin:0;flex:1}.ref{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid #9fd8ee;border-radius:6px;background:#f2fbfe;color:#0899cf;font-size:13px;font-weight:500}
.av{width:32px;height:32px;border-radius:50%;background:#e8f2fd;color:#1d6fd6;display:grid;place-items:center;font-size:13px;font-weight:600}
.isi{position:absolute;left:240px;right:0;top:60px;bottom:0;padding:24px}.kartu{background:#fff;border-radius:10px;border:1px solid #e8ebef}
.btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:6px;background:#3b9fd8;color:#fff;font-size:13px;font-weight:500}
.kol{display:grid;grid-template-columns:36px 1.7fr .8fr 1fr .8fr 1fr .9fr;align-items:center;padding:0 12px;font-size:13px}
.kepala{background:#f6f9fc;height:36px;color:#5b6675;font-size:12px}.baris{height:62px;border-top:1px solid #e8ebef}
.cek{width:16px;height:16px;border:2px solid #b8c0ca;border-radius:4px}.nm{font-weight:500;font-size:14px}.slug{color:#0899cf}
.st{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:500}.st.pub{background:#e8f9ef;color:#15803d}.st.draf{background:#f1f3f5;color:#5b6675}
#nk-buku-tamu-frame{position:fixed;top:0;left:240px;width:calc(100vw - 240px);height:100vh;border:0;z-index:45;background:#fff}`;
const LP_BARIS = [["Undangan Rani & Dimas", "/rani-dimas", false, "rani"], ["Landing Rina WO", "/rina-wo", true, ""], ["Undangan Sari & Bima", "/sari-bima", true, ""]];
const MENU = [["House", "Home", "home"], ["FileText", "Landing Pages", "lp"], ["BookOpen", "Buku Tamu", "bt"], ["Shuffle", "Checkout Flows", "cf"]];
// bt: alamat buku-tamu.html (menu Buku Tamu aktif, Landing Pages tidak, seperti buku-tamu-menu.js saat iframe terbuka).
export const scalevLp = (bt) => `${KEPALA}<style>${SV_CSS}</style></head><body><div class="sb">
<div class="biz" id="biz"><div class="a">N</div><div style="flex:1"><b>Nikahin</b><small>Powered by ${ik(L.BadgeCheck, 12, "#0899cf")} Scalev</small></div>${ik(L.ChevronsUpDown, 16, "#5b6675")}</div>
<div class="carimenu">${ik(L.Search, 15, "#989898")}Search menu...</div>
${MENU.map(([i, t, id]) => { const on = bt ? id === "bt" : id === "lp"; return `<div class="m${on ? " on" : ""}" id="menu-${id}">${ik(L[i], 18, on ? "#0899cf" : "#414042", 1.8)}${t}</div>`; }).join("")}</div>
<div class="tb"><h1>Landing Pages</h1><div class="ref">${ik(L.Link, 14, "#0899cf")}Referral Program</div>${ik(L.Eye, 20, "#5b6675")}${ik(L.Bell, 20, "#5b6675")}<div class="av">R</div>${ik(L.ChevronDown, 16, "#5b6675")}</div>
<div class="isi"><div style="display:flex;align-items:center;margin-bottom:18px"><span class="btn">+ Create Landing Page</span><span style="margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13px;color:#8d97a3">${ik(L.Search, 16, "#5b6675")}Cari landing page...</span></div>
<div class="kartu"><div style="padding:16px;font-size:14px;font-weight:600">All Landing Pages <span style="color:#5b6675;font-weight:400;margin-left:6px">${LP_BARIS.length}</span></div>
<div class="kol kepala"><span></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Status</span></div>
${LP_BARIS.map(([n, s, pub, id]) => `<div class="kol baris"${id ? ` id="baris-${id}"` : ""}><span class="cek"></span><span class="nm"${id ? ` id="nama-${id}"` : ""}>${n.replace("&", "&amp;")}</span><span style="color:#5b6675">Undangan</span><span class="slug">${s}</span><span>HTML</span><span style="color:#5b6675">nikahin.id</span><span><span class="st ${pub ? "pub" : "draf"}">${pub ? "Published" : "Draft"}</span></span></div>`).join("")}
</div></div>${bt ? `<iframe id="nk-buku-tamu-frame" title="Buku Tamu" src="${bt}"></iframe>` : ""}</body></html>`;

// ---- Halaman ekstensi (buku-tamu.html, pin.html) dengan chrome.runtime tiruan ----
// Disisipkan sebelum skrip halaman: sendMessage({ op, data }, cb) dijawab window.__jawab (Promise; tidak pernah selesai =
// tetap "Memuat..."), window.open dicatat (tombol WhatsApp), papan klip diabaikan.
export const tiruanEkstensi = (html, jawab) => html.replace("<script", `<script>
window.__jawab = ${jawab};
window.chrome = { runtime: { lastError: null, getURL: (p) => "/ext/" + p, sendMessage(m, cb) { Promise.resolve(window.__jawab(m.op, m.data || {})).then((r) => cb(r)); } } };
window.open = (u) => { window.__dibuka = u; return null; };
try { Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.resolve() } }); } catch {}
</script><script`);

// Buku Tamu: tiga undangan Rina WO di bisnis Nikahin; Rani & Dimas baru disimpan (belum terbit, serba 0). ?tahap=memuat
// (daftar belum datang), daftar, pantau (Rani & Dimas sesudah disebar: ucapan dan RSVP contoh).
const jam = (h, m) => new Date(Date.UTC(2026, 11, h, m - 7 * 60)).toISOString();
const UCAPAN = [
  ["Dewi Lestari", "Selamat menempuh hidup baru, Rani dan Dimas! Semoga menjadi keluarga yang sakinah, mawadah, warahmah.", jam(2, 19 * 60 + 12)],
  ["Om Hendra & Tante Lia", "Barakallahu lakuma. Doa terbaik untuk kalian berdua.", jam(2, 20 * 60 + 5)],
  ["Sari Wulandari", "Akhirnya! Ikut bahagia, sampai jumpa di resepsi ya.", jam(3, 7 * 60 + 40)],
  ["Keluarga Besar Surya", "Selamat untuk kedua mempelai dan keluarga. Semoga lancar sampai hari H.", jam(3, 9 * 60 + 18)],
  ["Budi", "Selamat bro Dimas! Langgeng terus.", jam(3, 12 * 60 + 2)],
];
const RSVP = [["Dewi Lestari", "hadir", 2], ["Om Hendra & Tante Lia", "hadir", 2], ["Sari Wulandari", "hadir", 1], ["Keluarga Besar Surya", "hadir", 4], ["Budi", "ragu", 1],
  ["Andi Saputra", "tidak", 1]];
const DAFTAR = (pantau) => [
  { nama: "Undangan Rani & Dimas", weddingId: W, published: !!pantau, total: pantau ? UCAPAN.length : 0, tampil: pantau ? UCAPAN.length : 0, hadirOrang: pantau ? 9 : 0, tidak: pantau ? 1 : 0, ragu: pantau ? 1 : 0 },
  { nama: "Undangan Sari & Bima", weddingId: "358204", published: true, total: 24, tampil: 24, hadirOrang: 86, tidak: 5, ragu: 3 },
  { nama: "Undangan Ayu & Fajar", weddingId: "351177", published: true, total: 41, tampil: 40, hadirOrang: 132, tidak: 9, ragu: 6 },
];
const DETAIL = (pantau) => pantau ? {
  comments: UCAPAN.map(([name, message, createdAt], i) => ({ id: "c" + i, name, message, createdAt, visible: true })).reverse(),
  rsvp: RSVP.map(([name, attendance, guestsCount], i) => ({ id: "r" + i, name, attendance, guestsCount, createdAt: UCAPAN[Math.min(i, 4)][2], visible: true, side: i % 2 ? "Dimas" : "Rani" })),
  invites: [],
} : { comments: [], rsvp: [], invites: [] };
export const jawabBukuTamu = (tahap) => `(op, d) => {
  if (op === "status") return { ok: true, data: { email: ${JSON.stringify(EMAIL)} } };
  if (op === "list") return ${tahap === "memuat"} ? new Promise(() => {}) : { ok: true, data: { undangan: ${JSON.stringify(DAFTAR(tahap === "pantau"))} } };
  if (op === "detail") return { ok: true, data: ${JSON.stringify(DETAIL(tahap === "pantau"))} };
  return { ok: true, data: {} };
}`;

// PIN: ?tahap=aktif = undangan ini sudah punya PIN (versi 1); tanpa tahap = belum punya PIN. Kreator: hak Kreator (plan
// "kreator", "Kreator Nikahin: NikahKit aktif di bisnis Nikahin"), belum menghubungkan bisnis Scalev (Belum terhubung,
// normal), Dashboard Nikahin.
export const jawabPin = (tahap) => `(op, d) => {
  if (op === "status") return { ok: true, data: { email: ${JSON.stringify(EMAIL)} } };
  if (op === "billing") return { ok: true, data: { license: { plan: "kreator", tier: "pro", status: "active", periodEnd: null }, pending: [] } };
  if (op === "scalev") return { ok: true, data: { businesses: [] } };
  if (op === "pin" && d.mode === "status") return { ok: true, data: { hasPin: ${tahap === "aktif"}, ${tahap === "aktif" ? "version: 1, " : ""}dashboard: ${JSON.stringify(DASH)} } };
  if (op === "pin") return { ok: true, data: { pin: ${JSON.stringify(PIN)}, version: 1, dashboard: ${JSON.stringify(DASH)} } };
  return { ok: true, data: {} };
}`;

// ---- WhatsApp Web (1280 x 715): rel navigasi 64, daftar chat 400, chat terbuka mulai x 464 ----
const WA = { green: "#00a884", bg: "#efeae2", bar: "#f0f2f5", ink: "#111b21", sub: "#667781", out: "#d9fdd3", line: "#e9edef" };
const WA_CSS = `${DASAR}body{background:#fff;color:${WA.ink};font-family:"Segoe UI","Helvetica Neue",Helvetica,Roboto,Arial,sans-serif}
.rel{position:absolute;left:0;top:0;bottom:0;width:64px;background:${WA.bar};border-right:1px solid ${WA.line};display:flex;flex-direction:column;align-items:center;padding:12px 0;gap:14px}
.rel .ik{width:40px;height:40px;display:grid;place-items:center;border-radius:50%}.rel .ik.on{background:#d9dbdf}.rel .saya{margin-top:auto;width:32px;height:32px;border-radius:50%;background:#7cacf8;color:#fff;display:grid;place-items:center;font-size:13px;font-weight:600}
.daftar{position:absolute;left:64px;top:0;bottom:0;width:400px;border-right:1px solid ${WA.line};background:#fff}
.daftar h1{margin:0;padding:18px 20px 10px;font-size:22px;font-weight:700;color:${WA.green}}
.cari{margin:4px 14px 8px;height:38px;border-radius:19px;background:${WA.bar};display:flex;align-items:center;gap:12px;padding:0 14px;font-size:14px;color:${WA.sub}}
.chip{display:flex;gap:8px;padding:2px 14px 8px}.chip span{height:30px;padding:0 12px;border-radius:15px;background:${WA.bar};font-size:14px;color:${WA.sub};display:grid;place-items:center}.chip span.on{background:#d9fdd3;color:#008069}
.c{display:flex;align-items:center;gap:13px;height:72px;margin:0 8px;padding:0 12px;border-radius:10px}.c.on{background:${WA.bar}}
.ava{width:48px;height:48px;border-radius:50%;flex:none;display:grid;place-items:center;color:#fff;font-weight:600;font-size:17px}
.c .t{flex:1;min-width:0;border-bottom:1px solid ${WA.line};height:100%;display:flex;flex-direction:column;justify-content:center;gap:3px}
.c .t div{display:flex;align-items:center;gap:8px}.c b{flex:1;font-weight:400;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.c small{font-size:12px;color:${WA.sub}}
.c p{margin:0;font-size:14px;color:${WA.sub};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.kanan{position:absolute;left:464px;right:0;top:0;bottom:0;background:${WA.bg}}
.intro{position:absolute;inset:0;background:#f8f9fa;display:grid;place-items:center;text-align:center;color:${WA.sub}}
.intro h2{margin:22px 0 10px;font-size:30px;font-weight:300;color:#41525d}.intro p{margin:0;font-size:14px;line-height:20px}
.kepala{position:absolute;left:0;right:0;top:0;height:60px;background:${WA.bar};display:flex;align-items:center;gap:14px;padding:0 16px;border-left:1px solid ${WA.line}}
.kepala b{flex:1;font-weight:500;font-size:16px}.kepala small{display:block;font-size:13px;color:${WA.sub};font-weight:400}
.isi{position:absolute;left:0;right:0;top:60px;bottom:62px;padding:16px 56px;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;overflow:hidden}
.hari{align-self:center;background:#fff;border-radius:8px;padding:5px 12px;font-size:12.5px;color:${WA.sub};box-shadow:0 1px .5px rgba(11,20,26,.13)}
.gel{align-self:flex-end;max-width:560px;background:${WA.out};border-radius:8px;padding:6px 8px 8px 9px;font-size:14.2px;line-height:19px;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px .5px rgba(11,20,26,.13);position:relative}
.gel .w{float:right;margin:6px 0 -6px 12px;font-size:11px;color:${WA.sub};display:flex;align-items:center;gap:3px}
.gel a{color:#027eb5;text-decoration:none}.gel code{font-family:Menlo,"Roboto Mono",monospace;font-size:13px;background:rgba(11,20,26,.07);border-radius:4px;padding:1px 4px}
.prev{display:block;margin:-2px -4px 6px;border-radius:6px;overflow:hidden;background:#d1f4cc;white-space:normal}
.prev img{display:block;width:100%;height:150px;object-fit:cover;object-position:top}.prev div{padding:8px 10px}.prev b{display:block;font-size:14px;font-weight:500}.prev span{font-size:12.5px;color:${WA.sub}}
.kaki{position:absolute;left:0;right:0;bottom:0;min-height:62px;background:${WA.bar};display:flex;align-items:flex-end;gap:10px;padding:10px 16px}
.kaki .k{width:42px;height:42px;display:grid;place-items:center;flex:none}
.input{flex:1;min-height:42px;max-height:168px;overflow:hidden;background:#fff;border-radius:8px;padding:11px 14px;font-size:15px;line-height:20px;white-space:pre-wrap;overflow-wrap:anywhere;color:${WA.ink}}
.input.kosong{color:${WA.sub}}
.kirim{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none}`;
const CHAT = [
  ["rani", "Rani & Dimas", "RD", "#d97757", "Siap Kak, ditunggu undangannya ya", "19.05"],
  ["saya", "Rina WO (Anda)", "R", "#7cacf8", "Pesan untuk diri sendiri", "18.40"],
  ["sari", "Sari & Bima", "SB", "#6a9f7f", "Terima kasih Kak Rina, undangannya cantik!", "Kemarin"],
  ["tim", "Tim Rina WO", "TR", "#8e7cc3", "Dewi: Besok survei gedung jam 10 ya", "Kemarin"],
  ["ayu", "Ayu & Fajar", "AF", "#c48b3c", "Kak, revisi fotonya sudah aku kirim", "Sabtu"],
  ["dewi", "Dewi Lestari", "D", "#4d9fd6", "Oke siap", "Jumat"],
];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// Teks WhatsApp: tautan biru, `kode` sebaris.
const waTeks = (s) => esc(s).replace(/https:\/\/[^\s]+/g, (u) => `<a>${u}</a>`).replace(/`([^`]+)`/g, "<code>$1</code>");
const centang = `<svg width="16" height="11" viewBox="0 0 16 11"><path d="M11.1.6 4.8 7 2 4.2l-.9.9 3.7 3.7 7.2-7.3zM15 .6 8.6 7l-.7-.7-.9.9 1.6 1.6L15.9 1.5z" fill="#53bdeb"/></svg>`;
// o.buka: id chat yang terbuka (tanpa = layar awal WhatsApp Web); o.draf: teks di kotak ketik; o.gelembung: [{ teks, jam,
// pratinjau: { img, judul, situs } }].
export function waWeb(o = {}) {
  const c = CHAT.find((x) => x[0] === o.buka);
  const kanan = !c ? `<div class="intro"><div>${ik(L.Laptop, 120, "#c5ced3", 1)}<h2>WhatsApp Web</h2><p>Kirim dan terima pesan tanpa perlu menghubungkan HP.<br>Gunakan WhatsApp di maksimal 4 perangkat tertaut dan 1 HP sekaligus.</p></div></div>`
    : `<div class="kepala"><div class="ava" style="width:40px;height:40px;background:${c[3]};font-size:14px">${c[2]}</div><b>${esc(c[1])}<small>${c[0] === "saya" ? "Kirim pesan ke diri sendiri" : "klik di sini untuk info kontak"}</small></b>${ik(L.Video, 22, "#54656f", 1.8)}${ik(L.Search, 20, "#54656f", 1.8)}${ik(L.EllipsisVertical, 20, "#54656f", 1.8)}</div>
<div class="isi"><div class="hari">HARI INI</div>${(o.gelembung || []).map((g) => `<div class="gel" id="gelembung">${g.pratinjau ? `<span class="prev"><img src="${g.pratinjau.img}"><div><b>${esc(g.pratinjau.judul)}</b><span>${g.pratinjau.situs}</span></div></span>` : ""}${waTeks(g.teks)}<span class="w">${g.jam}${centang}</span></div>`).join("")}</div>
<div class="kaki"><div class="k">${ik(L.Plus, 24, "#54656f", 1.8)}</div><div class="k">${ik(L.Smile, 24, "#54656f", 1.8)}</div><div class="input${o.draf ? "" : " kosong"}" id="input">${o.draf ? waTeks(o.draf) : "Ketik pesan"}</div>
<div class="kirim" id="kirim" style="background:${o.draf ? WA.green : "transparent"}">${o.draf ? ik(L.SendHorizontal, 20, "#fff", 2) : ik(L.Mic, 24, "#54656f", 1.8)}</div></div>`;
  return `${KEPALA}<style>${WA_CSS}</style></head><body>
<div class="rel"><div class="ik on">${ik(L.MessageSquareText, 22, "#54656f", 1.8)}</div><div class="ik">${ik(L.CircleDashed, 22, "#54656f", 1.8)}</div><div class="ik">${ik(L.MessagesSquare, 22, "#54656f", 1.8)}</div><div class="ik">${ik(L.Users, 22, "#54656f", 1.8)}</div><div class="saya">R</div></div>
<div class="daftar"><h1>WhatsApp</h1><div class="cari">${ik(L.Search, 18, "#54656f", 1.8)}Cari atau mulai chat baru</div><div class="chip"><span class="on">Semua</span><span>Belum dibaca</span><span>Favorit</span><span>Grup</span></div>
${CHAT.map(([id, nama, ini, warna, pesan, w]) => `<div class="c${id === o.buka ? " on" : ""}" id="chat-${id}"><div class="ava" style="background:${warna}">${ini}</div><div class="t"><div><b>${esc(nama)}</b><small>${w}</small></div><p>${esc(pesan)}</p></div></div>`).join("")}</div>
<div class="kanan">${kanan}</div></body></html>`;
}
