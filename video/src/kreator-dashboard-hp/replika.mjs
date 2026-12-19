// Replika HTML Pilih akun Google di HP untuk video Kelola undangan dari HP (keputusan founder 30 Nov: layar di luar Nikahin
// = replika dengan data contoh, tanpa akun asli). Tata letak umum accounts.google.com di layar sempit versi 2024-2026
// (logo, judul Pilih akun, nama situs, daftar akun bergaris), bukan diukur. Isi web Safari iPhone 402 x 728.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const G_LOGO = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
const GSANS = `"Google Sans Flex","Google Sans",Roboto,Arial,sans-serif`;

const google = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500&family=Roboto:wght@400;500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;height:100%;background:#fff;font-family:${GSANS};color:#1f1f1f;-webkit-font-smoothing:antialiased}svg{display:block;flex:none}
.isi{padding:28px 24px 0}.atas{display:flex;align-items:center;gap:8px;font-size:14px;color:#1f1f1f;margin-bottom:24px}
h1{font-size:28px;font-weight:400;margin:0 0 10px}.sub{font-size:16px;line-height:24px}.sub a{color:#0b57d0;font-weight:500;text-decoration:none}
.daftar{margin-top:28px}.akun{display:flex;align-items:center;gap:14px;padding:14px 4px;border-bottom:1px solid #c4c7c5}.akun:first-child{border-top:1px solid #c4c7c5}
.av{width:32px;height:32px;border-radius:50%;background:#1a73e8;color:#fff;display:grid;place-items:center;font:500 15px Roboto,sans-serif}
.n{font-size:14px;font-weight:500}.e{font-size:12px;color:#444746;margin-top:2px}
.ket{font-size:14px;line-height:20px;color:#444746;margin-top:28px}.ket a{color:#0b57d0;font-weight:500}
.kaki{position:absolute;left:24px;right:24px;bottom:22px;display:flex;justify-content:space-between;font-size:12px;color:#444746}.kaki span{margin-left:22px}</style></head><body>
<div class="isi"><div class="atas">${G_LOGO(20)}Login dengan Google</div>
<h1>Pilih akun</h1><div class="sub">untuk melanjutkan ke <a>nikahin.id</a></div>
<div class="daftar"><div class="akun" id="akun"><div class="av">R</div><div><div class="n">Rina WO</div><div class="e">rina.wo@example.com</div></div></div>
<div class="akun">${ik(L.CircleUserRound, 32, "#444746", 1.5)}<div class="n">Gunakan akun lain</div></div></div>
<div class="ket">Sebelum menggunakan aplikasi ini, Anda dapat meninjau <a>kebijakan privasi</a> dan <a>persyaratan layanan</a> nikahin.id.</div></div>
<div class="kaki"><div>Indonesia ▾</div><div><span>Bantuan</span><span>Privasi</span><span>Persyaratan</span></div></div></body></html>`;

export const REPLIKA = { google };
export const KOTAK_REPLIKA = { google: { akun: "#akun" } };
