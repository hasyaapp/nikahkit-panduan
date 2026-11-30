// Editor halaman Scalev (Landing Page Studio, HTML Mode) tiruan dengan panel NikahKit ASLI di dalamnya, untuk video member
// NikahKit seri Jualan: Pasang Landing page, Bagikan form data klien, Proses Pesanan masuk, Alur kerja dengan klien. Disalin
// dari kreator-template/studio.mjs (bingkai editor dari ukuran panduan, panduan/anim/ui/kit.mjs scalevEditor, pada isi
// jendela 1280 x 715; getTemplate, unggah Media, Pesanan masuk dengan getOrder yang bisa ditahan) dan kreator-landing
// (marketingDoc, setBrand), dengan akun member biasa: paket Tahunan, bisnis Scalev sendiri (Rina WO, tokomu.myscalev.com),
// tanpa kursi Kreator. Daftar Landing Pages dan WhatsApp Web: replika dengan data contoh (WhatsApp disalin dari
// kreator-terbitkan/replika.mjs, ditambah gelembung masuk).
// ponytail: salinan studio.mjs kreator-template; satukan ke alat/ saat seri lain memakainya juga.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const KEPALA = `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono&display=swap" rel="stylesheet">`;

const STUDIO_CSS = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;background:#f3f5f9}
svg{display:block;flex:none}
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
.pv{position:absolute;left:0;right:0;top:48px;bottom:0;display:grid;justify-items:center;padding-top:14px}
.pv iframe{width:390px;height:609px;border:0;background:#fff;box-shadow:0 0 0 1px rgba(16,24,40,.06)}
.pv[data-device=desktop]{padding:0}.pv[data-device=desktop] iframe{width:880px;height:623px}
.pv[data-device=tablet] iframe{width:768px}
/* Jendela pilih file macOS (sheet di bawah bilah jendela), bahasa Indonesia. */
.fw-veil{position:absolute;inset:0;background:rgba(0,0,0,.08);z-index:50}
.fw{position:absolute;left:250px;top:0;width:780px;height:470px;background:#ececec;border-radius:0 0 12px 12px;box-shadow:0 22px 60px rgba(0,0,0,.35),0 0 0 .5px rgba(0,0,0,.3);z-index:51;
  font-family:-apple-system,"SF Pro Text",system-ui,sans-serif;color:#1d1d1f;overflow:hidden}
.fw-bar{height:52px;display:flex;align-items:center;gap:12px;padding:0 16px;background:#f6f6f6;border-bottom:1px solid #d6d6d6;font-size:13px}
.fw-bar .nav{display:flex;gap:2px;color:#8a8a8e}.fw-bar .lok{margin:0 auto;height:26px;padding:0 10px;border-radius:6px;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.2);display:flex;align-items:center;gap:6px;font-weight:500}
.fw-bar .cari{width:180px;height:26px;border:0;border-radius:6px;background:#e3e3e3;display:flex;align-items:center;gap:6px;padding:0 8px;color:#8a8a8e;justify-content:flex-start}
.fw-side{position:absolute;left:0;top:52px;bottom:56px;width:170px;background:#e8e8e8;border-right:1px solid #d6d6d6;padding:12px 10px;font-size:13px}
.fw-side small{display:block;font-size:11px;font-weight:600;color:#8a8a8e;margin:4px 6px 6px}.fw-side div{display:flex;align-items:center;gap:8px;height:28px;padding:0 6px;border-radius:6px}
.fw-side div.on{background:#d4d4d8}
.fw-isi{position:absolute;left:171px;right:0;top:52px;bottom:56px;background:#fff;padding:18px 22px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:14px 22px}
.fw-f{width:128px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;text-align:center}
.fw-f .th{width:118px;height:88px;display:grid;place-items:center;border-radius:6px;padding:4px}.fw-f img{max-width:110px;max-height:80px;border-radius:2px;box-shadow:0 1px 3px rgba(0,0,0,.3)}
.fw-f span{padding:1px 6px;border-radius:4px;line-height:16px}
.fw-f.on .th{background:#dcdcdc}.fw-f.on span{background:#0a64d8;color:#fff}
.fw-kaki{position:absolute;left:0;right:0;bottom:0;height:56px;border-top:1px solid #d6d6d6;background:#f6f6f6;display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:0 18px}
.fw-kaki b{height:26px;min-width:76px;padding:0 14px;border-radius:6px;display:grid;place-items:center;font-size:13px;font-weight:500;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.25),0 1px 1px rgba(0,0,0,.08)}
.fw-kaki b.utama{background:#0a64d8;color:#fff;box-shadow:none}.fw-kaki b.mati{background:#7fb0ee}`;

const KODE_KOSONG = `<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n</body>\n</html>`;
function kodeHtml(doc) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return doc.split("\n").slice(0, 34).map((l, i) => `<div><b>${i + 1}</b><span>${esc(l.slice(0, 60)).replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9]*)/g, '<span class="t">$1</span>')}</span></div>`).join("");
}
// Jendela pilih file: dua foto kiriman klien di Unduhan; `pilih` = foto pertama terpilih.
const FILE = [["rani-dimas-prewedding.jpg", "/foto/rani-dimas-prewedding.jpg"], ["rani-dimas-2.jpg", "/foto/rani-dimas-2.jpg"]];
const jendelaFile = (pilih) => `<div class="fw-veil"></div><div class="fw" id="fw">
<div class="fw-bar"><div class="nav">${ik(L.ChevronLeft, 18, "#8a8a8e")}${ik(L.ChevronRight, 18, "#c7c7cc")}</div><div class="lok">${ik(L.FolderDown, 15, "#0a64d8", 1.8)}Unduhan${ik(L.ChevronsUpDown, 12, "#8a8a8e")}</div>
<div class="cari">${ik(L.Search, 13, "#8a8a8e")}Cari</div></div>
<div class="fw-side"><small>Favorit</small>${[["AppWindow", "Aplikasi"], ["Monitor", "Desktop"], ["FileText", "Dokumen"], ["CircleArrowDown", "Unduhan", true], ["Image", "Gambar"]]
  .map(([i, t, on]) => `<div class="${on ? "on" : ""}">${ik(L[i], 15, "#0a64d8", 1.8)}${t}</div>`).join("")}<small style="margin-top:14px">Lokasi</small><div>${ik(L.Cloud, 15, "#0a64d8", 1.8)}iCloud Drive</div></div>
<div class="fw-isi">${FILE.map(([n, src], i) => `<div class="fw-f${pilih && i === 0 ? " on" : ""}" id="file-${i}"><div class="th"><img src="${src}"></div><span>${n}</span></div>`).join("")}</div>
<div class="fw-kaki"><b id="fwBatal">Batal</b><b class="utama${pilih ? "" : " mati"}" id="fwBuka">Buka</b></div></div>`;

// Halaman editor. Data contoh dipasang lewat window.boot(cfg) dari rekam-layar.mjs (sesudah halaman dimuat).
export const studio = (judul) => `${KEPALA}<style>${STUDIO_CSS}</style></head><body>
<div class="top"><div class="x">${ik(L.X, 18, "#fff")}</div><div class="lg"><i></i></div>Landing Page Studio<span class="dot"></span><span id="judul">${judul}</span>
<div class="va">View analytics</div><span class="u">Rina</span><div class="av">R</div></div>
<div id="studio-editor-sidebar">
  <ul class="sclv-tab-strip"><li><button type="button" class="on" id="tabCode">Code</button></li><li><button type="button" id="tabMedia">Media</button></li><li><button type="button">Security</button></li><li><button type="button">Settings</button></li><span></span></ul>
  <div class="region"><div class="kode" id="kode"></div></div>
</div>
<div class="main">
  <div class="alat">${ik(L.PanelLeft, 20, "#414042", 1.8)}${ik(L.Lock, 18, "#414042", 1.8)}<div class="sendiri">Only you are editing this page</div>
    <div class="alih"><span>${ik(L.Monitor, 15, "#414042", 1.8)}</span><span>${ik(L.Tablet, 15, "#414042", 1.8)}</span><span class="on" id="alihHp">${ik(L.Smartphone, 15, "#414042", 1.8)}</span></div>
    <div class="cari">${ik(L.Search, 15, "#414042", 2)}</div>
    <div id="simpan">Simpan${ik(L.FileText, 15, "#0f161e", 2)}</div><div id="terbitkan">Simpan &amp; Terbitkan${ik(L.Rocket, 15, "#fff", 2)}</div></div>
  <div class="pv" id="pvwrap" data-device="mobile"><iframe id="pv" title="HTML Mode preview"></iframe></div>
</div>
<div id="lapisFile"></div>
<script>window.__NK_TEST__ = true; Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.resolve() } });</script>
<script src="/nk-main.js"></script>
<script>
const KODE_KOSONG = ${JSON.stringify(KODE_KOSONG)};
const kodeHtml = ${kodeHtml.toString()};
const JENDELA_FILE = [${JSON.stringify(jendelaFile(false))}, ${JSON.stringify(jendelaFile(true))}];
let doc = KODE_KOSONG, subs = [], past = [], future = [], devSubs = [], mediaSubs = [], cfg = {}, media = [], tahan = null;
const pv = document.getElementById("pv");
// Skrip kanvas NikahKit di pratinjau (seperti ekstensi asli), supaya kaki rel tetap Klik aktif.
const CANVAS = '<script>window.__NK_CANVAS_EDITOR__ = parent.location.origin<\\/script><script src="' + location.origin + '/nk-canvas.js"><\\/script>';
function show() { document.getElementById("kode").innerHTML = kodeHtml(doc); pv.srcdoc = doc.replace("</body>", CANVAS + "</body>"); }
const fire = (o) => subs.forEach((f) => f(o));
const host = {
  getDocument: () => doc,
  applyEdits(edits, origin) { past.push(doc); future.length = 0; edits.forEach((e) => { doc = doc.slice(0, e.from) + e.insert + doc.slice(e.to); }); show(); fire(origin); },
  undo() { if (!past.length) return; future.push(doc); doc = past.pop(); show(); fire("undo"); },
  redo() { if (!future.length) return; past.push(doc); doc = future.pop(); show(); fire("redo"); },
  history: () => ({ undo: past.length, redo: future.length }),
  getDevice: () => document.getElementById("pvwrap").dataset.device,
  setDevice(d) { document.getElementById("pvwrap").dataset.device = d; devSubs.forEach((f) => f(d)); },
  onDeviceChange(f) { devSubs.push(f); return () => {}; },
  getPageInfo: () => ({ publicUrl: "https://tokomu.myscalev.com/" + cfg.slug, slug: cfg.slug, id: cfg.id, isNew: false }),
  getBusiness: () => ({ id: "R7NWAK3PQ2TBVX4M", member: false, name: "Rina WO", phone: "6281234567890" }),
  isDirty: () => past.length > 0,
  scrollPreviewAfterRender() {}, revealSource() {}, fillPageMeta() {},
  onDocumentChange(f) { subs.push(f); return () => {}; },
  ensureCsp: () => "added",
  listMedia: () => media, hasMoreMedia: () => false, loadMedia: () => Promise.resolve(),
  onMediaChange(f) { mediaSubs.push(f); return () => {}; },
  uploadMedia(f) { const m = { url: cfg.unggah || "https://cdn.scalev.com/uploads/contoh/" + f.name, filename: f.name, contentType: f.type }; media = [m, ...media]; mediaSubs.forEach((g) => g()); return Promise.resolve(m); },
  locateTabStrip: () => document.querySelector(".sclv-tab-strip"),
  locatePanelRegion: () => document.querySelector(".region"),
  locateSidebar: () => document.getElementById("studio-editor-sidebar"),
  locateSocialPreview: () => null
};
// Jawaban ekstensi (nk-bridge -> nk-bg) dengan data contoh.
async function jawab(op, d) {
  if (op === "getEntitlements") return { signedIn: true, features: ["design"], license: "active", plan: "yearly", daysLeft: 214, kreator: null,
    wedding: { slug: cfg.slug, assigned: true, owned: true } };
  if (op === "listTemplates") return { templates: cfg.templates };
  if (op === "getTemplate") return await (await fetch("/desain/" + d.id)).json();
  if (op === "getBrand") return cfg.brand || null;
  if (op === "setBrand") { cfg.brand = d; return null; }
  if (op === "marketingDoc") return { html: await (await fetch("/marketing/" + d.id + ".html")).text() };
  if (op === "listOrders") return { link: "https://nikahin.id/order?k=rinawo27", orders: cfg.orders || [] };
  if (op === "getOrder") { if (cfg.tahan) await new Promise((r) => { tahan = r; }); return { text: cfg.orderText }; }
  if (op === "listSales") return { catalogs: [], sales: [], totals: { orders: 0, commission: 0 }, share: 60 };
  if (op === "getUpdate") return { current: "1.0.0", latest: "1.0.0", available: false, store: true };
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
  media = c.media || [];
  if (c.doc) doc = c.doc;
  show();
  window.__app = window.__NK__.mount(host, window.__NK__.E);
  if (c.buka) document.getElementById("nk-tab-button").click();
  return true;
};
window.lepasTahan = () => { cfg.tahan = false; if (tahan) tahan(); };
window.jendelaFile = (k) => { document.getElementById("lapisFile").innerHTML = k == null ? "" : JENDELA_FILE[k]; return true; };
window.__doc = () => doc;
</script></body></html>`;

// ---- Dasbor Scalev: Landing Pages bisnis Rina WO milik member sendiri; baris = [nama, slug, terbit, id] ----
const SV_CSS = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;background:#f3f5f9;color:#0f161e}
svg{display:block;flex:none}.sb{position:absolute;left:0;top:0;bottom:0;width:240px;background:#fff;border-right:1px solid #e8ebef}
.biz{display:flex;align-items:center;gap:10px;margin:12px 10px 0;padding:8px;border-radius:8px;height:52px}.biz .a{width:34px;height:34px;border-radius:50%;background:#7a4a2e;color:#fff;display:grid;place-items:center;font-weight:600;font-size:15px}
.biz b{display:block;font-size:14px}.biz small{font-size:11px;color:#5b6675;display:flex;align-items:center;gap:4px}
.carimenu{margin:10px 12px;height:38px;border:1px solid #e8ebef;border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:13px;color:#989898}
.m{display:flex;align-items:center;gap:12px;height:37px;margin:2px 8px;padding:0 12px;border-radius:6px;font-size:14px;color:#414042}.m.on{background:#e8f6fb;color:#0899cf}
.tb{position:absolute;left:240px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid #e8ebef;display:flex;align-items:center;padding:0 24px;gap:14px}
.tb h1{font-size:19px;font-weight:600;margin:0;flex:1}.ref{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid #9fd8ee;border-radius:6px;background:#f2fbfe;color:#0899cf;font-size:13px;font-weight:500}
.av{width:32px;height:32px;border-radius:50%;background:#e8f2fd;color:#1d6fd6;display:grid;place-items:center;font-size:13px;font-weight:600}
.isi{position:absolute;left:240px;right:0;top:60px;bottom:0;padding:24px}.kartu{background:#fff;border-radius:10px;border:1px solid #e8ebef}
.btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:6px;background:#3b9fd8;color:#fff;font-size:13px;font-weight:500}
.kol{display:grid;grid-template-columns:36px 1.7fr .8fr 1fr .8fr 1.3fr .9fr;align-items:center;padding:0 12px;font-size:13px}
.kepala{background:#f6f9fc;height:36px;color:#5b6675;font-size:12px}.baris{height:62px;border-top:1px solid #e8ebef}
.cek{width:16px;height:16px;border:2px solid #b8c0ca;border-radius:4px}.nm{font-weight:500;font-size:14px}.slug{color:#0899cf}
.st{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:500}.st.pub{background:#e8f9ef;color:#15803d}.st.draf{background:#f1f3f5;color:#5b6675}`;
export const scalevLp = (baris) => `${KEPALA}<style>${SV_CSS}</style></head><body><div class="sb">
<div class="biz"><div class="a">R</div><div style="flex:1"><b>Rina WO</b><small>Powered by ${ik(L.BadgeCheck, 12, "#0899cf")} Scalev</small></div>${ik(L.ChevronsUpDown, 16, "#5b6675")}</div>
<div class="carimenu">${ik(L.Search, 15, "#989898")}Search menu...</div>
${[["House", "Home"], ["ShoppingCart", "Orders"], ["Package", "Products"], ["FileText", "Landing Pages", true], ["BookOpen", "Buku Tamu"], ["Shuffle", "Checkout Flows"], ["Users", "Customers"]].map(([i, t, on]) => `<div class="m${on ? " on" : ""}">${ik(L[i], 18, on ? "#0899cf" : "#414042", 1.8)}${t}</div>`).join("")}</div>
<div class="tb"><h1>Landing Pages</h1><div class="ref">${ik(L.Link, 14, "#0899cf")}Referral Program</div>${ik(L.Eye, 20, "#5b6675")}${ik(L.Bell, 20, "#5b6675")}<div class="av">R</div>${ik(L.ChevronDown, 16, "#5b6675")}</div>
<div class="isi"><div style="display:flex;align-items:center;margin-bottom:18px"><span class="btn" id="buat">+ Create Landing Page</span><span style="margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13px;color:#8d97a3">${ik(L.Search, 16, "#5b6675")}Cari landing page...</span></div>
<div class="kartu"><div style="padding:16px;font-size:14px;font-weight:600">All Landing Pages <span style="color:#5b6675;font-weight:400;margin-left:6px">${baris.length}</span></div>
<div class="kol kepala"><span></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Status</span></div>
${baris.map(([n, s, pub, id]) => `<div class="kol baris"${id ? ` id="baris-${id}"` : ""}><span class="cek"></span><span class="nm"${id ? ` id="nama-${id}"` : ""}>${n.replace("&", "&amp;")}</span><span style="color:#5b6675">Ungrouped</span><span class="slug"${id ? ` id="slug-${id}"` : ""}>${s}</span><span>HTML</span><span style="color:#5b6675">tokomu.myscalev.com</span><span><span class="st ${pub ? "pub" : "draf"}">${pub ? "Published" : "Draft"}</span></span></div>`).join("")}
</div></div></body></html>`;

// ---- WhatsApp Web (1280 x 715): rel navigasi 64, daftar chat 400, chat terbuka mulai x 464 ----
const WA = { green: "#00a884", bg: "#efeae2", bar: "#f0f2f5", ink: "#111b21", sub: "#667781", out: "#d9fdd3", line: "#e9edef" };
const WA_CSS = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;-webkit-font-smoothing:antialiased}svg{display:block;flex:none}
body{background:#fff;color:${WA.ink};font-family:"Segoe UI","Helvetica Neue",Helvetica,Roboto,Arial,sans-serif}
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
.kepala{position:absolute;left:0;right:0;top:0;height:60px;background:${WA.bar};display:flex;align-items:center;gap:14px;padding:0 16px;border-left:1px solid ${WA.line}}
.kepala b{flex:1;font-weight:500;font-size:16px}.kepala small{display:block;font-size:13px;color:${WA.sub};font-weight:400}
.isi{position:absolute;left:0;right:0;top:60px;bottom:62px;padding:16px 56px;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;overflow:hidden}
.hari{align-self:center;background:#fff;border-radius:8px;padding:5px 12px;font-size:12.5px;color:${WA.sub};box-shadow:0 1px .5px rgba(11,20,26,.13)}
.gel{align-self:flex-end;max-width:560px;background:${WA.out};border-radius:8px;padding:6px 8px 8px 9px;font-size:14.2px;line-height:19px;white-space:pre-wrap;overflow-wrap:anywhere;box-shadow:0 1px .5px rgba(11,20,26,.13);position:relative}
.gel.masuk{align-self:flex-start;background:#fff}.gel.pilih{box-shadow:0 0 0 2px #53bdeb}.gel.pilih::selection,.gel.pilih *::selection{background:#b3d7fe}
.gel .w{float:right;margin:6px 0 -6px 12px;font-size:11px;color:${WA.sub};display:flex;align-items:center;gap:3px}
.gel a{color:#027eb5;text-decoration:none}.gel .sorot{background:#b3d7fe}
.kaki{position:absolute;left:0;right:0;bottom:0;min-height:62px;background:${WA.bar};display:flex;align-items:flex-end;gap:10px;padding:10px 16px}
.kaki .k{width:42px;height:42px;display:grid;place-items:center;flex:none}
.input{flex:1;min-height:42px;max-height:168px;overflow:hidden;background:#fff;border-radius:8px;padding:11px 14px;font-size:15px;line-height:20px;white-space:pre-wrap;overflow-wrap:anywhere;color:${WA.ink}}
.input.kosong{color:${WA.sub}}
.kirim{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none}
.menu{position:absolute;z-index:5;background:#fff;border-radius:6px;box-shadow:0 8px 24px rgba(11,20,26,.2);padding:8px 0;font-size:14.5px;min-width:190px}.menu div{height:40px;display:flex;align-items:center;gap:14px;padding:0 20px}.menu div.on{background:${WA.bar}}`;
const CHAT = [
  ["rani", "Rani Puspita", "RP", "#d97757", "Halo Kak, mau pesan undangan digital", "19.05"],
  ["sari", "Sari & Bima", "SB", "#6a9f7f", "Terima kasih Kak Rina, undangannya cantik!", "Kemarin"],
  ["tim", "Tim Rina WO", "TR", "#8e7cc3", "Dewi: Besok survei gedung jam 10 ya", "Kemarin"],
  ["ayu", "Ayu & Fajar", "AF", "#c48b3c", "Kak, revisi fotonya sudah aku kirim", "Sabtu"],
  ["dewi", "Dewi Lestari", "D", "#4d9fd6", "Oke siap", "Jumat"],
];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const waTeks = (s) => esc(s).replace(/https:\/\/[^\s]+/g, (u) => `<a>${u}</a>`).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");
const centang = `<svg width="16" height="11" viewBox="0 0 16 11"><path d="M11.1.6 4.8 7 2 4.2l-.9.9 3.7 3.7 7.2-7.3zM15 .6 8.6 7l-.7-.7-.9.9 1.6 1.6L15.9 1.5z" fill="#53bdeb"/></svg>`;
// o.buka: id chat yang terbuka; o.draf: teks di kotak ketik; o.gelembung: [{ teks, jam, masuk, pilih }]; o.menu: menu pesan
// terbuka di gelembung terakhir dengan Salin tersorot; o.akhir: teks ringkas chat terbuka di daftar.
export function waWeb(o = {}) {
  const c = CHAT.find((x) => x[0] === o.buka) || CHAT[0];
  const gel = (o.gelembung || []).map((g, i) => `<div class="gel${g.masuk ? " masuk" : ""}${g.pilih ? " pilih" : ""}" id="gelembung-${i}">${waTeks(g.teks)}<span class="w">${g.jam}${g.masuk ? "" : centang}</span></div>`).join("");
  return `${KEPALA}<style>${WA_CSS}</style></head><body>
<div class="rel"><div class="ik on">${ik(L.MessageSquareText, 22, "#54656f", 1.8)}</div><div class="ik">${ik(L.CircleDashed, 22, "#54656f", 1.8)}</div><div class="ik">${ik(L.MessagesSquare, 22, "#54656f", 1.8)}</div><div class="ik">${ik(L.Users, 22, "#54656f", 1.8)}</div><div class="saya">R</div></div>
<div class="daftar"><h1>WhatsApp</h1><div class="cari">${ik(L.Search, 18, "#54656f", 1.8)}Cari atau mulai chat baru</div><div class="chip"><span class="on">Semua</span><span>Belum dibaca</span><span>Favorit</span><span>Grup</span></div>
${CHAT.map(([id, nama, ini, warna, pesan, w]) => `<div class="c${id === c[0] ? " on" : ""}" id="chat-${id}"><div class="ava" style="background:${warna}">${ini}</div><div class="t"><div><b>${esc(nama)}</b><small>${w}</small></div><p>${esc(id === c[0] && o.akhir ? o.akhir : pesan)}</p></div></div>`).join("")}</div>
<div class="kanan"><div class="kepala"><div class="ava" style="width:40px;height:40px;background:${c[3]};font-size:14px">${c[2]}</div><b>${esc(c[1])}<small>klik di sini untuk info kontak</small></b>${ik(L.Video, 22, "#54656f", 1.8)}${ik(L.Search, 20, "#54656f", 1.8)}${ik(L.EllipsisVertical, 20, "#54656f", 1.8)}</div>
<div class="isi"><div class="hari">HARI INI</div>${gel}</div>
${o.menu ? `<div class="menu" id="menu" style="right:70px;bottom:${o.menu}px"><div>${ik(L.Reply, 18, "#54656f", 1.8)}Balas</div><div class="on" id="salin">${ik(L.Copy, 18, "#54656f", 1.8)}Salin</div><div>${ik(L.Forward, 18, "#54656f", 1.8)}Teruskan</div><div>${ik(L.Star, 18, "#54656f", 1.8)}Beri bintang</div></div>` : ""}
<div class="kaki"><div class="k">${ik(L.Plus, 24, "#54656f", 1.8)}</div><div class="k">${ik(L.Smile, 24, "#54656f", 1.8)}</div><div class="input${o.draf ? "" : " kosong"}" id="input">${o.draf ? waTeks(o.draf) : "Ketik pesan"}</div>
<div class="kirim" id="kirim" style="background:${o.draf ? WA.green : "transparent"}">${o.draf ? ik(L.SendHorizontal, 20, "#fff", 2) : ik(L.Mic, 24, "#54656f", 1.8)}</div></div></div></body></html>`;
}
