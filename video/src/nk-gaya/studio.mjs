// Editor halaman Scalev (Landing Page Studio, HTML Mode) tiruan dengan panel NikahKit ASLI di dalamnya, untuk video
// "NikahKit: Atur warna, huruf, dan bentuk" (member: bisnis Scalev sendiri, Tokomu). Disalin dari kreator-template/studio.mjs
// (bingkai editor dari ukuran panduan, panduan/anim/ui/kit.mjs scalevEditor, pada isi jendela 1280 x 715), dengan: jawaban
// ekstensi untuk member (getBusiness member false, tokomu.myscalev.com), Pesanan masuk hanya untuk menyiapkan isi Rani &
// Dimas (cfg.kreator), pemilih warna Chrome dan menu pilihan macOS (replika, lapisan di atas editor), dan halaman font Google
// Fonts (replika dengan data contoh).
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
/* Pemilih warna Chrome (popup input warna) dan menu pilihan macOS (select), replika di atas editor. */
.cp{position:absolute;width:240px;background:#fff;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,.15),0 10px 28px rgba(0,0,0,.22);z-index:60;padding:12px;font-family:Roboto,Arial,sans-serif}
.cp-sv{position:relative;height:128px;border-radius:4px}
.cp-h{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.3),0 1px 3px rgba(0,0,0,.4)}
.cp-row{display:flex;align-items:center;gap:10px;margin-top:12px}.cp-eye{width:28px;height:28px;display:grid;place-items:center;border-radius:50%}
.cp-sw{width:28px;height:28px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.cp-hue{position:relative;flex:1;height:10px;border-radius:5px;background:linear-gradient(90deg,#f00,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00)}
.cp-hue .cp-h{top:5px;background:#fff;border-color:#fff}
.cp-val{display:flex;align-items:flex-start;gap:8px;margin-top:12px}.cp-val div{flex:1;text-align:center}
.cp-in{height:28px;border:1px solid #c4c7c5;border-radius:4px;display:grid;place-items:center;font:13px "Roboto Mono",monospace;color:#1f1f1f}
.cp-val small{display:block;margin-top:4px;font-size:11px;color:#5f6368}.cp-tg{width:24px;height:28px;display:grid;place-items:center}
.mn{position:absolute;z-index:60;padding:5px 0;border-radius:7px;background:rgba(246,246,246,.98);box-shadow:0 10px 30px rgba(0,0,0,.22),0 0 0 .5px rgba(0,0,0,.22);
  font:13px/22px -apple-system,"SF Pro Text",system-ui,sans-serif;color:#1d1d1f}
.mn div{position:relative;margin:0 5px;padding:0 16px 0 22px;border-radius:4px;white-space:nowrap}.mn div.on{background:#0a64d8;color:#fff}
.mn div i{position:absolute;left:6px;top:0;font-style:normal;font-size:12px}`;

const KODE_KOSONG = `<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n</body>\n</html>`;
function kodeHtml(doc) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return doc.split("\n").slice(0, 34).map((l, i) => `<div><b>${i + 1}</b><span>${esc(l.slice(0, 60)).replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9]*)/g, '<span class="t">$1</span>')}</span></div>`).join("");
}
// Pemilih warna Chrome: kotak saturasi/kecerahan, pipet, contoh warna, penggeser rona, kolom HEX (posisi pegangan dari
// warna). Dipasang di halaman (window.pemilih) di bawah kotak warna yang diklik.
function pemilihHtml(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), d = mx - Math.min(r, g, b);
  const h = d === 0 ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4, s = mx ? d / mx : 0;
  return `<div class="cp-sv" style="background:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${h * 60},100%,50%))"><span class="cp-h" style="left:${s * 100}%;top:${(1 - mx) * 100}%;background:${hex}"></span></div>
<div class="cp-row"><span class="cp-eye">__PIPET__</span><span class="cp-sw" style="background:${hex}"></span><span class="cp-hue"><span class="cp-h" style="left:${(h / 6) * 100}%"></span></span></div>
<div class="cp-val"><div><span class="cp-in">${hex.toUpperCase()}</span><small>HEX</small></div><span class="cp-tg">__TOGGLE__</span></div>`;
}

// Halaman editor. Data contoh dipasang lewat window.boot(cfg) dari rekam-layar.mjs (sesudah halaman dimuat).
export const studio = (judul) => `${KEPALA}<style>${STUDIO_CSS}</style></head><body>
<div class="top"><div class="x">${ik(L.X, 18, "#fff")}</div><div class="lg"><i></i></div>Landing Page Studio<span class="dot"></span><span id="judul">${judul}</span>
<div class="va">View analytics</div><span class="u">Tokomu</span><div class="av">T</div></div>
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
<div id="lapis"></div>
<script>window.__NK_TEST__ = true</script>
<script src="/nk-main.js"></script>
<script>
const KODE_KOSONG = ${JSON.stringify(KODE_KOSONG)};
const kodeHtml = ${kodeHtml.toString()};
const pemilihHtml = ${pemilihHtml.toString()};
const IKON_CP = { __PIPET__: ${JSON.stringify(ik(L.Pipette, 16, "#444746", 2))}, __TOGGLE__: ${JSON.stringify(ik(L.ChevronsUpDown, 16, "#444746", 2))} };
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
  getPageInfo: () => ({ publicUrl: "https://tokomu.myscalev.com/rani-dimas", slug: "rani-dimas", id: "4877", isNew: false }),
  getBusiness: () => ({ id: "TOKOMU0000000001", member: false, name: "Tokomu" }),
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
  if (op === "getEntitlements") return { signedIn: true, features: ["design"], license: "active", plan: null, daysLeft: null, kreator: cfg.kreator ? { state: "active" } : null,
    wedding: { slug: "rani-dimas", assigned: true, owned: true } };
  if (op === "listTemplates") return { templates: cfg.templates };
  if (op === "getTemplate") return await (await fetch("/desain/" + d.id)).json();
  if (op === "getBrand") return cfg.brand || null;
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
// Pemilih warna: { x, y, hex } (px halaman, sudut kiri atas) atau null. Menu: { x, y, w, items, pilih, sorot } atau null.
window.pemilih = (o) => { document.getElementById("lapis").innerHTML = o ? '<div class="cp" id="cp" style="left:' + o.x + 'px;top:' + o.y + 'px">' + pemilihHtml(o.hex).replace(/__PIPET__|__TOGGLE__/g, (k) => IKON_CP[k]) + "</div>" : ""; return true; };
window.menu = (o) => { document.getElementById("lapis").innerHTML = o ? '<div class="mn" id="mn" style="left:' + o.x + 'px;top:' + o.y + 'px;min-width:' + o.w + 'px">' +
  o.items.map((t) => '<div class="' + (t === o.sorot ? "on" : "") + '">' + (t === o.pilih ? "<i>✓</i>" : "") + t + "</div>").join("") + "</div>" : ""; return true; };
window.__doc = () => doc;
</script></body></html>`;

// ---- Google Fonts: halaman font Playfair Display (tab baru dari Buka Google Fonts), replika dengan pratinjau "Rani & Dimas" ----
const GF_CSS = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;background:#fff;color:#1f1f1f}
svg{display:block;flex:none}.hd{height:64px;display:flex;align-items:center;gap:18px;padding:0 24px;border-bottom:1px solid #e3e3e3}
.logo{display:flex;align-items:center;gap:6px;font-size:22px;letter-spacing:-.2px;margin-right:18px}.logo b{font-weight:500}.logo span{color:#444746}
.cari{width:420px;height:44px;border-radius:22px;background:#f0f4f9;display:flex;align-items:center;gap:12px;padding:0 16px;color:#5f6368;font-size:15px}
.nav{margin-left:auto;display:flex;gap:28px;font-size:14px;font-weight:500;color:#444746}.nav .on{color:#0b57d0}
.tas{width:40px;height:40px;display:grid;place-items:center}
.atas{display:flex;align-items:flex-start;padding:28px 40px 0}.atas h1{margin:0;font:400 46px/1.15 "Playfair Display",serif}.atas p{margin:8px 0 0;font-size:14px;color:#444746}
.atas p a{color:#0b57d0}.tb{margin-left:auto;display:flex;gap:10px;margin-top:6px}
.get{height:40px;padding:0 20px 0 16px;border-radius:20px;background:#0b57d0;color:#fff;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500}
.dl{height:40px;padding:0 20px 0 16px;border-radius:20px;border:1px solid #747775;color:#0b57d0;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500}
.tabs{display:flex;gap:32px;padding:0 40px;margin-top:26px;border-bottom:1px solid #e3e3e3;font-size:14px;font-weight:500;color:#444746}
.tabs span{padding:14px 2px}.tabs .on{color:#0b57d0;box-shadow:inset 0 -3px 0 #0b57d0}
.alat{display:flex;align-items:center;gap:24px;padding:22px 40px 8px}.alat h2{margin:0;font-size:22px;font-weight:400}
.ketik{flex:1;max-width:620px;height:44px;border:1px solid #747775;border-radius:4px;display:flex;align-items:center;padding:0 14px;font-size:15px;margin-left:24px}
.uk{display:flex;align-items:center;gap:12px;font-size:13px;color:#444746}.uk i{width:160px;height:4px;border-radius:2px;background:#d3e3fd;position:relative}
.uk i b{position:absolute;left:0;top:0;bottom:0;width:38%;background:#0b57d0;border-radius:2px}.uk i u{position:absolute;left:38%;top:-6px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#0b57d0}
.gaya{padding:0 40px}.gaya div{padding:16px 0 18px;border-bottom:1px solid #e3e3e3}.gaya small{display:block;font-size:13px;color:#444746;margin-bottom:6px}
.gaya p{margin:0;font:48px/1.2 "Playfair Display",serif;white-space:nowrap}`;
const G = [["G", "#4285f4"], ["o", "#ea4335"], ["o", "#fbbc04"], ["g", "#4285f4"], ["l", "#34a853"], ["e", "#ea4335"]];
export const googleFonts = `${KEPALA}<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap" rel="stylesheet">
<style>${GF_CSS}</style></head><body>
<div class="hd"><div class="logo"><b>${G.map(([c, w]) => `<span style="color:${w}">${c}</span>`).join("")}</b><span>Fonts</span></div>
<div class="cari">${ik(L.Search, 20, "#444746")}Search fonts</div>
<div class="nav"><span class="on">Fonts</span><span>Icons</span><span>Knowledge</span><span>FAQ</span></div><div class="tas">${ik(L.ShoppingBag, 22, "#444746", 1.8)}</div></div>
<div class="atas"><div><h1 id="nama">Playfair Display</h1><p>Designed by <a>Claus Eggers Sørensen</a></p></div>
<div class="tb"><div class="dl">${ik(L.Download, 18, "#0b57d0")}Download all</div><div class="get" id="get">${ik(L.ShoppingBag, 18, "#fff")}Get font</div></div></div>
<div class="tabs"><span class="on">Specimen</span><span>Type tester</span><span>Glyphs</span><span>About &amp; license</span></div>
<div class="alat"><h2>Styles</h2><div class="ketik" id="ketik">Rani &amp; Dimas</div><div class="uk">48px<i><b></b><u></u></i></div></div>
<div class="gaya" id="gaya">${[["Regular 400", 400], ["Regular 400 Italic", 400, true], ["Medium 500", 500], ["SemiBold 600", 600], ["Bold 700", 700]]
  .map(([n, w, it]) => `<div><small>${n}</small><p style="font-weight:${w}${it ? ";font-style:italic" : ""}">Rani &amp; Dimas</p></div>`).join("")}</div>
</body></html>`;

// Halaman depan Google Fonts (daftar font) dengan contoh "Rani & Dimas" di tiap font; kartu Playfair Display paling depan.
const GF_DAFTAR_CSS = `.isi{display:flex;padding:20px 40px 0;gap:28px}.filter{width:220px;flex:none;font-size:14px;color:#444746}.filter b{display:block;font-size:16px;font-weight:500;color:#1f1f1f;margin:6px 0 14px}
.filter span{display:flex;align-items:center;gap:10px;height:36px}.filter i{width:18px;height:18px;border:2px solid #747775;border-radius:3px}
.grid{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:16px}.kartu{height:178px;border:1px solid #e3e3e3;border-radius:12px;padding:18px 20px;overflow:hidden}
.kartu small{display:block;font-size:14px;color:#1f1f1f;font-weight:500}.kartu em{display:block;font-style:normal;font-size:12px;color:#5f6368;margin-top:2px}
.kartu p{margin:18px 0 0;font-size:44px;line-height:1.2;white-space:nowrap;color:#1f1f1f}`;
const GF_KARTU = [["Playfair Display", "Claus Eggers Sørensen", "'Playfair Display',serif", "playfair"], ["Lora", "Cyreal", "Lora,serif"], ["Great Vibes", "TypeSETit", "'Great Vibes',cursive"],
  ["Montserrat", "Julieta Ulanovsky", "Montserrat,sans-serif"], ["Cormorant Garamond", "Christian Thalmann", "'Cormorant Garamond',serif"], ["Dancing Script", "Impallari Type", "'Dancing Script',cursive"]];
export const googleFontsDaftar = `${KEPALA}<link href="https://fonts.googleapis.com/css2?family=Playfair+Display&family=Lora&family=Great+Vibes&family=Montserrat&family=Cormorant+Garamond&family=Dancing+Script&display=swap" rel="stylesheet">
<style>${GF_CSS}${GF_DAFTAR_CSS}</style></head><body>
<div class="hd"><div class="logo"><b>${G.map(([c, w]) => `<span style="color:${w}">${c}</span>`).join("")}</b><span>Fonts</span></div>
<div class="cari">${ik(L.Search, 20, "#444746")}Search fonts</div>
<div class="nav"><span class="on">Fonts</span><span>Icons</span><span>Knowledge</span><span>FAQ</span></div><div class="tas">${ik(L.ShoppingBag, 22, "#444746", 1.8)}</div></div>
<div class="isi"><div class="filter"><b>Filters</b>${["Serif", "Sans Serif", "Display", "Handwriting", "Monospace"].map((t) => `<span><i></i>${t}</span>`).join("")}</div>
<div class="grid">${GF_KARTU.map(([n, d, ff, id]) => `<div class="kartu"${id ? ` id="kartu-${id}"` : ""}><small>${n}</small><em>${d}</em><p style="font-family:${ff}">Rani &amp; Dimas</p></div>`).join("")}</div></div>
</body></html>`;
