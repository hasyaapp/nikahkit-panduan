// Editor halaman Scalev (Landing Page Studio, HTML Mode) tiruan dengan panel NikahKit ASLI (nikahkit/dist/nk-main.js) di
// dalamnya, untuk video NikahKit Kenali editor, Pilih template, dan Izin domain (rekam-layar.mjs). Disalin dari
// kreator-template/studio.mjs (bingkai editor dari ukuran panduan, panduan/anim/ui/kit.mjs scalevEditor, pada isi jendela
// 1280 x 715). Bedanya: member NikahKit pemilik bisnis Scalev sendiri (Rina WO, paket Tahunan, tokomu.myscalev.com), bukan
// Kreator; pemeriksaan akses bisa ditahan (Memeriksa akses...); tab Scalev bisa diklik; tab Security = replika ukuran
// 14 Okt (panduan/anim/ui/scalev.mjs secContent/secPicker: Connect Sources, Image Sources, chip AUTOMATICALLY ALLOWED BY
// SCALEV, pemilih Add image domain); izin domain (ensureCsp) tiruan per halaman: domain di cfg.izin sudah diizinkan,
// cfg.manual tidak bisa ditambah otomatis, sisanya ditambahkan; Simpan & Terbitkan dengan putaran proses (seperti
// kreator-terbitkan/replika.mjs). Daftar Landing Pages: replika dasbor baru Scalev bisnis Rina WO (sidebar pemilik dari
// kit.mjs SV_MENU, digeser ke 1280).
// ponytail: salinan studio.mjs kreator-template; satukan ke alat/ saat seri lain memakainya juga.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const KEPALA = `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono&display=swap" rel="stylesheet">`;

// Warna Scalev terukur (ui/scalev.mjs SVC).
const SVC = { blue: "#0899cf", title: "#0f161e", text: "#414042", sub: "#5b6675", mute: "#8d8b8f", off: "#b3b2b4", field: "#dbdfe5", fieldBg: "#f6f9fc", dark: "#223548",
  ph: "#8d97a3", grey: "#77828e", tick: "#09afed" };

const STUDIO_CSS = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;background:#f3f5f9}
svg{display:block;flex:none}
.top{position:absolute;left:0;top:0;right:0;height:44px;background:#4497ca;color:#fff;display:flex;align-items:center;font-size:12px}
.top .x{width:52px;display:grid;place-items:center}.top .lg{width:24px;height:24px;border-radius:50%;background:#fff;display:grid;place-items:center;margin-right:10px}
.top .lg i{width:12px;height:12px;border-radius:50%;background:#4497ca}.top .dot{width:3px;height:3px;border-radius:50%;background:#fff;margin:0 8px}
.top .mode{margin-left:12px;height:20px;border-radius:4px;background:rgba(255,255,255,.22);padding:0 8px;display:grid;place-items:center;font-size:11px;font-weight:500}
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
.kode div.hl{background:#fff4cc}.kode mark{background:#ffd666;color:inherit;border-radius:2px}
#sec{position:absolute;inset:0;overflow:hidden;background:#fff;display:none}#sec.on{display:block}
#secIsi{position:absolute;left:0;top:0;width:399px;height:1700px}
#sec .tx{position:absolute;white-space:nowrap;line-height:1.2}
#sec .sel{position:absolute;left:16px;width:351px;height:43px;border:2px solid ${SVC.field};border-radius:4px;background:${SVC.fieldBg};font-size:14px;color:${SVC.dark};display:flex;align-items:center;padding:0 12px}
#sec .sel.ph{color:${SVC.ph}}#sec .sel span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#sec .auto{position:absolute;left:16.5px;width:350px;border:1px solid ${SVC.off};border-radius:4px;background:#f5f5f5}
#sec .chip{position:absolute;height:24px;border-radius:4px;background:#fff;font-size:11px;font-weight:500;color:${SVC.grey};line-height:24px;padding:0 8px;white-space:nowrap}
#pick{position:absolute;left:16px;width:351px;border:2px solid ${SVC.field};border-radius:4px;background:#fff;box-shadow:0 4px 12px rgba(16,24,40,.12)}
#pick .cari{position:absolute;left:8px;top:2px;width:331px;height:42px;border:2px solid ${SVC.blue};border-radius:4px;display:flex;align-items:center;padding:0 10px 0 12px;font-size:14px;color:${SVC.dark}}
#pick .cari.ph{color:${SVC.ph}}#pick .cari span{flex:1;overflow:hidden;white-space:nowrap}
#pick .opsi{position:absolute;left:8px;top:58px;width:331px;height:34px;display:flex;align-items:center;gap:14px;padding-left:10px;font-size:14px;font-weight:500;color:#676569}
#pick .cek{width:16px;height:16px;border:2px solid ${SVC.sub};border-radius:4px;display:grid;place-items:center}#pick .cek.on{border:0;background:${SVC.tick}}
.main{position:absolute;left:400px;right:0;top:44px;bottom:0}
.alat{height:48px;background:#fff;border-bottom:1px solid #dcdfe4;display:flex;align-items:center;padding:0 0 0 20px;gap:14px;color:#414042}
.sendiri{height:30px;border:1px solid #15c15d;background:#e8f9ef;border-radius:4px;padding:0 8px;display:flex;align-items:center;font-size:13px;color:#1f7a3f;white-space:nowrap}
.alih{display:flex;align-items:center;height:33px;border:1px solid #dcdfe4;border-radius:4px;background:#f6f9fc;padding:0 3px;gap:2px;margin-left:12px}
.alih span{width:28px;height:26px;display:grid;place-items:center;border-radius:3px}.alih span.on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.alat .cari{width:35px;height:27px;border:2px solid #dcdfe4;border-radius:4px;display:grid;place-items:center}
#simpan{margin-left:auto;height:34px;border:2px solid #e8ebef;border-radius:4px;padding:0 8px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;color:#0f161e;background:#fff}
#terbitkan{height:34px;border-radius:4px;padding:0 10px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;color:#fff;background:#0899cf;margin:0 8px 0 -6px}
#terbitkan i{display:none;width:15px;height:15px;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;border-radius:50%}
#terbitkan.proses{background:#6cc3e4}#terbitkan.proses svg{display:none}#terbitkan.proses i{display:block}
.pv{position:absolute;left:0;right:0;top:48px;bottom:0;display:grid;justify-items:center;padding-top:14px}
.pv iframe{width:390px;height:609px;border:0;background:#fff;box-shadow:0 0 0 1px rgba(16,24,40,.06)}
.pv[data-device=desktop]{padding:0}.pv[data-device=desktop] iframe{width:880px;height:623px}
.pv[data-device=tablet] iframe{width:768px}`;

const KODE_KOSONG = `<!DOCTYPE html>\n<html>\n<head>\n</head>\n<body>\n</body>\n</html>`;
function kodeHtml(doc) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return doc.split("\n").slice(0, 34).map((l, i) => `<div><b>${i + 1}</b><span>${esc(l.slice(0, 60)).replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9]*)/g, '<span class="t">$1</span>')}</span></div>`).join("");
}
// Tab Code sesudah NikahKit "Lihat di kode" (host.revealSource): baris di sekitar bagian yang diubah manual, bagian itu
// ditandai kuning dan baris pertamanya digeser supaya tanda itu terlihat.
function kodeSorot(doc, from, to) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const warna = (s) => esc(s).replace(/(&lt;\/?[a-zA-Z!][a-zA-Z0-9]*)/g, '<span class="t">$1</span>');
  const baris = doc.split("\n"), awalBaris = [];
  for (let i = 0, p = 0; i < baris.length; p += baris[i].length + 1, i++) awalBaris.push(p);
  const li = awalBaris.findLastIndex((p) => p <= from), lj = awalBaris.findLastIndex((p) => p <= Math.max(from, to - 1));
  const dari = Math.max(0, li - 8), out = [];
  for (let i = dari; i < Math.min(baris.length, dari + 34); i++) {
    const l = baris[i], a = awalBaris[i];
    const geser = i === li ? Math.max(0, from - a - 12) : 0;
    let isi;
    if (i >= li && i <= lj) {
      const m0 = Math.max(0, from - a), m1 = Math.min(l.length, to - a);
      isi = warna(l.slice(geser, m0)) + "<mark>" + warna(l.slice(m0, m1)) + "</mark>" + warna(l.slice(m1, geser + 60));
    } else isi = warna(l.slice(0, 60));
    out.push(`<div${i >= li && i <= lj ? ' class="hl"' : ""}><b>${i + 1}</b><span>${isi}</span></div>`);
  }
  return out.join("");
}

// ---- Tab Security (ui/scalev.mjs, ukuran 14 Okt): koordinat isi = koordinat editor - 92 (bawah strip tab) ----
const AUTO_CONNECT = [["Scalev", 224, [[27, 243, 125, "https://api.scalev.com"], [158, 243, 67, "*.scalev.id"], [231, 243, 79, "*.scalev.com"]]],
  ["Google runtime", 279, [[27, 298, 137, "https://www.google.com"], [170, 298, 137, "https://www.gstatic.com"]]],
  ["Meta Pixel", 334, [[27, 353, 149, "https://www.facebook.com"]]],
  ["TikTok Pixel", 389, [[27, 408, 151, "https://analytics.tiktok.com"], [184, 408, 170, "https://analytics-ipv6.tiktokv.us"], [27, 438, 173, "https://analytics-ipv6.tiktokw.us"]]],
  ["Kwai Pixel", 474, [[27, 493, 158, "https://log-sdk.kwai-pro.com"], [191, 493, 155, "https://logsdk.kwai-pro.com"], [27, 523, 131, "https://api.mythad.com"], [164, 523, 134, "https://ads.mythad.com"],
    [27, 553, 137, "https://api.adaether.com"], [170, 553, 108, "https://s1.kwai.net"], [27, 583, 154, "https://s16-11187.ap4r.com"]]],
  ["Google Tag Manager, Analytics, and Ads", 619, [[27, 638, 195, "https://www.googletagmanager.com"], [27, 668, 185, "https://www.google-analytics.com"],
    [27, 698, 166, "https://*.google-analytics.com"], [27, 728, 164, "https://stats.g.doubleclick.net"], [27, 758, 190, "https://googleads.g.doubleclick.net"]]]];
const AUTO_IMAGE = [["Browser inline images", 226, [[27, 245, 41, "data:"], [74, 245, 40, "blob:"]]], ["Scalev", 281, [[27, 300, 67, "*.scalev.id"], [100, 300, 79, "*.scalev.com"]]],
  ["Country flags", 336, [[27, 355, 113, "https://flagcdn.com"]]], ["Meta Pixel", 391, [[27, 410, 149, "https://www.facebook.com"]]], ["TikTok Pixel", 446, [[27, 465, 151, "https://analytics.tiktok.com"]]],
  ["Kwai Pixel", 501, [[27, 520, 158, "https://log-sdk.kwai-pro.com"], [191, 520, 155, "https://logsdk.kwai-pro.com"], [27, 550, 108, "https://s1.kwai.net"], [141, 550, 154, "https://s16-11187.ap4r.com"]]],
  ["Google Tag Manager, Analytics, and Ads", 586, [[27, 605, 195, "https://www.googletagmanager.com"], [27, 635, 185, "https://www.google-analytics.com"],
    [27, 665, 166, "https://*.google-analytics.com"], [27, 695, 164, "https://stats.g.doubleclick.net"], [27, 725, 190, "https://googleads.g.doubleclick.net"]]]];
export const IMG_DY = 699;
const Y0 = 92;
const tx = (x, top, s, size, gaya = "") => `<div class="tx" style="left:${x}px;top:${top - Y0}px;font-size:${size}px;${gaya}">${s}</div>`;
const auto = (y, h, groups, dy = 0) => `<div class="auto" style="top:${y + 0.5 - Y0}px;height:${h - 1}px"></div>` +
  tx(27, y + 12, "AUTOMATICALLY ALLOWED BY SCALEV", 10, `font-weight:600;color:${SVC.sub};letter-spacing:.2px`) +
  groups.map(([nama, top, chips]) => tx(27, top + dy, nama, 11, `font-weight:600;color:${SVC.mute}`) +
    chips.map(([x, cy, , d]) => `<div class="chip" style="left:${x}px;top:${cy + dy - Y0}px">${d}</div>`).join("")).join("");
const pilih = (y, isi, ph, id) => `<div class="sel${ph ? " ph" : ""}"${id ? ` id="${id}"` : ""} style="top:${y - Y0}px"><span>${isi}</span>${ik(L.ChevronDown, 12, SVC.mute)}</div>`;
// o: { gambar: n domain gambar terpilih (0 = placeholder), picker: null | { value, ticked } }.
export const secIsi = (o) => tx(16, 110, "Connect Sources", 12, `font-weight:500;color:${SVC.sub}`) + pilih(136, "1 selected", false, "selConnect") + auto(187, 606, AUTO_CONNECT) +
  tx(16, 811, "Image Sources", 12, `font-weight:500;color:${SVC.sub}`) +
  pilih(837, o.gambar ? `${o.gambar} selected` : "Add image domain, e.g. https://images.example.com", !o.gambar, "selImage") + auto(888, 571, AUTO_IMAGE, IMG_DY) +
  tx(16, 778 + IMG_DY, "Media Sources", 12, `font-weight:500;color:${SVC.sub}`) + pilih(804 + IMG_DY, "Add audio or video domain, e.g. https://media.example.com", true) +
  auto(855 + IMG_DY, 146, [["Browser inline media", 892, []]], IMG_DY) +
  (o.picker ? `<div id="pick" style="top:${180 + IMG_DY - Y0}px;height:${o.picker.value ? 105 : 54}px"><div class="cari${o.picker.value ? "" : " ph"}" id="pickCari"><span>${o.picker.value || "Add image domain, e.g. https://images.example.com"}</span>${ik(L.Search, 16, SVC.sub)}</div>` +
    (o.picker.value ? `<div class="opsi" id="pickOpsi"><span class="cek${o.picker.ticked ? " on" : ""}" id="pickCek">${o.picker.ticked ? ik(L.Check, 12, "#fff", 3) : ""}</span>${o.picker.value}</div>` : "") + "</div>" : "");

// Halaman editor. Data contoh dipasang lewat window.boot(cfg) dari rekam-layar.mjs (sesudah halaman dimuat).
export const studio = (judul) => `${KEPALA}<style>${STUDIO_CSS}</style></head><body>
<div class="top"><div class="x">${ik(L.X, 18, "#fff")}</div><div class="lg"><i></i></div>Landing Page Studio<span class="dot"></span><span id="judul">${judul}</span><span class="mode">HTML Mode</span>
<div class="va">View analytics</div><span class="u">Rina</span><div class="av">R</div></div>
<div id="studio-editor-sidebar">
  <ul class="sclv-tab-strip"><li><button type="button" class="on" id="tabCode">Code</button></li><li><button type="button" id="tabMedia">Media</button></li><li><button type="button" id="tabSecurity">Security</button></li><li><button type="button" id="tabSettings">Settings</button></li><span id="garis"></span></ul>
  <div class="region"><div class="kode" id="kode"></div><div id="sec"><div id="secIsi"></div></div></div>
</div>
<div class="main">
  <div class="alat">${ik(L.PanelLeft, 20, "#414042", 1.8)}${ik(L.Lock, 18, "#414042", 1.8)}<div class="sendiri">Only you are editing this page</div>
    <div class="alih"><span>${ik(L.Monitor, 15, "#414042", 1.8)}</span><span>${ik(L.Tablet, 15, "#414042", 1.8)}</span><span class="on" id="alihHp">${ik(L.Smartphone, 15, "#414042", 1.8)}</span></div>
    <div class="cari">${ik(L.Search, 15, "#414042", 2)}</div>
    <div id="simpan">Simpan${ik(L.FileText, 15, "#0f161e", 2)}</div><div id="terbitkan">Simpan &amp; Terbitkan${ik(L.Rocket, 15, "#fff", 2)}<i></i></div></div>
  <div class="pv" id="pvwrap" data-device="mobile"><iframe id="pv" title="HTML Mode preview"></iframe></div>
</div>
<script>window.__NK_TEST__ = true; window.__clip = ""; Object.defineProperty(navigator, "clipboard", { value: { writeText: (t) => { window.__clip = t; return Promise.resolve(); } } });
window.$nuxt = { $config: { buildNumber: "e5cbe30-37178432877-1" } };</script>
<script src="/nk-main.js"></script>
<script>
const KODE_KOSONG = ${JSON.stringify(KODE_KOSONG)};
const kodeHtml = ${kodeHtml.toString()};
const kodeSorot = ${kodeSorot.toString()};
let doc = KODE_KOSONG, subs = [], past = [], future = [], devSubs = [], cfg = {}, izin = new Set(), lepas = null;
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
  getBusiness: () => ({ id: "BZRINAWO27", member: false, name: "Rina WO" }),
  isDirty: () => past.length > 0,
  scrollPreviewAfterRender() {}, fillPageMeta() {},
  // Lihat di kode: tab Code terbuka dengan bagian yang diubah manual ditandai.
  revealSource(from, to) { tab("Code"); document.getElementById("kode").innerHTML = kodeSorot(doc, from, to); },
  onDocumentChange(f) { subs.push(f); return () => {}; },
  // Izin domain halaman ini (tab Security): sudah ada = exists; cfg.manual = Scalev menolak tambahan otomatis; sisanya ditambahkan.
  ensureCsp(directive, origin) {
    const k = directive + " " + origin;
    if (izin.has(k)) return "exists";
    if ((cfg.manual || []).includes(origin)) return "failed";
    izin.add(k);
    return "added";
  },
  diagnose: () => [["nuxt", "Aplikasi Scalev (Nuxt/Vue)"], ["page-vm", "Komponen halaman studio"], ["html-mode", "HTML Mode aktif"], ["editor", "Editor kode (CodeMirror)"],
    ["tab-strip", "Strip tab sidebar"], ["panel-region", "Area panel sidebar"], ["preview", "Iframe preview"], ["device", "Sinkron device"], ["media", "Media Scalev"], ["csp", "Izin CSP otomatis"]]
    .map(([id, feature]) => ({ id, feature, ok: true })),
  listMedia: () => [], hasMoreMedia: () => false, loadMedia: () => Promise.resolve(), onMediaChange: () => () => {},
  uploadMedia: () => Promise.reject(new Error("tiruan")),
  locateTabStrip: () => document.querySelector(".sclv-tab-strip"),
  locatePanelRegion: () => document.querySelector(".region"),
  locateSidebar: () => document.getElementById("studio-editor-sidebar"),
  locateSocialPreview: () => null
};
// Jawaban ekstensi (nk-bridge -> nk-bg) dengan data contoh: member NikahKit paket Tahunan, bisnis sendiri.
async function jawab(op, d) {
  if (op === "getEntitlements") {
    if (cfg.tahanAkses) await new Promise((r) => { lepas = r; });
    return { signedIn: true, features: ["design"], license: "active", plan: "yearly", daysLeft: null, kreator: null,
      wedding: { slug: "rani-dimas", assigned: true, owned: true, dashboard: "https://tokomu.myscalev.com/dashboard" } };
  }
  if (op === "listTemplates") return { templates: cfg.templates };
  if (op === "getTemplate") return await (await fetch("/desain/" + d.id)).json();
  if (op === "getBrand") return null;
  if (op === "listOrders") return { link: "https://tokomu.myscalev.com/order", orders: [] };
  if (op === "listSales") return { catalogs: [], sales: [], totals: { orders: 0, commission: 0 }, share: 60 };
  if (op === "getUpdate") return { current: "", latest: "", available: false, store: true };
  return {};
}
window.addEventListener("message", async (e) => {
  const m = e.data;
  if (e.source !== window || !m || m.nk !== "nk-ext") return;
  const data = await jawab(m.op, m.data || {});
  window.postMessage({ nk: "nk-ext-reply", id: m.id, ok: true, status: 200, data }, location.origin);
});
// Tab bawaan Scalev: Code dan Security menampilkan isinya; NikahKit menutup panelnya sendiri saat tab bawaan diklik.
function tab(nama) {
  for (const b of document.querySelectorAll(".sclv-tab-strip li:not(#nk-tab) button")) b.classList.toggle("on", b.id === "tab" + nama);
  const b = document.getElementById("tab" + nama), g = document.getElementById("garis");
  g.style.left = (b.offsetLeft + b.offsetWidth / 2 - 14) + "px";
  document.getElementById("sec").classList.toggle("on", nama === "Security");
  document.getElementById("kode").style.display = nama === "Security" ? "none" : "";
}
for (const n of ["Code", "Media", "Security", "Settings"]) document.getElementById("tab" + n).addEventListener("click", () => tab(n));
// Isi tab Security (HTML dari secIsi, dibuat rekam-layar.mjs) dan gulirnya.
window.sec = (html, gulir = 0) => {
  if (html != null) document.getElementById("secIsi").innerHTML = html;
  document.getElementById("secIsi").style.top = -gulir + "px";
  return true;
};
window.boot = (c) => {
  cfg = c;
  izin = new Set(c.izin || []);
  if (c.doc) doc = c.doc;
  show();
  if (c.sec) window.sec(c.sec);
  window.__app = window.__NK__.mount(host, window.__NK__.E);
  if (c.buka) document.getElementById("nk-tab-button").click();
  return true;
};
window.lepasAkses = () => { cfg.tahanAkses = false; if (lepas) lepas(); return true; };
window.izinkan = (k) => { izin.add(k); return true; };
window.proses = (on) => { document.getElementById("terbitkan").classList.toggle("proses", on); return true; };
window.__doc = () => doc;
// Edit manual di tab Code: tulisan \`cari\` (isi satu tag) pertama sesudah \`setelah\` (bawaan <body) diganti, seperti diketik
// di CodeMirror.
window.ubahManual = (cari, ganti, setelah = "<body") => {
  const i = doc.indexOf(">" + cari + "<", doc.indexOf(setelah));
  if (i < 0) throw new Error("tidak ada di kode: " + cari);
  past.push(doc); future.length = 0;
  doc = doc.slice(0, i + 1) + ganti + doc.slice(i + 1 + cari.length);
  show(); fire("code");
  return true;
};
window.__izin = () => [...izin];
</script></body></html>`;


// ---- Dasbor Scalev: Landing Pages bisnis Rina WO (sidebar pemilik), halaman undangan sudah dibuat ----
const SV_CSS = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;background:#f3f5f9;color:#0f161e}
svg{display:block;flex:none}.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid #e6e6e6;overflow:hidden}
.biz{position:absolute;left:0;top:0;width:255px;height:60px;border-bottom:1px solid #e6e6e6}
.biz .a{position:absolute;left:16px;top:11.5px;width:36px;height:36px;border-radius:50%;background:#3d3d3d;color:#fff;display:grid;place-items:center;font-size:14px;font-weight:600}
.biz b{position:absolute;left:62px;top:12px;font-size:14px;font-weight:600;color:#3d3d3d}.biz small{position:absolute;left:62px;top:31px;font-size:12px;color:#656565;display:flex;align-items:center;gap:4px}
.biz small i{font-style:normal;font-weight:500;color:#464646}.biz .ud{position:absolute;left:221px;top:19.5px}
.carimenu{position:absolute;left:12.5px;top:72.5px;width:230px;height:39px;border:1px solid #e6e6e6;border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:9px;padding:0 12px;font-size:13px;color:#989898}
.daftar{position:absolute;left:0;top:118px;width:256px;height:458px;overflow:hidden}
.m{position:absolute;left:8px;width:239px;height:37px;border-radius:6px;display:flex;align-items:center;gap:12px;padding-left:10px;font-size:14px;color:#5b6675}.m.on{background:#f0faff;color:#008ecb}
.m .kn{position:absolute;right:10px}
.tb{position:absolute;left:256px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid #e6e6e6;display:flex;align-items:center;padding:0 24px;gap:14px}
.tb h1{font-size:19px;font-weight:700;margin:0;flex:1;color:#1a1a1a}.ref{display:flex;align-items:center;gap:6px;height:35px;padding:0 12px;border:1px solid #dbdfe5;border-radius:6px;background:#f0faff;color:#048bc5;font-size:13px;font-weight:500}
.av{width:36px;height:36px;border-radius:50%;background:#f0faff;color:#048bc5;display:grid;place-items:center;font-size:12px;font-weight:700}
.isi{position:absolute;left:256px;right:0;top:60px;bottom:0;padding:24px}.kartu{background:#fff;border-radius:6px;border:1px solid #e8ebef}
.btn{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:6px;background:#4497ca;color:#fff;font-size:14px;font-weight:500}
.kol{display:grid;grid-template-columns:36px 1.7fr .8fr 1fr .6fr 1.3fr .8fr;align-items:center;padding:0 12px;font-size:13px}
.kepala{background:#f3f5f9;height:38px;color:#8d8b8f;font-size:12px;font-weight:500}.baris{height:62px;border-top:1px solid #e8ebef}
.cek{width:14.5px;height:14.5px;border:1.5px solid #5b6675;border-radius:2px}.nm{font-weight:500;font-size:14px;color:#223548}.slug{color:#0899cf}
.st{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:500}.st.pub{background:#e8f9ef;color:#15803d}.st.draf{background:#f1f3f5;color:#5b6675}`;
// Sidebar pemilik bisnis (kit.mjs SV_MENU): baris 37 px dari y 126; grup bawah menempel di bawah layar (715 - 131/94/57).
const SV_MENU = [["House", "Home", 1], ["Banknote", "E-Payment"], ["Package", "Products", 1], ["FileText", "Landing Pages"], ["BookOpen", "Buku Tamu"], ["Route", "Checkout Flows"],
  ["Receipt", "Orders", 1], ["RefreshCcw", "Subscriptions"], ["Megaphone", "Ads & WhatsApp", 1], ["Store", "Stores"], ["Users", "Customers"], ["CodeXml", "Developers"]];
const LP_BARIS = [["Undangan Rani & Dimas", "/rani-dimas", false, "undangan"], ["Landing Rina WO", "/rina-wo", true, ""], ["Undangan Sari & Bima", "/sari-bima", true, ""]];
export const scalevLp = `${KEPALA}<style>${SV_CSS}</style></head><body><div class="sb">
<div class="biz"><div class="a">R</div><b>Rina WO</b><small>Powered by <span style="width:12px;height:12px;border-radius:50%;background:#2d8ceb;display:grid;place-items:center">${ik(L.Check, 8, "#fff", 3)}</span><i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, "#656565", 1.6)}</span></div><div class="carimenu">${ik(L.Search, 16, "#989898")}Search menu...</div>
<div class="daftar">${SV_MENU.map(([i, t, sub], k) => `<div class="m${t === "Landing Pages" ? " on" : ""}" style="top:${8 + k * 37}px"${t === "Landing Pages" ? ' id="menuLp"' : ""}>${ik(L[i], 16, t === "Landing Pages" ? "#008ecb" : "#5b6675", 1.8)}${t}${sub ? `<span class="kn">${ik(L.ChevronDown, 18, "#5b6675", 1.6)}</span>` : ""}</div>`).join("")}</div>
${[["Video", "Tutorials", 131], ["ShoppingBag", "Billing", 94], ["Settings", "Settings", 57]].map(([i, t, up]) => `<div class="m" style="top:${715 - up}px">${ik(L[i], 16, "#5b6675", 1.8)}${t}</div>`).join("")}</div>
<div class="tb"><h1>Landing Pages</h1><div class="ref">${ik(L.Link, 15, "#048bc5")}Referral Program</div>${ik(L.Eye, 20, "#5b6675")}${ik(L.Bell, 22, "#3d3d3d")}<div class="av">R</div>${ik(L.ChevronDown, 18, "#5b6675", 1.6)}</div>
<div class="isi"><div style="display:flex;align-items:center;margin-bottom:18px"><span class="btn">+ Create Landing Page</span><span style="margin-left:auto;display:flex;align-items:center;gap:10px;font-size:12px;color:#a6adb7">${ik(L.Search, 18, "#5b6675")}Cari landing page...</span></div>
<div class="kartu"><div style="padding:16px;font-size:14px;font-weight:700;color:#223548">All Landing Pages <span style="color:#8d8b8f;font-weight:500;font-size:12px;background:#f6f9fc;border-radius:6px;padding:1px 6px;margin-left:6px">${LP_BARIS.length}</span></div>
<div class="kol kepala"><span class="cek"></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Status</span></div>
${LP_BARIS.map(([n, s, pub, id]) => `<div class="kol baris"${id ? ` id="baris-${id}"` : ""}><span class="cek"></span><span class="nm"${id ? ` id="nama-${id}"` : ""}>${n.replace("&", "&amp;")}</span><span style="color:#5b6675">Ungrouped</span><span class="slug">${s}</span><span>HTML</span><span style="color:#5b6675">tokomu.myscalev.com</span><span><span class="st ${pub ? "pub" : "draf"}">${pub ? "Published" : "Draft"}</span></span></div>`).join("")}
</div></div></body></html>`;
