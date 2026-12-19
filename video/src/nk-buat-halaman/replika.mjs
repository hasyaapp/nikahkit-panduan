// Replika HTML untuk empat video NikahKit member (Hubungkan bisnis Scalev, Buat halaman, Simpan & Terbitkan, Atur slug),
// isi jendela Chrome 1280 x 715, data contoh (Rina WO, bisnis Scalev sendiri "Rina WO" @rinawo, tokomu.myscalev.com,
// Undangan Rani & Dimas). Disalin dari kreator-buat-halaman/replika.mjs (dasbor, editor Landing Page Studio dengan tab
// Settings, host NikahKit tiruan) dan kreator-minta-kursi/replika.mjs (Login Scalev, diukur 30 Nov); bedanya: dasbor bisnis
// milik sendiri (menu pemilik dari panduan/anim/ui/kit.mjs SV_MENU, ukuran 8 Nov), daftar Landing Pages berisi halaman
// contoh, editor bisa memuat undangan (preview srcdoc = pratinjau editor, NikahKit.preview aktif), status simpan
// (isDirty) dan proses Simpan & Terbitkan diatur rekam-layar.mjs, dan jendela Scalev terpisah untuk Hubungkan bisnis.
// Layar izin Scalev (app.scalev.com/oauth/authorize) tidak bisa diamati tanpa masuk akun pemilik: label dan tata letaknya
// belum dipastikan (gaya kartu Login Scalev). Panel NikahKit dan jendela NikahKit (pin.html) = NikahKit asli
// (nikahkit/dist), jawaban ekstensi ditiru di halaman ini (bentuk = ext/nk-bg.js PAGE_OPS dan PIN_PAGE_OPS).
// ponytail: dasbor, editor, dan host disalin dari kreator-buat-halaman; satukan di ui/ bila seri lain memakainya.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const SCALEV_IKON = "https://cdn.scalev.com/assets/images/icon.png";
const halaman = (css, body, o = {}) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:${o.w ?? 1280}px;height:${o.h ?? 715}px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;

// ---- Data contoh ----
export const PAGE = "Undangan Rani & Dimas", SLUG = "rani-dimas", SLUG_LAMA = "undangan-baru", ID = "365671";
export const DOMAIN = "tokomu.myscalev.com", EMAIL = "rina.wo@example.com";
export const BISNIS = [{ name: "Rina WO", username: "rinawo" }];
const amp = (s) => s.replace(/&/g, "&amp;");

// ---- Dasbor Scalev bisnis milik sendiri (pemilik): sidebar 256, bilah atas 60 ----
const SV = { line: "#e6e6e6", text: "#5b6675", ink: "#1a1a1a", on: "#008ecb", onBg: "#f0faff", grey: "#656565", dark: "#3d3d3d", page: "#f3f5f9", blue: "#048bc5",
  field: "#dbdfe5", mute: "#8d8b8f", sky: "#0899cf", navy: "#223548" };
// [label, ikon Lucide, anak folder (true = folder tertutup)]; = kit.mjs SV_MENU.
const MENU = [["Home", "House", ["Home", "Insights", "Web Analytics"]], ["E-Payment", "Banknote"], ["Products", "Package", true], ["Landing Pages", "FileText"],
  ["Buku Tamu", "BookOpen"], ["Checkout Flows", "Route"], ["Orders", "Receipt", true], ["Subscriptions", "RefreshCcw"], ["Ads & WhatsApp", "Megaphone", true], ["Stores", "Store"],
  ["Customers", "Users"], ["Developers", "CodeXml"], ["Mailev", "mailev"], ["Waylev", "waylev"]];
const BAWAH = [["Tutorials", "Video", 131], ["Billing", "ShoppingBag", 94], ["Settings", "Settings", 57]];
const merek = (bg, isi) => `<span style="width:16px;height:16px;border-radius:50%;background:${bg};display:grid;place-items:center">${isi}</span>`;
const GLYPH = { mailev: merek("#f7d949", `<span style="width:6px;height:2px;background:#f0761d;transform:rotate(-40deg)"></span>`),
  waylev: merek("#5db96c", `<span style="width:5px;height:5px;border-radius:50%;background:#1d5a2a"></span>`) };
const dasborCss = `body{background:${SV.page};color:${SV.ink}}
.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid ${SV.line}}
.biz{position:absolute;left:0;top:0;width:255px;height:60px;border-bottom:1px solid ${SV.line}}
.biz .a{position:absolute;left:16px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SV.dark};color:#fff;display:grid;place-items:center;font-size:14px;font-weight:600}
.biz b{position:absolute;left:62px;top:12px;font-size:14px;font-weight:600;color:${SV.dark}}.biz small{position:absolute;left:62px;top:31px;font-size:12px;color:${SV.grey};display:flex;align-items:center;gap:4px}
.biz small i{font-style:normal;font-weight:500;color:#464646}.biz .ud{position:absolute;left:221px;top:19.5px}
.cari{position:absolute;left:12.5px;top:72.5px;width:230px;height:39px;border:1px solid ${SV.line};border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:9px;padding:0 12px;font-size:13px;color:#989898}
.daftar-menu{position:absolute;left:0;top:118px;width:256px;height:458px;overflow:hidden}
.m{position:absolute;left:8px;width:239px;height:37px;border-radius:6px;display:flex;align-items:center;gap:12px;padding-left:10px;font-size:14px;color:${SV.text}}.m.on{background:${SV.onBg};color:${SV.on}}
.m.anak{left:36px;width:211px}.m.buka{color:${SV.ink}}.m .kn{position:absolute;right:10px}
.garis-anak{position:absolute;left:26.5px;width:1px;background:${SV.line}}
.tb{position:absolute;left:256px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid ${SV.line}}
.tb h1{position:absolute;left:24px;top:0;margin:0;line-height:60px;font-size:19px;font-weight:700;color:${SV.ink}}
.ref{position:absolute;left:647px;top:12px;width:146px;height:35px;border:1px solid ${SV.field};border-radius:6px;background:${SV.onBg};color:${SV.blue};font-size:13px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:6px}
.mata{position:absolute;left:804px;top:12px;width:35px;height:35px;border:1px solid ${SV.line};border-radius:6px;display:grid;place-items:center}
.sek{position:absolute;top:18px;width:1px;height:22px;background:${SV.line}}
.lng{position:absolute;left:878px;top:18px}.lng i{position:absolute;left:14px;top:-11px;background:#df0e03;color:#fff;font:700 10px Roboto;font-style:normal;border-radius:9px;width:19.5px;height:18px;display:grid;place-items:center}
.av{position:absolute;left:932px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SV.onBg};color:${SV.blue};display:grid;place-items:center;font-size:12px;font-weight:700}
.chev{position:absolute;left:977px;top:21px}`;
function dasbor(aktif, judul, isi) {
  let y = 126, baris = "";
  const ikon = (i, warna) => GLYPH[i] || ik(L[i], 16, warna, 1.8);
  for (const [t, i, anak] of MENU) {
    const buka = Array.isArray(anak) && anak.includes(aktif), on = t === aktif && !buka, warna = on ? SV.on : buka ? SV.ink : SV.text;
    const kanan = anak ? `<span class="kn">${ik(buka ? L.ChevronUp : L.ChevronDown, 18, SV.text, 1.6)}</span>` : GLYPH[i] ? `<span class="kn">${ik(L.ExternalLink, 13, SV.text)}</span>` : "";
    baris += `<div class="m${on ? " on" : ""}${buka ? " buka" : ""}" id="m-${t.replace(/\W+/g, "-").toLowerCase()}" style="top:${y - 118}px">${ikon(i, warna)}${amp(t)}${kanan}</div>`;
    y += 37;
    if (buka) {
      baris += `<span class="garis-anak" style="top:${y + 2 - 118}px;height:${anak.length * 37}px"></span>` + anak.map((c, k) =>
        `<div class="m anak${c === aktif ? " on" : ""}" style="top:${y + 2 + k * 37 - 118}px">${c}</div>`).join("");
      y += 6 + anak.length * 37;
    }
  }
  const bawah = BAWAH.map(([t, i, up]) => `<div class="m" style="top:${715 - up}px">${ik(L[i], 16, SV.text, 1.8)}${t}</div>`).join("");
  return `<div class="sb"><div class="biz" id="biz"><div class="a">R</div><b>Rina WO</b><small>Powered by ${merek("#2d8ceb", ik(L.Check, 9, "#fff", 3))}<i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, SV.grey, 1.6)}</span></div><div class="cari">${ik(L.Search, 16, "#989898")}Search menu...</div><div class="daftar-menu">${baris}</div>${bawah}</div>
<div class="tb"><h1>${judul}</h1><div class="ref">${ik(L.Link, 15, SV.blue)}Referral Program</div><div class="mata">${ik(L.Eye, 18, SV.text)}</div><span class="sek" style="left:820px"></span>
<div class="lng">${ik(L.Bell, 22, SV.dark)}<i>3</i></div><span class="sek" style="left:917px"></span><div class="av">R</div><span class="chev">${ik(L.ChevronDown, 18, SV.text, 1.6)}</span></div>${isi}`;
}
const garis = (w, h = 10) => `<div style="width:${w}px;height:${h}px;border-radius:${h / 2}px;background:#e9edf2;margin-bottom:22px"></div>`;
const homeIsi = `<div style="position:absolute;left:280px;right:24px;top:84px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[0, 1, 2].map(() =>
  `<div style="background:#fff;border:1px solid #e5e8ec;border-radius:6px;height:120px;padding:24px 20px">${garis(120)}${garis(200, 18)}${garis(150)}</div>`).join("")}</div>
<div style="position:absolute;left:280px;right:24px;top:228px;height:400px;background:#fff;border:1px solid #e5e8ec;border-radius:6px;padding:36px 24px">${[520, 380, 600, 300, 460, 340].map((w) => garis(w).replace("margin-bottom:22px", "margin-bottom:42px")).join("")}</div>`;

// Landing Pages bisnis sendiri: halaman contoh yang sudah ada (kolom seperti kit.mjs lpRow, status di kolom terakhir).
const LP_BARIS = [["Undangan Sari & Bima", "/sari-bima", true], ["Undangan Ayu & Fajar", "/ayu-fajar", true], ["Katalog Rina WO", "/katalog", false]];
const lpCss = `.alat{position:absolute;left:256px;right:0;top:60px;height:60px;background:#fff;box-shadow:0 2px 0 rgba(16,24,40,.07),0 4px 0 rgba(16,24,40,.04),0 6px 0 rgba(16,24,40,.02)}
.buat{position:absolute;left:24px;top:14px;height:32px;padding:0 12px;border-radius:6px;background:#4497ca;color:#fff;font-size:14px;font-weight:500;display:flex;align-items:center}
.cari2{position:absolute;right:64px;top:21px;display:flex;align-items:center;gap:6px;font-size:12px;color:#a6adb7}
.saring{position:absolute;right:24px;top:14px;width:32px;height:32px;border:1px solid ${SV.field};border-radius:6px;background:#f6f9fc;display:grid;place-items:center}
.kartu{position:absolute;left:280px;right:24px;top:144px;bottom:24px;background:#fff;border:1px solid #e8ebef;border-radius:6px;display:grid;grid-template-columns:241px 1fr}
.fold{border-right:1px solid #e8ebef;padding:16px}.fold h3{margin:0;font-size:14px;font-weight:700;color:${SV.navy}}.fold p{margin:6px 0 14px;font-size:12px;line-height:16px;color:${SV.mute}}
.f{height:36px;border-radius:6px;display:flex;align-items:center;gap:9px;padding:0 10px;font-size:14px;color:#676569;margin-bottom:2px}.f.on{background:#e8f6fb;color:${SV.sky};font-weight:500}.f span{margin-left:auto;font-size:12px;font-weight:500;color:${SV.mute}}.f.on span{color:${SV.sky}}
.baru{margin-top:8px;height:41px;border:1px solid ${SV.sky};border-radius:6px;display:flex;align-items:center;justify-content:center;gap:6px;color:${SV.sky};font-size:14px;font-weight:500}
.daf h3{margin:0;padding:16px 15px 14px;font-size:14px;font-weight:700;color:${SV.navy};display:flex;align-items:center;gap:8px}.daf h3 span{background:#f6f9fc;border-radius:6px;font-size:12px;font-weight:500;color:${SV.mute};padding:1px 6px}
.kol{display:grid;grid-template-columns:40px 190px 112px 90px 100px 66px 1fr;align-items:center;padding-left:15px}
.kepala{height:38px;background:${SV.page};font-size:12px;font-weight:500;color:${SV.mute}}
.cek{width:14.5px;height:14.5px;border:1.5px solid ${SV.text};border-radius:2px;background:#fff}
.lp{height:71px;border-bottom:1px solid #e8ebef;font-size:14px}.lp .nm{font-weight:500;color:${SV.sky}}.lp .sl{color:${SV.sky}}
.chip{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 8px;border-radius:6px;background:#f7f9fc;font-size:12px;font-weight:500;color:#676569;width:max-content}
.mode{height:28px;padding:0 8px;border-radius:6px;background:#e6f4fb;color:${SV.sky};font-size:12px;font-weight:600;display:inline-grid;place-items:center;width:max-content}
.st{height:30px;padding:0 12px;border-radius:6px;font-size:12px;font-weight:500;display:inline-grid;place-items:center;width:max-content}.st.pub{background:#e6f8ee;color:#00a344}.st.draf{background:#eaeaeb;color:${SV.text}}
.menu{position:absolute;left:280px;top:73px;width:203px;background:#fff;border:1px solid ${SV.line};border-radius:6px;box-shadow:0 4px 12px rgba(16,24,40,.12);overflow:hidden;z-index:3}
.menu div{height:53px;display:flex;align-items:center;gap:10px;padding-left:16px;font-size:14px;font-weight:500;color:${SV.text};border-top:1px solid #e8ebef}.menu div:first-child{height:52px;border-top:0;background:#f7f9fc;color:${SV.blue}}
.menu i{font-style:normal;font-size:10px;font-weight:500;color:${SV.blue};background:#eef8fb;border-radius:7.5px;padding:1px 7px}`;
const lpIsi = (menu) => `<div class="alat"><div class="buat" id="buat">+ Create Landing Page</div><div class="cari2">${ik(L.Search, 18, SV.text)}Cari landing page...</div><div class="saring">${ik(L.Funnel, 16, "#414042")}</div></div>
<div class="kartu"><div class="fold"><h3>Folders</h3><p>Kelompokkan landing page per<br>campaign, produk, atau klien.</p>
${[["LayoutGrid", "All Landing Pages", LP_BARIS.length], ["FileText", "Ungrouped", LP_BARIS.length], ["Folder", "Page", 0], ["Folder", "Undangan", 0]].map(([i, t, n], k) => `<div class="f${k ? "" : " on"}">${ik(L[i], 18, k ? "#676569" : SV.sky)}${t}<span>${n}</span></div>`).join("")}
<div class="baru">${ik(L.Plus, 16, SV.sky)}New Folder</div></div>
<div class="daf" id="daftar"><h3>All Landing Pages <span>${LP_BARIS.length}</span></h3><div class="kol kepala"><span class="cek"></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Status</span></div>
${LP_BARIS.map(([n, s, pub]) => `<div class="kol lp"><span class="cek"></span><span class="nm">${amp(n)}</span><span class="chip">${ik(L.FileText, 14, "#676569")}Ungrouped</span><span class="sl">${s}</span><span class="mode">HTML Mode</span><span style="color:#676569">-</span><span class="st ${pub ? "pub" : "draf"}">${pub ? "Published" : "Draft"}</span></div>`).join("")}
</div></div>
${menu ? `<div class="menu"><div id="m-sales">Sales Page</div><div id="m-html">HTML Sales Page <i>New</i></div><div>Blank Page</div><div>Import Sesama Scalev</div></div>` : ""}`;

// ---- Editor Landing Page Studio (1280 x 715): bilah atas 44, baris tab dan alat 48, sidebar 400, pratinjau ----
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
.terbit i{display:none;width:15px;height:15px;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;border-radius:50%}
.terbit.proses{background:#6cc3e4}.terbit.proses svg{display:none}.terbit.proses i{display:block}
.pv{position:absolute;left:401px;right:0;top:92px;bottom:0;display:flex;justify-content:center;padding:14px 0 16px}
.pv iframe{width:390px;height:100%;border:0;background:#fff;box-shadow:0 0 0 1px rgba(16,24,40,.06)}
.pv[data-device=desktop] iframe{width:calc(100% - 32px)}.pv[data-device=tablet] iframe{width:768px}
.kode{position:absolute;inset:0;background:#fff;font:13px/20px "Roboto Mono",monospace;color:#223548;padding-top:10px;overflow:hidden}
.kode div{display:flex;white-space:pre}.kode i{width:44px;padding-right:14px;text-align:right;color:#9aa5b1;font-style:normal;flex:none}
.acc{margin:0 17px 16px;border:2px solid #e8ebef;border-radius:8px;overflow:hidden}.acc .k{height:56px;background:#f3f5f7;display:flex;align-items:center;gap:10px;padding:0 12px}
.acc.buka .k{height:58px;background:#eef2f6;border-bottom:1px solid #e8ebef}
.acc .g{width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#12ade0,#087eac);display:grid;place-items:center}
.acc .k b{flex:1;font-size:12px;font-weight:700;color:#344157;letter-spacing:.96px}
.acc .isi{padding:12px 14px 16px}.acc label{display:block;font-size:12px;font-weight:500;color:#5b6675;margin:10px 0 10px}.acc label i{color:#f14756;font-style:normal}
.fld{height:42px;border:2px solid #dbdfe5;border-radius:4px;background:#f6f9fc;font:14px Roboto;color:#0f161e;padding:0 12px;width:100%;outline:none;display:flex;align-items:center}
.fld.ph{color:#8d97a3;justify-content:space-between}input.fld:focus{border-color:${SVE.primary};background:#fff}
.kini{margin-top:6px;font-size:12px;font-weight:500;color:${SVE.strong}}.kini a{color:${SVE.primary};text-decoration:none}`;
const KODE = ['<!DOCTYPE html>', '<html lang="id">', '<head>', '  <meta charset="UTF-8">', '  <meta name="viewport" content="width=device-width, initial-scale=1.0">', '  <title></title>', '</head>', '<body>', '', '</body>', '</html>'];
const ACC = [["Globe", "DOMAIN / URL"], ["Search", "SEO &amp; PAGE IDENTITY"], ["ChartColumn", "ANALYTICS SETTINGS"], ["Users", "PAGE MANAGEMENT"], ["CodeXml", "ADVANCED SETTINGS"]];
const accK = ([i, t], buka) => `<div class="k"><span class="g">${ik(L[i], 16, "#fff")}</span><b>${t}</b>${ik(buka ? L.ChevronUp : L.ChevronDown, 16, "#7c899b")}</div>`;
// o.slug: isi kolom Slug URL; o.kini: slug yang berlaku (halaman sudah disimpan: baris "Saat ini").
const settings = (o) => `<div style="position:absolute;inset:0;padding-top:16px;overflow:hidden">
<div class="acc buka" id="domain">${accK(ACC[0], true)}<div class="isi"><label>Nama Halaman <i>*</i></label><div class="fld" id="nama">${amp(PAGE)}</div>
<label>Slug URL <i>*</i></label><input class="fld" id="slug" value="${o.slug ?? ""}" spellcheck="false" autocomplete="off">
${o.kini ? `<div class="kini" id="kinibaris">Saat ini: <a id="kini">https://${DOMAIN}/${o.kini}</a></div>` : ""}
<label>Limit to Domains</label><div class="fld ph">Select Custom Domain${ik(L.ChevronDown, 14, "#8d97a3")}</div></div></div>
${ACC.slice(1).map((a) => `<div class="acc">${accK(a)}</div>`).join("")}</div>`;
// Kode halaman di tab Code: kerangka kosong, atau awal kode undangan.
const kodeHtml = (doc) => `<div class="kode">${(doc ? doc.split("\n").slice(0, 34).map((l) => l.slice(0, 52)) : KODE).map((l, i) => `<div><i>${i + 1}</i>${l.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</div>`).join("")}</div>`;
const TABS = ["Code", "Media", "Security", "Settings"];

// o: { tab: "Code" | "Settings", slug, kini, doc (HTML undangan; tanpa = halaman kosong), nk: { id, slug, ent, dirty, biz } }.
export function editor(o = {}) {
  const tab = o.tab ?? "Code";
  const body = `<div class="atas"><span class="x">${ik(L.X, 18, "#fff", 2.5)}</span><span class="logo"><img src="${SCALEV_IKON}" width="18" height="18"></span>
<div class="jalur"><span>Landing Page Studio</span>•<span id="jalur">${amp(PAGE)}</span></div><div class="saya">RINA WO<b>RW</b></div></div>
<div id="studio-editor-sidebar"><ul class="sclv-tab-strip">${TABS.map((t) => `<li><button type="button" class="${t === tab ? "on" : ""}" id="tab-${t}">${t}</button></li>`).join("")}<span id="garis"></span></ul>
<div class="region">${tab === "Settings" ? settings(o) : kodeHtml(o.doc)}</div></div>
<div class="alatbar"><span class="ik" style="left:18px">${ik(L.PanelLeft, 20, SVE.tab)}</span><span class="ik" style="left:51px">${ik(L.Layers, 20, SVE.tab)}</span>
<div class="edit">Only you are editing this page</div><div class="alat2" id="perangkat">${[L.Monitor, L.Laptop, L.Tablet, L.Smartphone].map((I, k) => `<span class="${k === 3 ? "on" : ""}">${ik(I, 14, SVE.tab)}</span>`).join("")}</div>
<div class="cari3">${ik(L.Search, 16, SVE.tab)}</div><div class="simpan" id="simpan">Simpan${ik(L.FileText, 15, SVE.strong)}</div><div class="terbit" id="terbit">Simpan &amp; Terbitkan${ik(L.Rocket, 15, "#fff")}<i></i></div></div>
<div class="pv" id="pvwrap" data-device="mobile"><iframe id="pv" title="HTML Mode preview"></iframe></div>
<script>(() => { const on = document.querySelector("ul.sclv-tab-strip button.on"), g = document.getElementById("garis");
  g.style.left = (on.offsetLeft + on.offsetWidth / 2 - 14) + "px"; })();</script>
${NIKAHKIT(o)}`;
  return halaman(editorCss, body);
}

// NikahKit asli di editor: host tiruan (tools/demo-nikahkit.js) dan peniru nk-bridge: setiap ext(op) dijawab dari
// window.__nk (diatur rekam-layar.mjs lewat Runtime.evaluate). openLogin memberi pin.html dari nikahkit/dist (disajikan di
// /nk/); pin.js bertanya lewat chrome.runtime tiruan di bingkai itu, diteruskan ke __pinAsk di sini. Hubungkan bisnis
// (scalev connect) ditahan sampai __lepasScalev().
const json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const NIKAHKIT = (o) => `<script>window.__NK_TEST__ = true;</script><script src="/nk/nk-main.js"></script>
<script>
(() => {
const nk0 = ${json(o.nk || {})};
window.__nk = { id: nk0.id || "", slug: nk0.slug || "", dirty: !!nk0.dirty, ent: nk0.ent || { signedIn: true, features: ["design"], license: "active", plan: "yearly", daysLeft: 355, wedding: null },
  biz: nk0.biz || [], user: { email: ${json(EMAIL)} }, billing: { license: { plan: "yearly", tier: "pro", status: "active", periodEnd: "2027-11-20T17:00:00.000Z" }, pending: [] } };
let doc = ${json(o.doc || "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"UTF-8\"><title></title></head><body></body></html>")}, subs = [], past = [], future = [], devSubs = [];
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
  getPageInfo: () => ({ id: window.__nk.id, slug: window.__nk.slug, publicUrl: window.__nk.slug ? "https://${DOMAIN}/" + window.__nk.slug : "", isNew: !window.__nk.id }),
  getBusiness: () => ({ name: "Rina WO", phone: "", member: false, id: "rinawo" }),
  isDirty: () => window.__nk.dirty, scrollPreviewAfterRender() {}, revealSource() {}, fillPageMeta() {},
  onDocumentChange(f) { subs.push(f); return () => {}; }, ensureCsp: () => "added",
  listMedia: () => [], hasMoreMedia: () => false, loadMedia: () => Promise.resolve(), onMediaChange: () => () => {}, uploadMedia: () => Promise.reject(new Error("tiruan")),
  locateTabStrip: () => document.querySelector("#studio-editor-sidebar ul.sclv-tab-strip"),
  locatePanelRegion: () => document.querySelector(".region"), locateSidebar: () => document.getElementById("studio-editor-sidebar"), locateSocialPreview: () => null
};
show();
Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.resolve() } });
let templates = null;
const OPS = {
  getEntitlements: () => window.__nk.ent,
  openLogin: () => ({ url: location.origin + "/nk/pin.html" }),
  listTemplates: async () => ({ templates: templates || (templates = await (await fetch("/templates.json")).json()) }),
  getTemplate: async (d) => await (await fetch("/tpl/" + encodeURIComponent(d.id))).json(),
  getUpdate: () => ({ current: "1.0.0", latest: "1.0.0", available: false, store: true }),
  getBrand: () => null, listOrders: () => ({ orders: [] }), listSales: () => ({ sales: [] })
};
window.addEventListener("message", (e) => {
  const m = e.data;
  if (e.source !== window || !m || m.nk !== "nk-ext") return;
  const f = OPS[m.op];
  Promise.resolve(f ? f(m.data || {}) : null).then((data) => window.postMessage({ nk: "nk-ext-reply", id: m.id, ok: !!f, status: f ? 200 : 0, data: data || {} }, location.origin));
});
// pin.html (bentuk = ext/nk-bg.js PIN_PAGE_OPS).
let lepas = null;
window.__lepasScalev = () => { window.__nk.biz = ${json(BISNIS)}; lepas({ ok: true, data: { businesses: window.__nk.biz } }); };
window.__pinAsk = ({ op, data }) => {
  if (op === "scalev" && data && data.mode === "connect") return new Promise((r) => { lepas = r; });
  return Promise.resolve(op === "status" ? { ok: true, data: window.__nk.user } : op === "scalev" ? { ok: true, data: { businesses: window.__nk.biz } }
    : op === "billing" ? { ok: true, data: window.__nk.billing } : { ok: false, data: { error: "failed" } });
};
window.__proses = (on) => { document.getElementById("terbit").classList.toggle("proses", on); return true; };
window.__app = window.__NK__.mount(host, window.__NK__.E);
})();
</script>`;

// ---- Jendela Scalev terpisah untuk Hubungkan bisnis (chrome.identity.launchWebAuthFlow membuka jendela sendiri) ----
// Bilah alamat jendela munculan (seperti jendela Google di kreator-buat-halaman), lalu halaman Scalev. Tanpa sesi Scalev,
// /oauth/authorize dialihkan ke /login?redirect=... (diamati 30 Nov); Login = kreator-minta-kursi (diukur 30 Nov), kartunya
// dipadatkan ke lebar jendela. Layar izin: belum diamati (perlu masuk akun pemilik), label belum dipastikan.
export const POPUP = { w: 480, h: 640 };
const G_LOGO = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
const popupCss = `body{background:linear-gradient(142.11deg,#a8e7ff,#09afed 40%,#1bb6ef 60%,#a8e7ff)}
.bar{height:40px;background:#dfe3eb;display:flex;align-items:center;gap:8px;padding:0 10px}.bar i{width:12px;height:12px;border-radius:50%;flex:none}
.url{flex:1;height:26px;border-radius:13px;background:#fff;display:flex;align-items:center;gap:7px;padding:0 12px;font:12px Roboto,Arial,sans-serif;color:#1f1f1f;white-space:nowrap;overflow:hidden}
.kartu{position:absolute;left:24px;right:24px;top:58px;bottom:18px;background:#fff;border-radius:6px;box-shadow:0 25px 50px -12px rgba(0,0,0,.25);padding:34px 36px}
.merek{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:700;color:#09afed}h1{font-size:26px;font-weight:600;color:#414042;margin:30px 0 18px}
label{display:block;font-size:12px;font-weight:500;color:#5b6675;margin-bottom:10px}label i{color:#f14756;font-style:normal}
.isian{height:40px;border:1px solid #dbdfe5;border-radius:4px;background:#f6f9fc;font-size:14px;color:#8d97a3;padding:0 12px;display:flex;align-items:center;margin-bottom:18px}.isian.isi{color:#0f161e;background:#fff}
.lupa{text-align:right;font-size:12px;font-weight:500;color:#0899cf;margin:-4px 0 24px}.lanjut{height:40px;border-radius:6px;background:#f6f9fc;color:#77828e;font-size:14px;font-weight:500;display:grid;place-items:center}
.lanjut.aktif{background:#0899cf;color:#fff}
.atau{display:flex;align-items:center;gap:14px;margin:18px 0;font-size:12px;color:#b3b2b4}.atau:before,.atau:after{content:"";flex:1;height:1px;background:#e8ebef}
.google{height:40px;border:1px solid #c7ccd3;border-radius:4px;display:flex;align-items:center;padding:0 12px;font-size:15px;color:#414042}.google span{flex:1;text-align:center}
.daftar{text-align:center;font-size:12px;color:#77828e;margin-top:22px}.daftar b{color:#0899cf;font-weight:500}
.app{display:flex;align-items:center;justify-content:center;gap:14px;margin:26px 0 18px}.app .t{width:48px;height:48px;border-radius:12px;display:grid;place-items:center;box-shadow:0 0 0 1px #e8ebef}
h2{margin:0 0 6px;text-align:center;font-size:20px;font-weight:600;color:#414042}.sub{text-align:center;font-size:13px;line-height:19px;color:#5b6675;margin:0 0 20px}
.bz{display:flex;align-items:center;gap:12px;height:62px;border:2px solid #0899cf;border-radius:8px;padding:0 14px;background:#f2fbfe}.bz .a{width:32px;height:32px;border-radius:50%;background:#3d3d3d;color:#fff;display:grid;place-items:center;font-size:13px;font-weight:600}
.bz b{display:block;font-size:14px;font-weight:600;color:#223548}.bz small{font-size:12px;color:#5b6675}.bz .r{margin-left:auto;width:18px;height:18px;border-radius:50%;border:5px solid #0899cf}
.tombol{display:flex;gap:10px;margin-top:22px}.tombol div{flex:1;height:40px;border-radius:6px;display:grid;place-items:center;font-size:14px;font-weight:500}
.batal{border:1px solid #dbdfe5;color:#5b6675}.izin{background:#0899cf;color:#fff}`;
const popupBar = (url) => `<div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><div class="url">${ik(L.Lock, 12, "#474747")}${url}</div></div>`;
const LOGIN_URL = "app.scalev.com/login?redirect=%2Foauth%2Fauthorize%3Fclient_id%3D…";
const scalevLogin = (isi) => halaman(popupCss, popupBar(LOGIN_URL) + `<div class="kartu"><div class="merek"><img src="${SCALEV_IKON}" width="28" height="28">Scalev</div><h1>Login</h1>
<label>Email <i>*</i></label><div class="isian${isi ? " isi" : ""}" id="email">${isi ? EMAIL : "Enter your email"}</div><label>Password <i>*</i></label><div class="isian${isi ? " isi" : ""}" id="sandi">${isi ? "••••••••••" : "Enter your password"}</div>
<div class="lupa">Forgot password?</div><div class="lanjut${isi ? " aktif" : ""}" id="lanjut">Continue</div><div class="atau">or</div>
<div class="google" id="google">${G_LOGO(20)}<span>Login dengan Google</span></div><div class="daftar">Don't have an account? <b>Register</b></div></div>`, POPUP);
const NK_IKON = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0899cf" stroke-width="2.2"><circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/></svg>`;
const scalevIzin = halaman(popupCss, popupBar("app.scalev.com/oauth/authorize?client_id=…") + `<div class="kartu"><div class="merek"><img src="${SCALEV_IKON}" width="28" height="28">Scalev</div>
<div class="app"><span class="t">${NK_IKON}</span>${ik(L.ArrowLeftRight, 20, "#8d97a3")}<span class="t"><img src="${SCALEV_IKON}" width="30" height="30"></span></div>
<h2>Authorize NikahKit</h2><p class="sub">NikahKit wants to access your Scalev business.<br>Choose the business to connect.</p>
<div class="bz" id="bisnis"><span class="a">R</span><div><b>Rina WO</b><small>@rinawo</small></div><span class="r"></span></div>
<div class="tombol"><div class="batal">Cancel</div><div class="izin" id="izin">Authorize</div></div>
<p class="sub" style="margin-top:22px;font-size:12px">Logged in as ${EMAIL}</p></div>`, POPUP);

export const REPLIKA = {
  "sv-home": halaman(dasborCss, dasbor("Home", "Halo, Rina", homeIsi)),
  "sv-lp": halaman(dasborCss + lpCss, dasbor("Landing Pages", "Landing Pages", lpIsi(false))),
  "sv-lp-menu": halaman(dasborCss + lpCss, dasbor("Landing Pages", "Landing Pages", lpIsi(true))),
};
export const KOTAK_REPLIKA = {
  "sv-home": { landing: "#m-landing-pages", biz: "#biz" },
  "sv-lp": { landing: "#m-landing-pages", buat: "#buat", daftar: "#daftar" },
  "sv-lp-menu": { html: "#m-html", menu: ".menu" },
};
export const JENDELA_SCALEV = { "sv-login": scalevLogin(false), "sv-login-isi": scalevLogin(true), "sv-izin": scalevIzin };
export const KOTAK_JENDELA = { "sv-login": { email: "#email", lanjut: "#lanjut" }, "sv-login-isi": { email: "#email", sandi: "#sandi", lanjut: "#lanjut" },
  "sv-izin": { bisnis: "#bisnis", izin: "#izin" } };
