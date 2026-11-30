// Halaman tangkapan untuk video member "NikahKit: Simpan & Terbitkan, lalu cek di HP" (rekam-layar.mjs), isi jendela Chrome
// 1280 x 715. Yang asli di dalamnya: panel NikahKit (nikahkit/dist/nk-main.js, mode uji __NK_TEST__ seperti
// tools/demo-nikahkit.js) dan undangan demo Rani & Dimas. Replika dengan data contoh: bingkai editor Scalev (ukuran
// panduan/anim/ui/kit.mjs scalevEditor pada 1280 x 715) di bisnis member sendiri (Tokomu) dan WhatsApp Web (tata letak
// umum, warna panduan/anim/ui/whatsapp.mjs, bukan diukur).
// ponytail: disalin dari kreator-terbitkan/replika.mjs; satukan di ui/ saat seri NikahKit selesai dibuat ulang.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const KEPALA = `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono&display=swap" rel="stylesheet">`;
const DASAR = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}svg{display:block;flex:none}`;

// ---- Data contoh: halaman undangan di bisnis Scalev member sendiri (tokomu.myscalev.com) ----
export const W = "4877", LINK = "https://tokomu.myscalev.com/rani-dimas";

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
// dirty (Perubahan belum disimpan di Scalev). Jawaban ekstensi (nk-bridge -> nk-bg) dengan data contoh member: pemilik
// bisnis Tokomu (bukan anggota tim), berlangganan aktif, undangan milik akunnya, Dashboard pasangan belum dipasang.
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
  getBusiness: () => ({ id: "TOKOMU0000000001", member: false, name: "Tokomu" }),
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
  if (op === "getEntitlements") return { signedIn: true, features: ["design"], license: "active", plan: null, daysLeft: null, kreator: null,
    wedding: { slug: "rani-dimas", assigned: true, owned: true } };
  // Katalog dan desain template dari nikahkit/build/templates.json (rekam-layar.mjs /tpl), seperti worker /reseller/template(s).
  if (op === "listTemplates") return { templates: await (await fetch("/tpl/daftar")).json() };
  if (op === "getTemplate") return await (await fetch("/tpl/" + encodeURIComponent(d.id))).json();
  if (op === "getBrand") return null;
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
  doc = c.doc;
  show();
  window.__app = window.__NK__.mount(host, window.__NK__.E);
  return true;
};
window.atur = (c) => { Object.assign(cfg, c); return true; };
window.proses = (on) => { document.getElementById("terbitkan").classList.toggle("proses", on); return true; };
</script></body></html>`;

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
