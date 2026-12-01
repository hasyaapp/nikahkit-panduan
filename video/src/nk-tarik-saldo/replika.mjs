// Replika HTML semua layar video Tarik saldo hasil penjualan di Scalev (replika dengan data contoh, tanpa akun asli), isi
// jendela Chrome 1280 x 715. Sidebar 256 dan bilah atas 60 dari nk-produk-harga/replika.mjs (dasbor asli 1 Des 2026), bisnis
// Rina WO. Halaman E-Payment dari tangkapan asli qa-final/scalev-akun/wd-shot.png: tab payment gateway Xendit, Xendit (Legacy),
// DurianPay, SingaPay, DOKU di pita putih; kartu isi dengan tab QRIS, Virtual Account, Ewallet, All E-Payment, Scalev Fee,
// Withdraw; tabel Status (Paid/Expired) dan Settlement (Settled + tanggal / Unsettled); kolom kanan Active Balance (kartu biru)
// dan Pending Balance. Kolom tabel lain di tangkapan asli disamarkan, di sini batang abu. Isi tab Withdraw dan History
// Withdrawal mengikuti label video resmi Scalev A-Z Withdrawal (wd-sheet1/2, wd-video.mp4): REKENING TUJUAN, NOMINAL
// WITHDRAW, KODE OTP enam kotak, ringkasan Nominal withdraw / Biaya withdraw / Jumlah masuk rekening, tombol Withdraw, daftar
// History Withdrawal (Berhasil, Lihat Detail, Download Invoice); tata letaknya umum, bukan diukur. Home: kerangka abu.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const halaman = (css, body) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;
const amp = (s) => s.replace(/&/g, "&amp;");

// ---- Data contoh (angka dari video resmi Scalev) ----
export const AKTIF = "890.250", PENDING = "1.245.000", BIAYA = "2.775", MASUK = "887.475";

// ---- Dasbor Scalev pemilik (1 Des 2026): sidebar 256, bilah atas 60; disalin dari nk-produk-harga/replika.mjs ----
const SV = { line: "#e6e6e6", text: "#5b6675", ink: "#1a1a1a", on: "#008ecb", onBg: "#f0faff", grey: "#656565", dark: "#3d3d3d", page: "#f3f5f9", blue: "#0899cf", link: "#2b7fbf",
  field: "#e3e6ea", fieldBg: "#f7f9fc", mute: "#8d97a3", title: "#0f161e", red: "#e5484d", green: "#22a559" };
const MENU = [["Home", "House", ["Home", "Insights", "Web Analytics"]], ["E-Payment", "Banknote"], ["Products", "Package", true], ["Landing Pages", "FileText"],
  ["Buku Tamu", "BookOpen"], ["Checkout Flows", "Route"], ["Orders", "Receipt", true], ["Subscriptions", "RefreshCcw"], ["Ads & WhatsApp", "Megaphone", true], ["Stores", "Store"],
  ["Customers", "Users"], ["Mailev", "mailev"], ["Waylev", "waylev"]];
const BAWAH = [["Tutorials", "Video", 131], ["Billing", "ShoppingBag", 94], ["Settings", "Settings", 57]];
const merek = (bg, isi) => `<span style="width:16px;height:16px;border-radius:50%;background:${bg};display:grid;place-items:center">${isi}</span>`;
const GLYPH = { mailev: merek("#f7d949", `<span style="width:6px;height:2px;background:#f0761d;transform:rotate(-40deg)"></span>`),
  waylev: merek("#5db96c", `<span style="width:5px;height:5px;border-radius:50%;background:#1d5a2a"></span>`) };
const dasborCss = `body{background:${SV.page};color:${SV.ink}}
.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid ${SV.line};z-index:2}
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
.ref{position:absolute;right:323px;top:12px;width:145px;height:36px;border-radius:6px;background:${SV.onBg};color:#048bc5;font-size:13px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:6px}
.priv{position:absolute;right:184px;top:20px;display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500;color:${SV.ink}}
.sek{position:absolute;top:19px;width:1px;height:22px;background:${SV.line}}.lng{position:absolute;right:120px;top:19px}
.av{position:absolute;right:52px;top:12px;width:36px;height:36px;border-radius:50%;background:${SV.onBg};color:#048bc5;display:grid;place-items:center;font-size:12px;font-weight:700}
.chev{position:absolute;right:20px;top:21px}
.sw{width:31px;height:16px;border-radius:8px;background:#cfd4da;position:relative;flex:none;display:inline-block}.sw::after{content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff}`;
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
  const bawah = BAWAH.map(([t, i, up]) => `<div class="m${t === aktif ? " on" : ""}" style="top:${715 - up}px">${ik(L[i], 16, t === aktif ? SV.on : SV.text, 1.8)}${t}</div>`).join("");
  return `<div class="sb"><div class="biz"><div class="a">R</div><b>Rina WO</b><small>Powered by ${merek("#2d8ceb", ik(L.Check, 9, "#fff", 3))}<i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, SV.grey, 1.6)}</span></div><div class="cari">${ik(L.Search, 16, "#989898")}Search menu...</div><div class="daftar-menu"><div style="position:relative">${baris}</div></div>${bawah}</div>
<div class="tb"><h1>${amp(judul)}</h1><div class="ref">${ik(L.Link, 15, "#048bc5")}Referral Program</div><div class="priv"><span class="sw"></span>Privacy mode</div><span class="sek" style="right:158px"></span>
<div class="lng">${ik(L.Bell, 22, SV.dark, 1.8)}</div><span class="sek" style="right:101px"></span><div class="av">R</div><span class="chev">${ik(L.ChevronDown, 18, SV.text, 1.6)}</span></div>${isi}`;
}
const garis = (w, h = 10, mb = 22) => `<div style="width:${w}px;height:${h}px;border-radius:${h / 2}px;background:#e9edf2;margin-bottom:${mb}px"></div>`;
const homeIsi = `<div style="position:absolute;left:280px;right:24px;top:84px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[0, 1, 2].map(() =>
  `<div style="background:#fff;border:1px solid #e5e8ec;border-radius:6px;height:120px;padding:24px 20px">${garis(120)}${garis(200, 18)}${garis(150)}</div>`).join("")}</div>
<div style="position:absolute;left:280px;right:24px;top:228px;height:460px;background:#fff;border:1px solid #e5e8ec;border-radius:6px;padding:36px 24px">${[520, 380, 600, 300, 460, 340, 420].map((w) => garis(w, 10, 42)).join("")}</div>`;

// ---- E-Payment: pita payment gateway, kartu isi dengan tab, kolom saldo kanan ----
const GATEWAY = ["Xendit", "Xendit (Legacy)", "DurianPay", "SingaPay", "DOKU"];
const TAB = ["QRIS", "Virtual Account", "Ewallet", "All E-Payment", "Scalev Fee", "Withdraw"];
const idn = (s) => s.toLowerCase().replace(/\W+/g, "-").replace(/-$/, "");
const epCss = `.pv{position:absolute;left:256px;right:0;top:60px;height:60px;background:#fff;display:flex;align-items:center;gap:6px;padding-left:16px}
.pv span{padding:8px 10px;border-radius:6px;font-size:13px;font-weight:500;color:${SV.dark}}.pv span.on{color:${SV.blue}}
.isi{position:absolute;left:280px;top:136px;width:690px;height:600px;background:#fff;border-radius:8px;padding:16px}
.tabs{display:flex;gap:8px}.tabs span{height:36px;padding:0 14px;border:1px solid ${SV.field};border-radius:6px;background:#f7f8fa;font-size:14px;color:${SV.dark};display:grid;place-items:center}
.tabs span.on{background:${SV.onBg};border-color:#bfe3f3;color:${SV.blue}}
.th{display:grid;grid-template-columns:96px 150px 1fr 1fr 1fr;align-items:center;height:44px;margin-top:12px;border-bottom:1px solid ${SV.line};font-size:13px;font-weight:500;color:${SV.ink};padding-left:16px}
.tr{display:grid;grid-template-columns:96px 150px 1fr 1fr 1fr;align-items:center;height:76px;margin-top:8px;background:#f7f9fb;border-radius:6px;padding-left:16px;font-size:13px}
.chip{display:inline-block;padding:4px 7px;border-radius:4px;font-size:12px;font-weight:500;width:max-content}.paid{background:#e6f6ec;color:#22985a}.exp{background:#fdeaea;color:#d42a2a}
.unset{background:#fff5e0;color:#e59a0b}.tgl{display:block;margin-top:8px;color:${SV.dark};font-size:12px}.bt{height:9px;border-radius:5px;background:#e3e8ee;margin:5px 0}
.kanan{position:absolute;left:986px;top:136px;width:270px;background:#fff;border-radius:8px;padding:10px}
.bal{border-radius:6px;padding:16px 16px 14px}.bal small{display:block;font-size:11px;font-weight:500}.bal b{display:block;margin-top:7px;font-size:20px;font-weight:600}
.bal.ak{background:linear-gradient(110deg,#17a7e2,#6fd0f5);color:#fff}.bal.pd{margin-top:10px;border:1px solid #eef0f3;color:${SV.ink}}`;
// o: { gw, tab, saldo: [aktif, pending] }
function ep(o, isi) {
  const [ak, pd] = o.saldo;
  return halaman(dasborCss + epCss + wdCss, dasbor("E-Payment", "E-Payment", `<div class="pv" id="pv">${GATEWAY.map((g) => `<span class="${g === o.gw ? "on" : ""}" id="pv-${idn(g)}">${g}</span>`).join("")}</div>
<div class="isi"><div class="tabs" id="tabs">${TAB.map((n) => `<span class="${n === o.tab ? "on" : ""}" id="tab-${idn(n)}">${n}</span>`).join("")}</div>${isi}</div>
<div class="kanan" id="saldo"><div class="bal ak" id="aktif"><small>Active Balance</small><b>Rp ${ak}</b></div><div class="bal pd" id="pending"><small>Pending Balance</small><b>Rp ${pd}</b></div></div>`));
}
const bt = (...w) => w.map((x) => `<div class="bt" style="width:${x}px"></div>`).join("");
const tabel = (baris) => `<div class="th"><span>Status</span><span>Settlement</span><span>${bt(70)}</span><span>${bt(90)}</span><span>${bt(60)}</span></div>
${baris.map(([st, set, tgl], k) => `<div class="tr"${k === 0 ? ' id="baris-0"' : ""}><span><span class="chip ${st === "Paid" ? "paid" : "exp"}">${st}</span></span>
<span><span class="chip ${set === "Settled" ? "paid" : "unset"}">${set}</span>${tgl ? `<span class="tgl">${tgl}</span>` : ""}</span>
<span>${bt(90, 120, 70)}</span><span>${bt(60, 90)}</span><span>${bt(80)}</span></div>`).join("")}`;
const QRIS_XENDIT = [["Paid", "Settled", "14 Okt 2026, 12.00"], ["Paid", "Settled", "9 Okt 2026, 12.00"], ["Expired", "Unsettled"]];
const QRIS_DOKU = [["Paid", "Unsettled"], ["Paid", "Settled", "1 Des 2026, 12.00"], ["Paid", "Settled", "28 Nov 2026, 12.00"], ["Paid", "Settled", "27 Nov 2026, 12.00"], ["Expired", "Unsettled"]];

// ---- Tab Withdraw (label dari video resmi Scalev) dan History Withdrawal ----
const wdCss = `.wd{display:grid;grid-template-columns:330px 1fr;gap:18px;margin-top:18px}
.lb{font:500 10px "Roboto Mono",monospace;letter-spacing:.14em;color:${SV.mute};margin-bottom:6px}
.in{height:38px;border:1px solid ${SV.field};border-radius:6px;background:${SV.fieldBg};display:flex;align-items:center;gap:10px;padding:0 12px;font-size:14px;color:${SV.title}}
.in.ph{color:#a9b0b8}.in.fokus{border-color:${SV.blue};background:#fff;box-shadow:0 0 0 1px ${SV.blue}}
.hint{font-size:12px;color:${SV.blue};margin-top:6px}.otp{display:flex;gap:8px}.otp span{width:40px;height:40px;border:1px solid ${SV.field};border-radius:6px;background:${SV.fieldBg};display:grid;place-items:center;font-size:20px;color:${SV.title}}
.otp.terisi span{background:#fff;border-color:#9fb3c8}.note{display:flex;align-items:center;gap:7px;font-size:12px;color:${SV.text};margin-top:7px}.note b{color:${SV.title};font-weight:600}
.rk{background:#f7f9fb;border:1px solid #eef0f3;border-radius:8px;padding:14px 14px 12px;font-size:13px;color:${SV.dark}}.rk .r{display:flex;justify-content:space-between;margin-bottom:9px}.rk .r b{color:${SV.title}}
.rk .r .neg{color:${SV.red};font-weight:600}.rk small{display:block;font-size:11px;color:${SV.mute};margin:-3px 0 6px}.rk .ok{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:500;color:${SV.blue}}
.rk hr{border:0;border-top:1px solid #e5e8ec;margin:10px 0 9px}.rk .jm{font:600 20px Roboto;color:${SV.blue};margin-top:3px}
.wbtn{margin-top:12px;height:42px;border-radius:6px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:600;background:#eef0f3;color:#a9b0b8}.wbtn.on{background:${SV.blue};color:#fff}
.hw{margin-top:18px;border-top:1px solid ${SV.line};padding-top:12px}.hw h3{margin:0 0 8px;font-size:15px;font-weight:700;color:${SV.title}}
.hr{display:flex;align-items:center;gap:16px;height:50px;padding:0 14px;margin-top:6px;border:1px solid #eef0f3;border-radius:6px;background:#fff}.hr.baru{background:#f0faff;border-color:#bfe3f3}
.hr .kiri{width:170px}.hr .tg{font:500 10px "Roboto Mono",monospace;letter-spacing:.08em;color:${SV.mute}}.hr .nm{font-size:15px;font-weight:700;color:${SV.title};margin-top:3px}
.hr .ber{display:flex;align-items:center;gap:4px;padding:3px 8px;border-radius:10px;background:#e4f5fc;color:${SV.blue};font-size:11px;font-weight:600}
.hr .aksi{margin-left:auto;display:flex;gap:8px}.hr .aksi span{height:30px;padding:0 10px;border:1px solid ${SV.field};border-radius:6px;display:flex;align-items:center;gap:5px;font-size:12px;font-weight:500;color:${SV.title}}`;
const RIWAYAT = [["21 NOV 2026 · 09.40", "1.512.300"], ["14 NOV 2026 · 15.05", "640.900"]];
// o: { nominal, otp, fokus: "nominal" | null, baru }
function withdraw(o) {
  const n = !!o.nominal, hist = o.baru ? [["2 DES 2026 · 10.12", MASUK], ...RIWAYAT] : RIWAYAT;
  return `<div class="wd" id="wd"><div id="wd-form"><div id="rek"><div class="lb">REKENING TUJUAN</div><div class="in">${ik(L.Landmark, 16, SV.text, 1.8)}BCA •••• 4821</div></div>
<div id="nominal" style="margin-top:14px"><div class="lb">NOMINAL WITHDRAW</div><div class="in${n ? "" : " ph"}${o.fokus === "nominal" ? " fokus" : ""}" id="nominal-in">Rp${n ? AKTIF : "0"}</div>
<div class="hint" id="hint">Minimal Rp15.000 · maks Active Balance</div></div>
<div id="otp-blok" style="margin-top:14px"><div class="lb">KODE OTP</div><div class="otp${o.otp ? " terisi" : ""}" id="otp">${`<span>${o.otp ? "•" : ""}</span>`.repeat(6)}</div>
<div id="otp-note"><div class="note">${ik(L.Mail, 14, SV.text, 1.8)}<span>Kode dikirim ke <b>email</b> judul "Permintaan OTP"</span></div><div class="note">${ik(L.Lock, 14, SV.text, 1.8)}<span>atau dari aplikasi <b>Authenticator</b> (2FA)</span></div></div></div></div>
<div><div class="rk" id="ringkas"><div class="r" id="r-nominal"><span>Nominal withdraw</span><b>Rp${n ? AKTIF : "0"}</b></div>
<div id="r-biaya"><div class="r"><span>Biaya withdraw</span>${n ? `<span class="neg">– Rp${BIAYA}</span>` : "<b>-</b>"}</div><small>Dari payment gateway, Scalev hanya meneruskan</small>
<div class="ok" id="r-ok">${ik(L.Check, 13, SV.blue, 2.6)}Scalev tidak mengenakan biaya withdraw</div></div><hr>
<div id="r-masuk"><div class="lb" style="margin:0">JUMLAH MASUK REKENING</div><div class="jm">Rp${n ? MASUK : "0"}</div></div></div>
<div class="wbtn${n && o.otp ? " on" : ""}" id="btn-withdraw">${ik(L.Lock, 15, n && o.otp ? "#fff" : "#a9b0b8", 2)}Withdraw</div></div></div>
<div class="hw" id="history"><h3>History Withdrawal</h3>${hist.map(([tg, nm], k) => `<div class="hr${o.baru && k === 0 ? " baru" : ""}" id="hist-${k}"><div class="kiri"><div class="tg">${tg}</div><div class="nm">Rp${nm}</div></div>
<span class="ber">${ik(L.Check, 11, SV.blue, 3)}Berhasil</span><div class="aksi"><span>Lihat Detail</span><span id="inv-${k}">${ik(L.Download, 13, SV.title, 2)}Download Invoice</span></div></div>`).join("")}</div>`;
}
const DOKU = { gw: "DOKU", saldo: [AKTIF, PENDING] };
const wdPage = (o) => ep({ ...DOKU, tab: "Withdraw", saldo: [o.baru ? "0" : AKTIF, PENDING] }, withdraw(o));

export const REPLIKA = {
  "sv-home": halaman(dasborCss, dasbor("Home", "Home", homeIsi)),
  "ep-xendit": ep({ gw: "Xendit", tab: "QRIS", saldo: ["0", "0"] }, tabel(QRIS_XENDIT)),
  "ep-doku": ep({ ...DOKU, tab: "QRIS" }, tabel(QRIS_DOKU)),
  "wd-kosong": wdPage({}),
  "wd-nominal": wdPage({ nominal: true, fokus: "nominal" }),
  "wd-otp": wdPage({ nominal: true, otp: true }),
  "wd-selesai": wdPage({ baru: true }),
};
