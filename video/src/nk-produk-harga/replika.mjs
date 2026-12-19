// Replika HTML semua layar video Siapkan produk, paket, dan harga di Scalev (replika dengan data contoh, tanpa akun asli),
// isi jendela Chrome 1280 x 715. Diukur dari dasbor Scalev asli 1 Des 2026 (qa-final/scalev-produk/*.png, 1892 x 952, DPR
// 1) dan dipadatkan ke lebar 1280: sidebar 256 dan bilah atas 60 sama persis; kolom isi yang di layar asli 1142 lebar
// (formulir 774 + kolom kanan 340) di sini 976 (636 + 320); spanduk "Selesaikan persiapan tokomu" di atas tidak digambar.
// Data contoh: bisnis Rina WO, toko Rina WO's Store, tokomu.myscalev.com, produk Undangan Digital Rina WO.
// Belum diamati (digambar umum, mengikuti adegan panduan/anim/scenes/09-scalev-produk.mjs dan 10-scalev-toko.mjs): daftar
// Products kosong, tanda × di pilihan contoh Small, isian di bawah Satu Varian, langkah verifikasi yang selesai, bagian bawah
// Order Bump (Tambah Gambar, Auto Centang Order Bump, + Tambah Order Bump (1/3)), baris add-on di Pilih Produk Varian, dialog
// Add Payment Method sesudah verifikasi (dari ui/scalev.mjs, 8 Nov) dan chip ALL E-Payment, urutan bagian di Product Detail
// Page Studio, alamat di bilah Chrome. Tiap varian di Daftar Varian hanya digambar dengan Harga (Rp) dan Kode SKU. Bundel
// (04-08, mengikuti adegan scalev-bundel di 10-scalev-toko.mjs): baris varian dan harga di Pilih Produk Varian, kotak
// centang toko di Opsi Harga Bundel, dan baris bundel di kartu + Add Bundles toko juga belum diamati.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const SCALEV_IKON = "https://cdn.scalev.com/assets/images/icon.png";
// gulir: [pemilih wadah, pemilih sasaran, jarak sasaran dari atas wadah]; wadah digulir sesudah huruf siap.
const halaman = (css, body, gulir = []) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}
<script>(() => { const g = ${JSON.stringify(gulir)}; const jalan = () => g.forEach(([w, s, d]) => { const a = document.querySelector(w), b = document.querySelector(s);
  a.scrollTop += b.getBoundingClientRect().top - a.getBoundingClientRect().top - d; }); jalan(); document.fonts.ready.then(() => { document.querySelectorAll(${JSON.stringify(gulir.map((x) => x[0]).join(",") || "x-none")}).forEach((a) => (a.scrollTop = 0)); jalan(); }); })();</script>
</body></html>`;
const amp = (s) => s.replace(/&/g, "&amp;");

// ---- Data contoh ----
export const TOKO = "Rina WO's Store", DOMAIN = "tokomu.myscalev.com", SLUG = "undangan-digital-rina-wo", PRODUK = "Undangan Digital Rina WO", PUBLIK = "Undangan Digital";
export const URL = `https://${DOMAIN}/p/${SLUG}`;
const PAKET = [["Paket Inti", "129.000"], ["Paket Lengkap", "229.000"], ["Paket Istimewa", "379.000"]];
// Delapan add-on toko Nikahin (panduan, tabel Gambaran): [nama produk, harga].
export const ADDON_SEMUA = [["Tambahan: Live streaming & video", "35.000"], ["Tambahan: Ngunduh mantu", "35.000"], ["Tambahan: Warna, font & bingkai Story IG", "35.000"],
  ["Tambahan: QR check-in & layar sapa", "50.000"], ["Tambahan: Undangan khusus", "35.000"], ["Tambahan: Kado & rekening tambahan", "25.000"],
  ["Tambahan: Masa tayang lebih lama", "50.000"], ["Tambahan: Dibantu sampai jadi (1x24 jam)", "75.000"]];
// Tiga add-on Order Bump: [nama produk, harga, Judul Penawaran (seperti 27-order-bump-isi.png)]
const ADDON = [[...ADDON_SEMUA[0], "Tambah Live streaming & video Rp35.000"], [...ADDON_SEMUA[1], "Tambah acara Ngunduh mantu Rp35.000"],
  [...ADDON_SEMUA[7], "Dibantu sampai jadi dalam 1x24 jam Rp75.000"]];
const BUNDEL = "Paket Hemat Lengkap + Live";

// ---- Dasbor Scalev pemilik (1 Des 2026): sidebar 256, bilah atas 60 ----
const SV = { line: "#e6e6e6", text: "#5b6675", ink: "#1a1a1a", on: "#008ecb", onBg: "#f0faff", grey: "#656565", dark: "#3d3d3d", page: "#f3f5f9", blue: "#4497ca", link: "#2b7fbf",
  field: "#e3e6ea", fieldBg: "#f7f9fc", mute: "#8d8b8f", title: "#0f161e", sub: "#5d6674", ph: "#8d97a3", red: "#f14756", tx: "#414042", off: "#b3b2b4" };
// [label, ikon Lucide, anak folder]; seperti sidebar asli 1 Des (Products berisi Products, Bundles, Inventory; tanpa Developers).
const MENU = [["Home", "House", ["Home", "Insights", "Web Analytics"]], ["E-Payment", "Banknote"], ["Products", "Package", ["Products", "Bundles", "Inventory"]], ["Landing Pages", "FileText"],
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
.sw{width:31px;height:16px;border-radius:8px;background:#cfd4da;position:relative;flex:none;display:inline-block}.sw::after{content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff}
.sw.on{background:${SV.blue}}.sw.on::after{left:17px}
.band{position:absolute;left:256px;right:0;height:60px;background:#fff;box-shadow:0 2px 0 rgba(16,24,40,.07),0 4px 0 rgba(16,24,40,.04),0 6px 0 rgba(16,24,40,.02);z-index:1}
.jejak{position:absolute;left:24px;top:0;line-height:60px;font-size:12px;color:${SV.sub}}.jejak a{color:${SV.link};text-decoration:none}
.btn{height:36px;padding:0 14px;border-radius:4px;background:${SV.blue};color:#fff;font-size:14px;font-weight:500;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.btn.ghost{background:#fff;color:${SV.title};border:1px solid ${SV.field}}.btn.off{background:${SV.fieldBg};color:#a9b0b8}.btn.garis{background:#fff;color:${SV.link};border:1px solid #3b8fd0}
.kartu{background:#fff;border-radius:6px;padding:24px;margin-bottom:24px}
.kartu h3{margin:0 0 18px;font-size:17px;font-weight:700;color:${SV.title}}
.lbl{font-size:12px;font-weight:500;color:${SV.sub};margin-bottom:10px;display:flex;align-items:center;gap:5px}.lbl i{color:${SV.red};font-style:normal}
.fld{height:40px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};display:flex;align-items:center;padding:0 12px;font-size:14px;color:${SV.title};margin-bottom:26px;white-space:nowrap;overflow:hidden}
.fld.ph{color:${SV.ph}}.fld.fokus{border-color:${SV.blue};background:#fff;box-shadow:0 0 0 1px ${SV.blue}}
.pilih{display:grid;grid-template-columns:1fr 1fr;gap:16px}.opsi{height:47px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};display:flex;align-items:center;padding:0 12px;font-size:14px;font-weight:500;color:${SV.title}}
.opsi.on{border-color:${SV.blue}}.rd{margin-left:auto;width:17px;height:17px;border-radius:50%;background:#fff;border:1px solid ${SV.field}}.opsi.on .rd{border:4px solid #cfe6f4;background:${SV.blue}}
.veil{position:absolute;inset:0;background:rgba(15,23,42,.45);z-index:5}
.dlg{position:absolute;background:#fff;border-radius:6px;box-shadow:0 20px 40px rgba(15,23,42,.25);z-index:6}
.cek{width:16px;height:16px;border:1.5px solid ${SV.sub};border-radius:3px;background:#fff;flex:none}.lnk{font-size:12px;font-weight:500;color:${SV.link}}.cek.on{background:${SV.link};border-color:${SV.link};display:grid;place-items:center}`;
function dasbor(aktif, judul, isi, geser = 0) {
  let y = 126, baris = "";
  const ikon = (i, warna) => GLYPH[i] || ik(L[i], 16, warna, 1.8);
  for (const [t, i, anak] of MENU) {
    const buka = Array.isArray(anak) && anak.includes(aktif), on = t === aktif && !buka, warna = on ? SV.on : buka ? SV.ink : SV.text;
    const kanan = anak ? `<span class="kn">${ik(buka ? L.ChevronUp : L.ChevronDown, 18, SV.text, 1.6)}</span>` : GLYPH[i] ? `<span class="kn">${ik(L.ExternalLink, 13, SV.text)}</span>` : "";
    baris += `<div class="m${on ? " on" : ""}${buka ? " buka" : ""}" id="m-${t.replace(/\W+/g, "-").toLowerCase()}" style="top:${y - 118}px">${ikon(i, warna)}${amp(t)}${kanan}</div>`;
    y += 37;
    if (buka) {
      baris += `<span class="garis-anak" style="top:${y + 2 - 118}px;height:${anak.length * 37}px"></span>` + anak.map((c, k) =>
        `<div class="m anak${c === aktif ? " on" : ""}" id="m-anak-${c.toLowerCase().replace(/\W+/g, "-")}" style="top:${y + 2 + k * 37 - 118}px">${c}</div>`).join("");
      y += 6 + anak.length * 37;
    }
  }
  const bawah = BAWAH.map(([t, i, up]) => `<div class="m${t === aktif ? " on" : ""}" id="m-${t.toLowerCase()}" style="top:${715 - up}px">${ik(L[i], 16, t === aktif ? SV.on : SV.text, 1.8)}${t}</div>`).join("");
  return `<div class="sb"><div class="biz"><div class="a">R</div><b>Rina WO</b><small>Powered by ${merek("#2d8ceb", ik(L.Check, 9, "#fff", 3))}<i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, SV.grey, 1.6)}</span></div><div class="cari">${ik(L.Search, 16, "#989898")}Search menu...</div><div class="daftar-menu"><div style="position:relative;top:${-geser}px">${baris}</div></div>${bawah}</div>
<div class="tb"><h1>${amp(judul)}</h1><div class="ref">${ik(L.Link, 15, "#048bc5")}Referral Program</div><div class="priv"><span class="sw"></span>Privacy mode</div><span class="sek" style="right:158px"></span>
<div class="lng">${ik(L.Bell, 22, SV.dark, 1.8)}</div><span class="sek" style="right:101px"></span><div class="av">R</div><span class="chev">${ik(L.ChevronDown, 18, SV.text, 1.6)}</span></div>${isi}`;
}

// ---- Settings: Payment Methods (15), Bisnis, Verifikasi (14) ----
const SUB = ["Bisnis", "Verifikasi", "Anggota", "Peran", "Gudang", "Payment Methods", "Discount Code", "Courier", "Tracking", "Privasi pelanggan", "Domain", "Integrations",
  "Agent Skills", "Billing", "Add-ons", "Bahasa", "Suppressed IPs", "OAuth Apps", "Developers", "Profil"];
const setCss = `.skartu{position:absolute;left:280px;top:84px;width:976px;height:700px;background:#fff;border-radius:6px}
.subm{position:absolute;left:0;top:0;width:200px;bottom:0;border-right:1px solid #e8ebef}.si{position:absolute;left:22px;width:152px;height:25px;border-radius:4px;padding-left:10px;line-height:25px;font-size:13px;color:${SV.off}}
.si.on{background:#f6f8fa;color:${SV.tx};font-weight:500}.sk{position:absolute;left:226px;right:26px;top:26px}.sk h2{margin:0;font-size:15px;font-weight:700;color:${SV.title}}.sk .s{font-size:12px;color:${SV.text};margin-top:8px}
.info{display:flex;gap:16px;background:#ebf6fa;border-radius:6px;padding:20px;margin-top:24px}.info b{display:block;font-size:14px;color:${SV.title};margin-bottom:6px}.info p{margin:0;font-size:14px;color:${SV.title}}
.info a{display:block;margin-top:14px;color:${SV.link};font-size:14px;font-weight:500}
.vl{display:flex;align-items:center;gap:16px;background:#f7f9fb;border-radius:6px;padding:16px 16px;margin-top:12px;min-height:76px}.vl.redup{opacity:.45}
.vl .n{width:28px;height:28px;border-radius:50%;background:#fff;color:${SV.text};display:grid;place-items:center;font-size:13px;flex:none}.vl .n.ok{background:#3c9a6b}
.vl b{font-size:14px;font-weight:600;color:${SV.title}}.vl .c{display:inline-block;margin-left:10px;font-size:10px;font-weight:500;color:${SV.text};background:#eef0f3;border-radius:4px;padding:3px 6px;vertical-align:2px}
.vl .c.ok{background:#e3f6ec;color:#22a559}.vl .d{font-size:12px;color:${SV.text};margin-top:5px}.vl .w{font-size:11px;font-weight:700;color:${SV.text};margin-top:5px}
.vl .btn{margin-left:auto;width:80px;height:40px;background:#fff;color:${SV.link};border:1px solid ${SV.blue}}
.pmh{display:grid;grid-template-columns:480px 1fr;font-size:12px;font-weight:500;color:${SV.tx};margin:26px 0 10px;padding-left:16px}
.pm{display:grid;grid-template-columns:480px 230px 1fr;align-items:center;height:64px;background:#f7f9fb;border-radius:6px;margin-bottom:8px;padding-left:16px}
.pm .nm{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:600;color:${SV.tx}}.pm .lg{width:34px;height:24px;display:grid;place-items:center;flex:none}
.chip{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:4px;font-size:11px;font-weight:500;width:max-content}.chip.na{background:#e9ebee;color:${SV.text}}.chip.auto{background:#e6f8ee;color:#22a559}`;
const sub = (aktif, isi) => `<div class="skartu"><div class="subm">${SUB.map((n, k) =>
  `<div class="si${n === aktif ? " on" : ""}" id="sub-${n.toLowerCase().replace(/\W+/g, "-")}" style="top:${24 + k * 27.6}px">${n}</div>`).join("")}</div>${isi}</div>`;
const settings = (aktif, isi) => halaman(dasborCss + setCss, dasbor("Settings", "Settings", sub(aktif, isi)));
const garis = (w, h = 10, mb = 22) => `<div style="width:${w}px;height:${h}px;border-radius:${h / 2}px;background:#e9edf2;margin-bottom:${mb}px"></div>`;
const bisnisIsi = `<div class="sk"><h2 style="margin-bottom:28px">Bisnis</h2>${[140, 420, 140, 420, 140, 300, 140, 420].map((w, k) => garis(w, k % 2 ? 36 : 10, k % 2 ? 26 : 12)).join("")}</div>`;
const LOGO = {
  QRIS: `<span style="font:900 11px Arial;letter-spacing:-.5px;color:#111;border:1.5px solid #111;padding:1px 2px">QRIS</span>`,
  "ALL E-Payment": `<span style="width:28px;height:20px;border-radius:4px;background:#2d6fb7;display:grid;place-items:center;color:#f7d949;font:700 13px Arial">e</span>`,
  PayLink: ik(L.Link, 24, "#4b5563", 2), "Credit Card": `<span style="display:flex;gap:2px"><i style="width:14px;height:10px;background:#1a3d8f;display:block"></i><i style="width:14px;height:10px;border-radius:50%;background:#eb6b2d;display:block"></i></span>`,
  Alfamart: `<span style="font:800 9px Arial;color:#d4202a;border-bottom:2px solid #1f4fa0">Alfamart</span>`, OVO: `<span style="width:22px;height:22px;border-radius:50%;border:4px solid #4c2a86"></span>`,
  DANA: `<span style="width:22px;height:22px;border-radius:50%;background:#1d8bea;display:grid;place-items:center">${ik(L.Wallet, 12, "#fff")}</span>`,
  ShopeePay: `<span style="width:20px;height:22px;border-radius:3px;background:#ee4d2d;display:grid;place-items:center;color:#fff;font:700 12px Arial">S</span>` };
const pmIsi = `<div class="sk"><h2>Payment Methods</h2><div class="pmh"><span>Method</span><span>Provider</span></div><div id="pm-daftar">${Object.keys(LOGO).map((n) =>
  `<div class="pm"><span class="nm"><span class="lg">${LOGO[n]}</span>${n}</span><span class="chip ${n === "PayLink" ? "auto" : "na"}"${n === "QRIS" ? ' id="unavail"' : ""}>${n === "PayLink" ? "Automatic" : "Unavailable"}</span>
<span>${n === "PayLink" ? "" : ik(L.Settings, 20, SV.blue)}</span></div>`).join("")}</div></div>`;
const VSTEP = [["Verifikasi identitas", "Verifikasi KTP dan wajah pemilik bisnis melalui Verihubs."], ["Verifikasi identitas pajak", "Pencocokan otomatis NIK/NPWP dengan registri wajib pajak."],
  ["Profil bisnis", "Informasi bisnis dan pernyataan kepatuhan diperiksa berdasarkan Ketentuan Layanan Scalev."]];
const verifIsi = (selesai) => `<div class="sk"><h2>Verifikasi Bisnis</h2><div class="s">Lengkapi tiga langkah verifikasi untuk mengonfirmasi identitas pemilik dan profil bisnis.</div>
<div class="info">${ik(L.Info, 20, SV.blue)}<div><b>Kenapa bisnis perlu diverifikasi?</b><p>Verifikasi membuka pembayaran online untuk pembeli dan pencairan dana ke rekening Anda.</p><a>Pelajari alasannya</a></div></div>
<div id="langkah">${VSTEP.map(([t, d], k) => `<div class="vl${!selesai && k ? " redup" : ""}" id="vl-${k + 1}"><span class="n${selesai ? " ok" : ""}">${selesai ? ik(L.Check, 16, "#fff", 3) : k + 1}</span>
<div><b>${t}</b><span class="c${selesai ? " ok" : ""}">${selesai ? "Selesai" : "Belum selesai"}</span><div class="d">${d}</div>${!selesai && k ? `<div class="w">Selesaikan langkah sebelumnya terlebih dahulu.</div>` : ""}</div>
${!selesai && !k ? `<span class="btn" id="mulai">Mulai</span>` : ""}</div>`).join("")}</div></div>`;

// ---- Products (01) ----
const prodCss = `.cp{position:absolute;left:24px;top:12px}.cprod{position:absolute;right:64px;top:21px;display:flex;align-items:center;gap:8px;font-size:12px;color:#a6adb7}
.saring{position:absolute;right:24px;top:12px;width:34px;height:34px;border:1px solid #dbdfe5;border-radius:6px;background:#f6f9fc;display:grid;place-items:center}
.tabel{position:absolute;left:280px;width:976px;top:140px}.th,.pr{display:grid;grid-template-columns:330px 44px 96px 128px 170px 130px 1fr;align-items:center;padding-left:16px}
.th{font-size:12px;font-weight:500;color:${SV.mute};height:36px}.pr{height:84px;background:#fff;border-radius:6px;margin-bottom:10px;font-size:14px;color:${SV.title}}
.rapat .pr{height:52px;margin-bottom:5px;font-size:13px}.rapat .pr .th2{width:36px;height:36px}.rapat .pr .fl{margin-top:2px}
.pr .nm{display:flex;align-items:center;gap:12px;color:${SV.link};font-weight:500}.pr .th2{width:48px;height:48px;border-radius:4px;background:#f1f3f5;display:grid;place-items:center;flex:none}
.pr small{font-size:12px;color:${SV.off}}.pr .fl{display:inline-block;margin-top:4px;font-size:10px;font-weight:500;color:${SV.link};background:#e8f6fb;border-radius:4px;padding:2px 6px}`;
// Jam Terakhir Diubah: paket 21.12, add-on dibuat berurutan tiap 3 menit mulai 21.20.
const JAM = Object.fromEntries([[PRODUK, "21.12"], ...ADDON_SEMUA.map(([n], k) => [n, `21.${20 + 3 * k}`])]);
const prodRow = ([n, v], k) => `<div class="pr" id="baris-${k}"><span class="nm"><span class="th2">${ik(L.Image, 16, "#9aa3ad")}</span><span id="nama-${k}">${amp(n)}</span></span><span>${ik(L.ExternalLink, 18, SV.tx)}</span>
<span>${v} <small>Varian</small></span><span>Digital<br><span class="fl">File</span></span><span>1 Des 2026, ${JAM[n]}</span><span style="color:${SV.mute}">-</span><span style="text-align:right;padding-right:18px">${ik(L.Ellipsis, 20, SV.title, 2.5).replace("<svg", '<svg style="display:inline"')}</span></div>`;
const products = (rows, rapat) => halaman(dasborCss + prodCss, dasbor("Products", "Products", `<div class="band" style="top:60px"><span class="btn cp" id="create">+ Create Product</span>
<div class="cprod">${ik(L.Search, 16, SV.sub)}Cari produk...</div><div class="saring">${ik(L.Funnel, 16, SV.tx)}</div></div>
<div class="tabel${rapat ? " rapat" : ""}"><div class="th"><span>Nama Produk</span><span></span><span>Varian</span><span>Jenis Produk</span><span>Terakhir Diubah</span><span>Collaboration</span></div>${rows.map(prodRow).join("")}</div>`));
const P_PAKET = [PRODUK, 3], P_ADD = ADDON_SEMUA.map(([n]) => [n, 1]);

// ---- Create Product (02, 03, 24, 25) dan jendela Your Product is live (26) ----
const formCss = `.gulir{position:absolute;left:256px;right:0;top:120px;bottom:0;overflow:hidden}.kol{position:absolute;left:24px;top:20px;width:636px;padding-bottom:400px}
.kanan{position:absolute;left:936px;top:140px;width:320px;background:#fff;border-radius:6px;padding:24px 20px}
.tokosel{height:42px;border:1px solid ${SV.field};border-radius:4px;display:flex;align-items:center;gap:8px;padding:0 10px 0 6px;font-size:14px;color:${SV.title}}
.tokosel .ch{display:flex;align-items:center;gap:7px;background:#f7f9fc;border-radius:4px;padding:5px 8px}.tokosel .cv{margin-left:auto}
.ed{border:1px solid ${SV.field};border-radius:4px;margin-bottom:26px;overflow:hidden}.ed .tl{background:#f1f2f4;padding:10px 12px 6px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:13px;color:#3d3d3d}
.ed .tl b{font:700 14px Georgia,serif;width:14px;text-align:center}.ed .ar{height:82px;background:${SV.fieldBg};padding:14px;font:italic 15px Roboto;color:${SV.sub}}
.ta{height:68px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};padding:12px;font-size:14px;color:${SV.ph}}
.nilai{height:40px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};display:flex;align-items:center;gap:6px;padding:0 10px;font-size:14px;color:${SV.title};margin-bottom:18px;white-space:nowrap}
.cv2{display:inline-flex;align-items:center;gap:5px;padding:3px 6px;background:#fff;border-radius:4px}.cv2 .x{color:#d42a2a;font-weight:700;font-size:15px;line-height:1}
.hr{height:1px;background:${SV.field};margin:0 0 18px}.lnk{font-size:12px;font-weight:500;color:${SV.link}}
.catat{background:#f3f5f7;border-radius:4px;padding:11px 12px;font-size:11px;color:${SV.tx};margin-bottom:24px}
.dvh{display:flex;align-items:center;gap:10px;margin-bottom:20px}.dvh h3{margin:0}.dvh .bd{margin-left:auto;font-size:11px;color:#3d6b5a;background:#e1f0ea;border-radius:4px;padding:6px 8px}.dvh .um{font-size:14px;color:${SV.link};font-weight:500}
.var{border-top:1px solid ${SV.field};padding-top:18px;margin-top:4px}.var .vh{display:flex;align-items:center;gap:12px;font-size:16px;color:${SV.title};margin-bottom:16px}
.var .new{font-size:11px;color:#3a9b5c;background:#e6f6ec;border-radius:4px;padding:3px 7px}.var .sw{width:33px;height:18px}.var .sw::after{width:14px;height:14px}.var .sw.on::after{left:17px}
.dua{display:grid;grid-template-columns:1fr 1fr;gap:16px}.dua .fld{margin-bottom:16px}.harga{justify-content:flex-end}.live{left:370px;top:86px;width:541px;padding:24px 20px 16px;text-align:center}
.live .x{position:absolute;right:16px;top:14px}.live h2{margin:16px 0 10px;font-size:22px;font-weight:500;color:#1f2937}.live p{margin:0 0 14px;font-size:14px;color:#4b5563}
.url{display:flex;height:40px;border:1px solid #d1d5db;border-radius:6px;overflow:hidden;margin-top:24px;text-align:left}.url span{flex:1;display:flex;align-items:center;padding:0 10px;font-size:13.5px;color:#111827;white-space:nowrap;overflow:hidden}
.url b{display:flex;align-items:center;gap:6px;padding:0 10px;background:#eef0f3;font-size:14px;font-weight:500;color:#111827}.vp{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:14px;color:${SV.link}}
.aktif{display:flex;gap:16px;text-align:left;background:#ebf6fa;border-radius:4px;padding:18px 18px;margin-top:16px}.aktif b{display:block;font-size:14px;color:#111827;margin-bottom:6px}.aktif p{margin:0 0 12px;font-size:14px;color:#111827;line-height:1.45}`;
const tile = (id, label, on) => `<div class="opsi${on ? " on" : ""}" id="${id}">${label}<span class="rd"></span></div>`;
const EDITOR = `<div class="ed"><div class="tl"><b>B</b><i style="font:italic 700 14px Georgia">I</i><span>A</span><span>A</span><u>U</u><s>S</s>${ik(L.Link, 15, "#3d3d3d")}${ik(L.ListOrdered, 15, "#3d3d3d")}${ik(L.List, 15, "#3d3d3d")}${ik(L.AlignLeft, 15, "#3d3d3d")}
<span>Normal &#8597;</span><span>16px &#8597;</span><span>Page Font &#8597;</span><span>1.5 &#8597;</span>${ik(L.Image, 15, "#3d3d3d")}${ik(L.Smile, 15, "#3d3d3d")}</div><div class="ar">Insert text here ...</div></div>`;
// o: { nama, publik, beberapa, opsi ("Size" | "Paket"), small, nilai (jumlah paket diketik), harga (jumlah harga diisi), satu (harga add-on) }
function form(o) {
  const nilai = o.opsi === "Size" || o.small ? `<span class="cv2">${ik(L.ImagePlus, 14, SV.link)}Small${ik(L.Pencil, 12, SV.link)}<span class="x" id="small-x">&times;</span></span>` : "";
  const chips = PAKET.slice(0, o.nilai ?? 0).map(([n], k) => `<span class="cv2" id="chip-${k}">${ik(L.GripVertical, 13, SV.sub)}${ik(L.ImagePlus, 14, SV.link)}${n}${ik(L.Pencil, 12, SV.link)}<span class="x">&times;</span></span>`).join("");
  const kosong = (o.nilai ?? 0) < 3 ? `<span style="color:${SV.ph};margin-left:4px">Tulis variasi opsi produk ...</span>` : `<span style="color:${SV.ph};margin-left:4px">Tulis variasi ...</span>`;
  return `<div class="kartu" id="k-nama"><div class="lbl">Name <i>*</i></div><div class="fld${o.nama ? "" : " ph"}" id="f-name">${o.nama ? amp(o.nama) : "Enter name..."}</div>
<div class="lbl">Public Name (for Product Page) <i>*</i></div><div class="fld${o.publik ? "" : " ph"}" id="f-public">${o.publik ? amp(o.publik) : "Enter public name..."}</div>
<div class="lbl">Description ${ik(L.Info, 13, SV.sub)}</div>${EDITOR}<div class="lbl">Short Description ${ik(L.Info, 13, SV.sub)}</div><div class="ta">Tulis deskripsi singkat produk ...</div></div>
<div class="kartu" id="k-produk"><h3>Product</h3><div class="lbl">Pilih Jenis Produk</div><div class="pilih">${tile("digital", "Digital", true)}${tile("physical", "Physical")}</div></div>
<div class="kartu" id="k-inv"><h3>Inventory Setup</h3><div class="lbl">Pencatatan Inventori</div><div class="pilih">${tile("tidak-dicatat", "Tidak Dicatat di Inventori", true)}${tile("tercatat", "Tercatat di Inventori")}</div></div>
<div class="kartu" id="k-var"><h3>Variants Setup</h3><div class="lbl">Jumlah Varian</div><div class="pilih" style="margin-bottom:${o.beberapa || o.satu ? 24 : 0}px">${tile("satu", "Satu Varian", !o.beberapa)}${tile("beberapa", "Beberapa Varian", o.beberapa)}</div>
${o.beberapa ? `<div id="opsi-blok"><div class="lbl">Opsi Produk <i>*</i></div><div class="fld${o.small ? " fokus" : ""}" id="f-opsi" style="margin-bottom:8px">${o.opsi}</div>
<div class="nilai" id="f-nilai">${nilai}${chips}${kosong}</div></div><div class="hr"></div><div class="lnk">+ Tambah Opsi Produk</div>` : ""}
${o.satu ? `<div class="dua" id="satu-harga"><div><div class="lbl">Harga (Rp) <i>*</i></div><div class="fld harga" id="f-harga">${o.satu}</div></div><div><div class="lbl">Kode SKU</div><div class="fld ph">Contoh: 000198LKJ</div></div></div>` : ""}</div>
${o.beberapa ? `<div class="kartu" id="k-daftar"><div class="catat">Belum ada foto utama dipilih. Pilih satu foto untuk dijadikan foto utama produk.</div>
<div class="dvh"><h3>Daftar Varian</h3><span class="bd" id="jumlah-varian">${Math.max(1, o.nilai ?? 0)} Varian Produk</span><span class="um">Ubah Massal</span></div>
${(o.nilai ? PAKET.slice(0, o.nilai) : [["Small"]]).map(([n, h], k) => `<div class="var" id="var-${k}"><div class="vh"><span class="sw on"></span>${n}<span class="new">New</span></div>
<div class="dua"><div><div class="lbl">Harga (Rp) <i>*</i></div><div class="fld harga${k === (o.harga ?? 0) - 1 ? " fokus" : ""}" id="harga-${k}">${k < (o.harga ?? 0) ? h : ""}</div></div><div><div class="lbl">Kode SKU</div><div class="fld ph">Contoh: 000198LKJ</div></div></div></div>`).join("")}</div>` : ""}`;
}
const createPage = (o, gulir, extra = "") => halaman(dasborCss + formCss, dasbor("Products", "Create Product", `<div class="band" style="top:60px"><span class="jejak"><a>Products</a> / Create Product</span>
<span style="position:absolute;right:24px;top:12px;display:flex;gap:12px"><span class="btn ghost" style="height:34px">Cancel</span><span class="btn${o.nama ? "" : " off"}" id="save" style="height:34px">Save</span></span></div>
<div class="gulir"><div class="kol">${form(o)}</div></div>
<div class="kanan" id="toko"><div class="lbl" style="color:${SV.tx}">Tambahkan Produk Ini ke Toko</div><div class="tokosel" id="toko-pilih"><span class="ch">${TOKO}${ik(L.CircleCheck, 16, "#22a559")}${ik(L.X, 16, "#d42a2a", 3)}</span>
<span class="cv">${ik(L.ChevronDown, 14, SV.mute)}</span></div></div>${extra}`), gulir ? [[".gulir", gulir[0], gulir[1]]] : []);
const live = `<div class="veil" style="backdrop-filter:blur(2px)"></div><div class="dlg live" id="live"><span class="x">${ik(L.X, 16, "#d42a2a", 3)}</span>
<div style="width:40px;height:40px;border-radius:50%;background:#3c9a6b;display:grid;place-items:center;margin:8px auto 0">${ik(L.Check, 24, "#fff", 3)}</div><h2>${PRODUK}</h2>
<p>Your Product is live and ready for visitor</p><p>Send traffic to your page!</p><div class="url" id="url"><span>${URL}</span><b id="copy">${ik(L.Copy, 16, "#111827")}Copy URL</b></div>
<div class="vp">${ik(L.Eye, 18, SV.link)}View page</div><div class="aktif">${ik(L.Info, 18, SV.blue)}<div><b>Produkmu sudah aktif</b><p>Verifikasi identitas dan profil bisnis agar kamu bisa mencairkan dana dan mengaktifkan pembayaran online.</p>
<span class="btn">Mulai verifikasi</span></div></div><div style="text-align:right;margin-top:22px"><span class="btn" style="width:80px;height:40px">Finish</span></div></div>`;

// ---- Halaman produk (17, 28) dan Order Bump Settings (18, 18-aktif, 27; Pilih Produk Varian dari 06) ----
const detCss = `.spanduk{position:absolute;left:256px;right:0;top:60px;height:150px;background:#ebf6fa;padding:22px 20px;display:flex;gap:16px}
.spanduk b{display:block;font-size:14px;color:#111827;margin-bottom:10px}.spanduk p{margin:0 0 14px;font-size:14px;color:#111827}
.kiri{position:absolute;left:280px;width:636px;background:#fff;border-radius:6px;padding:24px}.kolkanan{position:absolute;left:936px;width:320px;bottom:0;overflow:hidden}
.kk{background:#fff;padding:22px 20px;border-bottom:1px solid #e8ebef}.kk:first-child{border-radius:6px 6px 0 0}.kk h4{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:17px;font-weight:700;color:${SV.title}}
.kk h4 a{margin-left:auto;font-size:14px;font-weight:500;color:${SV.link}}.kk p{margin:0;font-size:12px;line-height:16.5px;color:${SV.text}}
.slug{display:flex;height:42px;border:1px solid ${SV.field};border-radius:4px;margin-bottom:16px}.slug span{flex:1;display:flex;align-items:center;padding:0 12px;font-size:14px}.slug i{width:40px;border-left:1px solid ${SV.field};display:grid;place-items:center}
.ob{left:340px;width:600px}.ob .hd{display:flex;align-items:center;justify-content:space-between;padding:0 17px;height:46px;font-size:16px;font-weight:600;color:${SV.title}}
.ob .bd{padding:0 17px}.ob .ft{display:flex;justify-content:flex-end;gap:16px;padding:0 17px;height:64px;align-items:center}.ob .tx{font-size:12px;color:${SV.text};line-height:15px;margin:6px 0 20px}
.kuning{background:#fff8e8;border-radius:4px;padding:10px 12px;font-size:12px;line-height:18px;color:${SV.ink}}.kuning b{display:block}
.obsw{display:flex;align-items:center;gap:10px;border:1px solid ${SV.field};border-radius:6px;padding:12px;margin:16px 0 18px}.obsw .tl{width:32px;height:32px;border-radius:6px;background:#f0d876;display:grid;place-items:center}
.obsw b{display:block;font-size:13px;color:${SV.title}}.obsw small{font-size:12px;color:${SV.text}}.obsw .sw{margin-left:auto;width:31px}
.biru{display:flex;gap:14px;background:#ebf6fa;border-radius:6px;padding:18px 16px;font-size:14px;line-height:20px;color:#223548;margin-bottom:18px}
.obk{border:1px solid ${SV.field};border-radius:6px;margin-bottom:12px;overflow:hidden}.obk.buka{border-color:#3b8fd0}.obk .kp{display:flex;align-items:center;gap:10px;height:38px;background:#f3f5f7;padding:0 12px;font-size:13px;font-weight:600;color:${SV.title}}
.obk .kp .no{width:18px;height:18px;border-radius:4px;background:#f0d876;display:grid;place-items:center;font-size:11px;font-weight:700;color:#3d3d3d}.obk .kp svg:last-child{margin-left:auto}
.obk .is{padding:18px 16px 8px}.sel{justify-content:space-between}.ede{border:1px solid ${SV.field};border-radius:4px;margin-bottom:24px;overflow:hidden}
.ede .tg{display:flex;justify-content:center;align-items:center;gap:10px;padding:10px;background:#f7f8fa;font-size:13px}.ede .tl{background:#f7f8fa;padding:2px 14px 10px;display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;color:#3d3d3d}
.ede .ar{height:120px;padding:12px 14px;font:italic 15px Roboto;color:${SV.sub}}.gbr{width:120px;height:56px;border:1px dashed #c9ced6;border-radius:4px;background:${SV.fieldBg};display:grid;place-items:center;margin-bottom:18px}
.auto{display:flex;align-items:center;height:52px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};padding:0 16px;font-size:14px;font-weight:500;color:${SV.title};margin-bottom:16px}.auto .sw{margin-left:auto}
.tob{height:40px;border:1px solid #3b8fd0;border-radius:4px;display:grid;place-items:center;font-size:14px;font-weight:500;color:${SV.link};margin-bottom:20px}
.pk{left:424px;top:58px;width:431px;height:599px;padding:18px 17px}.pk .hd{display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:600;color:${SV.title}}.pk .hd small{font-size:12px;font-weight:400;color:${SV.text}}
.pk .cr{display:flex;align-items:center;gap:12px;height:46px;border:1px solid ${SV.field};border-radius:4px;padding:0 14px;font-size:15px;color:${SV.ph};margin:22px 0 14px}
.pk .pr2{display:flex;align-items:center;height:46px;background:${SV.fieldBg};border-radius:4px;padding:0 16px;margin-bottom:8px;font-size:14px;font-weight:500;color:${SV.title}}.pk .pr2 .cek{margin-left:auto}
.pk .ft{position:absolute;right:17px;bottom:16px;display:flex;gap:16px}`;
const kanan = [
  ["pdp", `<h4>Product Detail Page</h4><div class="lbl">Slug URL <i>*</i></div><div class="slug"><span>${SLUG}</span><i>${ik(L.Check, 15, SV.sub)}</i></div>
<div class="lbl" style="color:${SV.dark};margin-bottom:12px">Stores selling this product</div><p>Each store with a custom domain has its own public link, all sharing the slug above.</p>
<div class="row" style="gap:8px;margin-top:16px;font-size:14px;font-weight:600">${ik(L.Store, 16, SV.title)}${TOKO}${ik(L.ExternalLink, 13, SV.link)}</div>
<div class="row" style="gap:6px;margin:8px 0 16px 24px;font-size:12px;color:${SV.link};white-space:nowrap">${ik(L.Link, 12, SV.link)}${DOMAIN}/p/${SLUG.slice(0, 18)}…${ik(L.Copy, 13, SV.sub)}</div>
<div class="btn garis" id="edit-konten" style="display:flex;height:41px">Edit konten halaman detail</div>`],
  ["mailev", `<h4>Mailev Email Series ${ik(L.Lock, 13, "#e0a23a")}<a>Integrate</a></h4><p>Kamu bisa memasukkan pembeli dari produk ini ke dalam suatu <i>email series</i> berdasarkan perubahan status pesanan yang terdapat produk ini di dalamnya.</p>
<p style="color:${SV.link};font-weight:500;margin-top:10px">Klik untuk lihat detail &rarr;</p>`],
  ["related", `<h4>Related Product<a>Open</a></h4><p>Pilih produk lain yang direkomendasikan di keranjang saat pembeli menambahkan produk ini, agar peluang pembelian tambahan makin besar.</p>`],
  ["orderbump", `<h4>Order Bump<a id="ob-open">Open</a></h4><p>Tawarkan hingga 3 produk/bundle tambahan di halaman produk ini, yang ikut masuk ke keranjang saat pembeli mencentangnya.</p>`],
  ["collab", `<h4>Collaboration<a>Open</a></h4><p>Atur bagaimana marketer dapat mempromosikan dan menjual produk Anda melalui program affiliate, affiliate pro, atau dropfiliate.</p>`],
  ["followup", `<h4>Follow Up Text<a>Open</a></h4><p>Kamu bisa mengirimkan chat otomatis kepada pembeli berdasarkan template yang kamu buat dan kirimkan.</p>`]];
// o: { spanduk, kanan: id kartu kanan teratas, geser: menu sidebar digulir (px) }
function detail(o, extra = "", gulir = []) {
  const top = o.spanduk ? 210 : 60;
  return halaman(dasborCss + formCss + detCss, dasbor("Products", PRODUK, `${o.spanduk ? `<div class="spanduk">${ik(L.Info, 18, SV.blue)}<div><b>Produkmu sudah aktif</b>
<p>Verifikasi identitas dan profil bisnis agar kamu bisa mencairkan dana dan mengaktifkan pembayaran online.</p><span class="btn">Mulai verifikasi</span></div></div>` : ""}
<div class="band" style="top:${top}px"><span class="jejak"><a>Products</a> / ${PRODUK}</span><span class="btn garis" style="position:absolute;left:${24 + 12 + 196}px;top:13px;height:34px;font-size:13px">${ik(L.ChartColumn, 14, SV.link)}View analytics</span>
<span class="btn off" style="position:absolute;right:24px;top:13px;height:34px;font-size:13px">Simpan</span></div>
<div class="kiri" style="top:${top + 80}px"><div class="lbl">Name <i>*</i></div><div class="fld">${PRODUK}</div><div class="lbl">Public Name (for Product Page) <i>*</i></div><div class="fld">${PUBLIK}</div>
<div class="lbl">Description ${ik(L.Info, 13, SV.sub)}</div>${EDITOR}</div>
<div class="kolkanan" id="kolkanan" style="top:${top + 80}px">${kanan.map(([id, h]) => `<div class="kk" id="kk-${id}">${h}</div>`).join("")}</div>${extra}`, o.geser ?? 0), [["#kolkanan", "#kk-" + o.kanan, 0], ...gulir]);
}
const OB_TEKS = `<div class="tx">Tawarkan produk/bundle tambahan di halaman produk ini. Pembeli bisa mencentangnya, lalu ikut masuk ke keranjang bersama ${PRODUK}.</div>
<div class="kuning"><b>Pilih produk/bundle dari toko yang sama dengan ${PRODUK}</b>Produk/bundle dari toko lain tidak akan tampil sebagai order bump.<br>Produk kolaborasi dan bundel dari bisnis lain tidak bisa dijadikan order bump.</div>`;
const obSwitch = (on) => `<div class="obsw" id="ob-sakelar"><span class="tl">${ik(L.ShoppingCart, 16, "#3d3d3d")}</span><div><b>Order Bump</b><small>Tawarkan hingga 3 produk tambahan di Checkout Page.</small></div><span class="sw${on ? " on" : ""}" id="ob-sw"></span></div>`;
const selek = (id, v, ph) => `<div class="fld sel${ph ? " ph" : ""}" id="${id}" style="margin-bottom:20px">${amp(v)}${ik(L.ChevronDown, 14, SV.mute)}</div>`;
const EDE = `<div class="ede"><div class="tg"><span class="sw"></span>Background Editor Gelap</div><div class="tl"><b>B</b><i>I</i><span>A</span><u>U</u><s>S</s><span>Normal &#8597;</span><span>16px &#8597;</span><span>Page Font &#8597;</span><span>1.0 &#8597;</span></div><div class="ar">Insert text here ...</div></div>`;
// Isi satu Order Bump yang terbuka; n: nomor, o: { pilih, judul, bawah (Tambah Gambar dan Auto Centang) }.
const obIsi = (n, o) => `<div class="obk buka" id="obk-${n}"><div class="kp" id="obkp-${n}"><span class="no">${n}</span>${o.judul ? amp(o.judul) : `Order Bump ${n}`}${ik(L.ChevronUp, 14, SV.sub)}</div><div class="is">
<div class="lbl">Produk atau Bundel</div>${selek("ob-jenis", "Produk")}<div class="lbl">Pilih Produk <i>*</i></div>${selek("ob-pilih-" + n, o.pilih || "Pilih Produk", !o.pilih)}
<div class="lbl">Judul Penawaran</div><div class="fld${o.judul ? "" : " ph"}${o.fokus ? " fokus" : ""}" id="ob-judul-${n}" style="margin-bottom:20px">${o.judul ? amp(o.judul) : "Cth: Produk Kekinian Hanya Rp200.000"}</div>
<div class="lbl">Deskripsi</div>${EDE}<div class="lbl">Tambah Gambar</div><div class="gbr">${ik(L.Plus, 18, SV.sub)}</div>
<div class="auto" id="ob-auto">Auto Centang Order Bump<span class="sw" id="ob-auto-sw"></span></div></div></div>`;
const obKecil = (n, judul) => `<div class="obk" id="obk-${n}"><div class="kp"><span class="no">${n}</span>${amp(judul)}${ik(L.ChevronDown, 14, SV.sub)}</div></div>`;
// st: "off" | { pilih, judul, tiga, gulir }
function obDialog(st) {
  if (st === "off") return `<div class="veil"></div><div class="dlg ob" id="ob" style="top:128px"><div class="hd">Order Bump Settings${ik(L.X, 16, "#d42a2a", 3)}</div><div class="bd">${OB_TEKS}${obSwitch(false)}
<div class="biru">${ik(L.Info, 18, SV.blue)}<span>Order Bump ditawarkan sebelum form dikirim dan masuk ke tagihan checkout yang sama. Aktifkan untuk menawarkan satu produk tambahan di dalam form checkout.</span></div></div>
<div class="ft"><span class="btn ghost" style="width:77px;height:41px">Close</span><span class="btn" style="width:80px;height:41px">Save</span></div></div>`;
  const isi = st.tiga ? obKecil(1, ADDON[0][2]) + obKecil(2, ADDON[1][2]) + obIsi(3, { pilih: ADDON[2][0], judul: ADDON[2][2], fokus: true })
    : obIsi(1, st) + `<div class="tob" id="tambah-ob">+ Tambah Order Bump (1/3)</div>`;
  return `<div class="veil"></div><div class="dlg ob" id="ob" style="top:12px;height:691px"><div class="hd" style="border-bottom:1px solid #e8ebef">Order Bump Settings${ik(L.X, 16, "#d42a2a", 3)}</div>
<div class="bd" id="ob-badan" style="height:580px;overflow:hidden;padding-top:6px">${OB_TEKS}${obSwitch(true)}
<div class="biru">${ik(L.Info, 18, SV.blue)}<span>Order Bump ditawarkan sebelum form dikirim dan masuk ke tagihan checkout yang sama.</span></div>${isi}<div style="height:300px"></div></div>
<div class="ft" style="border-top:1px solid #e8ebef"><span class="btn ghost" style="width:77px;height:40px">Close</span><span class="btn" id="ob-save" style="width:80px;height:40px">Save</span></div></div>`;
}
const picker = (cek) => `<div class="veil" style="z-index:7"></div><div class="dlg pk" id="picker" style="z-index:8"><div class="hd">Pilih Produk Varian<small>${cek ? 1 : 0} Dipilih</small></div>
<div class="cr">${ik(L.Search, 18, SV.title)}Pencarian Produk</div>${ADDON_SEMUA.map(([n], k) => `<div class="pr2" id="pk-${k}">${amp(n)}<span class="cek${cek && !k ? " on" : ""}" id="pk-cek-${k}">${cek && !k ? ik(L.Check, 12, "#fff", 3) : ""}</span></div>`).join("")}
<div class="ft"><span class="btn ghost" style="width:80px;height:42px">Cancel</span><span class="btn" id="pk-simpan" style="width:79px;height:42px">Simpan</span></div></div>`;
const obPage = (st, gulir, d = 6) => detail({ spanduk: true, kanan: "related" }, obDialog(st) + (st.picker ? picker(st.picker === "cek") : ""), gulir ? [["#ob-badan", gulir, d]] : []);

// ---- Bundles (04) dan Tambah Bundel (05-08): bundel paket hemat ----
const bdCss = `.kosong{position:absolute;left:280px;top:140px;width:976px;height:552px;border:1.5px dashed ${SV.field};border-radius:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.kosong .bi{width:52px;height:52px;border-radius:50%;background:#eaf4fa;display:grid;place-items:center;margin-bottom:22px}.kosong b{font-size:16px;color:${SV.ink}}.kosong small{font-size:13px;color:${SV.sub};margin:8px 0 22px}
.foto{width:116px;height:92px;border:1px solid ${SV.line};border-radius:4px;display:grid;place-items:center}
.bh,.br{display:grid;grid-template-columns:1fr 90px 110px 34px;align-items:center}.bh{font-size:12px;font-weight:500;color:${SV.sub};padding-bottom:12px;border-bottom:1px solid ${SV.line}}
.br{height:60px;border-bottom:1px solid ${SV.line};font-size:14px;font-weight:600;color:${SV.title}}.br .j{width:66px;height:36px;border-radius:4px;background:#eef1f5;display:flex;align-items:center;padding:0 12px;font-weight:400;justify-self:center}
.br .s{text-align:right;white-space:nowrap}.br svg{justify-self:end}.bf{display:flex;align-items:center;justify-content:space-between;padding-top:16px}
.bf .tot{font-size:20px;font-weight:700;color:${SV.ink}}.bf .tot span{color:${SV.off};margin-right:10px}
.ohr{display:grid;grid-template-columns:1fr 140px 24px;gap:12px;align-items:end}.ohr .fld{margin-bottom:0}.ohr svg{margin-bottom:12px}
.pk .pv{display:flex;align-items:center;height:40px;margin:0 0 4px 16px;border:1px solid ${SV.line};border-radius:4px;padding:0 16px;font-size:14px;color:${SV.dark}}
.pk .hg{margin-left:auto;margin-right:14px;font-size:13px;font-weight:400;color:${SV.sub}}.pk .hg + .cek{margin-left:0}`;
const bundles = halaman(dasborCss + prodCss + bdCss, dasbor("Bundles", "Bundles", `<div class="band" style="top:60px"><span class="btn cp" id="create-bundle">+ Create Bundle</span>
<div class="cprod" style="right:24px">${ik(L.Search, 16, SV.sub)}Cari bundel...</div></div><div class="kosong"><span class="bi">${ik(L.Info, 20, SV.blue)}</span><b>Hmm.. It seems you don't have any bundel yet</b>
<small>Let's create your first bundel</small><span class="btn">+ Buat Bundel</span></div>`));
const cek = (on, id) => `<span class="cek${on ? " on" : ""}" id="${id}">${on ? ik(L.Check, 12, "#fff", 3) : ""}</span>`;
// n: jumlah yang dicentang (1 = Paket Lengkap, 2 = juga Tambahan: Live streaming & video); baris add-on di bawahnya terpotong.
const pickerBundel = (n) => `<div class="veil" style="z-index:7"></div><div class="dlg pk" id="pkb" style="z-index:8"><div class="hd">Pilih Produk Varian<small>${n} Dipilih</small></div>
<div class="cr">${ik(L.Search, 18, SV.title)}Pencarian Produk</div><div class="pr2" id="pkb-produk">${PRODUK}<span style="margin-left:auto">${ik(L.ChevronUp, 14, SV.mute)}</span></div>
${PAKET.map(([v, h], k) => `<div class="pv" id="pkb-v${k}">${v}<span class="hg">Rp ${h}</span>${cek(n >= 1 && k === 1, "pkb-cek-v" + k)}</div>`).join("")}
${ADDON_SEMUA.slice(0, 4).map(([a, h], k) => `<div class="pr2" id="pkb-a${k}">${amp(a)}<span class="hg">Rp ${h}</span>${cek(n >= 2 && !k, "pkb-cek-a" + k)}</div>`).join("")}
<div class="ft"><span class="btn ghost" style="width:80px;height:42px">Cancel</span><span class="btn" id="pkb-simpan" style="width:79px;height:42px">Simpan</span></div></div>`;
const ISI_BUNDEL = [[`${PRODUK} - Paket Lengkap`, "229.000"], [ADDON_SEMUA[0][0], "35.000"]];
// o: { nama, picker (jumlah dicentang; tanpa = tertutup), isi, opsi: 1 baris kosong | 2 Nama | 3 Harga | 4 toko dicentang, gulir: [sasaran, jarak], geser }
function bundel(o) {
  const op = o.opsi ?? 0, fld = (id, v, ph, fokus) => `<div class="fld${v ? "" : " ph"}${fokus ? " fokus" : ""}" id="${id}">${v ? amp(v) : ph}</div>`;
  const opsi = op ? `<div class="ohr" id="opsi-baris"><div><div class="lbl">Nama</div>${fld("opsi-nama", op >= 2 && "Harga hemat", "Harga diskon", op === 2)}</div>
<div><div class="lbl">Harga</div><div class="fld harga${op === 3 ? " fokus" : ""}" id="opsi-harga">${op >= 3 ? "249.000" : "0"}</div></div>${ik(L.Trash2, 16, SV.red)}</div>
<div class="lnk" style="font-size:14px;margin:18px 0">+ Tambah Opsi Harga Bundel</div><div class="hr"></div><div style="font-size:14px;font-weight:600;color:${SV.title};margin-bottom:12px">Tambahkan Harga Bundel Ini ke Toko</div>
<div class="row" id="opsi-toko" style="gap:10px;font-size:14px;color:${SV.dark};width:max-content">${cek(op >= 4, "opsi-cek")}${TOKO}</div>`
    : `<div class="lnk" id="tambah-opsi" style="font-size:14px;display:inline-block">+ Tambah Opsi Harga Bundel</div>`;
  const isi = o.isi ? `<div class="kartu" id="k-isi"><div class="bh"><span>Isi Bundel</span><span style="text-align:center">Jumlah</span><span style="text-align:right">Subtotal</span><span></span></div>
${ISI_BUNDEL.map(([n, h], k) => `<div class="br" id="isi-${k}"><span>${amp(n)}</span><span class="j">1</span><span class="s">Rp ${h}</span>${ik(L.Trash2, 16, SV.red)}</div>`).join("")}
<div class="bf"><span class="lnk" style="font-size:14px;padding-left:12px">+ Pilih Produk</span><span class="tot" id="isi-total"><span>Total</span>Rp 264.000</span></div></div>
<div class="kartu" id="k-opsi"><h3>Opsi Harga Bundel</h3>${opsi}</div>`
    : `<div class="kartu" id="k-isi" style="padding:26px 36px"><span class="lnk" id="pilih-produk" style="font-size:14px">+ Pilih Produk</span></div>`;
  return halaman(dasborCss + formCss + detCss + bdCss, dasbor("Bundles", "Tambah Bundel", `<div class="band" style="top:60px"><span class="jejak"><a>Daftar Bundel</a> / Tambah Bundel</span>
<span style="position:absolute;right:24px;top:12px;display:flex;gap:12px"><span class="btn ghost" style="height:34px">Cancel</span><span class="btn${o.nama ? "" : " off"}" id="save" style="height:34px">Save</span></span></div>
<div class="gulir"><div class="kol"><div class="kartu" id="k-bnama"><div class="lbl">Name <i>*</i></div>${fld("f-name", o.nama && BUNDEL, "Enter name...")}
<div class="lbl">Public Name (for Form and Bundle Page) <i>*</i></div>${fld("f-public", o.nama && BUNDEL, "Enter public name...")}<div class="lbl">Identifier Code</div>${fld("f-kode", "", "Enter identifier code...")}
<div class="lbl">Description</div>${EDITOR}<div class="lbl">Foto Bundel (maks. 10 foto)</div><div class="foto">${ik(L.Image, 22, SV.link)}</div></div>${isi}</div></div>
<div class="kanan"><h3 style="margin:0 0 22px;font-size:17px;font-weight:700;color:${SV.title}">Pengaturan Bundel</h3><div class="lbl">Weight Bump (gram)</div><div class="fld">0</div>
<div class="lbl">Tags</div><div class="lnk row" style="gap:6px">${ik(L.Tag, 13, SV.link)}Add Tag</div></div>${o.picker != null ? pickerBundel(o.picker) : ""}`, o.geser ?? 0), o.gulir ? [[".gulir", ...o.gulir]] : []);
}

// ---- Toko (09) dan Add Payment Method (ui/scalev.mjs, 8 Nov) ----
const tokoCss = `.tkol{position:absolute;left:280px;top:140px;width:620px;bottom:0;overflow:hidden}.tk{background:#fff;border-radius:6px 6px 0 0;padding:24px;padding-bottom:400px}
.blok{background:#f7f9fb;border-radius:4px;padding:24px;margin-bottom:24px}.blok h3{margin:0 0 22px;font-size:18px;font-weight:700;color:${SV.title}}
.nmtk{display:flex;align-items:center;gap:22px}.nmtk .im{width:48px;height:48px;border-radius:4px;background:#fff;display:grid;place-items:center}.nmtk .in{flex:1;height:40px;border:1px solid ${SV.field};border-radius:4px;background:#fff;display:flex;align-items:center;padding:0 12px;font-size:14px}
.po{background:#fff;border-radius:6px;padding:12px 10px}.poh,.por{display:grid;grid-template-columns:1fr 70px 80px 30px;align-items:center;padding:0 12px}.poh{font-size:12px;font-weight:500;color:${SV.mute};height:44px}
.por{height:36px;font-size:13px;color:${SV.title}}.por .n{display:flex;align-items:center;gap:12px}.por small{display:block;font-size:11px;color:${SV.text};margin-top:1px}.por .im{width:24px;height:24px;border-radius:4px;background:#e5e7eb;display:grid;place-items:center;flex:none}
.por .sw{width:31px}.ln{font-size:12px;font-weight:500;color:${SV.link};padding:14px 12px 6px}.pay{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid ${SV.field};border-radius:6px;padding:16px 18px;margin-bottom:18px}
.pay .im{width:36px;height:36px;border-radius:4px;background:${SV.fieldBg};display:grid;place-items:center}.pay b{display:block;font-size:14px;font-weight:500;color:${SV.title}}.pay small{display:flex;align-items:center;gap:6px;font-size:12px;color:${SV.text};margin-top:4px}
.pay .k{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:500;color:${SV.link}}.chipb{display:inline-flex;align-items:center;gap:10px;height:44px;border:1px solid ${SV.field};border-radius:4px;background:#fff;padding:0 12px;font-size:14px;font-weight:500;margin:10px 0 18px}
.tg{width:24px;height:16px;border-radius:3px}.tkanan{position:absolute;left:916px;top:140px;width:340px;background:#fff;border-radius:6px 6px 0 0;bottom:0;overflow:hidden}.tkanan .kk{border-bottom:2px solid #e8ebef}
.ub{display:flex;align-items:center;height:42px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};padding:0 12px;font-size:14px;margin-top:10px}.ub a{margin-left:auto;font-size:12px;font-weight:500;color:${SV.link}}
.apm{left:424px;width:431px;padding:0 24px}.apm .hd{display:flex;justify-content:space-between;align-items:center;height:62px;font-size:16px;font-weight:700;color:${SV.text}}.apm .hd small{font-size:12px;font-weight:400}
.apr{border:1px solid #dbdfe5;border-radius:4px;margin-bottom:6px;overflow:hidden}.apr .h{display:flex;align-items:center;gap:8px;height:50px;background:${SV.fieldBg};padding:0 14px;font-size:14px;font-weight:500;color:${SV.title}}.apr .h svg{margin-left:auto}
.apr .in{display:flex;align-items:center;gap:8px;height:52px;margin:14px 16px;background:${SV.fieldBg};border-radius:4px;padding:0 16px;font-size:14px;font-weight:500;color:#223548}.apr .in .cek{margin-left:auto}
.apm .ft{display:flex;justify-content:flex-end;gap:16px;padding:18px 0 24px}`;
const TOKO_PROD = [[PRODUK, 3], ...P_ADD];
const PAY = [["QRIS", "#1f2937"], ["E-Wallet", "#3b82f6"], ["ALL E-Payment", "#2bb3a3"], ["Virtual Account", "#0b4ea2"], ["Cash on Delivery (COD)", "#6b8e23"], ["No Payment", "#f5a524"], ["Bank Transfer", "#1e3a8a"]];
// o: { allepay, gulir: pemilih sasaran, d: jarak sasaran dari atas, dialog: false | "tutup" | "buka" }
function toko(o) {
  const right = [["Storefront Settings", `<p>Atur tampilan storefront, aset tracking, dan interaksi yang mengirim event.</p><div class="row" style="gap:6px;margin-top:14px;font-size:14px;font-weight:500">Dapat diakses publik ${ik(L.CircleCheck, 14, "#22a559")}</div>
<div class="ub">https://${DOMAIN}<a>Copy</a></div>`], ["LMS Settings", `<p>Atur banner di halaman LMS untuk menyapa member, membagikan info kelas terbaru, atau promo khusus member.</p>`],
  ["Notification Settings", `<p>Configure WhatsApp and email notification settings to automatically notify customers.</p>`], ["Unique Code", `<p>This feature will add unique code as a discount to orders with bank transfer payment method. This code can be used to identify the order when the customer makes a payment.</p>`],
  ["Public Order Page", `<p>Settings related to order page which can be accessed by your customers publicly.</p>`]];
  const dlg = o.dialog ? `<div class="veil"></div><div class="dlg apm" id="apm" style="top:${o.dialog === "buka" ? 41 : 83}px"><div class="hd">Add Payment Method<small>${o.dialog === "buka" ? 3 : 0} selected</small></div>
${PAY.map(([n, c]) => `<div class="apr" id="ap-${n.toLowerCase().replace(/\W+/g, "-")}"><div class="h"><span class="tg" style="background:${c}"></span>${n}${ik(o.dialog === "buka" && n === "ALL E-Payment" ? L.ChevronUp : L.ChevronDown, 14, SV.mute)}</div>
${o.dialog === "buka" && n === "ALL E-Payment" ? `<div class="in" id="ap-cek-baris"><span class="tg" style="background:${c}"></span>ALL E-Payment<span class="cek on" id="ap-cek">${ik(L.Check, 12, "#fff", 3)}</span></div>` : ""}</div>`).join("")}
<div class="ft"><span class="btn ghost" style="width:80px;height:44px">Cancel</span><span class="btn" id="ap-save" style="width:80px;height:40px">Save</span></div></div>` : "";
  return halaman(dasborCss + detCss + tokoCss, dasbor("Stores", TOKO, `<div class="band" style="top:60px"><span class="jejak"><a>Stores</a> / ${TOKO}</span></div>
<div class="tkol" id="tkol"><div class="tk"><div class="blok nmtk"><span class="im">${ik(L.Image, 16, SV.mute)}</span><span class="in">${TOKO}</span><span style="font-size:14px;font-weight:500;color:${SV.grey};width:44px">Save</span></div>
<div class="blok" id="po-blok"><h3 id="po-judul">Products Offered</h3><div class="po" id="po"><div class="poh"><span>Product Name</span><span style="text-align:center">#&nbsp;of<br>variants</span><span>Visibility</span><span></span></div>
${TOKO_PROD.map(([n, v], k) => `<div class="por" id="po-${k}"><span class="n"><span class="im">${ik(L.Image, 13, "#b8c0ca")}</span><span>${amp(n)}<small>Digital</small></span></span><span style="text-align:center">${v}</span><span class="sw on"></span>${ik(L.X, 14, "#d42a2a", 3)}</div>`).join("")}
<div class="ln"><span id="add-products">+ Add Products</span></div></div><div class="po" id="po-bundel" style="margin-top:12px;padding:4px 10px 12px"><div class="por" id="po-b0"><span class="n"><span class="im">${ik(L.Layers, 13, "#b8c0ca")}</span><span>${amp(BUNDEL)}<small>Bundle</small></span></span><span style="text-align:center">1</span><span class="sw on"></span>${ik(L.X, 14, "#d42a2a", 3)}</div>
<div class="ln"><span id="add-bundles">+ Add Bundles</span></div></div></div>
<div class="blok" id="pm-blok"><h3>Payment Methods</h3>${o.allepay ? `<div class="lbl" style="margin:0">Selected Payment Methods:</div><div class="chipb" id="chip-allepay"><span class="tg" style="background:#2bb3a3"></span>ALL E-Payment${ik(L.X, 12, "#d42a2a", 3)}</div>` : ""}
<div class="pay"><span class="im">${ik(L.Link, 18, SV.sub)}</span><div><b>Pengaturan PayLink</b><small><span style="width:8px;height:8px;border-radius:50%;background:${SV.blue}"></span>Bahasa Indonesia · Pemilih bahasa nonaktif</small></div><span class="k">Kelola${ik(L.ArrowRight, 14, SV.link, 2.5)}</span></div>
<div class="lnk" id="add-pm" style="display:inline-block">+ Add Payment Method</div></div>
<div class="blok"><h3>Extra Charges</h3><p style="margin:0;font-size:12px;color:${SV.grey}">Kelola biaya tambahan yang ditagihkan kepada customer berdasarkan metode pembayaran tertentu.</p></div></div></div>
<div class="tkanan">${right.map(([t, h]) => `<div class="kk"><h4>${t}<a>Open</a></h4>${h}</div>`).join("")}</div>${dlg}`), [["#tkol", o.gulir ?? ".tk", o.gulir ? o.d ?? 20 : 0]]);
}

// ---- Product Detail Page Studio (32) ----
const STUDIO_BAGIAN = ["Akses / Yang Didapat", "Outcome List", "Audience Fit", "Product FAQ", "Testimonials"];
const AKSES_BAWAAN = [["📦", "Akses produk lengkap", "Dikirim otomatis setelah pembayaran berhasil"], ["✉️", "Konfirmasi via email", "Instruksi akses dikirim ke email pembeli"], ["✅", "Pembayaran mudah", "Checkout diproses melalui Scalev"]];
const AKSES_RINA = [["📦", "Undangan siap dibagikan", "Link undangan dan dashboard tamu dikirim lewat WhatsApp."], ["✉️", "Dikerjakan oleh Rina WO", "Kami mengisi undangan dari data yang kamu kirim."], ["✅", "Revisi 2x", "Perubahan sampai kamu puas."]];
const studioCss = `body{background:#eef1f5}.ungu{position:absolute;left:0;right:0;top:0;height:44px;background:#743ee4;color:#fff;font-size:12px;display:flex;align-items:center;padding:0 16px;gap:14px}
.ungu .lg{width:26px;height:26px;border-radius:50%;background:#fff;display:grid;place-items:center}.ungu .seg{margin-left:auto;display:flex;border:1px solid rgba(255,255,255,.7);border-radius:4px;padding:2px;font-size:11px;font-weight:600}
.ungu .seg span{padding:4px 8px;border-radius:3px}.ungu .seg span:first-child{background:#fff;color:#743ee4}.ungu .uav{width:26px;height:26px;border-radius:50%;background:#fff;color:#743ee4;display:grid;place-items:center;font-size:11px;font-weight:500}
.bar2{position:absolute;left:0;right:0;top:44px;height:48px;background:#fff;border-bottom:1px solid #dbdfe5}.tab{position:absolute;top:8px;text-align:center;font-size:12px;font-weight:500;color:${SV.text};line-height:14px}
.tab small{display:block;font-size:10px}.tab.on{color:#0f161e;font-weight:700}.tab.on::after{content:"";position:absolute;left:50%;margin-left:-14px;bottom:-11px;width:28px;height:5px;border-radius:4px 4px 0 0;background:#4face7}
.dev{position:absolute;left:794px;top:9px;display:flex;gap:4px;border:1px solid #dbdfe5;border-radius:5px;background:#f6f9fc;padding:3px}.dev span{width:26px;height:24px;border-radius:4px;display:grid;place-items:center}.dev span.on{background:#fff}
.pub{position:absolute;right:6px;top:7px;height:34px;padding:0 12px;border-radius:5px;background:${SV.blue};color:#fff;font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px}
.panel{position:absolute;left:0;top:92px;width:400px;bottom:0;background:#fff;border-right:1px solid #dbdfe5;overflow:hidden}.pin{padding:12px 16px 300px}
.psel{display:flex;gap:10px;padding-bottom:12px;border-bottom:1px solid ${SV.line};margin:0 -16px;padding:0 16px 12px}.psel .fld{flex:1;margin:0;justify-content:space-between;background:#fff}
.note{font-size:12px;line-height:18px;color:${SV.mute};margin:12px 0}.pc{display:flex;align-items:center;gap:13px;border:1px solid ${SV.line};background:${SV.fieldBg};border-radius:4px;padding:13px;margin-bottom:14px}
.pc .im{width:46px;height:46px;border-radius:4px;background:#fff;display:grid;place-items:center}.pc b{display:block;font-size:13px;color:${SV.title}}.pc small{font-size:12px;color:${SV.text}}
.acc{border:1px solid ${SV.line};border-radius:4px;margin-bottom:10px;overflow:hidden}.acc.buka{border:1.5px solid ${SV.blue}}.acc .ah{display:flex;align-items:center;justify-content:space-between;height:46px;background:${SV.fieldBg};padding:0 16px;font-size:14px;font-weight:600;color:${SV.title}}
.acc .ai{padding:12px 13px}.hide{display:flex;align-items:center;justify-content:space-between;height:35px;background:${SV.fieldBg};border-radius:4px;padding:0 12px;font-size:12px;font-weight:500;color:${SV.dark};margin-bottom:14px}
.hide .sw{width:30px}.it{border:1px solid ${SV.line};border-radius:4px;margin-bottom:8px}.it.buka{border:1.5px solid ${SV.blue}}.it .ih{display:flex;align-items:center;gap:12px;height:36px;background:#f6f8fb;padding:0 8px;font-size:13px;font-weight:700;color:${SV.title}}
.it .ih .ar{width:40px;height:22px;border-radius:4px;background:#d9dee5;display:flex;justify-content:space-around;align-items:center}.it .ih .tr{margin-left:auto;display:flex;gap:10px}
.it .ib{padding:12px 12px 14px}.it .ib .lbl{font-weight:400}.it .ib .fld{margin-bottom:14px;background:#fff}.it .ib .dsk{height:62px;border:1px solid ${SV.field};border-radius:4px;padding:10px;font-size:13px;color:${SV.title};line-height:18px}
.addak{height:41px;border:1px solid ${SV.line};border-radius:4px;display:grid;place-items:center;font-size:14px;font-weight:500;color:${SV.link}}
.pratinjau{position:absolute;left:400px;right:0;top:92px;bottom:0;overflow:hidden}.hp{position:absolute;left:244px;top:14px;width:392px;outline:1px dashed #b8c3d0;background:#fff}`;
// o: { buka: "akses" | "testi" | null, isi (Akses Rina), sembunyi, gulir }
function studio(o) {
  const akses = o.isi ? AKSES_RINA : AKSES_BAWAAN;
  const bagian = STUDIO_BAGIAN.map((b, k) => {
    const buka = (o.buka === "akses" && !k) || (o.buka === "testi" && k === 4) || (o.buka === "testi" && !k && o.isi);
    const isi = !buka ? "" : k ? `<div class="ai"><div class="hide" id="hide-baris">Sembunyikan widget ini di halaman detail<span class="sw${o.sembunyi ? " on" : ""}" id="hide-sw"></span></div></div>`
      : `<div class="ai"><div class="hide">Sembunyikan widget ini di halaman detail<span class="sw"></span></div><div class="lbl">Product Access items</div>
<div class="it buka" id="akses-1"><div class="ih"><span class="ar">${ik(L.ArrowUp, 11, SV.sub)}${ik(L.ArrowDown, 11, SV.sub)}</span>Akses 1<span class="tr">${ik(L.Trash2, 14, SV.sub)}${ik(L.ChevronUp, 13, SV.sub)}</span></div>
<div class="ib"><div class="lbl">Icon / emoji</div><div class="fld">${akses[0][0]}</div><div class="lbl">Title</div><div class="fld${o.isi ? " fokus" : ""}" id="akses-title">${akses[0][1]}</div>
<div class="lbl">Description</div><div class="dsk" id="akses-desc">${akses[0][2]}</div></div></div>
${["Akses 2", "Akses 3"].map((t) => `<div class="it"><div class="ih"><span class="ar">${ik(L.ArrowUp, 11, SV.sub)}${ik(L.ArrowDown, 11, SV.sub)}</span>${t}<span class="tr">${ik(L.Trash2, 14, SV.sub)}${ik(L.ChevronDown, 13, SV.sub)}</span></div></div>`).join("")}
<div class="addak">+ Add Akses</div></div>`;
    return `<div class="acc${buka ? " buka" : ""}" id="acc-${k}"><div class="ah" id="acc-h-${k}">${b}${ik(buka ? L.ChevronUp : L.ChevronDown, 14, SV.sub)}</div>${isi}</div>`;
  }).join("");
  return halaman(studioCss + dasborCss.replace(/body\{[^}]*\}/, "") + pdpCss, `<div class="ungu">${ik(L.X, 18, "#fff", 2.5)}<span class="lg"><img src="${SCALEV_IKON}" width="18" height="18"></span>
<span>Product Detail Page Studio &nbsp;•&nbsp; ${TOKO}</span><span class="seg"><span>Builder</span><span>HTML Mode</span></span><span>Rina</span><span class="uav">R</span></div>
<div class="bar2"><div class="tab" style="left:18px">Contents<small>Store</small></div><div class="tab on" style="left:82px">Contents<small>Product</small></div><div class="tab" style="left:146px;top:15px">Design</div><div class="tab" style="left:200px;top:15px">Settings</div>
<span style="position:absolute;left:420px;top:14px">${ik(L.PanelLeft, 20, SV.text)}</span><div class="dev"><span>${ik(L.Monitor, 13, SV.text)}</span><span>${ik(L.Tablet, 13, SV.text)}</span><span class="on">${ik(L.Smartphone, 13, SV.text)}</span></div>
<div class="pub" id="terbitkan">Simpan &amp; Terbitkan${ik(L.FileText, 14, "#fff")}</div></div>
<div class="panel" id="panel"><div class="pin"><div class="psel"><div class="fld">${PUBLIK}${ik(L.ChevronDown, 13, SV.sub)}</div><span class="btn off" style="width:80px;height:40px">Simpan</span></div>
<div class="note">Konten ini digunakan KHUSUS untuk produk terpilih, menimpa konten dari widget semua toko. Kosongkan sebuah bagian untuk memakai kembali konten dari widget setiap toko.</div>
<div class="pc"><span class="im">${ik(L.Image, 18, SV.off)}</span><div><b>${PUBLIK}</b><small>Rp 129.000 - Rp 379.000</small></div></div>${bagian}</div></div>
<div class="pratinjau"><div class="hp" id="hp" >${pdpKolom({ akses, paket: 0 })}</div></div>`, o.gulir ? [["#panel", o.gulir, 12]] : []);
}

// ---- Halaman produk pembeli (29), keranjang (30), checkout (31): desktop ----
const pdpCss = `.cek{width:16px;height:16px;border:1.5px solid #6b7280;border-radius:3px;background:#fff;flex:none;display:grid;place-items:center}.pg{font-family:"Plus Jakarta Sans",Roboto,sans-serif;color:#111827;font-feature-settings:"calt" 0}.kolom{position:absolute;left:264px;top:0;width:752px;background:#fff}
.ph{display:flex;align-items:center;justify-content:space-between;height:56px;padding:0 22px;border-bottom:1px solid #eef0f3}.logo{width:37px;height:37px;border-radius:50%;border:2px solid #374151;display:grid;place-items:center;font-size:19px;font-weight:700;color:#374151}
.cart{position:relative}.cart i{position:absolute;right:-8px;top:-9px;width:16px;height:16px;border-radius:50%;background:${SV.blue};color:#fff;font:700 10px Roboto;font-style:normal;display:grid;place-items:center}
.pgi{padding:0 32px}.pg h1{font-size:30px;font-weight:700;margin:20px 0 16px;letter-spacing:-.3px}.kotak{background:#f4f6f8;border-radius:14px;padding:12px 14px 14px}
.harga{font-size:36px;font-weight:800;letter-spacing:-.5px;margin:2px 0 14px}.pkt{background:#fff;border-radius:10px;padding:14px 12px;margin-bottom:12px}.pkt .h{display:flex;justify-content:space-between;font-size:14px;font-weight:600;margin-bottom:12px}.pkt .h span{font-weight:400;color:#6b7280}
.chips{display:flex;flex-wrap:wrap;gap:9px}.cp2{height:41px;padding:0 14px;border:1px solid #d6dae0;border-radius:6px;display:grid;place-items:center;font-size:14px;font-weight:600;background:#fff}.cp2.on{background:#f0f7fb;border:1.5px solid ${SV.blue};color:#2a7ab0}
.jml{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:10px;padding:10px 12px;font-size:14px;font-weight:600;margin-bottom:12px}.jml .st{display:flex;align-items:center;width:119px;height:38px;border:1px solid #d6dae0;border-radius:6px;justify-content:space-around;font-weight:700}
.ak{display:flex;gap:12px;background:#fff;border-radius:10px;padding:14px 12px;margin-bottom:10px}.ak .e{width:26px;height:26px;border-radius:6px;background:#f3f4f6;display:grid;place-items:center;font-size:15px}.ak b{display:block;font-size:16px;font-weight:600}.ak small{display:block;font-size:13px;color:#6b7280;margin-top:3px}
.beli{display:flex;align-items:center;justify-content:center;gap:10px;height:52px;border-radius:10px;background:${SV.blue};color:#fff;font-size:17px;font-weight:700;margin:16px 0}
.sep{height:8px;background:#f3f5f9;margin:0 -32px}.stl{border:1px solid #dbe3ea;border-radius:8px;background:#f8fbfd;padding:16px;margin:16px 0}.stl h5{margin:0 0 10px;font-size:12px;font-weight:700;color:#2f6f8f;letter-spacing:.5px}.stl div{font-size:15px;margin:9px 0}
.cocok h4,.testi h4{font-size:18px;font-weight:700;margin:22px 0 12px}.cocok div{font-size:15px;margin:10px 0;display:flex;gap:8px}.cocok span{color:#2a7ab0;font-weight:700}
.tcard{position:relative;border:1px solid #e5e7eb;border-radius:8px;padding:16px;margin-bottom:22px}.tcard .bt{color:#f2b630;font-size:18px;letter-spacing:2px}.tcard p{font-size:16px;margin:10px 0 14px;padding-bottom:14px;border-bottom:1px solid #e5e7eb}
.tcard .ps{display:flex;align-items:center;gap:10px}.tcard .ps span{width:40px;height:40px;border-radius:50%;background:#e8a33a;color:#fff;display:grid;place-items:center;font-size:13px;font-weight:600}.tcard b{display:block;font-size:15px}.tcard small{font-size:12px;color:#6b7280}
.tcard .q{position:absolute;right:16px;top:6px;font:700 50px Georgia;color:#e5e7eb}.foot{text-align:center;padding:40px 0 30px;font-size:14px;color:#6b7280}.foot b{color:#2563eb;font-size:18px}.foot div{margin-top:24px;font-size:11px;text-decoration:underline;display:flex;gap:14px;justify-content:center}`;
// o: { akses, paket (indeks terpilih), testi (tampil), keranjang (badge) }
const pdpKolom = (o) => `<div class="pg"><div class="ph"><span class="logo">R</span><span class="cart">${ik(L.ShoppingCart, 22, "#4b5563")}${o.keranjang ? "<i>1</i>" : ""}</span></div><div class="pgi"><h1>${PUBLIK}</h1>
<div class="kotak" id="kotak"><div class="harga" id="harga">Rp ${PAKET[o.paket][1]}</div><div class="pkt" id="pkt"><div class="h">Paket<span>${PAKET[o.paket][0]}</span></div><div class="chips">${PAKET.map(([n], k) =>
  `<span class="cp2${k === o.paket ? " on" : ""}" id="pkt-${k}">${n}</span>`).join("")}</div></div><div class="jml">Jumlah<span class="st"><span style="color:#c4c9d0">&minus;</span>1<span>+</span></span></div>
<div id="akses">${o.akses.map(([e, t, d]) => `<div class="ak"><span class="e">${e}</span><div><b>${t}</b><small>${d}</small></div></div>`).join("")}</div></div>
<div class="beli" id="beli">${ik(L.ShoppingCart, 19, "#fff")}Masukan Keranjang</div><div class="sep"></div>
<div class="stl"><h5>SETELAH MEMBELI, KAMU BISA</h5><div>⚡ <b>Mulai lebih cepat</b> dengan panduan yang jelas</div><div>🎯 <b>Lebih fokus</b> pada hasil yang ingin dicapai</div><div>📈 <b>Punya langkah berikutnya</b> setelah transaksi selesai</div></div><div class="sep"></div>
<div class="cocok"><h4>Cocok buat kamu yang</h4><div><span>✓</span>Butuh solusi yang praktis dan mudah diakses</div><div><span>✓</span>Ingin membeli produk dengan proses checkout yang cepat</div><div><span>✓</span>Mencari penawaran yang jelas sebelum memutuskan</div></div>
${o.testi ? `<div class="sep" style="margin-top:20px"></div><div class="testi" id="testi"><h4>Testimoni Pembeli</h4><div class="tcard"><span class="q">&ldquo;</span><div class="bt">★★★★★</div><p>Proses pembelian mudah dan akses produk cepat diterima.</p>
<div class="ps"><span>PS</span><div><b>Pelanggan Scalev</b><small>Pembeli terverifikasi</small></div></div></div></div>` : ""}</div>
<div class="foot" style="background:#f3f5f9">Powered by <b>Scalev</b><div><span>Syarat &amp; Ketentuan</span><span>Kebijakan Privasi</span><span>Kebijakan Pengembalian</span><span>Hubungi Kami</span><span>FAQ</span></div></div></div>`;
const pdp = (o, extra = "", gulir = []) => halaman(pdpCss + `body{background:#f3f5f9}.lay{position:absolute;inset:0;overflow:hidden}`,
  `<div class="lay" id="lay"><div class="kolom">${pdpKolom(o)}</div></div>${extra}`, gulir);
const BUMP = ADDON.map((a) => a[2]);
// Related Products on Cart: add-on lain di tokomu yang bukan Order Bump; dua kartu, supaya utuh di atas tombol Checkout.
const RELATED = [2, 3].map((k) => [ADDON_SEMUA[k][0], "Rp " + ADDON_SEMUA[k][1]]);
const laci = (cek) => `<div style="position:absolute;inset:0;background:rgba(15,23,42,.44)"></div><div class="pg" id="laci" style="position:absolute;right:0;top:0;bottom:0;width:393px;background:#fff">
<div style="display:flex;align-items:center;justify-content:space-between;height:55px;padding:0 16px;border-bottom:1px solid #eef0f3"><b style="font-size:16px;letter-spacing:.6px">KERANJANG</b>
<span style="width:34px;height:34px;border-radius:6px;background:#f3f4f6;display:grid;place-items:center">${ik(L.X, 15, "#4b5563")}</span></div>
<div id="item" style="margin:13px 12px 0;border:1px solid #e5e7eb;border-radius:8px;padding-bottom:12px"><div style="display:flex;gap:14px;padding:13px 12px 0 15px">
<span style="width:56px;height:56px;border-radius:8px;background:#f3f4f6;flex:none"></span><div style="flex:1"><div style="display:flex;justify-content:space-between;font-size:14px;font-weight:600;line-height:19px">
<span style="max-width:170px">${PRODUK} - Paket Lengkap</span><span style="white-space:nowrap">Rp 229.000</span></div><div style="font-size:11px;color:#9ca3af;margin-top:3px">${PRODUK}</div>
<div style="display:flex;align-items:center;gap:12px;margin:8px 0 12px"><span style="display:flex;align-items:center;justify-content:space-around;width:90px;height:30px;border:1px solid #e5e7eb;border-radius:6px;font-size:13px;font-weight:600"><span style="color:#c4c9d0">&minus;</span>1<span>+</span></span><span style="font-size:12px;color:#9ca3af">Hapus</span></div></div></div>
<div id="bump">${BUMP.map((b, k) => `<div style="height:35px;background:#f0d876;border-top:1px dashed #d75e39;display:flex;align-items:center;gap:10px;padding:0 12px;font-size:13px;font-weight:600" id="bump-${k}">
${ik(L.ArrowRight, 16, "#d75e39", 2.8)}<span class="cek${cek && !k ? " on" : ""}" id="bump-cek-${k}" style="${cek && !k ? `background:${SV.blue};border-color:${SV.blue}` : "border-color:#6b7280"}">${cek && !k ? ik(L.Check, 12, "#fff", 3) : ""}</span>
<span style="flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${amp(b)}</span>${ik(L.ChevronUp, 14, "#111827")}</div><div style="height:33px;background:#fefbe4"></div>`).join("")}</div></div>
<div style="padding:18px 16px 0" id="related"><b style="font-size:14px;font-weight:600">Related Products on Cart</b><div style="font-size:11px;color:#6b7280;margin:3px 0 12px">Produk pilihan yang sering dibeli bersamaan</div>
${RELATED.map(([n, p]) => `<div style="display:flex;align-items:center;gap:12px;height:68px;border:1px solid #e5e7eb;border-radius:8px;padding:0 10px;margin-bottom:12px"><span style="width:48px;height:48px;border-radius:4px;background:#e5e7eb;display:grid;place-items:center">${ik(L.Image, 20, "#fff")}</span>
<div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${amp(n)}</div><div style="font-size:12px;font-weight:700;margin-top:4px">${p}</div></div>
<span style="width:38px;height:38px;border:1px solid ${SV.blue};border-radius:6px;display:grid;place-items:center">${ik(L.ShoppingCart, 16, SV.blue)}</span></div>`).join("")}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:84px;background:#fff;border-top:1px solid #eef0f3;padding:15px 13px"><div id="checkout" style="height:52px;border-radius:8px;background:${SV.blue};color:#fff;display:grid;place-items:center;font-size:16px;font-weight:700">Checkout &nbsp;•&nbsp; Rp ${cek ? "264.000" : "229.000"}</div></div></div>`;
const coCss = `body{background:#f3f5f9;color:#111827}.lay{position:absolute;inset:0;overflow:hidden}.co{position:relative;padding-bottom:40px}.co h1{text-align:center;font-size:32px;margin:0;padding:38px 0 26px}
.ck{width:691px;margin:0 auto;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1)}.ck .top{display:flex;justify-content:center;gap:30px;height:57px;align-items:center;background:#f3f4f6;font-size:17px;font-weight:500;color:#4b5563}.ck .top span{display:flex;gap:8px;align-items:center}
.ci{width:432px;margin:0 auto;padding:30px 0 34px}.hj{display:flex;align-items:center;gap:10px;font-size:19px;font-weight:700;margin:0 0 18px}.hj::after{content:"";flex:1;height:1px;background:#d1d5db}
.it2{display:flex;gap:20px;align-items:center;border:1px solid #d1d5db;background:#f9fafb;border-radius:4px;padding:14px 14px 14px 20px;margin-bottom:10px}.it2 b{display:block;font-size:16px;font-weight:400}.it2 small{display:block;font-size:12px;color:#6b7280;margin-top:4px}
.it2 .p{font-size:14px;margin-top:6px}.it2 .l{font-size:12px;color:${SV.link};margin-top:5px}.it2 .ob2{display:inline-block;font-size:10px;font-weight:600;background:#f0d876;border-radius:3px;padding:2px 5px;margin-top:4px}
.f2{font-size:12px;color:#374151;margin:20px 0 10px}.f2 i{color:${SV.red};font-style:normal}.in2{height:45px;border:1px solid #d1d5db;background:#f9fafb;border-radius:4px;display:flex;align-items:center;padding:0 13px;font-size:13px;color:#9ca3af}
.mp{height:57px;border:1px solid #d1d5db;background:#f9fafb;border-radius:4px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:15px;color:#374151;margin:30px 0 30px}
.sum{border:1.5px solid ${SV.blue};border-radius:4px;padding:18px 16px 14px;font-size:13px}.sum div{display:flex;justify-content:space-between;margin-bottom:12px}.sum .t{border-top:1px solid #e5e7eb;padding-top:14px;margin:4px 0 0;font-weight:700}
.kir{height:57px;background:#4face7;color:#fff;display:grid;place-items:center;font-size:17px;margin-top:24px}.rc{font-size:9px;color:#6b7280;margin-top:10px}`;
const checkout = (gulir) => halaman(coCss, `<div class="lay" id="lay"><div class="co"><h1>Checkout</h1><div class="ck"><div class="top"><span>${ik(L.ShoppingBag, 22, "#4b5563")}Mudah</span><span>${ik(L.Zap, 22, "#4b5563")}Cepat</span><span>${ik(L.ShieldCheck, 22, "#4b5563")}Aman</span></div>
<div class="ci"><div class="hj">Pilih Paket:</div><div id="co-item">
<div class="it2">${ik(L.Image, 44, "#c4c9d0", 1.4)}<div style="flex:1"><b>${PRODUK}</b><small>${PRODUK} - Paket Lengkap</small><div class="p">Rp 229.000</div><div class="l">Lihat Detail</div></div><span style="display:flex;align-items:center;justify-content:space-around;width:94px;height:30px;border:1px solid #d1d5db;background:#fff;font-size:13px;font-weight:600"><span style="color:#c4c9d0">&minus;</span>1<span>+</span></span></div>
<div class="it2">${ik(L.Image, 44, "#c4c9d0", 1.4)}<div style="flex:1"><b>${amp(ADDON[0][0])}</b><span class="ob2">Order Bump</span><small>${amp(ADDON[0][0])}</small><div class="p">Rp 35.000</div><div class="l">Lihat Detail</div></div><span style="font-size:13px">x1</span></div></div>
<div class="hj" style="margin-top:34px" id="co-data">Lengkapi Data:</div><div class="f2">Nama Lengkap <i>*</i></div><div class="in2">Contoh: Krisdayanti</div><div class="f2">Email <i>*</i></div><div class="in2">Contoh: krisdayanti@example.com</div>
<div class="mp" id="co-metode">Metode Pembayaran ${ik(L.ChevronDown, 16, "#374151")}</div><div class="sum" id="co-sum"><div><span>${PRODUK} - Paket Lengkap</span><span>Rp 229.000</span></div><div><span>${amp(ADDON[0][0])}</span><span>Rp 35.000</span></div>
<div class="t" id="co-total"><span>Total</span><span>Rp 264.000</span></div></div><div class="kir" id="co-kirim">Kirimkan</div><div class="rc">This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</div></div></div></div></div>`,
gulir ? [["#lay", gulir, 24]] : []);

const VAR = { nama: PRODUK, publik: PUBLIK, beberapa: true };
export const REPLIKA = {
  "sv-pm": settings("Payment Methods", pmIsi), "sv-bisnis": settings("Bisnis", bisnisIsi), "sv-verif": settings("Verifikasi", verifIsi(false)), "sv-verif-selesai": settings("Verifikasi", verifIsi(true)),
  "sv-products-kosong": products([]), "sv-create": createPage({}), "sv-create-nama": createPage({ nama: PRODUK }), "sv-create-publik": createPage({ nama: PRODUK, publik: PUBLIK }),
  "sv-create-jenis": createPage({ nama: PRODUK, publik: PUBLIK }, ["#k-produk", 20]), "sv-create-beberapa": createPage({ ...VAR, opsi: "Size" }, ["#k-inv", 20]),
  "sv-create-opsi": createPage({ ...VAR, opsi: "Paket", small: true }, ["#k-inv", 20]), "sv-create-opsi-kosong": createPage({ ...VAR, opsi: "Paket", nilai: 0 }, ["#k-inv", 20]),
  "sv-create-var1": createPage({ ...VAR, opsi: "Paket", nilai: 1 }, ["#k-inv", 20]), "sv-create-var2": createPage({ ...VAR, opsi: "Paket", nilai: 2 }, ["#k-inv", 20]),
  "sv-create-var3": createPage({ ...VAR, opsi: "Paket", nilai: 3 }, ["#k-var", 20]),
  ...Object.fromEntries([0, 1, 2, 3].map((h) => [`sv-harga${h}`, createPage({ ...VAR, opsi: "Paket", nilai: 3, harga: h }, ["#k-daftar", 20])])),
  "sv-live": createPage({ ...VAR, opsi: "Paket", nilai: 3, harga: 3 }, ["#k-daftar", 20], live),
  "sv-products-paket": products([P_PAKET]), "sv-addon-nama": createPage({ nama: ADDON[0][0], publik: ADDON[0][0] }),
  "sv-addon-harga": createPage({ nama: ADDON[0][0], publik: ADDON[0][0], satu: ADDON[0][1] }, ["#k-inv", 20]),
  "sv-products-addon": products([P_ADD[0], P_PAKET]), "sv-products-semua": products([...P_ADD].reverse().concat([P_PAKET]), true),
  "sv-detail-ob": detail({ spanduk: true, kanan: "related" }), "sv-detail-gulir": detail({ spanduk: true, kanan: "related", geser: 64 }), "sv-ob-off": obPage("off"), "sv-ob-on": obPage({}), "sv-ob-picker": obPage({ picker: true }),
  "sv-ob-picker-cek": obPage({ picker: "cek" }), "sv-ob-pilih": obPage({ pilih: ADDON[0][0] }, "#obk-1"), "sv-ob-judul": obPage({ pilih: ADDON[0][0], judul: ADDON[0][2], fokus: true }, "#obk-1"),
  "sv-ob-auto": obPage({ pilih: ADDON[0][0], judul: ADDON[0][2] }, "#ob-judul-1", 30), "sv-ob-tiga": obPage({ tiga: true }, "#obk-1"),
  "sv-bundles": bundles, "sv-bundel": bundel({}), "sv-bundel-nama": bundel({ nama: true }), "sv-bundel-pilih": bundel({ nama: true, gulir: ["#k-isi", 420] }),
  ...Object.fromEntries([0, 1, 2].map((n) => [`sv-bundel-pk${n}`, bundel({ nama: true, gulir: ["#k-isi", 420], picker: n })])),
  "sv-bundel-isi": bundel({ nama: true, isi: true, gulir: ["#k-isi", 120] }),
  ...Object.fromEntries([1, 2, 3, 4].map((n) => [`sv-bundel-opsi${n}`, bundel({ nama: true, isi: true, opsi: n, gulir: ["#k-opsi", 250] })])),
  "sv-bundel-gulir": bundel({ nama: true, isi: true, opsi: 4, gulir: ["#k-opsi", 250], geser: 64 }),
  "sv-store": toko({ gulir: "#po-judul", d: 2 }), "sv-store-pm": toko({ gulir: "#pm-blok" }), "sv-pay": toko({ gulir: "#pm-blok", dialog: "tutup" }), "sv-pay-buka": toko({ gulir: "#pm-blok", dialog: "buka" }),
  "sv-store-allepay": toko({ gulir: "#pm-blok", allepay: true }),
  "pdp-bawaan": pdp({ akses: AKSES_BAWAAN, paket: 0, testi: true }), "pdp-bawaan-testi": pdp({ akses: AKSES_BAWAAN, paket: 0, testi: true }, "", [["#lay", "#testi", 40]]),
  "sv-detail-edit": detail({ kanan: "pdp" }), "studio": studio({}), "studio-akses": studio({ buka: "akses" }), "studio-akses-isi": studio({ buka: "akses", isi: true }), "studio-bagian": studio({ isi: true }),
  "studio-testi": studio({ buka: "testi", isi: true, gulir: "#acc-4" }), "studio-testi-on": studio({ buka: "testi", isi: true, sembunyi: true, gulir: "#acc-4" }),
  pdp: pdp({ akses: AKSES_RINA, paket: 0 }), "pdp-lengkap": pdp({ akses: AKSES_RINA, paket: 1 }), cart: pdp({ akses: AKSES_RINA, paket: 1, keranjang: true }, laci(false)),
  "cart-on": pdp({ akses: AKSES_RINA, paket: 1, keranjang: true }, laci(true)), "checkout-bawah": checkout("#co-data"),
};
