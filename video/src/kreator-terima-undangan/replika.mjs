// Replika HTML layar di luar Nikahin untuk video Terima undangan dan Bergabung ke bisnis (keputusan founder 30 Nov: semua
// replika dengan data contoh, tanpa menyentuh akun asli). Dasar dari kreator-minta-kursi/replika.mjs (Google, Gmail, Login
// Scalev, Tawaran), ditambah: izin Google ke Scalev, Changes to Our Terms and Privacy Policy (docs/gambar/kreator/
// ketentuan.jpg dan panduan/anim/scenes/01-gabung.mjs termsDlg, teks persis), dasbor baru Scalev dengan bilah samping
// terukur (panduan/anim/ui/kit.mjs scalevApp, 8 Nov) dan Choose Business (panduan/anim/ui/scalev.mjs bizMenu), menu Kreator
// (kit.mjs SV_KREATOR), pesan nomor dipakai (nomor-dipakai.jpg), Kirim kode OTP ke HP (otp.jpg). Tidak diukur, label
// umum: izin Google, verifikasi WhatsApp, dan jendela Buat Bisnis Baru. Ukuran isi jendela 1280 x 715.
// Kreator-bergabung memakai bagian dasbor Scalev dari sini (svHalaman, ...).
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

export const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const G_LOGO = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
const SCALEV_IKON = "https://cdn.scalev.com/assets/images/icon.png";
export const halaman = (css, body) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600&family=Roboto:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;

// ---- Google: Pilih akun, lalu izin berbagi data ke Scalev (Login dengan Google dari halaman Login Scalev) ----
const GSANS = `"Google Sans Flex","Google Sans",Roboto,Arial,sans-serif`;
const gCss = `body{background:#f0f4f9;font-family:${GSANS}}
.kartu{position:absolute;left:120px;top:96px;width:1040px;min-height:420px;background:#fff;border-radius:28px;padding:36px 40px;display:grid;grid-template-columns:1fr 1fr;column-gap:40px}
.atas{grid-column:1/-1;display:flex;align-items:center;gap:10px;font-size:14px;color:#1f1f1f;margin-bottom:26px}
h1{font-size:36px;font-weight:400;color:#1f1f1f;margin:0 0 16px}.sub{font-size:16px;color:#1f1f1f}.sub a{color:#0b57d0;font-weight:500;text-decoration:none}
.akun{display:flex;align-items:center;gap:14px;padding:13px 10px;border-bottom:1px solid #c4c7c5}.akun:first-child{border-top:1px solid #c4c7c5}
.av{width:30px;height:30px;border-radius:50%;background:#1a73e8;color:#fff;display:grid;place-items:center;font:500 14px Roboto}
.n{font-size:14px;font-weight:500;color:#1f1f1f}.e{font-size:12px;color:#444746;margin-top:2px}
.kaki{position:absolute;left:120px;right:120px;top:540px;display:flex;justify-content:space-between;font-size:12px;color:#444746}.kaki span{margin-left:28px}`;
const gKaki = `<div class="kaki"><div>Indonesia ▾</div><div><span>Bantuan</span><span>Privasi</span><span>Persyaratan</span></div></div>`;
const google = halaman(gCss, `<div class="kartu"><div class="atas">${G_LOGO(18)}Login dengan Google</div>
<div><h1>Pilih akun</h1><div class="sub">untuk melanjutkan ke <a>Scalev</a></div></div>
<div><div class="akun" id="akun"><div class="av">R</div><div><div class="n">Rina WO</div><div class="e" id="email">rina.wo@example.com</div></div></div>
<div class="akun">${ik(L.CircleUserRound, 30, "#444746", 1.5)}<div class="n">Gunakan akun lain</div></div></div></div>${gKaki}`);
const izin = halaman(gCss + `.chip{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px 0 4px;border:1px solid #c4c7c5;border-radius:16px;font-size:14px;font-weight:500;color:#1f1f1f}
.chip .av{width:24px;height:24px;font-size:12px}.teks{font-size:16px;line-height:24px;color:#1f1f1f}.teks a{color:#0b57d0;font-weight:500}
.tombol{display:flex;justify-content:flex-end;gap:8px;margin-top:40px}.tombol span{height:40px;padding:0 24px;border-radius:20px;display:grid;place-items:center;font-size:14px;font-weight:500}`,
`<div class="kartu"><div class="atas">${G_LOGO(18)}Login dengan Google</div>
<div><img src="${SCALEV_IKON}" width="40" height="40" style="display:block;margin-bottom:18px"><h1>Login ke Scalev</h1><div class="chip"><div class="av">R</div>rina.wo@example.com ${ik(L.ChevronDown, 16, "#444746")}</div></div>
<div><div class="teks" id="bagi">Google akan membagikan nama, alamat email, dan foto profil Anda dengan Scalev.</div>
<div class="teks" style="margin-top:18px">Sebelum menggunakan aplikasi ini, Anda dapat meninjau <a>kebijakan privasi</a> dan <a>persyaratan layanan</a> Scalev.</div>
<div class="tombol"><span style="color:#0b57d0">Batal</span><span id="lanjut" style="background:#0b57d0;color:#fff">Lanjutkan</span></div></div></div>${gKaki}`);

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
<div class="kanan">${ik(L.CircleHelp, 22, "#444746")}${ik(L.Settings, 22, "#444746")}${ik(L.Grip, 22, "#444746")}<div class="foto" id="foto">R</div></div></div>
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
<div class="subjek"><span id="subjek">${SUBJEK}</span><span class="chip">Kotak Masuk ×</span></div>
<div class="dari"><div class="ava">S</div><div><div style="font-size:14px;font-weight:700;color:#1f1f1f">Scalev</div><div style="font-size:12px;color:#5e5e5e">kepada saya ▾</div></div><div class="w">19.47 (0 menit yang lalu)</div></div>
<div class="badan"><img src="${SCALEV_IKON}" width="44" height="44" style="margin:0 auto"><div id="isi"><h2>Selamat datang di Scalev</h2>
<p>Anda diundang oleh Nikahin untuk bergabung dengan Scalev, platform yang dirancang untuk membantu Anda mengelola bisnis Anda dengan lebih efisien.</p></div>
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
`<div class="kartu" id="kartu"><div class="merek"><img src="${SCALEV_IKON}" width="28" height="28">Scalev</div><h1 id="judul">Login</h1>
<label>Email <i>*</i></label><div class="isian">Enter your email</div><label>Password <i>*</i></label><div class="isian">Enter your password</div>
<div class="lupa">Forgot password?</div><div class="lanjut">Continue</div><div class="atau">or</div>
<div class="google" id="google">${G_LOGO(20)}<span>Login dengan Google</span></div><div class="daftar">Don't have an account? <b>Register</b></div></div>`);

// ---- Scalev: dasbor baru (kit.mjs scalevApp: bilah samping 256, kotak bisnis 0..60, Search menu..., baris 37 px dari y 126,
// grup bawah menempel di bawah layar), bilah atas dari kreator-minta-kursi ----
const svCss = `body{background:#f3f5f9;color:#0f161e}.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid #e6e6e6}
.biz{position:absolute;left:8px;top:6px;width:239px;height:48px;border-radius:6px;display:flex;align-items:center;gap:10px;padding:0 8px 0 8px}.biz.buka{background:#f3f4f6}
.sb .garis{position:absolute;left:0;right:0;top:59px;height:1px;background:#e6e6e6}
.biz .a{width:36px;height:36px;border-radius:50%;background:#3d3d3d;color:#fff;display:grid;place-items:center;font-weight:600;font-size:14px;flex:none}.biz .a.kosong{background:#eef0f3}
.biz b{display:block;font-size:14px;font-weight:600;color:#3d3d3d}.biz small{font-size:12px;color:#656565;display:flex;align-items:center;gap:4px;margin-top:2px}.biz small i{font-style:normal;font-weight:500;color:#464646}
.carimenu{position:absolute;left:12px;top:72px;width:231px;height:40px;border:1px solid #e6e6e6;border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:13px;color:#989898}
.m{position:absolute;left:8px;width:239px;height:37px;display:flex;align-items:center;gap:12px;padding:0 10px;border-radius:6px;font-size:14px;color:#5b6675}.m.on{background:#f0faff;color:#008ecb}.m .ext{margin-left:auto}
.dot{width:16px;height:16px;border-radius:50%;flex:none}
.tb{position:absolute;left:256px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid #e8ebef;display:flex;align-items:center;padding:0 24px;gap:14px}
.tb h1{font-size:19px;font-weight:600;margin:0;flex:1}.ref{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid #9fd8ee;border-radius:6px;background:#f2fbfe;color:#0899cf;font-size:13px;font-weight:500}
.lng{position:relative}.lng i{position:absolute;right:-5px;top:-6px;background:#e11d48;color:#fff;font:600 10px Roboto;font-style:normal;border-radius:9px;padding:1px 5px}
.av{width:32px;height:32px;border-radius:50%;background:#e8f2fd;color:#1d6fd6;display:grid;place-items:center;font-size:13px;font-weight:600}
.isi{position:absolute;left:256px;right:0;top:60px;bottom:0;padding:24px}.kartu{background:#fff;border-radius:10px;border:1px solid #e8ebef}
.veil{position:absolute;inset:0;background:rgba(15,23,42,.45);z-index:2}.dlg{position:absolute;background:#fff;border-radius:8px;z-index:3;box-shadow:0 20px 50px rgba(15,23,42,.25)}`;
// Menu bisnis Nikahin untuk peran Kreator (kit.mjs SV_KREATOR); tanpa bisnis: Home saja.
export const MENU_KREATOR = [["House", "Home"], ["FileText", "Landing Pages"], ["BookOpen", "Buku Tamu"], ["Route", "Checkout Flows"], ["mailev", "Mailev"], ["waylev", "Waylev"]];
const BAWAH = [["Video", "Tutorials", 94], ["Settings", "Settings", 57]];
const glif = (i, on) => i === "mailev" ? `<span class="dot" style="background:#f7d949"></span>` : i === "waylev" ? `<span class="dot" style="background:#5db96c"></span>`
  : ik(L[i], 16, on ? "#008ecb" : "#5b6675", 1.8);
const baris = (i, t, y, on, id) => `<div class="m${on ? " on" : ""}" style="top:${y}px"${id ? ` id="${id}"` : ""}>${glif(i, on)}${t}${/^(mailev|waylev)$/.test(i) ? `<span class="ext">${ik(L.ExternalLink, 13, "#5b6675")}</span>` : ""}</div>`;
// biz: nama bisnis, atau "Pilih Bisnis" / "Buat Bisnis" (belum ada bisnis aktif); buka = kotak bisnis sedang diklik.
export const svRangka = ({ biz, aktif = "Home", judul = "Home", buka }, isi) => {
  const punya = !/^(Pilih|Buat) Bisnis$/.test(biz), menu = punya ? MENU_KREATOR : [["House", "Home"]];
  const avatar = punya ? `<div class="a">${biz[0]}</div>` : `<div class="a kosong">${ik(biz === "Buat Bisnis" ? L.Plus : L.Building2, 18, "#5b6675")}</div>`;
  return `<div class="sb"><div class="biz${buka ? " buka" : ""}" id="biz">${avatar}<div style="flex:1"><b>${biz}</b><small>Powered by <span class="dot" style="width:12px;height:12px;background:#2d8ceb"></span><i>Scalev</i></small></div>${ik(L.ChevronsUpDown, 20, "#656565", 1.6)}</div><div class="garis"></div>
<div class="carimenu">${ik(L.Search, 16, "#989898")}Search menu...</div>${menu.map(([i, t], k) => baris(i, t, 126 + k * 37, t === aktif, "menu-" + t.toLowerCase().replace(/\s+/g, "-"))).join("")}
${BAWAH.map(([i, t, up]) => baris(i, t, 715 - up, false)).join("")}</div>
<div class="tb"><h1>${judul}</h1><div class="ref">${ik(L.Link, 14, "#0899cf")}Referral Program</div>${ik(L.Eye, 20, "#5b6675")}<div class="lng">${ik(L.Bell, 20, "#5b6675")}<i>3</i></div><div class="av">R</div>${ik(L.ChevronDown, 16, "#5b6675")}</div>
<div class="isi">${isi}</div>`;
};
export const svHalaman = (o, isi = "", atas = "") => halaman(svCss, svRangka(o, isi) + atas);
// Home tanpa bisnis (kreator-minta-kursi) dan Home bisnis Nikahin (kartu angka, label disamarkan: tidak diukur).
export const HOME_KOSONG = `<div style="font-size:22px;font-weight:600;margin:4px 0 18px">Halo, Rina</div><div class="kartu" style="height:300px;display:grid;place-items:center;text-align:center"><div>${ik(L.Building2, 40, "#b3b2b4", 1.5)}
<div style="font-size:16px;font-weight:600;margin-top:12px">You don't have any business yet</div><div style="font-size:13px;color:#5b6675;margin-top:6px">Pilih bisnis di kiri atas, atau buat bisnis baru.</div></div></div>`;
const bar = (w) => `<span style="display:block;width:${w}px;height:9px;border-radius:5px;background:#e3e7ed"></span>`;
export const HOME_NIKAHIN = `<div style="font-size:22px;font-weight:600;margin:4px 0 18px">Halo, Rina</div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${["Rp 0", "0", "Rp 0", "0", "Rp 0", "0", "Rp 0", "0"].map((v, i) =>
  `<div class="kartu" style="height:104px;padding:18px 20px">${bar(90 + (i % 3) * 20)}<div style="font-size:20px;font-weight:600;margin-top:18px;color:#3d3d3d">${v}</div></div>`).join("")}</div>
<div class="kartu" style="height:250px;margin-top:16px;padding:20px">${bar(140)}<div style="margin-top:24px;height:170px;background:repeating-linear-gradient(0deg,#f1f3f6 0 1px,transparent 1px 34px)"></div></div>`;

// ---- Scalev: Changes to Our Terms and Privacy Policy (ketentuan.jpg; teks persis = 01-gabung.mjs TD_LINES) ----
const TERMS = ["Ketentuan Web Analytics menjelaskan pengukuran kunjungan dan konversi pesanan serta tanggung jawab Scalev dan pemilik toko.",
  "Persetujuan menggunakan Scalev tidak menggantikan izin pengunjung untuk analitik dan iklan jika izin tersebut diperlukan.",
  "Ketentuan penggunaan penyedia layanan, pelindungan data, dan penghapusan data diperjelas.",
  "Pemberitahuan perubahan layanan, banding atas pembatasan akun, dan tanggung jawab masing-masing pihak diperjelas tanpa mengurangi hak yang dijamin hukum."];
const PRIVACY = ["Dijelaskan data yang digunakan, tujuan penggunaannya, pihak yang menerima data, dan masa penyimpanannya.",
  "Web Analytics dapat menghubungkan kunjungan dengan pembuatan dan pembayaran pesanan untuk mengukur konversi.",
  "Pilihan analitik dan iklan dijelaskan secara terpisah. Pengunjung dapat mengubah pilihan privasinya tanpa menghalangi belanja atau pembayaran.",
  "Akses asisten AI, penggunaan penyedia layanan, pelindungan data, dan cara meminta akses atau penghapusan data diperjelas."];
const ul = (xs) => `<ul style="margin:6px 0 0;padding-left:48px;font-size:14px;line-height:18.5px;color:#111827">${xs.map((s) => `<li>${s}</li>`).join("")}</ul>`;
// Jendela 468 lebar seperti aslinya; tinggi asli 741 lebih dari isi jendela 715, jadi jarak antarbagian dipadatkan sedikit.
const terms = (on) => `<div class="veil"></div><div class="dlg" id="terms" style="left:406px;top:20px;width:468px;padding:16px 16px 18px">
<div id="termsJudul" style="font-size:16px;font-weight:600;color:#374151">Changes to Our Terms and Privacy Policy</div>
<div style="font-size:16px;font-weight:700;color:#111827;margin-top:20px">Terms and Conditions</div><div style="font-size:12px;color:#3b8fd0;margin-top:2px">Click here to see the document</div>${ul(TERMS)}
<div style="font-size:16px;font-weight:700;color:#111827;margin-top:20px">Privacy Policy</div><div style="font-size:12px;color:#3b8fd0;margin-top:2px">Click here to see the document</div>${ul(PRIVACY)}
<div id="centang" style="display:flex;align-items:center;gap:10px;margin-top:18px;font-size:14px;color:#111827"><span id="kotakCentang" style="width:15px;height:15px;border-radius:3px;flex:none;${on
  ? `background:#3b8fd0;display:grid;place-items:center">${ik(L.Check, 11, "#fff", 3.5)}` : `border:2px solid #4b5563">`}</span>I accept all of the changes above and continue to use Scalev.</div>
<div style="display:flex;justify-content:flex-end;gap:22px;margin-top:18px"><span id="close" style="width:78px;height:42px;border:2px solid #d1d5db;border-radius:4px;display:grid;place-items:center;font-size:14px;font-weight:500;color:#374151">Close</span>
<span id="accept" style="width:80px;height:42px;border-radius:4px;display:grid;place-items:center;font-size:14px;font-weight:500;${on ? "background:#3b8fd0;color:#fff" : "background:#f3f4f6;color:#9ca3af"}">Accept</span></div></div>`;

// ---- Scalev: Choose Business (scalev.mjs bizMenu: panel x 12, y 67, lebar 231; kartu bisnis 197 x 54 tiap 62 px dari y 173).
// Tanpa bisnis aktif hanya Nikahin: undangan belum diterima = ikon tanda tanya kuning, tooltip Undangan belum diterima. ----
export const chooseBusiness = (tip) => `<div class="dlg" style="left:12px;top:67px;width:231px;height:241px;border:1px solid #e6e6e6;border-radius:6px;box-shadow:0 8px 24px rgba(15,23,42,.14)" id="choose">
<div style="position:absolute;left:17px;top:18px;font-size:14px;color:#656565">Choose Business</div>
<div style="position:absolute;left:17px;top:50px;width:196px;height:43px;border:1px solid #e6e6e6;border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:13px;color:#989898">${ik(L.Search, 16, "#989898")}Search Business...</div>
<div id="nikahin" style="position:absolute;left:17px;top:106px;width:197px;height:54px;border:1px solid #e6e6e6;border-radius:6px;display:flex;align-items:center;padding:0 10px 0 13px;gap:12px">
<span style="width:32px;height:32px;border-radius:50%;background:#f7f8f8;border:1px solid #e6e6e6;display:grid;place-items:center;font-size:13px;font-weight:700;color:#0899cf">N</span>
<span style="font-size:14px;font-weight:600;color:#3d3d3d;flex:1">Nikahin</span><span id="tanya" style="width:18px;height:18px;border-radius:50%;background:#fde047;display:grid;place-items:center">${ik(L.CircleQuestionMark, 14, "#713f12", 2.2)}</span>
<span style="width:20px;height:20px;border-radius:50%;border:1px solid #e6e6e6;margin-left:6px"></span></div>
<div id="tambah" style="position:absolute;left:17px;top:180px;width:197px;height:44px;border-radius:6px;background:#eef8fb;display:grid;place-items:center;font-size:14px;font-weight:600;color:#0899cf">+ Add New Business</div>
${tip ? `<div id="tip" style="position:absolute;left:184px;top:96px;background:#1f2937;color:#fff;font-size:12px;padding:7px 10px;border-radius:6px;white-space:nowrap;box-shadow:0 4px 12px rgba(15,23,42,.2)">Undangan belum diterima</div>` : ""}</div>`;

export const REPLIKA = {
  google, izin, "gmail-daftar": gmailDaftar, "gmail-email": gmailEmail, "scalev-login": scalevLogin,
  "scalev-terms": svHalaman({ biz: "Pilih Bisnis" }, HOME_KOSONG, terms(false)),
  "scalev-terms-on": svHalaman({ biz: "Pilih Bisnis" }, HOME_KOSONG, terms(true)),
  "scalev-home": svHalaman({ biz: "Pilih Bisnis" }, HOME_KOSONG),
  "scalev-pilih": svHalaman({ biz: "Pilih Bisnis", buka: true }, HOME_KOSONG, chooseBusiness()),
};
// Kotak yang diukur di tiap replika (pemilih CSS; awalan "isi:" = kotak tulisannya saja).
export const KOTAK_REPLIKA = {
  google: { akun: "#akun", email: "isi:#email" }, izin: { bagi: "#bagi", lanjut: "#lanjut" },
  "gmail-daftar": { email: "#email", foto: "#foto" }, "gmail-email": { terima: "#terima", isi: "#isi", subjek: "#subjek" },
  "scalev-login": { google: "#google", judul: "isi:#judul", kartu: "#kartu" },
  "scalev-terms": { terms: "#terms", judul: "isi:#termsJudul", centang: "#centang", kotak: "#kotakCentang", close: "#close", accept: "#accept" },
  "scalev-terms-on": { centang: "#centang", close: "#close", accept: "#accept" },
  "scalev-home": { biz: "#biz" }, "scalev-pilih": { choose: "#choose", nikahin: "#nikahin" },
};
