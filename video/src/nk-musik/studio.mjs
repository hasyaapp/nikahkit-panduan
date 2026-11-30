// Editor halaman Scalev (Landing Page Studio, HTML Mode) tiruan dengan panel NikahKit ASLI di dalamnya, untuk video member
// Pasang musik dari YouTube (nk-musik) dan Atur urutan bagian di Lapisan (nk-lapisan). Disalin dari
// kreator-template/studio.mjs, dengan bisnis Scalev milik member sendiri (Tokomu, tokomu.myscalev.com, bukan anggota tim) dan
// tanpa kursi Kreator. Ditambah replika halaman tonton YouTube (tombol Bagikan, jendela Bagikan, toast Salin) dan pemutar
// YouTube tersemat untuk Coba putar; keduanya data contoh, tanpa video sungguhan.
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
.pv[data-device=tablet] iframe{width:768px}`;

const KODE_KOSONG = `<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n</body>\n</html>`;
function kodeHtml(doc) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return doc.split("\n").slice(0, 34).map((l, i) => `<div><b>${i + 1}</b><span>${esc(l.slice(0, 60)).replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9]*)/g, '<span class="t">$1</span>')}</span></div>`).join("");
}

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
<script>window.__NK_TEST__ = true</script>
<script src="/nk-main.js"></script>
<script>
const KODE_KOSONG = ${JSON.stringify(KODE_KOSONG)};
const kodeHtml = ${kodeHtml.toString()};
let doc = KODE_KOSONG, subs = [], past = [], future = [], devSubs = [], mediaSubs = [], cfg = {}, media = [];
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
  // Bisnis Scalev milik member sendiri (pemilik, bukan anggota tim).
  getBusiness: () => ({ id: "TOKOMU7K2Q9XW4ME", member: false, name: "Tokomu" }),
  isDirty: () => past.length > 0,
  scrollPreviewAfterRender() {}, revealSource() {}, fillPageMeta() {},
  onDocumentChange(f) { subs.push(f); return () => {}; },
  ensureCsp: () => "added",
  listMedia: () => media, hasMoreMedia: () => false, loadMedia: () => Promise.resolve(),
  onMediaChange(f) { mediaSubs.push(f); return () => {}; },
  uploadMedia: () => Promise.reject(new Error("tidak dipakai di video ini")),
  locateTabStrip: () => document.querySelector(".sclv-tab-strip"),
  locatePanelRegion: () => document.querySelector(".region"),
  locateSidebar: () => document.getElementById("studio-editor-sidebar"),
  locateSocialPreview: () => null
};
// Jawaban ekstensi (nk-bridge -> nk-bg) dengan data contoh: member berlangganan, tanpa kursi Kreator.
async function jawab(op, d) {
  if (op === "getEntitlements") return { signedIn: true, features: ["design"], license: "active", plan: null, daysLeft: null, kreator: null,
    wedding: { slug: "rani-dimas", assigned: true, owned: true } };
  if (op === "listTemplates") return { templates: cfg.templates };
  if (op === "getTemplate") return await (await fetch("/desain/" + d.id)).json();
  if (op === "getBrand") return null;
  if (op === "listOrders") return { link: "", orders: [] };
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
window.__doc = () => doc;
</script></body></html>`;

// ---- YouTube: halaman tonton lagu contoh (label bahasa Indonesia), jendela Bagikan, toast sesudah Salin ----
export const YT_ID = "AbCdEf12345", YT_LINK = "https://youtu.be/" + YT_ID;
const YT_CSS = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;background:#fff;color:#0f0f0f}
svg{display:block;flex:none}.kepala{height:56px;display:flex;align-items:center;padding:0 16px;gap:16px}
.logo{display:flex;align-items:center;gap:4px;font:700 19px/1 Roboto,sans-serif;letter-spacing:-.6px}.logo i{width:29px;height:20px;border-radius:6px;background:#ff0033;display:grid;place-items:center}
.cariyt{margin-left:auto;display:flex;align-items:center;width:536px}.cariyt div{flex:1;height:40px;border:1px solid #d3d3d3;border-radius:20px 0 0 20px;padding:0 16px;display:flex;align-items:center;color:#888;font-size:15px}
.cariyt b{width:64px;height:40px;border:1px solid #d3d3d3;border-left:0;border-radius:0 20px 20px 0;background:#f8f8f8;display:grid;place-items:center}
.mic{width:40px;height:40px;border-radius:50%;background:#f2f2f2;display:grid;place-items:center;margin-left:12px}
.kanan{margin-left:auto;display:flex;align-items:center;gap:18px}.ava{width:32px;height:32px;border-radius:50%;background:#7cacf8;color:#fff;display:grid;place-items:center;font-size:14px;font-weight:500}
.isi{position:absolute;left:24px;top:80px;width:852px}.video{position:relative;width:852px;height:479px;border-radius:12px;overflow:hidden;background:#000}
.video img{width:100%;height:100%;object-fit:cover;filter:brightness(.82)}.video .bar{position:absolute;left:12px;right:12px;bottom:46px;height:3px;background:rgba(255,255,255,.35)}
.video .bar i{position:absolute;left:0;top:0;bottom:0;width:26%;background:#ff0033}.video .bar i::after{content:"";position:absolute;right:-6px;top:-5px;width:13px;height:13px;border-radius:50%;background:#ff0033}
.video .kon{position:absolute;left:14px;right:14px;bottom:8px;height:32px;display:flex;align-items:center;gap:16px;color:#fff;font-size:13px}
.video .kon .w{margin-left:auto;display:flex;gap:16px}
h1{font-size:20px;line-height:28px;font-weight:700;margin:12px 0 10px}.baris{display:flex;align-items:center;gap:12px}
.kanal{width:40px;height:40px;border-radius:50%;background:#d9c7b0;display:grid;place-items:center;color:#5a4636;font-weight:500}.baris b{display:block;font-size:16px;font-weight:500}.baris small{font-size:12px;color:#606060}
.sub{height:36px;padding:0 16px;border-radius:18px;background:#0f0f0f;color:#fff;display:grid;place-items:center;font-size:14px;font-weight:500;margin-left:12px}
.pil{height:36px;padding:0 16px;border-radius:18px;background:#f2f2f2;display:flex;align-items:center;gap:6px;font-size:14px;font-weight:500}.aksi{margin-left:auto;display:flex;gap:8px}
.samping{position:absolute;left:900px;top:80px;width:356px;display:flex;flex-direction:column;gap:10px}.samping div{display:flex;gap:8px}.samping i{width:168px;height:94px;border-radius:8px;background:#e5e5e5;flex:none}
.samping span{display:flex;flex-direction:column;gap:8px;padding-top:4px}.samping b{display:block;height:10px;width:160px;border-radius:5px;background:#d6d6d6}.samping em{display:block;height:8px;width:100px;border-radius:4px;background:#e5e5e5}
.tirai{position:absolute;inset:0;background:rgba(0,0,0,.5);display:none}.dlg{position:absolute;left:380px;top:150px;width:520px;background:#fff;border-radius:12px;display:none;padding:22px 24px 20px}
body.dibagi .tirai,body.dibagi .dlg{display:block}.dlg h2{margin:0 0 22px;font-size:16px;font-weight:500;display:flex;justify-content:space-between}
.app{display:flex;gap:26px;margin-bottom:24px}.app div{width:60px;display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12px}.app i{width:60px;height:60px;border-radius:50%;display:grid;place-items:center}
.tautan{display:flex;align-items:center;height:52px;border:1px solid #d3d3d3;border-radius:12px;background:#f9f9f9;padding:0 8px 0 14px;font-size:14px}.tautan span{flex:1}
#salin{height:36px;padding:0 16px;border-radius:18px;background:#065fd4;color:#fff;display:grid;place-items:center;font-size:14px;font-weight:500}
.mulai{display:flex;align-items:center;gap:10px;border-top:1px solid #e5e5e5;margin:22px -24px 0;padding:18px 24px 0;font-size:14px}.mulai i{width:18px;height:18px;border:2px solid #606060;border-radius:3px}.mulai em{font-style:normal;color:#606060}
.toast{position:absolute;left:12px;bottom:12px;height:48px;padding:0 20px;border-radius:8px;background:#0f0f0f;color:#fff;display:none;align-items:center;font-size:14px}body.disalin .toast{display:flex}`;
export const youtube = (thumb) => `${KEPALA}<style>${YT_CSS}</style></head><body>
<div class="kepala">${ik(L.Menu, 24, "#0f0f0f")}<div class="logo"><i><svg width="11" height="12" viewBox="0 0 11 12"><path d="M0 0l11 6-11 6z" fill="#fff"/></svg></i>YouTube</div>
<div class="cariyt"><div>Telusuri</div><b>${ik(L.Search, 20, "#0f0f0f")}</b></div><div class="mic">${ik(L.Mic, 20, "#0f0f0f")}</div>
<div class="kanan">${ik(L.Video, 24, "#0f0f0f", 1.8)}${ik(L.Bell, 24, "#0f0f0f", 1.8)}<div class="ava">R</div></div></div>
<div class="isi"><div class="video" id="video"><img src="${thumb}"><div class="bar"><i></i></div>
<div class="kon">${ik(L.Pause, 22, "#fff")}${ik(L.SkipForward, 22, "#fff")}${ik(L.Volume2, 22, "#fff")}<span>1:05 / 4:12</span><span class="w">${ik(L.Captions, 22, "#fff")}${ik(L.Settings, 22, "#fff")}${ik(L.Maximize, 22, "#fff")}</span></div></div>
<h1 id="judulLagu">Lagu pengiring untuk Rani &amp; Dimas</h1>
<div class="baris"><div class="kanal">M</div><span><b>Musik Pernikahan</b><small>12 rb subscriber</small></span><div class="sub">Subscribe</div>
<div class="aksi"><div class="pil">${ik(L.ThumbsUp, 18, "#0f0f0f", 1.8)}1,2 rb</div><div class="pil" id="bagikan">${ik(L.Forward, 18, "#0f0f0f", 1.8)}Bagikan</div><div class="pil">${ik(L.Ellipsis, 18, "#0f0f0f")}</div></div></div></div>
<div class="samping">${Array.from({ length: 6 }, () => `<div><i></i><span><b></b><em></em><em style="width:70px"></em></span></div>`).join("")}</div>
<div class="tirai"></div>
<div class="dlg" id="dlg"><h2>Bagikan${ik(L.X, 20, "#0f0f0f")}</h2>
<div class="app">${[["Sematkan", "#f2f2f2", L.Code, "#0f0f0f"], ["WhatsApp", "#25d366", L.MessageCircle, "#fff"], ["Facebook", "#1877f2", null, "#fff"], ["X", "#0f0f0f", L.X, "#fff"], ["Email", "#888", L.Mail, "#fff"], ["KakaoTalk", "#fee500", L.MessageSquare, "#3c1e1e"]]
  .map(([n, bg, I, c]) => `<div><i style="background:${bg}">${I ? ik(I, 26, c, 1.8) : `<b style="color:${c};font:700 34px/1 Arial;margin-top:8px">f</b>`}</i>${n}</div>`).join("")}</div>
<div class="tautan" id="tautan"><span>${YT_LINK}</span><b id="salin">Salin</b></div>
<div class="mulai" id="mulai"><i></i>Mulai pada <em>1:05</em></div></div>
<div class="toast" id="toast">Link disalin ke papan klip</div>
<script>window.keadaan = (k) => { document.body.className = k; return true; };</script></body></html>`;

// Pemutar YouTube tersemat (iframe Coba putar di panel Musik): sedang memutar dari 1:05.
export const ytEmbed = (thumb) => `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden;background:#000;font-family:Roboto,Arial,sans-serif}
img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.atas{position:absolute;left:0;right:0;top:0;padding:8px 10px 18px;background:linear-gradient(rgba(0,0,0,.6),transparent);color:#fff;font-size:13px;display:flex;gap:8px;align-items:center}
.atas i{width:24px;height:24px;border-radius:50%;background:#d9c7b0;flex:none}.bawah{position:absolute;left:0;right:0;bottom:0;padding:14px 8px 4px;background:linear-gradient(transparent,rgba(0,0,0,.6));color:#fff;font-size:11px}
.bar{height:3px;background:rgba(255,255,255,.35);position:relative;margin-bottom:6px}.bar b{position:absolute;left:0;top:0;bottom:0;width:26%;background:#ff0033}
.kon{display:flex;align-items:center;gap:10px}</style>
<img src="${thumb}"><div class="atas"><i></i>Lagu pengiring untuk Rani &amp; Dimas</div>
<div class="bawah"><div class="bar"><b></b></div><div class="kon">${ik(L.Pause, 16, "#fff")}${ik(L.Volume2, 16, "#fff")}<span>1:05 / 4:12</span></div></div>`;
