// Replika HTML WhatsApp Web untuk video Penjualan dan komisi (keputusan founder 30 Nov: layar di luar Nikahin = replika
// dengan data contoh, tanpa akun asli): percakapan dengan klien Ayu Lestari, link form yang disalin dari Penjualan
// katalog sudah ditempel di kolom tulis. Token warna dari web.whatsapp.com seperti kerangka /dashboard
// (server/pages/src/panel: --accent #1daa61, --wash #f7f5f3); tata letak umum WhatsApp Web 2025, bukan diukur.
// Isi jendela 1280 x 715.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const halaman = (css, body) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}
svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;

// Foto profil tanpa gambar: palet WhatsApp Web (sama dengan AVATAR di /dashboard).
const AVATAR = [["#cbf2ee", "#028377"], ["#ffdae7", "#d42a66"], ["#e8e0ff", "#5e47de"], ["#fee2d8", "#c4532d"], ["#d2e8fe", "#0063cb"], ["#fff0d4", "#9d6c2c"], ["#d9fdd3", "#1b8755"], ["#caecfa", "#027eb5"]];
const warna = (n) => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 997; return AVATAR[h % AVATAR.length]; };
const av = (nama, s = 49) => { const [bg, fg] = warna(nama); return `<span class="av" style="width:${s}px;height:${s}px;background:${bg}">${ik(L.User, s * 0.5, fg, 2.2)}</span>`; };

export const LINK_FORM = "https://nikahin.id/order?k=rinawo27&paket=lengkap&tambah=live,hadiah,mantu,gaya";
const OBROLAN = [["Ayu Lestari", "Kak, sudah transfer ya untuk Paket Lengkap 🙏", "19.38", true], ["Rani Kusuma", "Terima kasih Kak, undangannya cantik sekali 🤍", "Kemarin"],
  ["Dewi Lestari", "Foto prewedding sudah aku kirim lewat form", "Senin"], ["Bu Ratna (Katering)", "Siap, nanti saya kabari menunya", "21/11/26"], ["Tim Dekor Melati", "Foto: denah dekorasi", "20/11/26"]];

const wa = halaman(`body{background:#fff;color:#0a0a0a}
.rail{position:absolute;left:0;top:0;bottom:0;width:64px;background:#f7f5f3;border-right:1px solid rgba(0,0,0,.1);display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 0}
.rail .t{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:rgba(0,0,0,.6)}.rail .t.on{background:rgba(194,189,184,.3);color:#0a0a0a}
.rail .end{margin-top:auto}.me{width:32px;height:32px;border-radius:50%;background:#d9fdd3;color:#15603e;display:grid;place-items:center;font-size:13px}
.daftar{position:absolute;left:64px;top:0;bottom:0;width:420px;border-right:1px solid rgba(0,0,0,.1);background:#fff}
.daftar .bar{height:64px;display:flex;align-items:center;padding:0 20px;gap:18px;color:rgba(0,0,0,.6)}.daftar h1{flex:1;margin:0;font-size:22px;font-weight:600;color:#1daa61}
.cari{margin:2px 16px 8px;height:40px;border-radius:999px;background:rgba(194,189,184,.15);display:flex;align-items:center;gap:12px;padding:0 16px;color:rgba(0,0,0,.6);font-size:14px}
.chip{display:flex;gap:8px;padding:4px 16px 8px}.chip span{padding:6px 12px;border-radius:999px;border:1px solid rgba(0,0,0,.1);font-size:14px;color:rgba(0,0,0,.6)}.chip span.on{background:#d9fdd3;border-color:#d9fdd3;color:#15603e}
.row{display:flex;align-items:center;gap:14px;height:72px;margin:0 10px;padding:0 14px 0 12px;border-radius:12px}.row.on{background:rgba(194,189,184,.25)}
.av{display:grid;place-items:center;border-radius:50%;flex:none}.row .tx{flex:1;min-width:0}.row .l1{display:flex;align-items:center}.row .nm{flex:1;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .tm{font-size:12px;color:rgba(0,0,0,.6)}.row .pv{font-size:14px;color:rgba(0,0,0,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.chat{position:absolute;left:484px;right:0;top:0;bottom:0;background:#f5efe6}
.chat:before{content:"";position:absolute;inset:0;opacity:.06;background-image:radial-gradient(circle at 10px 10px,#6b5a45 2px,transparent 2.5px),radial-gradient(circle at 40px 36px,#6b5a45 1.5px,transparent 2px);background-size:58px 58px}
.kepala{position:absolute;left:0;right:0;top:0;height:64px;background:#fff;display:flex;align-items:center;gap:14px;padding:0 20px 0 16px;border-bottom:1px solid rgba(0,0,0,.08);z-index:2}
.kepala b{display:block;font-size:16px;font-weight:500}.kepala small{font-size:13px;color:rgba(0,0,0,.6)}.kepala .ik{margin-left:auto;display:flex;gap:22px;color:rgba(0,0,0,.6)}
.isi{position:absolute;left:0;right:0;top:64px;bottom:64px;display:flex;flex-direction:column;justify-content:flex-end;padding:0 64px 14px}
.hari{align-self:center;margin:10px 0;padding:5px 12px;border-radius:8px;background:#fff;font-size:12.5px;color:#54656f;box-shadow:0 1px .5px rgba(0,0,0,.13)}
.g{position:relative;max-width:520px;margin:3px 0;padding:6px 9px 8px 10px;border-radius:8px;font-size:14.2px;line-height:19px;box-shadow:0 1px .5px rgba(0,0,0,.13)}
.g.masuk{align-self:flex-start;background:#fff;border-top-left-radius:0}.g.keluar{align-self:flex-end;background:#d9fdd3;border-top-right-radius:0}
.g i{float:right;margin:6px 0 -6px 12px;font-style:normal;font-size:11px;color:rgba(0,0,0,.45)}
.tulis{position:absolute;left:0;right:0;bottom:0;height:64px;background:#f7f5f3;display:flex;align-items:center;gap:14px;padding:0 16px;z-index:2;color:#54656f}
.kolom{flex:1;min-height:42px;border-radius:24px;background:#fff;display:flex;align-items:center;gap:12px;padding:0 16px;font-size:15px;color:#0a0a0a;overflow:hidden;white-space:nowrap}
.kolom .ln{color:#027eb5;overflow:hidden;text-overflow:ellipsis}.kirim{width:42px;height:42px;border-radius:50%;background:#1daa61;display:grid;place-items:center}`,
`<div class="rail"><span class="t on">${ik(L.MessageCircle, 22, "#0a0a0a")}</span><span class="t">${ik(L.CircleDashed, 22)}</span><span class="t">${ik(L.Users, 22)}</span>
<span class="t end">${ik(L.Settings, 22)}</span><span class="me">R</span></div>
<div class="daftar"><div class="bar"><h1>WhatsApp</h1>${ik(L.SquarePen, 20)}${ik(L.EllipsisVertical, 20)}</div>
<div class="cari">${ik(L.Search, 18)}Cari atau mulai chat baru</div><div class="chip"><span class="on">Semua</span><span>Belum dibaca</span><span>Favorit</span><span>Grup</span></div>
${OBROLAN.map(([n, p, t, on]) => `<div class="row${on ? " on" : ""}">${av(n)}<div class="tx"><div class="l1"><span class="nm">${n}</span><span class="tm">${t}</span></div><div class="pv">${p}</div></div></div>`).join("")}</div>
<div class="chat"><div class="kepala">${av("Ayu Lestari", 40)}<div><b>Ayu Lestari</b><small>online</small></div><div class="ik">${ik(L.Video, 21)}${ik(L.Phone, 20)}${ik(L.Search, 20)}</div></div>
<div class="isi"><span class="hari">HARI INI</span>
<div class="g masuk">Halo Kak Rina, aku sudah bayar Paket Lengkap tadi siang ya<i>19.37</i></div>
<div class="g masuk">Kak, sudah transfer ya untuk Paket Lengkap 🙏<i>19.38</i></div>
<div class="g keluar">Terima kasih Kak Ayu 🤍 Aku kirim link form datanya ya<i>19.41 ✓✓</i></div></div>
<div class="tulis">${ik(L.Plus, 24)}<div class="kolom" id="kolom"><span class="ln">${LINK_FORM}</span></div><span class="kirim">${ik(L.SendHorizontal, 20, "#fff")}</span></div></div>`);

export const REPLIKA = { wa };
// Kotak yang diukur di tiap replika (pemilih CSS).
export const KOTAK_REPLIKA = { wa: { kolom: "#kolom", kirim: ".kirim", obrolan: ".row.on" } };
