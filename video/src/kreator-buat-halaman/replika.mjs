// Replika HTML Scalev untuk video Buat halaman dan Masuk ke NikahKit (keputusan founder 30 Nov: replika dengan data contoh,
// tanpa akun asli), isi jendela Chrome 1280 x 715. Dasbor baru Scalev bisnis Nikahin sebagai Kreator (Home, Landing Pages
// kosong, menu + Create Landing Page): ukuran 8 Nov dari panduan/anim/ui/kit.mjs scalevApp dan ui/scalev.mjs lpPage /
// createMenu, kolom kanan digeser ke lebar 1280; isi "No Landing Pages Yet" dari docs/gambar/kreator/simulasi/02 (15 Okt).
// Editor Landing Page Studio: ukuran 14 Okt dari kit.mjs scalevEditor; tab Settings (DOMAIN / URL dengan Nama Halaman,
// Slug URL, Limit to Domains) dari simulasi/03 (15 Okt, akun Kreator). Isi tab Code = kerangka HTML umum (tidak diamati).
// Editor memuat NikahKit asli (nikahkit/dist/nk-main.js, __NK_TEST__) dengan host Scalev tiruan seperti
// tools/demo-nikahkit.js; jawaban ekstensi (nk-bridge/nk-bg) ditiru di halaman ini, keadaannya diatur rekam-layar.mjs.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const SCALEV_IKON = "https://cdn.scalev.com/assets/images/icon.png";
const halaman = (css, body, kepala = "") => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style>${kepala}</head><body>${body}</body></html>`;

// ---- Dasbor (sidebar Kreator bisnis Nikahin, topbar) ----
const SV = { line: "#e6e6e6", text: "#5b6675", ink: "#1a1a1a", on: "#008ecb", onBg: "#f0faff", grey: "#656565", dark: "#3d3d3d", page: "#f3f5f9", blue: "#048bc5",
  field: "#dbdfe5", mute: "#8d8b8f", sky: "#0899cf", navy: "#223548" };
const MENU = [["House", "Home"], ["FileText", "Landing Pages"], ["BookOpen", "Buku Tamu"], ["Route", "Checkout Flows"]];
const merek = (bg, isi) => `<span style="width:16px;height:16px;border-radius:50%;background:${bg};display:grid;place-items:center">${isi}</span>`;
const dasborCss = `body{background:${SV.page};color:${SV.ink}}
.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid ${SV.line}}
.biz{position:absolute;left:0;top:0;width:255px;height:60px;border-bottom:1px solid ${SV.line}}
.biz .a{position:absolute;left:16px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SV.dark};color:#fff;display:grid;place-items:center;font-size:14px;font-weight:600}
.biz b{position:absolute;left:62px;top:12px;font-size:14px;font-weight:600;color:${SV.dark}}.biz small{position:absolute;left:62px;top:31px;font-size:12px;color:${SV.grey};display:flex;align-items:center;gap:4px}
.biz small i{font-style:normal;font-weight:500;color:#464646}.biz .ud{position:absolute;left:221px;top:19.5px}
.cari{position:absolute;left:12.5px;top:72.5px;width:230px;height:39px;border:1px solid ${SV.line};border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:9px;padding:0 12px;font-size:13px;color:#989898}
.m{position:absolute;left:8px;width:239px;height:37px;border-radius:6px;display:flex;align-items:center;gap:12px;padding-left:10px;font-size:14px;color:${SV.text}}.m.on{background:${SV.onBg};color:${SV.on}}
.m .ext{position:absolute;right:10px}
.tb{position:absolute;left:256px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid ${SV.line}}
.tb h1{position:absolute;left:24px;top:0;margin:0;line-height:60px;font-size:19px;font-weight:700;color:${SV.ink}}
.ref{position:absolute;left:647px;top:12px;width:146px;height:35px;border:1px solid ${SV.field};border-radius:6px;background:${SV.onBg};color:${SV.blue};font-size:13px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:6px}
.mata{position:absolute;left:804px;top:12px;width:35px;height:35px;border:1px solid ${SV.line};border-radius:6px;display:grid;place-items:center}
.sek{position:absolute;top:18px;width:1px;height:22px;background:${SV.line}}
.lng{position:absolute;left:878px;top:18px}.lng i{position:absolute;left:14px;top:-11px;background:#df0e03;color:#fff;font:700 10px Roboto;font-style:normal;border-radius:9px;width:19.5px;height:18px;display:grid;place-items:center}
.av{position:absolute;left:932px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SV.onBg};color:${SV.blue};display:grid;place-items:center;font-size:12px;font-weight:700}
.chev{position:absolute;left:977px;top:21px}`;
function dasbor(aktif, judul, isi) {
  const baris = MENU.map(([i, t], k) => `<div class="m${t === aktif ? " on" : ""}" id="m-${k}" style="top:${126 + k * 37}px">${ik(L[i], 16, t === aktif ? SV.on : SV.text, 1.8)}${t}</div>`).join("") +
    [["Mailev", merek("#f7d949", `<span style="width:6px;height:2px;background:#f0761d;transform:rotate(-40deg)"></span>`)], ["Waylev", merek("#5db96c", `<span style="width:5px;height:5px;border-radius:50%;background:#1d5a2a"></span>`)]]
      .map(([t, g], k) => `<div class="m" style="top:${274 + k * 37}px">${g}${t}<span class="ext">${ik(L.ExternalLink, 13, SV.text)}</span></div>`).join("") +
    [["Video", "Tutorials", 94], ["Settings", "Settings", 57]].map(([i, t, up]) => `<div class="m" style="top:${715 - up}px">${ik(L[i], 16, SV.text, 1.8)}${t}</div>`).join("");
  return `<div class="sb"><div class="biz"><div class="a">N</div><b>Nikahin</b><small>Powered by ${merek("#2d8ceb", ik(L.Check, 9, "#fff", 3))}<i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, SV.grey, 1.6)}</span></div><div class="cari">${ik(L.Search, 16, "#989898")}Search menu...</div>${baris}</div>
<div class="tb"><h1>${judul}</h1><div class="ref">${ik(L.Link, 15, SV.blue)}Referral Program</div><div class="mata">${ik(L.Eye, 18, SV.text)}</div><span class="sek" style="left:820px"></span>
<div class="lng">${ik(L.Bell, 22, SV.dark)}<i>3</i></div><span class="sek" style="left:877px;display:none"></span><span class="sek" style="left:917px"></span><div class="av">R</div><span class="chev">${ik(L.ChevronDown, 18, SV.text, 1.6)}</span></div>${isi}`;
}
// Home: halaman yang tidak dibahas, kartu umum berisi garis abu-abu (seperti genericBody panduan).
const garis = (w, h = 10) => `<div style="width:${w}px;height:${h}px;border-radius:${h / 2}px;background:#e9edf2;margin-bottom:22px"></div>`;
const homeIsi = `<div style="position:absolute;left:280px;right:24px;top:84px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[0, 1, 2].map(() =>
  `<div style="background:#fff;border:1px solid #e5e8ec;border-radius:6px;height:120px;padding:24px 20px">${garis(120)}${garis(200, 18)}${garis(150)}</div>`).join("")}</div>
<div style="position:absolute;left:280px;right:24px;top:228px;height:400px;background:#fff;border:1px solid #e5e8ec;border-radius:6px;padding:36px 24px">${[520, 380, 600, 300, 460, 340].map((w) => garis(w).replace("margin-bottom:22px", "margin-bottom:42px")).join("")}</div>`;

// Landing Pages, belum ada halaman (Kreator hanya melihat halaman buatannya sendiri).
const lpCss = `.alat{position:absolute;left:256px;right:0;top:60px;height:60px;background:#fff;box-shadow:0 2px 0 rgba(16,24,40,.07),0 4px 0 rgba(16,24,40,.04),0 6px 0 rgba(16,24,40,.02)}
.buat{position:absolute;left:24px;top:14px;height:32px;padding:0 12px;border-radius:6px;background:#4497ca;color:#fff;font-size:14px;font-weight:500;display:flex;align-items:center}
.cari2{position:absolute;right:64px;top:21px;display:flex;align-items:center;gap:6px;font-size:12px;color:#a6adb7}
.saring{position:absolute;right:24px;top:14px;width:32px;height:32px;border:1px solid ${SV.field};border-radius:6px;background:#f6f9fc;display:grid;place-items:center}
.kartu{position:absolute;left:280px;right:24px;top:144px;bottom:24px;background:#fff;border:1px solid #e8ebef;border-radius:6px;display:grid;grid-template-columns:241px 1fr}
.fold{border-right:1px solid #e8ebef;padding:16px}.fold h3{margin:0;font-size:14px;font-weight:700;color:${SV.navy}}.fold p{margin:6px 0 14px;font-size:12px;line-height:16px;color:${SV.mute}}
.f{height:36px;border-radius:6px;display:flex;align-items:center;gap:9px;padding:0 10px;font-size:14px;color:#676569;margin-bottom:2px}.f.on{background:#e8f6fb;color:${SV.sky};font-weight:500}.f span{margin-left:auto;font-size:12px;font-weight:500;color:${SV.mute}}.f.on span{color:${SV.sky}}
.baru{margin-top:8px;height:41px;border:1px solid ${SV.sky};border-radius:6px;display:flex;align-items:center;justify-content:center;gap:6px;color:${SV.sky};font-size:14px;font-weight:500}
.daf h3{margin:0;padding:16px 15px 14px;font-size:14px;font-weight:700;color:${SV.navy};display:flex;align-items:center;gap:8px}.daf h3 span{background:#f6f9fc;border-radius:6px;font-size:12px;font-weight:500;color:${SV.mute};padding:1px 6px}
.kepala{display:grid;grid-template-columns:48px 215px 117px 95px 100px 110px 1fr;align-items:center;height:38px;background:${SV.page};padding-left:15px;font-size:12px;font-weight:500;color:${SV.mute}}
.cek{width:14.5px;height:14.5px;border:1.5px solid ${SV.text};border-radius:2px;background:#fff}
.kosong{text-align:center;padding-top:76px}.kosong b{display:block;margin-top:16px;font-size:16px;font-weight:600;color:${SV.navy}}.kosong p{margin:8px auto 0;width:320px;font-size:13px;line-height:20px;color:${SV.text}}
.kosong .buat{position:static;display:inline-flex;margin-top:22px;height:34px}
.menu{position:absolute;left:280px;top:73px;width:203px;background:#fff;border:1px solid ${SV.line};border-radius:6px;box-shadow:0 4px 12px rgba(16,24,40,.12);overflow:hidden;z-index:3}
.menu div{height:53px;display:flex;align-items:center;gap:10px;padding-left:16px;font-size:14px;font-weight:500;color:${SV.text};border-top:1px solid #e8ebef}.menu div:first-child{height:52px;border-top:0;background:#f7f9fc;color:${SV.blue}}
.menu i{font-style:normal;font-size:10px;font-weight:500;color:${SV.blue};background:#eef8fb;border-radius:7.5px;padding:1px 7px}`;
const lpIsi = (menu) => `<div class="alat"><div class="buat" id="buat">+ Create Landing Page</div><div class="cari2">${ik(L.Search, 18, SV.text)}Cari landing page...</div><div class="saring">${ik(L.Funnel, 16, "#414042")}</div></div>
<div class="kartu"><div class="fold"><h3>Folders</h3><p>Kelompokkan landing page per<br>campaign, produk, atau klien.</p>
${[["LayoutGrid", "All Landing Pages"], ["FileText", "Ungrouped"], ["Folder", "Page"], ["Folder", "Undangan"]].map(([i, t], k) => `<div class="f${k ? "" : " on"}">${ik(L[i], 18, k ? "#676569" : SV.sky)}${t}<span>0</span></div>`).join("")}
<div class="baru">${ik(L.Plus, 16, SV.sky)}New Folder</div></div>
<div class="daf"><h3>All Landing Pages <span>0</span></h3><div class="kepala"><span class="cek"></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Tags</span></div>
<div class="kosong" id="kosong">${ik(L.FileText, 40, "#b8c0ca", 1.5).replace("<svg", '<svg style="margin:0 auto"')}<b>No Landing Pages Yet</b><p>Buat landing page pertama Anda. Setelah itu, Anda bisa mengelompokkannya ke dalam folder.</p>
<div class="buat">+ Create Landing Page</div></div></div></div>
${menu ? `<div class="menu"><div id="m-sales">Sales Page</div><div id="m-html">HTML Sales Page <i>New</i></div><div>Blank Page</div><div>Import Sesama Scalev</div></div>` : ""}`;

// ---- Editor Landing Page Studio (1280 x 715): bilah atas 44, baris tab dan alat 48, sidebar 400, pratinjau ----
// o: { tab: "Code" | "Settings", slug, simpan (sudah tersimpan: baris "Saat ini") }.
export const PAGE = "Undangan Rani & Dimas", SLUG = "rani-dimas", ID = "365671";
const SVE = { top: "#4497ca", line: "#dcdfe4", preview: "#f3f5f9", tab: "#5b6675", tabOn: "#0f161e", ok: "#15c15d", primary: "#0899cf", strong: "#223548" };
const editorCss = `body{background:${SVE.preview}}
.atas{position:absolute;left:0;top:0;right:0;height:44px;background:${SVE.top};color:#fff;font-size:12px}
.atas .x{position:absolute;left:17px;top:13px}.atas .logo{position:absolute;left:49px;top:10px;width:24px;height:24px;border-radius:50%;background:#fff;display:grid;place-items:center}
.atas .jalur{position:absolute;left:83px;top:0;line-height:44px;display:flex;gap:8px}.atas .jalur span{opacity:.9}
.atas .saya{position:absolute;right:16px;top:10px;display:flex;align-items:center;gap:10px;font-size:12px}.atas .saya b{width:24px;height:24px;border-radius:50%;background:#fff;color:${SVE.top};display:grid;place-items:center;font-size:9px;font-weight:600}
#studio-editor-sidebar{position:absolute;left:0;top:44px;width:400px;bottom:0;background:#fff;border-right:1px solid ${SVE.line};display:flex;flex-direction:column}
ul.sclv-tab-strip{position:relative;display:flex;margin:0;padding:0 8px;list-style:none;height:48px;border-bottom:1px solid ${SVE.line};flex:none}
ul.sclv-tab-strip li{display:flex;height:100%}
ul.sclv-tab-strip button{position:relative;display:flex;align-items:center;height:100%;padding:0 8px 4px;border:0;background:none;font:500 12px/18px Roboto,sans-serif;color:${SVE.tab};cursor:pointer}
ul.sclv-tab-strip button.on{font-weight:700;color:${SVE.tabOn}}
ul.sclv-tab-strip>span{position:absolute;bottom:0;width:28px;height:5px;border-radius:4px 4px 0 0;background:linear-gradient(125.35deg,#09afed 48.15%,#66d1f9 101.2%)}
.region{position:relative;flex:1;overflow:hidden}
.alatbar{position:absolute;left:401px;right:0;top:44px;height:48px;background:#fff;border-bottom:1px solid ${SVE.line}}
.alatbar .ik{position:absolute;top:14px}.edit{position:absolute;left:92px;top:8.5px;height:30px;padding:0 8px;border:1px solid ${SVE.ok};border-radius:4px;background:#e8f9ef;color:#166534;font-size:14px;display:flex;align-items:center}
.alat2{position:absolute;left:377.5px;top:6.5px;height:33px;padding:0 6px;border:1px solid ${SVE.line};border-radius:4px;background:#f6f9fc;display:flex;align-items:center;gap:8px}
.alat2 span{width:24px;height:24px;border-radius:3px;display:grid;place-items:center}.alat2 span.on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.cari3{position:absolute;left:509px;top:9.5px;width:35px;height:27px;border:2px solid ${SVE.line};border-radius:4px;display:grid;place-items:center}
.simpan{position:absolute;right:165px;top:6px;width:82px;height:34px;border:2px solid #e8ebef;border-radius:4px;background:#fff;display:flex;align-items:center;justify-content:center;gap:6px;font-size:13px;font-weight:500;color:${SVE.strong}}
.terbit{position:absolute;right:6px;top:6px;width:151px;height:34px;border-radius:4px;background:${SVE.primary};display:flex;align-items:center;justify-content:center;gap:7px;font-size:13px;font-weight:500;color:#fff}
.pv{position:absolute;left:401px;right:0;top:92px;bottom:0;display:flex;justify-content:center;padding:14px 0 16px}
.pv iframe,.pv .layar{width:390px;height:100%;border:0;background:#fff;box-shadow:0 0 0 1px rgba(16,24,40,.06)}
.pv[data-device=desktop] iframe{width:calc(100% - 32px)}.pv[data-device=tablet] iframe{width:768px}
.kode{position:absolute;inset:0;background:#fff;font:13px/20px "Roboto Mono",monospace;color:#223548;padding-top:10px}
.kode div{display:flex;white-space:pre}.kode i{width:44px;padding-right:14px;text-align:right;color:#9aa5b1;font-style:normal;flex:none}
.acc{margin:0 17px 16px;border:2px solid #e8ebef;border-radius:8px;overflow:hidden}.acc .k{height:56px;background:#f3f5f7;display:flex;align-items:center;gap:10px;padding:0 12px}
.acc.buka .k{height:58px;background:#eef2f6;border-bottom:1px solid #e8ebef}
.acc .g{width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#12ade0,#087eac);display:grid;place-items:center}
.acc .k b{flex:1;font-size:12px;font-weight:700;color:#344157;letter-spacing:.96px}
.acc .isi{padding:12px 14px 16px}.acc label{display:block;font-size:12px;font-weight:500;color:#5b6675;margin:10px 0 10px}.acc label i{color:#f14756;font-style:normal}
.fld{height:42px;border:2px solid #dbdfe5;border-radius:4px;background:#f6f9fc;font:14px Roboto;color:#0f161e;padding:0 12px;width:100%;outline:none;display:flex;align-items:center}
.fld.ph{color:#8d97a3;justify-content:space-between}input.fld:focus{border-color:${SVE.primary};background:#fff;caret-color:transparent}
.kini{margin-top:6px;font-size:12px;font-weight:500;color:${SVE.strong}}.kini a{color:${SVE.primary};text-decoration:none}`;
const KODE = ['<!DOCTYPE html>', '<html lang="id">', '<head>', '  <meta charset="UTF-8">', '  <meta name="viewport" content="width=device-width, initial-scale=1.0">', '  <title></title>', '</head>', '<body>', '', '</body>', '</html>'];
const ACC = [["Globe", "DOMAIN / URL"], ["Search", "SEO &amp; PAGE IDENTITY"], ["ChartColumn", "ANALYTICS SETTINGS"], ["Users", "PAGE MANAGEMENT"], ["CodeXml", "ADVANCED SETTINGS"]];
const accK = ([i, t], buka) => `<div class="k"><span class="g">${ik(L[i], 16, "#fff")}</span><b>${t}</b>${ik(buka ? L.ChevronUp : L.ChevronDown, 16, "#7c899b")}</div>`;
const settings = (o) => `<div style="position:absolute;inset:0;padding-top:16px;overflow:hidden">
<div class="acc buka" id="domain">${accK(ACC[0], true)}<div class="isi"><label>Nama Halaman <i>*</i></label><div class="fld" id="nama">${PAGE.replace("&", "&amp;")}</div>
<label>Slug URL <i>*</i></label><input class="fld" id="slug" value="${o.slug ?? ""}" spellcheck="false" autocomplete="off">
${o.simpan ? `<div class="kini">Saat ini: <a id="kini">https://nikahin.id/${SLUG}</a></div>` : ""}
<label>Limit to Domains</label><div class="fld ph">Select Custom Domain${ik(L.ChevronDown, 14, "#8d97a3")}</div></div></div>
${ACC.slice(1).map((a) => `<div class="acc">${accK(a)}</div>`).join("")}</div>`;
const kode = `<div class="kode">${KODE.map((l, i) => `<div><i>${i + 1}</i>${l.replace(/</g, "&lt;")}</div>`).join("")}</div>`;
const TABS = ["Code", "Media", "Security", "Settings"];

export function editor(o = {}) {
  const tab = o.tab ?? "Code";
  const body = `<div class="atas"><span class="x">${ik(L.X, 18, "#fff", 2.5)}</span><span class="logo"><img src="${SCALEV_IKON}" width="18" height="18"></span>
<div class="jalur"><span>Landing Page Studio</span>•<span id="jalur">${PAGE.replace("&", "&amp;")}</span></div><div class="saya">RINA WO<b>RW</b></div></div>
<div id="studio-editor-sidebar"><ul class="sclv-tab-strip">${TABS.map((t) => `<li><button type="button" class="${t === tab ? "on" : ""}" id="tab-${t}">${t}</button></li>`).join("")}<span id="garis"></span></ul>
<div class="region">${tab === "Settings" ? settings(o) : kode}</div></div>
<div class="alatbar"><span class="ik" style="left:18px">${ik(L.PanelLeft, 20, SVE.tab)}</span><span class="ik" style="left:51px">${ik(L.Layers, 20, SVE.tab)}</span>
<div class="edit">Only you are editing this page</div><div class="alat2" id="perangkat">${[L.Monitor, L.Laptop, L.Tablet, L.Smartphone].map((I, k) => `<span class="${k === 3 ? "on" : ""}">${ik(I, 14, SVE.tab)}</span>`).join("")}</div>
<div class="cari3">${ik(L.Search, 16, SVE.tab)}</div><div class="simpan" id="simpan">Simpan${ik(L.FileText, 15, SVE.strong)}</div><div class="terbit" id="terbit">Simpan &amp; Terbitkan${ik(L.Rocket, 15, "#fff")}</div></div>
<div class="pv" id="pvwrap" data-device="mobile"><iframe id="pv" title="HTML Mode preview"></iframe></div>
<script>(() => { const on = document.querySelector("ul.sclv-tab-strip button.on"), g = document.getElementById("garis");
  g.style.left = (on.offsetLeft + on.offsetWidth / 2 - 14) + "px"; })();</script>
${NIKAHKIT(o)}`;
  return halaman(editorCss, body);
}

// NikahKit asli di editor: host tiruan (tools/demo-nikahkit.js) dan peniru nk-bridge: setiap ext(op) dijawab dari
// window.__nk (diatur rekam-layar.mjs). openLogin memberi pin.html dari nikahkit/dist (disajikan di /nk/); pin.js bertanya
// lewat chrome.runtime tiruan yang dipasang rekam-layar di bingkai itu dan diteruskan ke __pinAsk di sini.
const NIKAHKIT = (o) => `<script>window.__NK_TEST__ = true;</script><script src="/nk/nk-main.js"></script>
<script>
(() => {
const PAGE_ID = ${JSON.stringify(o.simpan || o.nk ? ID : "")}, SLUG = ${JSON.stringify(o.simpan || o.nk ? SLUG : "")};
let doc = "<!DOCTYPE html><html lang=\\"id\\"><head><meta charset=\\"UTF-8\\"><title></title></head><body></body></html>", subs = [], past = [], future = [], devSubs = [];
const CANVAS = '<script>window.__NK_CANVAS_EDITOR__ = parent.location.origin<\\/script><script src="/nk/nk-canvas.js"><\\/script>';
const pv = document.getElementById("pv"); let t = 0;
function show() { clearTimeout(t); t = setTimeout(() => { pv.srcdoc = doc.replace("</body>", CANVAS + "</body>"); }, 50); }
function fire(origin) { subs.forEach((f) => f(origin)); }
const host = {
  getDocument: () => doc,
  applyEdits(edits, origin) { past.push(doc); future.length = 0; edits.forEach((e) => { doc = doc.slice(0, e.from) + e.insert + doc.slice(e.to); }); show(); fire(origin); },
  undo() {}, redo() {}, history: () => ({ undo: past.length, redo: future.length }),
  getDevice: () => document.getElementById("pvwrap").dataset.device,
  setDevice(d) { document.getElementById("pvwrap").dataset.device = d; devSubs.forEach((f) => f(d)); },
  onDeviceChange(f) { devSubs.push(f); return () => {}; },
  getPageInfo: () => ({ id: PAGE_ID, slug: SLUG, publicUrl: SLUG ? "https://nikahin.id/" + SLUG : "", isNew: !PAGE_ID }),
  // id = NIKAHIN_BUSINESS (marketing.js): hak Kreator hanya berlaku di bisnis Nikahin, di bisnis lain panel ditutup.
  getBusiness: () => ({ name: "Nikahin", phone: "", member: true, id: "C7EGW2K4UYDHVSIU" }),
  isDirty: () => false, scrollPreviewAfterRender() {}, revealSource() {},
  onDocumentChange(f) { subs.push(f); return () => {}; }, ensureCsp: () => "added",
  listMedia: () => [], hasMoreMedia: () => false, loadMedia: () => Promise.resolve(), onMediaChange: () => () => {}, uploadMedia: () => Promise.reject(new Error("tiruan")),
  locateTabStrip: () => document.querySelector("#studio-editor-sidebar ul.sclv-tab-strip"),
  locatePanelRegion: () => document.querySelector(".region"), locateSidebar: () => document.getElementById("studio-editor-sidebar"), locateSocialPreview: () => null
};
show();
// Jawaban ekstensi (bentuk = ext/nk-bg.js PAGE_OPS); null = ditahan sampai rekam-layar melepasnya.
window.__nk = { ent: { signedIn: false, features: [], wedding: null }, user: null, billing: { license: { plan: "kreator", tier: "pro", status: "active", periodEnd: null }, pending: [] } };
let templates = null;
const OPS = {
  getEntitlements: () => window.__nk.ent,
  openLogin: () => ({ url: location.origin + "/nk/pin.html" }),
  listTemplates: async () => ({ templates: templates || (templates = await (await fetch("/templates.json")).json()) }),
  getUpdate: () => ({ current: "0.8.38", latest: null, available: false, store: true }),
  getBrand: () => null, listOrders: () => ({ orders: [] }), listSales: () => ({ sales: [] })
};
window.addEventListener("message", (e) => {
  const m = e.data;
  if (e.source !== window || !m || m.nk !== "nk-ext") return;
  const f = OPS[m.op];
  Promise.resolve(f ? f(m.data) : null).then((data) => window.postMessage({ nk: "nk-ext-reply", id: m.id, ok: !!f, status: f ? 200 : 0, data: data || {} }, location.origin));
});
// pin.html (bentuk = ext/nk-bg.js PIN_PAGE_OPS). login ditahan sampai __lepasLogin(); sesudah masuk, nk-bridge memberi tahu panel ("auth").
let lepas;
window.__lepasLogin = () => { window.__nk.user = { email: "rina.wo@example.com" }; lepas({ ok: true, data: window.__nk.user }); };
window.__pinAsk = ({ op }) => op === "login" ? new Promise((r) => { lepas = (v) => { r(v); window.postMessage({ nk: "nk-ext-event", op: "auth" }, location.origin); }; })
  : Promise.resolve(op === "status" ? { ok: true, data: window.__nk.user } : op === "scalev" ? { ok: true, data: { businesses: [] } } : op === "billing" ? { ok: true, data: window.__nk.billing } : { ok: false, data: { error: "failed" } });
window.__app = window.__NK__.mount(host, window.__NK__.E);
})();
</script>`;

// Jendela Google terpisah (chrome.identity membuka jendela sendiri): bilah alamat jendela munculan dan Pilih akun, 460 x 560.
// Tata letak umum Google 2024-2026 (seperti replika minta-kursi), bukan diukur; nama aplikasi di "untuk melanjutkan ke" belum
// dipastikan.
export const POPUP = { w: 460, h: 560 };
const G_LOGO = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
export const GOOGLE_POPUP = `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500&family=Roboto:wght@400;500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:${POPUP.w}px;height:${POPUP.h}px;overflow:hidden;background:#fff;font-family:"Google Sans Flex","Google Sans",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;color:#1f1f1f}
svg{display:block;flex:none}.bar{height:40px;background:#dfe3eb;display:flex;align-items:center;gap:8px;padding:0 10px}.bar i{width:12px;height:12px;border-radius:50%;flex:none}
.url{flex:1;height:26px;border-radius:13px;background:#fff;display:flex;align-items:center;gap:7px;padding:0 12px;font:12px Roboto,Arial,sans-serif;color:#1f1f1f}
.isi{padding:30px 32px}.atas{display:flex;align-items:center;gap:10px;font-size:14px}h1{margin:34px 0 10px;font-size:30px;font-weight:400}.sub{font-size:16px}.sub a{color:#0b57d0;font-weight:500}
.akun{display:flex;align-items:center;gap:14px;padding:14px 8px;border-bottom:1px solid #e3e3e3}.daftar{margin-top:34px;border-top:1px solid #e3e3e3}
.av{width:32px;height:32px;border-radius:50%;background:#7cacf8;color:#fff;display:grid;place-items:center;font:600 14px Roboto}.n{font-size:14px;font-weight:500}.e{font-size:12px;color:#5e5e5e;margin-top:2px}
.kaki{position:absolute;left:32px;right:32px;bottom:22px;display:flex;justify-content:space-between;font-size:12px;color:#444746}.kaki span{margin-left:22px}</style></head>
<body><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><div class="url">${ik(L.Lock, 12, "#474747")}accounts.google.com</div></div>
<div class="isi"><div class="atas">${G_LOGO(20)}Login dengan Google</div><h1>Pilih akun</h1><div class="sub">untuk melanjutkan ke <a>NikahKit</a></div>
<div class="daftar"><div class="akun" id="akun"><div class="av">R</div><div><div class="n">Rina WO</div><div class="e" id="email">rina.wo@example.com</div></div></div>
<div class="akun">${ik(L.CircleUserRound, 32, "#444746", 1.5)}<div class="n">Gunakan akun lain</div></div></div></div>
<div class="kaki"><div>Indonesia ▾</div><div><span>Bantuan</span><span>Privasi</span><span>Persyaratan</span></div></div></body></html>`;

export const REPLIKA = {
  "sv-home": halaman(dasborCss, dasbor("Home", "Halo, Rina", homeIsi)),
  "sv-lp": halaman(dasborCss + lpCss, dasbor("Landing Pages", "Landing Pages", lpIsi(false))),
  "sv-lp-menu": halaman(dasborCss + lpCss, dasbor("Landing Pages", "Landing Pages", lpIsi(true))),
};
export const KOTAK_REPLIKA = {
  "sv-home": { landing: "#m-1", menu: ".sb", biz: ".biz" },
  "sv-lp": { landing: "#m-1", buat: "#buat", kosong: "#kosong", kosongJudul: "isi:#kosong b", kosongTeks: "isi:#kosong p", daftar: ".daf" },
  "sv-lp-menu": { html: "#m-html", menu: ".menu" },
};
