// Replika HTML layar di luar Nikahin untuk video Minta kursi (keputusan founder 30 Nov: semua replika dengan data contoh,
// tanpa menyentuh akun asli): Pilih akun Google, hasil cari dan email undangan di Gmail, Login Scalev, Home Scalev dengan
// Pilih Bisnis, Tawaran Bergabung ke Bisnis, dan Landing Pages bisnis Nikahin. Sumber tampilan: Login Scalev diukur dari
// app.scalev.com/login 30 Nov (Roboto, gradien, kartu 440, warna); dasbor baru Scalev dari ukuran 8 Nov (panduan/anim/ui/
// kit.mjs scalevApp); Pilih Bisnis dan Tawaran dari docs/gambar/kreator (15 Okt); isi email Scalev dari animasi panduan
// (teks yang diterima). Gmail dan Google: tata letak umum versi 2024-2026, bukan diukur. WhatsApp Web: gaya dan kontak
// "Admin Nikahin" dari video Ajukan template dari Canva. Ukuran isi jendela 1280 x 715.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";
import { WA_CSS } from "../kreator-template-canva/replika.mjs";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const G_LOGO = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
const SCALEV_IKON = "https://cdn.scalev.com/assets/images/icon.png";
const halaman = (css, body) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600&family=Roboto:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;

// ---- Google: Pilih akun (Login dengan Google, tab yang sama) ----
const GSANS = `"Google Sans Flex","Google Sans",Roboto,Arial,sans-serif`;
const google = halaman(`body{background:#f0f4f9;font-family:${GSANS}}
.kartu{position:absolute;left:120px;top:96px;width:1040px;min-height:420px;background:#fff;border-radius:28px;padding:36px 40px;display:grid;grid-template-columns:1fr 1fr;column-gap:40px}
.atas{grid-column:1/-1;display:flex;align-items:center;gap:10px;font-size:14px;color:#1f1f1f;margin-bottom:26px}
h1{font-size:36px;font-weight:400;color:#1f1f1f;margin:0 0 16px}.sub{font-size:16px;color:#1f1f1f}.sub a{color:#0b57d0;font-weight:500;text-decoration:none}
.akun{display:flex;align-items:center;gap:14px;padding:13px 10px;border-bottom:1px solid #c4c7c5}.akun:first-child{border-top:1px solid #c4c7c5}
.av{width:30px;height:30px;border-radius:50%;background:#1a73e8;color:#fff;display:grid;place-items:center;font:500 14px Roboto}
.n{font-size:14px;font-weight:500;color:#1f1f1f}.e{font-size:12px;color:#444746;margin-top:2px}
.kaki{position:absolute;left:120px;right:120px;top:540px;display:flex;justify-content:space-between;font-size:12px;color:#444746}.kaki span{margin-left:28px}`,
`<div class="kartu"><div class="atas">${G_LOGO(18)}Login dengan Google</div>
<div><h1>Pilih akun</h1><div class="sub">untuk melanjutkan ke <a>nikahin.id</a></div></div>
<div><div class="akun" id="akun"><div class="av">R</div><div><div class="n">Rina WO</div><div class="e">rina.wo@example.com</div></div></div>
<div class="akun">${ik(L.CircleUserRound, 30, "#444746", 1.5)}<div class="n">Gunakan akun lain</div></div></div></div>
<div class="kaki"><div>Indonesia ▾</div><div><span>Bantuan</span><span>Privasi</span><span>Persyaratan</span></div></div>`);

// ---- Gmail: hasil cari email dari Scalev, lalu emailnya dibuka (Buka Gmail di papan mencari from:scalev newer_than:7d) ----
const GMAIL_LOGO = `<svg width="40" height="30" viewBox="52 42 88 66"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>`;
const gmailCss = `body{background:#f6f8fc;font-family:${GSANS}}
.top{position:absolute;left:0;top:0;right:0;height:64px;display:flex;align-items:center;padding:0 16px;gap:14px}
.logo{display:flex;align-items:center;gap:6px;font-size:22px;color:#444746;width:200px}
.cari{width:680px;height:48px;border-radius:24px;background:#e9eef6;display:flex;align-items:center;gap:14px;padding:0 16px;font-size:16px;color:#1f1f1f}
.kanan{margin-left:auto;display:flex;align-items:center;gap:18px;color:#444746}.foto{width:32px;height:32px;border-radius:50%;background:#1a73e8;color:#fff;display:grid;place-items:center;font:500 14px Roboto}
.nav{position:absolute;left:0;top:64px;width:256px;padding:8px 0}.tulis{margin:0 0 16px 8px;width:140px;height:56px;border-radius:16px;background:#c2e7ff;display:flex;align-items:center;gap:12px;padding:0 20px;font-size:14px;font-weight:500;color:#001d35}
.nav div.i{height:32px;margin-right:16px;padding:0 12px 0 26px;border-radius:0 16px 16px 0;display:flex;align-items:center;gap:18px;font-size:14px;color:#202124}.nav div.on{background:#d3e3fd;font-weight:600;color:#001d35}
.panel{position:absolute;left:256px;top:64px;right:16px;bottom:16px;background:#fff;border-radius:16px;overflow:hidden}
.alat{height:48px;display:flex;align-items:center;gap:22px;padding:0 20px;color:#444746;font-size:12px}.alat .kn{margin-left:auto}`;
const gmailRangka = (isi) => `<div class="top">${ik(L.Menu, 22, "#444746")}<div class="logo">${GMAIL_LOGO}Gmail</div>
<div class="cari">${ik(L.Search, 20, "#444746")}from:scalev newer_than:7d<span style="margin-left:auto">${ik(L.X, 20, "#444746")}</span></div>
<div class="kanan">${ik(L.CircleHelp, 22, "#444746")}${ik(L.Settings, 22, "#444746")}${ik(L.Grip, 22, "#444746")}<div class="foto">R</div></div></div>
<div class="nav"><div class="tulis">${ik(L.Pencil, 20, "#001d35")}Tulis</div>${[["Inbox", "Kotak Masuk", true], ["Star", "Berbintang"], ["Clock", "Ditunda"], ["Send", "Terkirim"], ["File", "Draf"], ["ChevronDown", "Selengkapnya"]]
  .map(([i, t, on]) => `<div class="i${on ? " on" : ""}">${ik(L[i], 18, on ? "#001d35" : "#444746")}${t}</div>`).join("")}</div><div class="panel">${isi}</div>`;
const SUBJEK = "You are invited to join Scalev";
const gmailDaftar = halaman(gmailCss + `.baris{height:40px;display:flex;align-items:center;gap:14px;padding:0 20px;border-top:1px solid #f1f1f1;border-bottom:1px solid #f1f1f1;font-size:14px;color:#1f1f1f;background:#fff}
.baris b{font-weight:700}.baris .pr{color:#5e5e5e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1}.baris .jam{font-size:12px;font-weight:700}`,
gmailRangka(`<div class="alat"><span style="width:18px;height:18px;border:2px solid #5e5e5e;border-radius:3px"></span>${ik(L.RotateCw, 18)}${ik(L.EllipsisVertical, 18)}<span class="kn">1–1 dari 1</span></div>
<div class="baris" id="email"><span style="width:18px;height:18px;border:2px solid #c4c7c5;border-radius:3px"></span>${ik(L.Star, 18, "#c4c7c5")}<b style="width:180px">Scalev</b>
<span class="pr"><b>${SUBJEK}</b> - Selamat datang di Scalev. Anda diundang oleh Nikahin untuk bergabung dengan Scalev, platform yang dirancang untuk membantu Anda</span><span class="jam">19.47</span></div>`));
const gmailEmail = halaman(gmailCss + `.subjek{display:flex;align-items:center;gap:12px;padding:6px 20px 0 72px;font-size:22px;color:#1f1f1f}.chip{font-size:12px;background:#ddd;border-radius:4px;padding:2px 6px;color:#444}
.dari{display:flex;align-items:center;gap:14px;padding:18px 20px 0 20px}.ava{width:40px;height:40px;border-radius:50%;background:#1a73e8;color:#fff;display:grid;place-items:center;font:500 18px Roboto}
.dari .w{margin-left:auto;font-size:12px;color:#5e5e5e}.badan{margin:22px 0 0 72px;width:600px;border:1px solid #e3e5e8;border-radius:8px;padding:34px 40px;text-align:center;font-family:Roboto,Arial,sans-serif}
.badan h2{font-size:22px;color:#1f2d3d;margin:16px 0 14px}.badan p{font-size:15px;line-height:22px;color:#3b4350;margin:0}
.tombol{display:inline-block;margin:22px 0;background:#3b8fd0;color:#fff;font-weight:600;font-size:15px;padding:13px 34px;border-radius:6px}.badan .kecil{font-size:13px;color:#6b7480;margin-top:16px}.badan .tautan{color:#0b57d0;text-decoration:underline;font-size:13px;margin-top:6px}`,
gmailRangka(`<div class="alat">${ik(L.ArrowLeft, 18)}${ik(L.Archive, 18)}${ik(L.OctagonAlert, 18)}${ik(L.Trash2, 18)}${ik(L.Mail, 18)}<span class="kn">1 dari 1</span></div>
<div class="subjek">${SUBJEK}<span class="chip">Kotak Masuk ×</span></div>
<div class="dari"><div class="ava">S</div><div><div style="font-size:14px;font-weight:700;color:#1f1f1f">Scalev</div><div style="font-size:12px;color:#5e5e5e">kepada saya ▾</div></div><div class="w">19.47 (0 menit yang lalu)</div></div>
<div class="badan"><img src="${SCALEV_IKON}" width="44" height="44"><h2>Selamat datang di Scalev</h2>
<p>Anda diundang oleh Nikahin untuk bergabung dengan Scalev, platform yang dirancang untuk membantu Anda mengelola bisnis Anda dengan lebih efisien.</p>
<div class="tombol" id="terima">Terima Undangan</div><p style="font-size:14px">Atau dengan cara klik tautan di bawah ini</p><div class="tautan">https://app.scalev.com/…</div>
<p class="kecil">Abaikan email ini jika Anda tidak merasa diundang oleh Nikahin untuk bergabung dengan Scalev.</p></div>`));

// ---- Scalev: Login (diukur 30 Nov) ----
const scalevLogin = halaman(`body{background:linear-gradient(142.11deg,#a8e7ff,#09afed 40%,#1bb6ef 60%,#a8e7ff)}
.kartu{position:absolute;left:420px;top:29px;width:440px;height:657px;background:#fff;border-radius:6px;box-shadow:0 25px 50px -12px rgba(0,0,0,.25);padding:48px 48px}
.merek{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:700;color:#09afed}h1{font-size:26px;font-weight:600;color:#414042;margin:42px 0 20px}
label{display:block;font-size:12px;font-weight:500;color:#5b6675;margin-bottom:11px}label i{color:#f14756;font-style:normal}
.isian{height:40px;border:1px solid #dbdfe5;border-radius:4px;background:#f6f9fc;font-size:14px;color:#8d97a3;padding:0 12px;display:flex;align-items:center;margin-bottom:22px}
.lupa{text-align:right;font-size:12px;font-weight:500;color:#0899cf;margin:-6px 0 34px}.lanjut{height:40px;border-radius:6px;background:#f6f9fc;color:#77828e;font-size:14px;font-weight:500;display:grid;place-items:center}
.atau{display:flex;align-items:center;gap:14px;margin:22px 0;font-size:12px;color:#b3b2b4}.atau:before,.atau:after{content:"";flex:1;height:1px;background:#e8ebef}
.google{height:40px;border:1px solid #c7ccd3;border-radius:4px;display:flex;align-items:center;padding:0 12px;font-size:15px;color:#414042}.google span{flex:1;text-align:center}
.daftar{text-align:center;font-size:12px;color:#77828e;margin-top:30px}.daftar b{color:#0899cf;font-weight:500}`,
`<div class="kartu"><div class="merek"><img src="${SCALEV_IKON}" width="28" height="28">Scalev</div><h1>Login</h1>
<label>Email <i>*</i></label><div class="isian">Enter your email</div><label>Password <i>*</i></label><div class="isian">Enter your password</div>
<div class="lupa">Forgot password?</div><div class="lanjut">Continue</div><div class="atau">or</div>
<div class="google" id="google">${G_LOGO(20)}<span>Login dengan Google</span></div><div class="daftar">Don't have an account? <b>Register</b></div></div>`);

// ---- Scalev: dasbor baru (sidebar 255, menu, bilah atas), digambar pada 1280 ----
const svCss = `body{background:#f3f5f9;color:#0f161e}.sb{position:absolute;left:0;top:0;bottom:0;width:240px;background:#fff;border-right:1px solid #e8ebef}
.biz{display:flex;align-items:center;gap:10px;margin:12px 10px 0;padding:8px;border-radius:8px;height:52px}.biz .a{width:34px;height:34px;border-radius:50%;background:#1f2937;color:#fff;display:grid;place-items:center;font-weight:600;font-size:15px}
.biz .a.kosong{background:#e8ebef;color:#5b6675}.biz b{display:block;font-size:14px}.biz small{font-size:11px;color:#5b6675;display:flex;align-items:center;gap:4px}
.carimenu{margin:10px 12px;height:38px;border:1px solid #e8ebef;border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:13px;color:#989898}
.m{display:flex;align-items:center;gap:12px;height:37px;margin:2px 8px;padding:0 12px;border-radius:6px;font-size:14px;color:#414042}.m.on{background:#e8f6fb;color:#0899cf}
.tb{position:absolute;left:240px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid #e8ebef;display:flex;align-items:center;padding:0 24px;gap:14px}
.tb h1{font-size:19px;font-weight:600;margin:0;flex:1}.ref{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid #9fd8ee;border-radius:6px;background:#f2fbfe;color:#0899cf;font-size:13px;font-weight:500}
.lng{position:relative}.lng i{position:absolute;right:-5px;top:-6px;background:#e11d48;color:#fff;font:600 10px Roboto;font-style:normal;border-radius:9px;padding:1px 5px}
.av{width:32px;height:32px;border-radius:50%;background:#e8f2fd;color:#1d6fd6;display:grid;place-items:center;font-size:13px;font-weight:600}
.isi{position:absolute;left:240px;right:0;top:60px;bottom:0;padding:24px}.kartu{background:#fff;border-radius:10px;border:1px solid #e8ebef}
.btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:6px;background:#3b9fd8;color:#fff;font-size:13px;font-weight:500}
.veil{position:absolute;inset:0;background:rgba(15,23,42,.45)}`;
const MENU_NIKAHIN = [["House", "Home"], ["FileText", "Landing Pages"], ["BookOpen", "Buku Tamu"], ["Shuffle", "Checkout Flows"]];
const svRangka = ({ biz, aktif, judul, menu = biz ? MENU_NIKAHIN : [["House", "Home"]] }, isi) => `<div class="sb">
<div class="biz" id="biz"><div class="a${biz ? "" : " kosong"}">${biz ? biz[0] : ik(L.Building2, 18, "#5b6675")}</div><div style="flex:1"><b>${biz || "Pilih Bisnis"}</b><small>Powered by ${ik(L.BadgeCheck, 12, "#0899cf")} Scalev</small></div>${ik(L.ChevronsUpDown, 16, "#5b6675")}</div>
<div class="carimenu">${ik(L.Search, 15, "#989898")}Search menu...</div>${menu.map(([i, t]) => `<div class="m${t === aktif ? " on" : ""}">${ik(L[i], 18, t === aktif ? "#0899cf" : "#414042", 1.8)}${t}</div>`).join("")}</div>
<div class="tb"><h1>${judul}</h1><div class="ref">${ik(L.Link, 14, "#0899cf")}Referral Program</div>${ik(L.Eye, 20, "#5b6675")}<div class="lng">${ik(L.Bell, 20, "#5b6675")}<i>3</i></div><div class="av">R</div>${ik(L.ChevronDown, 16, "#5b6675")}</div>
<div class="isi">${isi}</div>`;
const KOSONG = `<div class="kartu" style="height:300px;display:grid;place-items:center;text-align:center"><div>${ik(L.Building2, 40, "#b3b2b4", 1.5)}
<div style="font-size:16px;font-weight:600;margin-top:12px">You don't have any business yet</div><div style="font-size:13px;color:#5b6675;margin-top:6px">Pilih bisnis di kiri atas, atau buat bisnis baru.</div></div></div>`;
const homeIsi = `<div style="font-size:22px;font-weight:600;margin:4px 0 18px">Halo, Rina</div>${KOSONG}`;
const pilihBisnis = `<div style="position:absolute;left:10px;top:66px;width:300px;background:#fff;border-radius:8px;box-shadow:0 12px 32px rgba(15,23,42,.18),0 0 0 1px #e8ebef;padding:16px;z-index:3">
<div style="font-size:14px;color:#414042;margin-bottom:12px">Pilih Bisnis Kamu</div>
<div style="height:38px;border:1px solid #dbdfe5;border-radius:4px;background:#f6f9fc;display:flex;align-items:center;padding:0 12px;font-size:14px;color:#8d97a3">Cari Bisnis<span style="margin-left:auto">${ik(L.Search, 16, "#5b6675")}</span></div>
<div id="nikahin" style="margin-top:10px;height:52px;border-radius:6px;background:#fff8e8;display:flex;align-items:center;gap:12px;padding:0 14px;font-size:15px;font-weight:500"><span style="width:28px;height:28px;border-radius:50%;border:1px solid #e8ebef;background:#fff;display:grid;place-items:center;font-size:13px">N</span>Nikahin<span style="margin-left:auto">${ik(L.CircleHelp, 18, "#e0a800")}</span></div>
<div style="text-align:center;color:#0899cf;font-size:14px;font-weight:500;margin-top:14px">+ Buat Bisnis Baru</div></div>`;
const tawaran = `<div class="veil"></div><div style="position:absolute;left:396px;top:24px;width:488px;height:668px;background:#fff;border-radius:8px;padding:20px 16px 16px;z-index:3">
<div style="position:absolute;right:16px;top:14px">${ik(L.X, 18, "#e0434b", 2.5)}</div>
<svg width="456" height="200" viewBox="0 0 456 200"><ellipse cx="236" cy="110" rx="170" ry="86" fill="#f4f5f7"/><rect x="150" y="30" width="230" height="140" rx="4" fill="#e5e7eb"/>
<rect x="168" y="48" width="38" height="40" fill="#f9fafb"/><rect x="216" y="48" width="38" height="40" fill="#f9fafb"/><rect x="264" y="48" width="38" height="40" fill="#f9fafb"/><rect x="312" y="48" width="38" height="40" fill="#f9fafb"/>
<rect x="216" y="104" width="134" height="7" fill="#d1d5db"/><rect x="216" y="118" width="134" height="7" fill="#d1d5db"/><rect x="88" y="150" width="160" height="40" fill="#d1d5db"/>
<rect x="86" y="74" width="66" height="84" rx="30" fill="#5aa9e6"/><circle cx="119" cy="60" r="14" fill="#f2c5a0"/><rect x="156" y="80" width="66" height="78" rx="30" fill="#3b8fd0"/><circle cx="189" cy="66" r="14" fill="#f2c5a0"/>
<rect x="126" y="136" width="26" height="18" rx="2" fill="#f6c23e"/><rect x="360" y="170" width="18" height="18" fill="#2f3e8f"/><circle cx="369" cy="160" r="10" fill="#5aa9e6"/></svg>
<div style="text-align:center;font-size:22px;font-weight:700;color:#2d3748;margin-top:14px">Tawaran Bergabung ke Bisnis</div>
<div style="text-align:center;font-size:14px;color:#4a5568;margin-top:6px">Kamu telah di undang untuk bergabung menjadi staf anggota oleh</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:18px">${[["Tim Nikahin", "Pemilik Bisnis", "T"], ["Nikahin", "", "N"]].map(([a, b, c]) =>
  `<div style="background:#f5f7fa;border-radius:6px;height:60px;display:flex;align-items:center;padding:0 16px"><div style="flex:1"><div style="font-size:14px;font-weight:600;color:#2d3748">${a}</div>${b ? `<div style="font-size:12px;color:#718096;margin-top:3px">${b}</div>` : ""}</div><span style="width:30px;height:30px;border-radius:50%;background:#fff;border:1px solid #e2e8f0;display:grid;place-items:center;font-size:13px">${c}</span></div>`).join("")}</div>
<div style="font-size:12px;font-weight:500;color:#4a5568;margin-top:24px">Nomor Telepon Bisnis <span style="color:#e53e3e">*</span></div>
<div style="margin-top:8px;height:44px;border:2px solid #cbd5e0;border-radius:4px;display:flex;align-items:center;font-size:14px;color:#2d3748"><span style="padding:0 10px;display:flex;align-items:center;gap:6px;border-right:1px solid #cbd5e0;height:100%">🇮🇩 +62 ${ik(L.ChevronDown, 12, "#a0aec0")}</span><span style="padding:0 12px">812-0000-0001</span></div>
<div style="display:flex;align-items:center;justify-content:flex-end;gap:12px;margin-top:44px;font-size:14px"><span style="color:#a0aec0;margin-right:12px">Lewati</span>
<span style="background:#fdf2f2;color:#e53e3e;font-weight:500;height:40px;padding:0 16px;border-radius:4px;display:grid;place-items:center">Tolak Penawaran</span>
<span id="gabung" style="background:#4299d6;color:#fff;font-weight:500;height:40px;padding:0 16px;border-radius:4px;display:grid;place-items:center">Bergabung ke Bisnis</span></div>
<div style="text-align:right;color:#3b8fd0;font-size:14px;margin-top:14px">Metode verifikasi lain</div></div>`;
const lpIsi = `<div style="display:flex;align-items:center;margin-bottom:18px"><span class="btn" id="buat">+ Create Landing Page</span><span style="margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13px;color:#8d97a3">${ik(L.Search, 16, "#5b6675")}Cari landing page...</span></div>
<div class="kartu" style="display:grid;grid-template-columns:230px 1fr;height:520px"><div style="border-right:1px solid #e8ebef;padding:16px"><b style="font-size:14px">Folders</b><div style="font-size:12px;color:#5b6675;margin:4px 0 14px">Kelompokkan landing page per campaign, produk, atau klien.</div>
${[["LayoutGrid", "All Landing Pages", true], ["File", "Ungrouped"], ["Folder", "Page"], ["Folder", "Undangan"]].map(([i, t, on]) => `<div style="display:flex;align-items:center;gap:10px;height:36px;padding:0 8px;border-radius:6px;font-size:14px;${on ? "background:#e8f6fb;color:#0899cf" : "color:#414042"}">${ik(L[i], 16, on ? "#0899cf" : "#5b6675")}${t}<span style="margin-left:auto">0</span></div>`).join("")}</div>
<div><div style="padding:16px;font-size:14px;font-weight:600">All Landing Pages <span style="color:#5b6675;font-weight:400;margin-left:6px">0</span></div>
<div style="display:grid;grid-template-columns:40px 1.6fr 1fr 1fr 1fr 1fr 1fr;background:#f6f9fc;height:36px;align-items:center;padding:0 12px;font-size:12px;color:#5b6675"><span></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Tags</span></div>
<div style="display:grid;place-items:center;height:330px;text-align:center"><div>${ik(L.FileText, 34, "#b3b2b4", 1.5)}<div style="font-size:15px;font-weight:600;margin-top:10px">No Landing Pages Yet</div></div></div></div></div>`;

// ---- WhatsApp Web: Kabari tim Nikahin di WhatsApp (papan, keadaan antre) membuka obrolan dengan pesan permintaan kursi di
// kolom tulis, sama dengan waRequest papan; lalu terkirim. Format *tebal* WhatsApp: bintangnya tampil di kolom tulis, gelembung tebal. ----
const PESAN_KURSI = ["*Minta kursi Kreator Nikahin*", "", "Nama: Rina WO", "Email: rina.wo@example.com", "Antrean: nomor 1, menunggu kursi kosong", "",
  "Undang (tim Nikahin): https://konsol.nikahin.id/?undang=rina.wo%40example.com", "", "Papan: https://nikahin.id/kreator-nikahin"];
const baris = (tebal) => PESAN_KURSI.map((b) => `<div>${!b ? "&nbsp;" : b.startsWith("*") ? tebal(b.slice(1, -1))
  : b.replace(/https:\/\/\S+/, (u) => `<span style="color:#027eb5;text-decoration:underline">${u}</span>`)}</div>`).join("");
const BINTANG = `<span style="color:#8696a0">*</span>`;
const OBROLAN_LAIN = [["Rani", "#6b9bd2", "Kak, undangannya cantik sekali 🥰", "Kemarin"], ["Ibu Sari (Klien)", "#c4532d", "Baik, saya transfer sore ini", "Senin"], ["Tim Rina WO", "#1b8755", "Dimas: jadwal fitting Sabtu ya", "Minggu"]];
const tanggal = (t) => `<div style="align-self:center;background:#fff;border-radius:8px;padding:5px 12px;font-size:12.5px;color:#54656f;margin:4px 0">${t}</div>`;
const whatsapp = (terkirim) => halaman(WA_CSS, `<div class="nav">${ik(L.MessageSquareText, 24, "#54656f")}${ik(L.CircleDashed, 24, "#54656f")}${ik(L.Users, 24, "#54656f")}</div>
<div class="daf"><h1>WhatsApp</h1><div class="cr">${ik(L.Search, 18, "#667781")}Cari atau mulai chat baru</div><div class="fl"><span class="on">Semua</span><span>Belum dibaca</span><span>Favorit</span><span>Grup</span></div>
<div class="ob on"><div class="av" style="background:#b8460d">N</div><div class="t"><div style="display:flex;justify-content:space-between"><b>Admin Nikahin</b><span class="j">${terkirim ? "19.43" : "Kemarin"}</span></div><small>${terkirim ? "✓✓ Minta kursi Kreator Nikahin" : "Sama-sama, Kak Rina. Semoga lancar!"}</small></div></div>
${OBROLAN_LAIN.map(([n, c, s, j]) => `<div class="ob"><div class="av" style="background:${c}">${n[0]}</div><div class="t"><div style="display:flex;justify-content:space-between"><b>${n}</b><span class="j">${j}</span></div><small>${s}</small></div></div>`).join("")}</div>
<div class="chat"><div class="ch"><div class="av" style="width:40px;height:40px;background:#b8460d">N</div><div style="flex:1"><div style="font-size:16px;font-weight:500">Admin Nikahin</div><div style="font-size:13px;color:#667781">Akun bisnis</div></div>${ik(L.Video, 22, "#54656f")}${ik(L.Search, 20, "#54656f")}${ik(L.EllipsisVertical, 20, "#54656f")}</div>
<div class="ms" style="bottom:${terkirim ? 62 : 252}px">${tanggal("KEMARIN")}<div class="b in">Sama-sama, Kak Rina. Semoga lancar!<span class="w">16.02</span></div>
${terkirim ? tanggal("HARI INI") + `<div class="b out" id="terkirim">${baris((x) => `<b>${x}</b>`)}<span class="w">19.43 ${ik(L.CheckCheck, 16, "#53bdeb")}</span></div>` : ""}</div>
<div class="tulis">${ik(L.Plus, 24, "#54656f")}<div class="kol" id="pesan">${terkirim ? `<span style="color:#667781">Ketik pesan</span>` : baris((x) => `<b>${BINTANG}${x}${BINTANG}</b>`)}</div>
<div id="kirim" style="width:42px;height:42px;border-radius:50%;background:${terkirim ? "transparent" : "#1daa61"};display:grid;place-items:center">${terkirim ? ik(L.Mic, 22, "#54656f") : ik(L.SendHorizontal, 20, "#fff")}</div></div></div>`);

export const REPLIKA = {
  google, "gmail-daftar": gmailDaftar, "gmail-email": gmailEmail, "scalev-login": scalevLogin, "wa-tulis": whatsapp(false), "wa-terkirim": whatsapp(true),
  "scalev-home": halaman(svCss, svRangka({ judul: "Home" }, homeIsi)),
  "scalev-pilih": halaman(svCss, svRangka({ judul: "Home" }, homeIsi) + pilihBisnis),
  "scalev-tawaran": halaman(svCss, svRangka({ judul: "Home" }, homeIsi) + tawaran),
  "scalev-lp": halaman(svCss, svRangka({ biz: "Nikahin", aktif: "Landing Pages", judul: "Landing Pages" }, lpIsi)),
};
// Kotak yang diukur di tiap replika (pemilih CSS).
export const KOTAK_REPLIKA = {
  google: { akun: "#akun" }, "gmail-daftar": { email: "#email" }, "gmail-email": { terima: "#terima" }, "scalev-login": { google: "#google" },
  "wa-tulis": { pesan: "#pesan", kirim: "#kirim" }, "wa-terkirim": { terkirim: "#terkirim" },
  "scalev-home": { biz: "#biz" }, "scalev-pilih": { nikahin: "#nikahin" }, "scalev-tawaran": { gabung: "#gabung" }, "scalev-lp": { buat: "#buat" },
};
