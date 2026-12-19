// Replika HTML semua layar video Daftar akun dan bisnis Scalev (data contoh, tanpa akun asli), isi jendela Chrome 1280 x 715.
// Diukur dari layar Scalev asli 2 Des 2026 (qa-final/scalev-akun/*.png: register dan login 1280 x 800; dasbor 1892 x 952,
// DPR 1) dan dipadatkan ke lebar 1280 seperti nk-produk-harga: sidebar 256 dan bilah atas 60 sama persis, kolom isi
// dipadatkan; spanduk "Selesaikan persiapan tokomu" di atas tidak digambar.
// Data contoh: akun Rina Wulandari (rina@example.com), bisnis Rina WO, subdomain tokomu, nomor +62 812-0000-0001.
// Belum diamati (digambar umum): dasbor akun baru sebelum bisnis dibuat (nama bisnis bawaan, jumlah di Choose business),
// isian Buat Bisnis Baru yang sudah terisi dan tombol aktifnya, kartu Lengkapi persiapan tokomu saat 0 dan 1 langkah selesai
// (tanpa tombol di langkah 1 dan 2), tombol Save aktif di Edit Account, jendela konfirmasi Verifikasi / Cek Verifikasi
// (mengikuti adegan scalev-verifikasi-wa dan scalev-wa-otp di panduan/anim/scenes/02-scalev.mjs), isi pesan OTP di
// WhatsApp (kode palsu), tanda terverifikasi di Nomor Telepon, baris Multi-Factor Authentication Method (Email OTP), bagian
// bawah dialog MFA (urutan dan gaya), alamat di bilah Chrome. QR (buram) dan kode rahasia MFA palsu.
// Nomor, alamat, OTP, dan rahasia MFA harus tampak palsu: YouTube menghapus video yang menampilkan data pribadi tampak asli.
// ponytail: halaman/SV/MENU/dasbor/setCss disalin dari nk-produk-harga/replika.mjs (nama bisnis jadi parameter), CSS
// WhatsApp Web dari kreator-komisi/replika.mjs; pindahkan ke ui/ saat video Scalev berikutnya dibuat.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
// gulir: [pemilih wadah, pemilih sasaran, jarak sasaran dari atas wadah]; wadah digulir sesudah huruf siap.
const halaman = (css, body, gulir = []) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono:wght@500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}
<script>(() => { const g = ${JSON.stringify(gulir)}; const jalan = () => g.forEach(([w, s, d]) => { const a = document.querySelector(w), b = document.querySelector(s);
  a.scrollTop += b.getBoundingClientRect().top - a.getBoundingClientRect().top - d; }); jalan(); document.fonts.ready.then(() => { document.querySelectorAll(${JSON.stringify(gulir.map((x) => x[0]).join(",") || "x-none")}).forEach((a) => (a.scrollTop = 0)); jalan(); }); })();</script>
</body></html>`;

// ---- Data contoh ----
export const NAMA = "Rina Wulandari", EMAIL = "rina@example.com", BISNIS = "Rina WO", SUBDOMAIN = "tokomu", EMAIL_BISNIS = "rinawo@example.com";
const TELP = "81200000001", TELP_TAMPIL = "+62 812-0000-0001", ALAMAT = "Jl. Contoh No. 1, Bandung", KEC = "Coblong, Kota Bandung, Jawa Barat";
export const WA_SCALEV = "+62 812-0000-0002";
const OTP = "Kode verifikasi Scalev saya: SV-123456", MFA_KODE = "ABCD EFGH IJKL MNOP", MFA_ISI = "123456";

// ---- Dasbor Scalev (2 Des 2026): sidebar 256, bilah atas 60 ----
const SV = { line: "#e6e6e6", text: "#5b6675", ink: "#1a1a1a", on: "#008ecb", onBg: "#f0faff", grey: "#656565", dark: "#3d3d3d", page: "#f3f5f9", blue: "#4497ca", link: "#2b7fbf",
  field: "#e3e6ea", fieldBg: "#f7f9fc", mute: "#8d8b8f", title: "#0f161e", sub: "#5d6674", ph: "#8d97a3", red: "#f14756", tx: "#414042", off: "#b3b2b4", hijau: "#22a559" };
const MENU = [["Home", "House", ["Home", "Insights", "Web Analytics"]], ["E-Payment", "Banknote"], ["Products", "Package", true], ["Landing Pages", "FileText"],
  ["Buku Tamu", "BookOpen"], ["Checkout Flows", "Route"], ["Orders", "Receipt", true], ["Subscriptions", "RefreshCcw"], ["Ads & WhatsApp", "Megaphone", true], ["Stores", "Store"],
  ["Customers", "Users"], ["Mailev", "mailev"], ["Waylev", "waylev"]];
const BAWAH = [["Tutorials", "Video", 131], ["Billing", "ShoppingBag", 94], ["Settings", "Settings", 57]];
const merek = (bg, isi) => `<span style="width:16px;height:16px;border-radius:50%;background:${bg};display:grid;place-items:center">${isi}</span>`;
const GLYPH = { mailev: merek("#f7d949", `<span style="width:6px;height:2px;background:#f0761d;transform:rotate(-40deg)"></span>`),
  waylev: merek("#5db96c", `<span style="width:5px;height:5px;border-radius:50%;background:#1d5a2a"></span>`) };
const amp = (s) => s.replace(/&/g, "&amp;");
const bendera = `<span style="width:20px;height:14px;border-radius:2px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 0 0 1px #e5e7eb;flex:none"><i style="flex:1;background:#e70011"></i><i style="flex:1;background:#fff"></i></span>`;
const dasborCss = `body{background:${SV.page};color:${SV.ink}}
.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid ${SV.line};z-index:2}
.biz{position:absolute;left:0;top:0;width:255px;height:60px;border-bottom:1px solid ${SV.line}}
.biz .a{position:absolute;left:16px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SV.dark};color:#fff;display:grid;place-items:center;font-size:14px;font-weight:600}
.biz b{position:absolute;left:62px;top:12px;font-size:14px;font-weight:600;color:${SV.dark}}.biz small{position:absolute;left:62px;top:31px;font-size:12px;color:${SV.grey};display:flex;align-items:center;gap:4px}
.biz small i{font-style:normal;font-weight:500;color:#464646}.biz .ud{position:absolute;left:221px;top:19.5px}.biz.buka{background:#f4f5f7}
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
.band{position:absolute;left:256px;right:0;height:60px;background:#fff;box-shadow:0 2px 0 rgba(16,24,40,.07),0 4px 0 rgba(16,24,40,.04),0 6px 0 rgba(16,24,40,.02);z-index:1}
.btn{height:36px;padding:0 14px;border-radius:4px;background:${SV.blue};color:#fff;font-size:14px;font-weight:500;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.btn.ghost{background:#fff;color:${SV.title};border:1px solid ${SV.field}}.btn.batal{background:#f3f4f6;color:#e03e3e}.btn.mati{background:#f3f5f8;color:#6b7280}
.veil{position:absolute;inset:0;background:rgba(15,23,42,.45);z-index:5}
.dlg{position:absolute;background:#fff;border-radius:6px;box-shadow:0 20px 40px rgba(15,23,42,.25);z-index:6}
.dlg .x{position:absolute;right:16px;top:16px}.dlg h3{margin:0;font-size:16px;font-weight:600;color:${SV.title}}.dlg .s{font-size:12px;color:${SV.text};margin-top:6px}
.lbl{font-size:12px;font-weight:500;color:${SV.sub};margin-bottom:9px;display:flex;align-items:center;gap:4px}.lbl i{color:${SV.red};font-style:normal}
.fld{height:40px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};display:flex;align-items:center;padding:0 12px;font-size:14px;color:${SV.title};white-space:nowrap;overflow:hidden}
.fld.ph{color:${SV.ph}}.fld.fokus{border-color:${SV.blue};background:#fff;box-shadow:0 0 0 1px ${SV.blue}}.fld.putih{background:#fff}
.telp{display:flex;height:40px;border:1px solid ${SV.field};border-radius:4px;background:${SV.fieldBg};overflow:hidden}.telp .kd{display:flex;align-items:center;gap:6px;padding:0 10px;border-right:1px solid ${SV.field};font-size:14px;color:${SV.title}}
.telp .no{flex:1;display:flex;align-items:center;padding:0 10px;font-size:14px;color:${SV.ph}}.telp .no.isi{color:${SV.title}}.telp.fokus{border-color:${SV.blue};box-shadow:0 0 0 1px ${SV.blue};background:#fff}`;
function dasbor(biz, aktif, judul, isi) {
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
  return `<div class="sb"><div class="biz" id="biz"><div class="a">${biz[0]}</div><b>${amp(biz)}</b><small>Powered by ${merek("#2d8ceb", ik(L.Check, 9, "#fff", 3))}<i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, SV.grey, 1.6)}</span></div><div class="cari">${ik(L.Search, 16, "#989898")}Search menu...</div><div class="daftar-menu"><div style="position:relative">${baris}</div></div>${bawah}</div>
<div class="tb"><h1>${amp(judul)}</h1><div class="ref">${ik(L.Link, 15, "#048bc5")}Referral Program</div><div class="priv"><span class="sw"></span>Privacy mode</div><span class="sek" style="right:158px"></span>
<div class="lng">${ik(L.Bell, 22, SV.dark, 1.8)}</div><span class="sek" style="right:101px"></span><div class="av">R</div><span class="chev">${ik(L.ChevronDown, 18, SV.text, 1.6)}</span></div>${isi}`;
}

// ---- Login (02) dan Register (01): kartu putih 440 lebar di latar biru ----
const authCss = `body{background:linear-gradient(120deg,#b4e6fc 0%,#2bb8ee 30%,#0aa9e6 55%,#3cc2f1 80%,#a6e2fb 100%)}
.lay{position:absolute;inset:0;overflow:hidden}.kt{position:relative;margin:0 auto;width:440px;background:#fff;border-radius:6px;padding:48px 48px 44px;box-shadow:0 24px 60px rgba(3,80,130,.18)}
.logo{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:700;color:#0ea5e0}.logo span{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#21b6f0,#1572c9);position:relative}
.logo span:after{content:"";position:absolute;left:8px;top:8px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:-3px 3px 0 -1px #1f3d8f}
.kt h2{margin:0;font-size:26px;font-weight:700;color:#3d3d3d}.al{font-size:12px;font-weight:500;color:#4b5563;margin:0 0 9px}.al i{color:${SV.red};font-style:normal}
.in{height:40px;border:1px solid ${SV.field};border-radius:4px;background:#f5f7f9;display:flex;align-items:center;padding:0 12px;font-size:14px;color:${SV.ph};margin-bottom:20px}
.in.isi{color:#111827;background:#fff}.in.fokus{border-color:${SV.blue};background:#fff;box-shadow:0 0 0 1px ${SV.blue}}.in .mata{margin-left:auto}
.ab{height:40px;border-radius:4px;background:#f3f5f8;color:#6b7280;display:grid;place-items:center;font-size:14px;font-weight:500}.ab.on{background:${SV.blue};color:#fff}
.atau{display:flex;align-items:center;gap:16px;color:#b9bec5;font-size:12px;margin:26px 0}.atau:before,.atau:after{content:"";flex:1;height:1px;background:#e5e7eb}
.gg{height:40px;border:1px solid #d1d5db;border-radius:4px;display:flex;align-items:center;padding:0 12px;font-size:15px;color:#1f2937}.gg span{flex:1;text-align:center;font-weight:500}
.ln{color:#1d8fbf;font-weight:500}.cb{width:16px;height:16px;border:1.5px solid #374151;border-radius:2px;background:#fff;flex:none;display:grid;place-items:center}.cb.on{background:${SV.blue};border-color:${SV.blue}}`;
const G = `<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#ffc107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#ff3d00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4caf50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976d2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
const input = (id, ph, nilai, fokus, mata) => `<div class="in${nilai ? " isi" : ""}${fokus ? " fokus" : ""}" id="${id}">${nilai || ph}${mata ? `<span class="mata">${ik(L.Eye, 18, "#9ca3af")}</span>` : ""}</div>`;
const login = halaman(authCss, `<div class="lay"><div class="kt" style="margin-top:30px"><div class="logo"><span></span>Scalev</div><h2 style="margin:44px 0 26px">Login</h2>
<div class="al">Email <i>*</i></div>${input("li-email", "Enter your email")}<div class="al">Password <i>*</i></div>${input("li-pass", "Enter your password", "", false, true)}
<div style="text-align:right;font-size:12px;margin:-2px 0 28px" class="ln">Forgot password?</div><div class="ab">Continue</div><div class="atau">or</div>
<div class="gg">${G}<span>Login dengan Google</span></div><div style="text-align:center;font-size:12px;color:#6b7280;margin-top:28px">Don't have an account? <span class="ln" id="reg-link">Register</span></div></div></div>`);
// o: { isi: 0..3 kolom terisi, fokus: indeks kolom, cek, gulir }
const register = (o = {}) => halaman(authCss, `<div class="lay" id="lay"><div style="padding:40px 0 40px"><div class="kt"><div class="logo"><span></span>Scalev</div>
<div style="margin-top:28px;background:#ebf6fa;border-radius:6px;padding:26px 20px 24px;text-align:center">
<svg width="220" height="100" viewBox="0 0 220 100" style="margin:0 auto"><rect x="10" y="20" width="44" height="7" rx="3.5" fill="#a5dcf7"/><rect x="0" y="34" width="60" height="7" rx="3.5" fill="#5fc4f2"/><rect x="22" y="48" width="34" height="7" rx="3.5" fill="#a5dcf7"/>
<ellipse cx="128" cy="88" rx="72" ry="5" fill="#d6eefa"/><rect x="122" y="4" width="20" height="9" rx="3" fill="none" stroke="#17a9e6" stroke-width="3"/><circle cx="132" cy="50" r="33" fill="#fff" stroke="#17a9e6" stroke-width="4"/>
<circle cx="132" cy="50" r="26" fill="#f2f7fa"/><path d="M132 34v17l9 6" fill="none" stroke="#0f5f9c" stroke-width="4" stroke-linecap="round"/><path d="M168 12l8-8" stroke="#7fd0f5" stroke-width="5" stroke-linecap="round"/>
<path d="M190 16l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f6c343"/><path d="M206 38l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#f6c343"/></svg>
<div style="font-size:19px;font-weight:700;color:#1f2d3d;margin-top:14px">Verifikasi bisnis kini lebih cepat</div>
<div style="font-size:12px;color:#4b5563;line-height:18px;margin-top:6px">Buat akun dan tambahkan produk pertama. Alur verifikasi kini lebih ringkas, jadi pembayaran lebih cepat aktif.</div></div>
<h2 id="reg-judul" style="margin:30px 0 24px">Register</h2>
<div class="al">Full Name <i>*</i></div>${input("reg-nama", "Enter your full name", (o.isi ?? 0) > 0 ? NAMA : "", o.fokus === 0)}
<div class="al">Email <i>*</i></div>${input("reg-email", "Enter your email", (o.isi ?? 0) > 1 ? EMAIL : "", o.fokus === 1)}
<div class="al">Password <i>*</i></div>${input("reg-pass", "Enter your password", (o.isi ?? 0) > 2 ? `<span style="letter-spacing:2px">••••••••••</span>` : "", o.fokus === 2, true)}
<div class="row" id="reg-cek-baris" style="gap:8px;align-items:flex-start;font-size:12px;color:#1f2937;line-height:18px;margin:-4px 0 26px"><span class="cb${o.cek ? " on" : ""}" id="reg-cek" style="margin-top:4px">${o.cek ? ik(L.Check, 12, "#fff", 3.2) : ""}</span>
<span>Setujui <span class="ln">syarat dan ketentuan</span> dan <span class="ln">kebijakan privasi</span> yang berlaku</span></div>
<div class="ab${o.cek ? " on" : ""}" id="reg-btn">Register</div></div></div></div>`, o.gulir ? [["#lay", "#reg-judul", 24]] : []);

// ---- Home (07) dengan kartu Lengkapi persiapan tokomu, Choose Business (08), Buat Bisnis Baru (09) ----
const homeCss = `.tgl{position:absolute;top:12px;height:36px;border:1px solid ${SV.field};border-radius:4px;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:12px;color:${SV.ink}}
.lp{position:absolute;left:300px;top:137px;width:940px;background:#fff;border-radius:6px;padding:22px 18px 16px}.lp h2{margin:0;font-size:18px;font-weight:600;color:${SV.title}}
.lp .s{font-size:12px;color:${SV.text};margin-top:6px}.lp .hit{position:absolute;right:18px;top:34px;font-size:11.5px;font-weight:600;color:${SV.link}}
.prog{display:flex;gap:4px;margin:16px 0 14px}.prog i{flex:1;height:4px;border-radius:2px;background:#e5e8ec}.prog i.on{background:${SV.blue}}
.st{display:flex;align-items:center;gap:14px;height:72px;background:#f7f9fb;border-radius:6px;padding:0 16px;margin-bottom:10px}
.st .n{width:32px;height:32px;border-radius:50%;background:#fff;color:${SV.text};display:grid;place-items:center;font-size:13px;flex:none}.st .n.ok{background:${SV.blue}}
.st b{font-size:14px;font-weight:600;color:${SV.title}}.st .c{display:inline-block;margin-left:10px;font-size:10px;font-weight:500;color:${SV.text};background:#eef0f3;border-radius:4px;padding:3px 6px;vertical-align:2px}
.st .d{font-size:12px;color:${SV.text};margin-top:6px}.st .btn{margin-left:auto;height:42px}
.stat{position:absolute;left:300px;top:${137 + 360}px;width:940px;height:400px;background:#fff;border-radius:6px;padding:20px 18px}
.stat .k{border:2px dashed #e3e6ea;border-radius:4px;height:330px;margin-top:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.cbp{position:absolute;left:8px;top:64px;width:318px;background:#fff;border-radius:6px;box-shadow:0 10px 30px rgba(15,23,42,.16),0 0 0 1px rgba(15,23,42,.05);z-index:4;padding:14px 10px 10px}
.cbp .hd{display:flex;justify-content:space-between;font-size:12px;font-weight:500;color:${SV.dark};padding:0 4px}.cbp .hd span{color:${SV.mute};font-weight:400}
.cbp .cr{height:44px;border:1px solid ${SV.field};border-radius:4px;background:#f7f8f8;display:flex;align-items:center;gap:10px;padding:0 12px;font-size:13px;color:#989898;margin:12px 0 10px}
.cbp .it{height:46px;border-radius:4px;display:flex;align-items:center;gap:12px;padding:0 12px;font-size:14px;font-weight:600;color:${SV.ink}}.cbp .it.on{background:${SV.onBg};color:${SV.link}}
.cbp .it .a{width:26px;height:26px;border-radius:50%;background:#fff;border:1px solid ${SV.field};display:grid;place-items:center;font-size:10px;color:${SV.link}}
.cbp .add{height:40px;border-radius:4px;background:${SV.onBg};color:${SV.link};font-size:14px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px}
.bb{left:340px;top:75px;width:601px;padding:22px 16px 16px}.bb .f{margin-top:22px}.bb .dua{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.sufiks{display:flex}.sufiks .fld{flex:1;border-radius:4px 0 0 4px}.sufiks span{height:40px;padding:0 12px;display:grid;place-items:center;background:#e9ebee;border:1px solid ${SV.field};border-left:0;border-radius:0 4px 4px 0;font-size:14px;color:${SV.title}}
.ta{height:66px;align-items:flex-start;padding-top:10px}.bb .ft{display:flex;justify-content:flex-end;gap:14px;margin-top:24px}.bb .ft .btn{height:40px;width:80px}`;
const LANGKAH_LP = [["Verifikasi email bisnis", "Email bisnis dipakai untuk notifikasi pesanan dan pendaftaran pembayaran online."],
  ["Buat produk pertama", "Begitu produk dibuat, halaman jualannya langsung aktif dan siap dibagikan."],
  ["Verifikasi bisnis", "Verifikasi identitas dan profil bisnis agar kamu bisa mencairkan dana dan mengaktifkan pembayaran online."]];
const telpGrup = (id, nilai, fokus, putih) => `<div class="telp${fokus ? " fokus" : ""}" id="${id}"${putih ? ' style="background:#fff"' : ""}><span class="kd">${bendera}+62${ik(L.ChevronDown, 13, SV.mute)}</span>
<span class="no${nilai ? " isi" : ""}">${nilai || "812345678"}</span></div>`;
// o: { biz, selesai (langkah selesai), panel (Choose business), bb: null | { isi: 0..6, fokus } }
function home(o) {
  const sel = o.selesai ?? 0, bb = o.bb;
  const kartu = `<div class="lp" id="lp"><h2>Lengkapi persiapan tokomu</h2><div class="s">Selesaikan 3 langkah ini supaya tokomu siap menerima pesanan dan pembayaran.</div>
<span class="hit" id="lp-hitung">${sel} dari 3 langkah selesai</span><div class="prog">${[0, 1, 2].map((k) => `<i${k < sel ? ' class="on"' : ""}></i>`).join("")}</div>
${LANGKAH_LP.map(([t, d], k) => `<div class="st" id="lp-${k + 1}"><span class="n${k < sel ? " ok" : ""}">${k < sel ? ik(L.Check, 16, "#fff", 2.6) : k + 1}</span><div><b>${t}</b>${k < sel ? "" : `<span class="c">Belum selesai</span>`}
<div class="d">${d}</div></div>${k === 2 ? `<span class="btn">Mulai verifikasi</span>` : ""}</div>`).join("")}</div>`;
  const stat = `<div class="stat"><div class="row" style="gap:6px;font-size:12px;color:${SV.dark}">${ik(L.Clock, 14, SV.dark)}Data statistik dapat tertunda hingga 3 menit.</div>
<div class="k"><span style="width:64px;height:64px;border-radius:50%;background:#ebf6fa;display:grid;place-items:center">${ik(L.ChartColumn, 24, SV.blue)}</span>
<div style="font-size:18px;font-weight:600;color:${SV.title};margin-top:22px">Belum ada order pada periode ini</div></div></div>`;
  const band = `<div class="band" style="top:60px"><span class="tgl" style="left:24px">01 Nov 26 - 02 Dec 26${ik(L.Calendar, 15, SV.dark)}</span><span class="tgl" style="left:210px">Waktu Dibuat${ik(L.ChevronDown, 13, SV.mute)}</span></div>`;
  const panel = o.panel ? `<div class="cbp" id="cb-panel"><div class="hd">Choose business<span>1 business</span></div><div class="cr">${ik(L.Search, 15, "#989898")}Search Business...</div>
<div class="it on"><span class="a">${o.biz[0]}</span>${amp(o.biz)}<span style="margin-left:auto">${ik(L.Check, 18, SV.link)}</span></div><div class="add" id="cb-add">+ Add New Business</div></div>` : "";
  let modal = "";
  if (bb) {
    const n = bb.isi ?? 0, f = bb.fokus;
    const fld = (id, k, nilai, ph, ex = "") => `<div class="fld${n > k ? " putih" : " ph"}${f === k ? " fokus" : ""}${ex}" id="${id}">${n > k ? nilai : ph}</div>`;
    modal = `<div class="veil"></div><div class="dlg bb" id="bb-dlg"><span class="x">${ik(L.X, 18, "#e03e3e", 2.6)}</span><h3 style="font-size:17px">Buat Bisnis Baru</h3><div class="s">Masukkan data terkait bisnis kamu.</div>
<div class="f"><div class="lbl">Nama Bisnis <i>*</i></div>${fld("bb-nama", 0, BISNIS, "Contoh: Mawar Store")}</div>
<div class="f" id="bb-sub-blok"><div class="lbl">Subdomain <i>*</i></div><div class="sufiks" id="bb-sub">${fld("bb-sub-isi", 1, SUBDOMAIN, "Contoh: mawar-store")}<span>.myscalev.com</span></div></div>
<div class="f dua"><div><div class="lbl">Email Bisnis <i>*</i></div>${fld("bb-email", 2, EMAIL_BISNIS, "Contoh: example@example.com")}</div>
<div><div class="lbl">Nomor Telepon <i>*</i></div>${telpGrup("bb-telp", n > 3 ? TELP : "", f === 3, n > 3)}</div></div>
<div class="f"><div class="lbl">Alamat Bisnis <i>*</i></div>${fld("bb-alamat", 4, ALAMAT, "Masukkan alamat...", " ta")}</div>
<div class="fld${n > 5 ? " putih" : " ph"}${f === 5 ? " fokus" : ""}" id="bb-kec" style="margin-top:12px">${n > 5 ? KEC : "Pilih Kecamatan/Kelurahan"}<span style="margin-left:auto">${ik(L.ChevronDown, 14, SV.mute)}</span></div>
<div class="ft"><span class="btn batal" id="bb-batal">Cancel</span><span class="btn${n > 5 ? "" : " mati"}" id="bb-buat" style="width:100px">Buat Bisnis</span></div></div>`;
  }
  return halaman(dasborCss + homeCss, dasbor(o.biz, "Home", `Halo, ${NAMA.split(" ")[0]} 👋`, band + kartu + stat + panel + modal)
    .replace('<div class="biz" id="biz">', `<div class="biz${o.panel ? " buka" : ""}" id="biz">`));
}

// ---- Billing (04) dan Upgrade Your Plan (06) ----
const blCss = `.bk{position:absolute;background:#fff;border-radius:6px;border:1px solid #edf0f3;padding:22px 20px}.bk h2{margin:0;font-size:17px;font-weight:700;color:${SV.ink};display:flex;align-items:center;gap:10px}
.bk .s{font-size:13px;color:${SV.text};margin-top:6px}.chipa{font-size:11px;font-weight:500;color:${SV.hijau};background:#e6f8ee;border-radius:4px;padding:3px 8px}
.kb{height:40px;border:1px solid ${SV.field};border-radius:4px;display:grid;place-items:center;font-size:14px;font-weight:500;color:${SV.ink}}
.up{left:110px;top:52px;width:1060px;padding:0 0 24px}.up .hd{padding:22px 24px 18px;border-bottom:1px solid #eceff2}.up .hd h3{font-size:17px}.up .x{right:24px;top:22px}
.seg{display:flex;background:#eef0f3;border-radius:6px;padding:4px;font-size:13px;color:${SV.text};width:max-content}.seg span{padding:8px 16px;border-radius:4px}.seg span.on{background:#fff;color:${SV.ink};font-weight:500;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.kol{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;padding:0 24px}.pk{border:1px solid #e5e8ec;border-radius:6px;padding:16px 14px 14px;height:400px;position:relative}.pk.kini{border-color:#5aa9dc}
.pk h4{margin:0;font-size:15px;font-weight:600;color:${SV.ink};display:flex;align-items:center;gap:8px}.pk h4 span{font-size:10px;font-weight:500;color:${SV.link};background:#ebf6fa;border-radius:10px;padding:3px 8px}
.pk .ds{font-size:11px;color:${SV.text};line-height:15px;margin-top:6px;height:30px}.pk .hg{margin-top:12px;font-size:21px;font-weight:700;color:${SV.ink}}.pk .hg small{font-size:12px;font-weight:400;color:${SV.text}}
.pk .pj{font-size:11px;color:${SV.text};margin-top:3px;height:14px}.pk hr{border:0;border-top:1px solid #eceff2;margin:12px 0 10px}
.pk .ft{display:flex;gap:7px;font-size:11px;line-height:15px;color:${SV.dark};margin-bottom:8px}.pk .ft b{font-weight:600}.pk .ft svg{margin-top:1px}
.pk .cp{position:absolute;left:14px;right:14px;bottom:14px;height:38px;border-radius:4px;background:#53a8e2;color:#fff;font-size:13px;font-weight:500;display:grid;place-items:center}.pk .cp.kini{background:#f7f9fb;color:#c0c6cc;border:1px solid #eceff2}`;
// [kunci, nama, deskripsi, harga, setelah pajak, fitur: [ikon, teks html]]
const FITUR = (order, toko, tim, dom, fee, riwayat) => [["ShoppingCart", order], ["Store", toko], ["Users", tim], ["Globe", dom], ["ShoppingBag", fee], ["Clock", riwayat]];
const FEE = "<b>Scalev fee 5%</b> or if using custom domain 1%";
const PAKET = [
  ["free", "Free", "Untuk pemula yang ingin mencoba platform.", "Rp 0", "", FITUR("<b>Order per month /</b> unlimited with E-Payment", "<b>1 stores</b>", "<b>0 team member</b>", "No custom domain", "<b>Scalev fee 5%</b>", "31 days history limit data")],
  ["lite", "Lite", "Untuk solo seller &amp; pebisnis pemula.", "Rp 57rb", "Rp 63.270 (setelah pajak)", FITUR("<b>200 Unlimited Order /</b> unlimited with E-Payment", "<b>1 stores</b>", "<b>0 team member</b>", "<b>1 custom domain</b>", "<b>Scalev fee 5%</b>", "180 days history limit data")],
  ["basic", "Basic", "Untuk bisnis berkembang &amp; tim kecil.", "Rp 147rb", "Rp 163.170 (setelah pajak)", FITUR("<b>6.000 Unlimited Order /</b> unlimited with E-Payment", "<b>1.000 stores</b>", "<b>5 team member</b>", "<b>3 custom domain</b>", FEE, "<b>1 years</b> history limit data")],
  ["pro", "Pro", "Untuk scale-up bisnis &amp; omzet tinggi.", "Rp 247rb", "Rp 274.170 (setelah pajak)", FITUR("<b>25.000 Unlimited Order /</b> unlimited with E-Payment", "<b>1.000 stores</b>", "<b>100 team member</b>", "<b>10 custom domain</b>", FEE, "<b>3 years</b> history limit data")],
  ["ultimate", "Ultimate", "Untuk korporasi &amp; multi-brand besar.", "Rp 497rb", "Rp 551.670 (setelah pajak)", FITUR("<b>Unlimited Order /</b> unlimited with E-Payment", "<b>1.000 stores</b>", "<b>Unlimited team member</b>", "<b>20 custom domain</b>", FEE, "<b>5 years</b> history limit data")]];
const upgradeDlg = `<div class="veil"></div><div class="dlg up" id="up-dlg"><div class="hd"><h3>Upgrade Your Plan</h3><div class="s" style="font-size:13px">Pilih paket yang sesuai dengan kebutuhan bisnis Anda saat ini.</div><span class="x" id="up-x">${ik(L.X, 22, SV.ink, 3)}</span></div>
<div class="row" style="justify-content:space-between;padding:16px 24px 16px"><div class="seg"><span class="on">Paket</span><span>Perbandingan Fitur</span></div><div class="seg"><span class="on">Monthly</span><span>6 Month</span><span>Annual</span></div></div>
<div class="kol" id="up-kol">${PAKET.map(([k, n, d, h, pj, ft]) => `<div class="pk${k === "free" ? " kini" : ""}" id="up-${k}"><h4>${n}${k === "free" ? "<span>Your current plan</span>" : ""}</h4><div class="ds">${d}</div>
<div class="hg" id="up-harga-${k}">${h} <small>/bulan</small></div><div class="pj">${pj}</div><hr>${ft.map(([i, t], j) => `<div class="ft"${j === 3 ? ` id="up-dom-${k}"` : j === 4 ? ` id="up-fee-${k}"` : ""}>${ik(L[i], 13, SV.text)}<span>${t}</span></div>`).join("")}
<div class="cp${k === "free" ? " kini" : ""}">${k === "free" ? "Current Plan" : "Choose Package"}</div></div>`).join("")}</div></div>`;
const billing = (up) => halaman(dasborCss + blCss, dasbor(BISNIS, "Billing", "Billing", `
<div class="bk" style="left:280px;top:85px;width:480px;height:200px"><h2>Free <span class="chipa">Active</span></h2><div class="s">Untuk pemula yang ingin mencoba platform.</div>
<span class="btn" id="bl-upgrade" style="position:absolute;right:20px;top:22px;height:40px;width:100px;background:#53a8e2">Upgrade</span><div style="border-top:1px solid #eceff2;margin:30px 0 18px"></div>
<div class="row" style="justify-content:space-between;font-size:13px;color:${SV.text}"><span>Active until</span><span>Next bill</span></div><div class="row" style="justify-content:space-between;font-size:16px;margin-top:12px"><span>-</span><span>-</span></div></div>
<div class="bk" style="left:776px;top:85px;width:480px;height:200px"><h2>${ik(L.Zap, 18, SV.ink)}Volt Balance</h2><div style="font-size:22px;font-weight:700;margin-top:12px">0 Volt</div>
<span style="position:absolute;right:20px;top:22px;width:40px;height:40px;border:1px solid ${SV.field};border-radius:4px;display:grid;place-items:center">${ik(L.EllipsisVertical, 18, SV.ink)}</span>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:40px"><span class="kb" style="background:#f3f4f6;border:0;gap:8px;display:flex;justify-content:center;align-items:center">${ik(L.CreditCard, 18, SV.ink)}Auto Charge</span>
<span class="kb" style="background:#53a8e2;border:0;color:#fff">+ Top Up Volt</span></div></div>
<div class="bk" style="left:280px;top:303px;width:976px;height:280px"><h2>Billing Information <span style="font-size:13px;font-weight:500;color:${SV.link}">Edit</span></h2><div class="s">Data ini akan digunakan untuk semua invoice Anda.</div>
<div style="border-top:1px solid #eceff2;margin:20px 0 16px"></div><div style="font-size:15px">-</div><div class="s">NPWP -</div><div class="s">~</div><div style="border-top:1px solid #eceff2;margin:18px 0 18px"></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px"><span class="kb">See Other Bill</span><span class="kb">See Monthly Bills &amp; Tax Invoices</span></div></div>
<div class="bk" style="left:280px;top:601px;width:976px;height:300px"><h2>Invoice Activity</h2><div class="s">Menampilkan data dari riwayat invoice anda</div></div>${up ? upgradeDlg : ""}`));

// ---- Settings > Profil (05), Edit Account (10), jendela konfirmasi WhatsApp, Setup MFA ----
const SUB = ["Bisnis", "Verifikasi", "Anggota", "Peran", "Gudang", "Payment Methods", "Discount Code", "Courier", "Tracking", "Privasi pelanggan", "Domain", "Integrations",
  "Agent Skills", "Billing", "Add-ons", "Bahasa", "Suppressed IPs", "OAuth Apps", "Developers", "Profil"];
const setCss = `.skartu{position:absolute;left:280px;top:84px;width:976px;height:700px;background:#fff;border-radius:6px}
.subm{position:absolute;left:0;top:0;width:200px;bottom:0;border-right:1px solid #e8ebef}.si{position:absolute;left:22px;width:152px;height:25px;border-radius:4px;padding-left:10px;line-height:25px;font-size:13px;color:${SV.off}}
.si.on{background:#f6f8fa;color:${SV.tx};font-weight:500}.sk{position:absolute;left:226px;right:26px;top:26px}.sk h2{margin:0;font-size:15px;font-weight:700;color:${SV.title}}
.pg{position:absolute;left:201px;right:0;top:0;height:631px;overflow:hidden}.pf{position:relative;padding:32px 26px 300px}.pf h2{margin:0;font-size:17px;font-weight:700;color:${SV.title};display:flex;align-items:baseline;gap:8px}
.pf h2 a{font-size:12px;font-weight:500;color:${SV.link};text-decoration:underline}.pl{font-size:12px;color:${SV.text}}.pv{font-size:14px;font-weight:500;color:${SV.title};margin-top:10px;display:flex;align-items:center;gap:6px}
.tg{background:#f7f9fb;border-radius:6px;padding:16px 14px;height:118px;position:relative}.tg b{font-size:14px;font-weight:600;color:${SV.title}}.tg small{position:absolute;right:14px;top:18px;font-size:10px;color:${SV.text}}
.tg p{margin:6px 0 0;font-size:12px;line-height:17px;color:${SV.text}}.tg a{display:block;margin-top:12px;font-size:12px;color:${SV.link};text-decoration:underline}
.mfa{display:flex;gap:16px;background:#ecf4f1;border-radius:6px;padding:18px 20px;font-size:14px;line-height:21px;color:${SV.title}}
.terv{font-size:11px;font-weight:500;color:${SV.hijau};background:#e6f8ee;border-radius:4px;padding:3px 7px}`;
const sub = (aktif, isi) => `<div class="skartu"><div class="subm">${SUB.map((n, k) =>
  `<div class="si${n === aktif ? " on" : ""}" id="sub-${n.toLowerCase().replace(/\W+/g, "-")}" style="top:${24 + k * 27.6}px">${n}</div>`).join("")}</div>${isi}</div>`;
const garis = (w, h = 10, mb = 22) => `<div style="width:${w}px;height:${h}px;border-radius:${h / 2}px;background:#e9edf2;margin-bottom:${mb}px"></div>`;
const bisnisIsi = `<div class="sk"><h2 style="margin-bottom:28px">Bisnis</h2>${[140, 420, 140, 420, 140, 300, 140, 420].map((w, k) => garis(w, k % 2 ? 36 : 10, k % 2 ? 26 : 12)).join("")}</div>`;
const profilIsi = (telp) => `<div class="pg" id="pg"><div class="pf"><h2>Profil <a id="pf-edit">Edit</a></h2>
<div style="display:grid;grid-template-columns:250px 270px 1fr;margin-top:22px"><div><div class="pl">Nama Lengkap</div><div class="pv">${NAMA}</div>
<div class="pl" style="margin-top:22px">Nomor Telepon</div><div class="pv" id="pf-telp">${telp ? `${TELP_TAMPIL} <span class="terv">Terverifikasi</span>` : "Belum Ditambahkan"}</div></div>
<div><div class="pl">Alamat Email</div><div class="pv">${EMAIL} ${ik(L.CircleCheck, 14, SV.link)}</div></div>
<div><div class="pl">Avatar</div><div style="width:80px;height:80px;border-radius:4px;background:#ebf6fa;display:grid;place-items:center;font-size:36px;color:${SV.dark};margin-top:10px">R</div></div></div>
<div class="pl" style="margin-top:20px">Akun Telegram</div><div style="display:grid;grid-template-columns:290px 290px;gap:12px;margin-top:10px">
<div class="tg"><b>Notifikasi Order</b><small>Belum</small><p>Khusus update pesanan dan status pembayaran.</p><a>Hubungkan akun Telegram</a></div>
<div class="tg"><b>Diskusi LMS</b><small>Belum</small><p>Untuk komentar dan balasan baru di kelas LMS.</p><a>Hubungkan akun Telegram</a></div></div>
<div class="pl" style="margin-top:22px;display:flex;align-items:center;gap:6px">Password <span style="font-size:14px;color:${SV.link};text-decoration:underline">Edit</span></div><div style="letter-spacing:1px;color:${SV.dark};margin-top:6px">●●●●●●</div>
<div style="margin-top:28px;width:154px;height:50px;border:1px solid #e03e3e;border-radius:6px;display:grid;place-items:center;font-size:14px;color:#e03e3e;box-shadow:0 2px 4px rgba(224,62,62,.2)"><span><i>Log out</i>&nbsp; dari Scalev</span></div>
<div class="pl" style="margin-top:42px">Terakhir diubah 2 Des 2026, 10.05</div></div>
<div style="border-top:1px solid #eceff2"></div><div class="pf" style="padding-top:36px" id="pf-sec"><h2>Security</h2>
<div class="mfa" id="pf-mfa" style="margin-top:22px">${ik(L.Check, 18, "#3c9a6b", 2.4)}<div><b>Multi-Factor Authentication (MFA) is Always Active</b> • By default, MFA method is using Email OTP, and you can switch to use Authenticator App for better security. MFA is used for: <b>login, fund withdrawal, and change business owner.</b></div></div>
<div class="row" style="justify-content:space-between;margin-top:40px"><div><div class="pl">Multi-Factor Authentication Method</div><div class="pv" id="pf-metode">${ik(L.Mail, 16, SV.title)}Email OTP</div></div>
<span class="btn" id="pf-setup" style="height:40px;width:160px">Setup Authenticator</span></div></div></div>`;
const editDlg = (o) => `<div class="veil"></div><div class="dlg" id="ea-dlg" style="left:400px;top:97px;width:479px;padding:20px 16px 16px"><span class="x">${ik(L.X, 18, "#e03e3e", 2.6)}</span>
<h3>Edit Account</h3><div class="s">Pastikan Anda mengisi data dengan benar.</div>
<div class="row" id="ea-info" style="gap:14px;background:#fef9ec;border-radius:6px;padding:16px 18px;margin-top:18px;font-size:14px;line-height:21px;color:${SV.title};align-items:flex-start">${ik(L.CircleAlert, 17, "#e5a50a")}<span>Jika nomor telepon diubah, akun ini perlu melakukan verifikasi ulang melalui WhatsApp.</span></div>
<div style="display:grid;grid-template-columns:133px 1fr;gap:24px;background:#f7f9fc;border-radius:6px;padding:16px 14px;margin-top:10px"><div><div class="pl" style="color:${SV.off}">Avatar</div>
<div style="height:133px;margin-top:10px;background:#eaf6f9;display:grid;place-items:center;font-size:32px;color:${SV.dark}">R</div></div><div>
<div class="lbl">Nama Lengkap <i>*</i></div><div class="fld putih">${NAMA}</div><div class="lbl" style="margin-top:14px">Alamat Email <i>*</i><span style="margin-left:auto;color:${SV.hijau};font-weight:400">Terverifikasi</span></div>
<div class="fld putih">${EMAIL}</div><div class="lbl" style="margin-top:14px">Nomor Telepon</div>${telpGrup("ea-telp", o.isi ? TELP : "", o.fokus, true)}</div></div>
<div class="row" style="justify-content:flex-end;gap:14px;margin-top:16px"><span class="btn batal" style="width:66px;height:40px">Cancel</span><span class="btn${o.isi ? "" : " mati"}" id="ea-save" style="width:66px;height:40px">Save</span></div></div>`;
// cek: false = sebelum WhatsApp (Verifikasi), true = sesudah (Cek Verifikasi)
const konfDlg = (cek) => `<div class="veil"></div><div class="dlg" id="kf-dlg" style="left:430px;top:200px;width:420px;padding:22px 20px 18px"><span class="x">${ik(L.X, 18, "#e03e3e", 2.6)}</span>
<h3>Verifikasi Nomor WhatsApp</h3><div class="s" style="font-size:13px;line-height:19px">${cek ? "Sudah mengirim pesan OTP dari WhatsApp? Klik Cek Verifikasi." : "Pastikan nomor ini benar dan aktif di WhatsApp."}</div>
<div class="row" id="kf-nomor" style="gap:10px;margin-top:16px;height:52px;border-radius:6px;background:#f7f9fb;padding:0 14px;font-size:18px;font-weight:600;color:${SV.title}">${ik(L.Smartphone, 18, SV.sub)}${TELP_TAMPIL}</div>
<div class="s" style="font-size:12px;line-height:18px;margin-top:12px">WhatsApp akan terbuka dengan pesan berisi kode OTP. Kirim pesan itu tanpa mengubah isinya.</div>
<div class="row" style="justify-content:flex-end;gap:12px;margin-top:18px"><span class="btn batal" style="height:40px">Batal</span><span class="btn" id="${cek ? "kf-cek" : "kf-verif"}" style="height:40px;width:${cek ? 130 : 100}px">${cek ? "Cek Verifikasi" : "Verifikasi"}</span></div></div>`;
// QR palsu: pola acak berbiji dengan tiga penanda sudut (tidak bisa dipindai), diburamkan.
function qrPalsu(n = 25, s = 7) {
  let biji = 20261202, r = "";
  const acak = () => ((biji = (biji * 1103515245 + 12345) % 2147483648) / 2147483648);
  const sudut = (x, y) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([a, b]) => x >= a - 1 && x < a + 8 && y >= b - 1 && y < b + 8);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!sudut(x, y) && acak() < 0.47) r += `<rect x="${x * s}" y="${y * s}" width="${s}" height="${s}"/>`;
  const fp = ([a, b]) => `<rect x="${a * s}" y="${b * s}" width="${7 * s}" height="${7 * s}"/><rect x="${(a + 1) * s}" y="${(b + 1) * s}" width="${5 * s}" height="${5 * s}" fill="#fff"/><rect x="${(a + 2) * s}" y="${(b + 2) * s}" width="${3 * s}" height="${3 * s}"/>`;
  return `<svg width="${n * s}" height="${n * s}" viewBox="0 0 ${n * s} ${n * s}" fill="#111" style="filter:blur(5px)">${r}${[[0, 0], [n - 7, 0], [0, n - 7]].map(fp).join("")}</svg>`;
}
const mfaDlg = (o) => `<div class="veil"></div><div class="dlg" id="mfa-dlg" style="left:400px;top:42px;width:480px;padding:22px 22px 18px"><span class="x">${ik(L.X, 18, SV.ink, 2.6)}</span>
<h3>Setup Multi-Factor Authentication</h3><div class="s" style="font-size:13px;margin-top:16px">Scan the QR code with your authenticator app</div>
<div id="mfa-qr" style="width:207px;margin:14px auto 0;padding:14px;border:1px solid #eceff2;border-radius:6px">${qrPalsu()}</div>
<div class="s" style="font-size:13px;margin-top:16px">Can't scan? Enter this code manually:</div>
<div class="row" id="mfa-rahasia" style="justify-content:space-between;margin-top:8px;height:40px;border-radius:4px;background:#f3f5f8;padding:0 12px;font:500 14px 'Roboto Mono',monospace;color:${SV.title};letter-spacing:.5px">${MFA_KODE}${ik(L.Copy, 15, SV.sub)}</div>
<div class="lbl" style="margin-top:18px">Enter verification code from your app <i>*</i></div>
<div class="fld${o.isi ? " putih" : " ph"}${o.fokus ? " fokus" : ""}" id="mfa-kode" style="font:500 16px 'Roboto Mono',monospace;letter-spacing:${o.isi ? 6 : 0}px">${o.isi ? MFA_ISI : "000000"}</div>
<div class="row" style="justify-content:flex-end;gap:12px;margin-top:20px"><span class="btn ghost" style="height:40px">Cancel</span><span class="btn${o.isi ? "" : " mati"}" id="mfa-verif" style="height:40px;width:130px">Verify &amp; Enable</span></div></div>`;
// o: { sub, telp (terverifikasi), sec (gulir ke Security), dialog }
const settings = (o) => halaman(dasborCss + setCss, dasbor(BISNIS, "Settings", "Settings", sub(o.sub, o.sub === "Profil" ? profilIsi(o.telp) : bisnisIsi) + (o.dialog ?? "")),
  o.sec ? [["#pg", "#pf-sec", -4]] : []);

// ---- WhatsApp Web: obrolan ke nomor resmi Scalev dengan draf OTP ----
const AVATAR = [["#cbf2ee", "#028377"], ["#ffdae7", "#d42a66"], ["#e8e0ff", "#5e47de"], ["#fee2d8", "#c4532d"], ["#d2e8fe", "#0063cb"], ["#fff0d4", "#9d6c2c"]];
const avw = (nama, s = 49) => { let h = 0; for (const c of nama) h = (h * 31 + c.charCodeAt(0)) % 997; const [bg, fg] = AVATAR[h % AVATAR.length];
  return `<span class="avw" style="width:${s}px;height:${s}px;background:${bg}">${ik(L.User, s * 0.5, fg, 2.2)}</span>`; };
const OBROLAN = [[WA_SCALEV, "", "", true], ["Budi Santoso", "Siap Kak, nanti saya kabari lagi", "09.41"], ["Siti Aminah", "Terima kasih banyak Kak 🙏", "Kemarin"],
  ["Rani & Dimas", "Foto prewedding sudah dikirim ya", "Senin"], ["Dewi Lestari", "Boleh minta daftar paketnya?", "29/11/26"]];
const waCss = `body{background:#fff;color:#0a0a0a}
.rail{position:absolute;left:0;top:0;bottom:0;width:64px;background:#f7f5f3;border-right:1px solid rgba(0,0,0,.1);display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 0}
.rail .t{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:rgba(0,0,0,.6)}.rail .t.on{background:rgba(194,189,184,.3);color:#0a0a0a}
.rail .end{margin-top:auto}.me{width:32px;height:32px;border-radius:50%;background:#d9fdd3;color:#15603e;display:grid;place-items:center;font-size:13px}
.daftar{position:absolute;left:64px;top:0;bottom:0;width:420px;border-right:1px solid rgba(0,0,0,.1);background:#fff}
.daftar .bar{height:64px;display:flex;align-items:center;padding:0 20px;gap:18px;color:rgba(0,0,0,.6)}.daftar h1{flex:1;margin:0;font-size:22px;font-weight:600;color:#1daa61}
.cari{margin:2px 16px 8px;height:40px;border-radius:999px;background:rgba(194,189,184,.15);display:flex;align-items:center;gap:12px;padding:0 16px;color:rgba(0,0,0,.6);font-size:14px}
.wr{display:flex;align-items:center;gap:14px;height:72px;margin:0 10px;padding:0 14px 0 12px;border-radius:12px}.wr.on{background:rgba(194,189,184,.25)}
.avw{display:grid;place-items:center;border-radius:50%;flex:none}.wr .tx{flex:1;min-width:0}.wr .l1{display:flex;align-items:center}.wr .nm{flex:1;font-size:16px;white-space:nowrap}
.wr .tm{font-size:12px;color:rgba(0,0,0,.6)}.wr .pv{font-size:14px;color:rgba(0,0,0,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;height:21px}
.chat{position:absolute;left:484px;right:0;top:0;bottom:0;background:#f5efe6}
.chat:before{content:"";position:absolute;inset:0;opacity:.06;background-image:radial-gradient(circle at 10px 10px,#6b5a45 2px,transparent 2.5px),radial-gradient(circle at 40px 36px,#6b5a45 1.5px,transparent 2px);background-size:58px 58px}
.kepala{position:absolute;left:0;right:0;top:0;height:64px;background:#fff;display:flex;align-items:center;gap:14px;padding:0 20px 0 16px;border-bottom:1px solid rgba(0,0,0,.08);z-index:2}
.kepala b{display:block;font-size:16px;font-weight:500}.kepala .ik{margin-left:auto;display:flex;gap:22px;color:rgba(0,0,0,.6)}
.isi{position:absolute;left:0;right:0;top:64px;bottom:64px;display:flex;flex-direction:column;justify-content:flex-end;padding:0 64px 96px}
.hari{align-self:center;margin:10px 0;padding:5px 12px;border-radius:8px;background:#fff;font-size:12.5px;color:#54656f;box-shadow:0 1px .5px rgba(0,0,0,.13)}
.e2e{align-self:center;max-width:460px;text-align:center;margin:4px 0 14px;padding:6px 12px;border-radius:8px;background:#fff8d4;font-size:12.5px;line-height:17px;color:#54656f}
.g{position:relative;max-width:520px;margin:3px 0;padding:6px 9px 8px 10px;border-radius:8px;font-size:14.2px;line-height:19px;box-shadow:0 1px .5px rgba(0,0,0,.13)}
.g.keluar{align-self:flex-end;background:#d9fdd3;border-top-right-radius:0}.g i{float:right;margin:6px 0 -6px 12px;font-style:normal;font-size:11px;color:rgba(0,0,0,.45)}
.tulis{position:absolute;left:0;right:0;bottom:0;height:64px;background:#f7f5f3;display:flex;align-items:center;gap:14px;padding:0 16px;z-index:2;color:#54656f}
.kolom{flex:1;min-height:42px;border-radius:24px;background:#fff;display:flex;align-items:center;padding:0 16px;font-size:15px;color:#0a0a0a;overflow:hidden;white-space:nowrap}.kolom.ph{color:rgba(0,0,0,.45)}
.kirim{width:42px;height:42px;border-radius:50%;display:grid;place-items:center}`;
const wa = (terkirim) => halaman(waCss, `<div class="rail"><span class="t on">${ik(L.MessageCircle, 22, "#0a0a0a")}</span><span class="t">${ik(L.CircleDashed, 22)}</span><span class="t">${ik(L.Users, 22)}</span>
<span class="t end">${ik(L.Settings, 22)}</span><span class="me">R</span></div>
<div class="daftar"><div class="bar"><h1>WhatsApp</h1>${ik(L.SquarePen, 20)}${ik(L.EllipsisVertical, 20)}</div><div class="cari">${ik(L.Search, 18)}Cari atau mulai chat baru</div>
${OBROLAN.map(([n, p, t, on], k) => `<div class="wr${on ? " on" : ""}">${avw(n)}<div class="tx"><div class="l1"><span class="nm">${amp(n)}</span><span class="tm">${k === 0 && terkirim ? "10.12" : t}</span></div>
<div class="pv">${k === 0 && terkirim ? "✓✓ " + OTP : amp(p)}</div></div></div>`).join("")}</div>
<div class="chat"><div class="kepala" id="wa-kepala">${avw(WA_SCALEV, 40)}<div><b>${WA_SCALEV}</b></div><div class="ik">${ik(L.Video, 21)}${ik(L.Phone, 20)}${ik(L.Search, 20)}</div></div>
<div class="isi"><span class="hari">HARI INI</span><span class="e2e">${ik(L.Lock, 11, "#54656f").replace("<svg", '<svg style="display:inline;vertical-align:-1px;margin-right:4px"')}Pesan dan panggilan terenkripsi end-to-end. Hanya orang dalam chat ini yang bisa membaca, mendengarkan, atau membagikannya.</span>
${terkirim ? `<div class="g keluar" id="wa-gelembung">${OTP}<i>10.12 <span style="color:#53bdeb">✓✓</span></i></div>` : ""}</div>
<div class="tulis">${ik(L.Plus, 24)}<div class="kolom${terkirim ? " ph" : ""}" id="wa-kolom">${terkirim ? "Ketik pesan" : OTP}</div>
<span class="kirim" id="wa-kirim" style="background:${terkirim ? "transparent" : "#1daa61"}">${terkirim ? ik(L.Mic, 22, "#54656f") : ik(L.SendHorizontal, 20, "#fff")}</span></div></div>`);

const BARU = "Rina Wulandari";
export const REPLIKA = {
  login, reg: register(), "reg-kosong": register({ gulir: true }), "reg-nama": register({ gulir: true, isi: 1, fokus: 0 }), "reg-email": register({ gulir: true, isi: 2, fokus: 1 }),
  "reg-pass": register({ gulir: true, isi: 3, fokus: 2 }), "reg-siap": register({ gulir: true, isi: 3, cek: true }),
  "home-baru": home({ biz: BARU }), "home-panel": home({ biz: BARU, panel: true }),
  ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((n) => [`bb-${n}`, home({ biz: BARU, bb: { isi: n, fokus: n && n < 6 ? n - 1 : undefined } })])),
  home: home({ biz: BISNIS }), "home-email": home({ biz: BISNIS, selesai: 1 }),
  billing: billing(false), upgrade: billing(true),
  "set-bisnis": settings({ sub: "Bisnis" }), profil: settings({ sub: "Profil" }),
  ea: settings({ sub: "Profil", dialog: editDlg({}) }), "ea-fokus": settings({ sub: "Profil", dialog: editDlg({ fokus: true }) }), "ea-isi": settings({ sub: "Profil", dialog: editDlg({ isi: true }) }),
  kf: settings({ sub: "Profil", dialog: konfDlg(false) }), "kf-cek": settings({ sub: "Profil", dialog: konfDlg(true) }),
  "wa-draf": wa(false), "wa-kirim": wa(true),
  "profil-ok": settings({ sub: "Profil", telp: true }), "profil-sec": settings({ sub: "Profil", telp: true, sec: true }),
  mfa: settings({ sub: "Profil", telp: true, sec: true, dialog: mfaDlg({}) }), "mfa-fokus": settings({ sub: "Profil", telp: true, sec: true, dialog: mfaDlg({ fokus: true }) }),
  "mfa-isi": settings({ sub: "Profil", telp: true, sec: true, dialog: mfaDlg({ isi: true }) }),
};
