// Replika HTML layar Canva dan WhatsApp Web untuk video "Ajukan template dari Canva" (keputusan founder 30 Nov: semua layar
// di luar Nikahin = replika dengan data contoh, tanpa akun asli). Canva: Beranda dengan baris jenis desain, editor desain
// Situs Web (halaman per bagian, strip halaman di bawah), panel Font dan Elemen, panel Bagikan (akses tautan, Salin tautan).
// WhatsApp Web: obrolan dengan Admin Nikahin, pesan pengajuan diketik lalu terkirim. Tata letak umum Canva dan WhatsApp Web
// 2025-2026, bukan diukur. Template contoh "Melati Senja" (Rani & Dimas). Isi jendela 1280 x 715.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const halaman = (css, body) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,500&family=Nunito:wght@400;600;700&family=Great+Vibes&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:"Open Sans",Arial,sans-serif;-webkit-font-smoothing:antialiased}
svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;

// ---- Canva ----
const UNGU = "#8b3dff";
const NAMA_DESAIN = "Melati Senja dari Rina WO";
const LINK = "https://www.canva.com/design/DAGm3l4T1Sa/edit";
const cvCss = `body{background:#f0f1f5;color:#0d1216}
.rel{position:absolute;left:0;top:0;bottom:0;width:72px;background:#fff;border-right:1px solid #e3e5e8;display:flex;flex-direction:column;align-items:center;padding-top:10px;gap:4px}
.rel .r{width:64px;height:58px;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:10px;color:#494f5a}
.rel .r.on{color:${UNGU}}.rel .r.on svg{background:#f1e8ff;border-radius:8px}
.kepala{position:absolute;left:0;right:0;top:0;height:56px;background:linear-gradient(90deg,#00c4cc,#5a32fa 55%,#7d2ae8);display:flex;align-items:center;padding:0 12px;gap:6px;color:#fff;font-size:14px;font-weight:500}
.kepala .t{padding:8px 10px;border-radius:6px;display:flex;align-items:center;gap:6px}.kepala .nama{margin-left:auto;font-weight:500;opacity:.95}
.kepala .av{width:34px;height:34px;border-radius:50%;background:#ff8a65;display:grid;place-items:center;font-weight:700;margin-left:14px}
.kepala .terbit{height:38px;padding:0 14px;border-radius:6px;background:rgba(255,255,255,.18);display:flex;align-items:center;gap:6px;font-weight:600}
.kepala .bagi{height:38px;padding:0 14px;border-radius:6px;background:#fff;color:#0d1216;display:flex;align-items:center;gap:6px;font-weight:600}
.alat{position:absolute;left:72px;right:0;top:56px;height:48px;background:#fff;border-bottom:1px solid #e3e5e8;display:flex;align-items:center;padding:0 14px;gap:10px;font-size:13px;color:#0d1216}
.alat .k{height:32px;border:1px solid #d6d9de;border-radius:6px;display:flex;align-items:center;gap:8px;padding:0 10px}
.panggung{position:absolute;left:72px;right:0;top:104px;bottom:44px;overflow:hidden;display:flex;flex-direction:column;align-items:center;padding-top:22px;gap:10px}
.panggung.sempit{left:432px}
.lbl{width:360px;display:flex;justify-content:space-between;font-size:12px;color:#494f5a}.lbl b{font-weight:600;color:#0d1216}
.kaki{position:absolute;left:72px;right:0;bottom:0;height:44px;background:#fff;border-top:1px solid #e3e5e8;display:flex;align-items:center;padding:0 12px;gap:5px;font-size:12px;color:#494f5a}
.th{width:22px;height:30px;border-radius:3px;border:1px solid #d6d9de;background:#fbf3ec;display:grid;place-items:center;font-size:9px;color:#8a6f5a}.th.on{border:2px solid ${UNGU}}.th.lp{width:46px}
.panel{position:absolute;left:72px;top:56px;bottom:0;width:360px;background:#fff;border-right:1px solid #e3e5e8;padding:16px}
.cari{height:40px;border:1px solid #d6d9de;border-radius:8px;display:flex;align-items:center;gap:10px;padding:0 12px;font-size:14px;color:#6b7280}
.hal{flex:none;width:360px;background:#fbf3ec;box-shadow:0 1px 3px rgba(0,0,0,.12);position:relative;overflow:hidden;font-family:Nunito}`;
const REL = [["House", "Beranda"], ["LayoutTemplate", "Desain"], ["Shapes", "Elemen"], ["Type", "Teks"], ["Crown", "Merek"], ["CloudUpload", "Unggahan"], ["Wrench", "Alat"], ["Folder", "Proyek"], ["LayoutGrid", "Aplikasi"]];
const rel = (on) => `<div class="rel" style="top:${on === "Beranda" ? 0 : 56}px">${(on === "Beranda" ? [["Plus", "Buat"], ["House", "Beranda"], ["Folder", "Proyek"], ["LayoutTemplate", "Template"], ["Crown", "Merek"], ["LayoutGrid", "Aplikasi"]] : REL.slice(1))
  .map(([i, t]) => `<div class="r${t === on ? " on" : ""}">${ik(L[i], 22, t === on ? UNGU : "#494f5a", 1.8)}${t}</div>`).join("")}</div>`;
const kepala = (aktif) => `<div class="kepala"><div class="t">File</div><div class="t">${ik(L.Maximize2, 15, "#fff")}Ubah ukuran</div><div class="t">${ik(L.Undo2, 18, "#fff")}</div><div class="t">${ik(L.Redo2, 18, "#fff")}</div><div class="t">${ik(L.CloudCheck, 18, "#fff")}</div>
<div class="nama">${NAMA_DESAIN}</div><div class="av">R</div><div class="terbit">${ik(L.Globe, 16, "#fff")}Terbitkan situs web</div>
<div class="bagi" id="bagikan"${aktif ? ` style="box-shadow:0 0 0 3px rgba(255,255,255,.55)"` : ""}>${ik(L.Share, 16, "#0d1216")}Bagikan</div></div>`;
const kaki = (on) => `<div class="kaki">${ik(L.StickyNote, 16, "#494f5a")}Catatan<span style="margin-left:8px"></span>${Array.from({ length: 20 }, (_, i) =>
  `<div class="th${i + 1 === on ? " on" : ""}">${i + 1}</div>`).join("")}<div class="th lp${on === 21 ? " on" : ""}" id="th-laptop">21</div>
<span style="margin-left:auto">Halaman ${on} / 21</span><span style="margin-left:14px">54%</span>${ik(L.Maximize, 16, "#494f5a")}</div>`;

// Halaman desain contoh (HP 360 px): Sampul dan Salam Pembuka, ornamen bunga melati dari SVG.
const MELATI = (x, y, s = 1, o = 1) => `<svg style="position:absolute;left:${x}px;top:${y}px;opacity:${o}" width="${90 * s}" height="${90 * s}" viewBox="0 0 90 90">${[0, 72, 144, 216, 288]
  .map((r) => `<ellipse cx="45" cy="24" rx="11" ry="21" fill="#fff" stroke="#d9c2ad" stroke-width="1.5" transform="rotate(${r} 45 45)"/>`).join("")}<circle cx="45" cy="45" r="7" fill="#e9b949"/>
<path d="M45 70 q-20 10 -34 2 M45 70 q18 12 34 4" stroke="#8aa17a" stroke-width="3" fill="none"/></svg>`;
const SAMPUL = `<div class="hal" style="height:470px" id="sampul">
<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#f4e2d0,#e5c9b0 70%,#d7b497)"></div>${MELATI(-22, -18, 1.4, 0.9)}${MELATI(290, 380, 1.2, 0.9)}${MELATI(300, -10, 0.8, 0.7)}
<div style="position:absolute;left:105px;top:70px;width:150px;height:190px;border-radius:75px 75px 8px 8px;background:linear-gradient(160deg,#b99a82,#8f6f58);border:4px solid #fff;display:grid;place-items:end center">
<svg width="120" height="130" viewBox="0 0 120 130"><circle cx="42" cy="44" r="16" fill="#f3d4bb"/><circle cx="80" cy="40" r="16" fill="#f3d4bb"/><path d="M10 130 q4 -62 32 -62 q28 0 30 62z" fill="#fdf6ef"/><path d="M50 130 q2 -66 30 -66 q28 0 32 66z" fill="#3e3a46"/><path d="M26 40 q16 -26 34 0 q-6 -10 -17 -10 q-11 0 -17 10z" fill="#fdf6ef"/></svg></div>
<div style="position:absolute;left:0;right:0;top:282px;text-align:center;font:600 12px Nunito;letter-spacing:.2em;color:#7a5b46">THE WEDDING OF</div>
<div id="nama" style="position:absolute;left:60px;right:60px;top:300px;text-align:center;font:500 44px 'Great Vibes';color:#5a3b28">Rani & Dimas</div>
<div style="position:absolute;left:0;right:0;top:362px;text-align:center;font:700 13px Nunito;color:#7a5b46">Sabtu, 12 Desember 2026</div>
<div style="position:absolute;left:0;right:0;top:392px;text-align:center;font:400 11px Nunito;color:#7a5b46">Kepada Yth. Bapak/Ibu/Saudara/i<br><b style="font-size:13px">Nama Tamu</b></div>
<div style="position:absolute;left:120px;top:432px;width:120px;height:28px;border-radius:14px;background:#5a3b28;color:#fff;font:700 11px/28px Nunito;text-align:center">Buka Undangan</div></div>`;
const SALAM = `<div class="hal" style="height:300px">${MELATI(270, 200, 1, 0.8)}<div style="padding:46px 40px;text-align:center;color:#5a3b28">
<div style="font:600 italic 24px 'Playfair Display'">Assalamu'alaikum</div><div style="font:400 13px/1.6 Nunito;margin-top:14px">Dengan memohon rahmat Allah, kami bermaksud menyelenggarakan pernikahan putra-putri kami, Rani & Dimas.</div></div></div>`;
const editor = ({ panel = "", sempit, on = 1, aktif, isi }) => halaman(cvCss, kepala(aktif) + rel(panel ? panel.nama : "Desain") +
  `<div class="alat" style="left:${sempit ? 432 : 72}px">${panel && panel.alat ? panel.alat : `<div class="k">${ik(L.Palette, 16, "#494f5a")}</div><div class="k">${ik(L.Sparkles, 16, UNGU)}Edit dengan AI</div><span style="margin-left:auto;color:#6b7280">${ik(L.MessageSquare, 16, "#494f5a")}</span>`}</div>
<div class="panggung${sempit ? " sempit" : ""}">${isi ?? `<div class="lbl"><b>Halaman 1 - Sampul</b><span>${ik(L.Lock, 14, "#494f5a")}</span></div>${SAMPUL}<div class="lbl"><b>Halaman 2 - Salam Pembuka</b><span></span></div>${SALAM}`}</div>
${panel ? panel.html : ""}${kaki(on)}`);

// Beranda Canva: spanduk "Apa yang akan Anda desain hari ini?" dan baris jenis desain.
const JENIS = [["Sparkles", "Untuk Anda", "#6b7280"], ["MonitorPlay", "Presentasi", "#ff7a1a"], ["Heart", "Media sosial", "#ff3b6b"], ["Video", "Video", "#8b3dff"], ["Printer", "Cetak", "#00b3a4"],
  ["FileText", "Dokumen", "#1f8bff"], ["PenTool", "Papan Tulis", "#2bb673"], ["Globe", "Situs Web", "#5a32fa"], ["Table", "Lembar", "#00a86b"]];
const beranda = halaman(cvCss + `.atas{position:absolute;left:72px;right:0;top:0;height:64px;display:flex;align-items:center;padding:0 24px;gap:14px;background:#fff}
.spanduk{position:absolute;left:96px;right:24px;top:72px;height:220px;border-radius:16px;background:linear-gradient(110deg,#00c4cc,#5a32fa 60%,#7d2ae8);color:#fff;text-align:center;padding-top:34px}
.spanduk h1{margin:0;font-size:32px;font-weight:700}.tab{display:flex;justify-content:center;gap:18px;margin-top:16px;font-size:14px;font-weight:600}.tab span{padding:6px 12px;border-radius:16px}.tab .on{background:rgba(255,255,255,.22)}
.spanduk .cari{width:700px;margin:18px auto 0;background:#fff;border:none;height:48px;color:#6b7280}
.jenis{position:absolute;left:96px;right:24px;top:312px;display:flex;justify-content:center;gap:22px}.j{width:88px;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:13px;color:#0d1216}
.j .b{width:52px;height:52px;border-radius:50%;display:grid;place-items:center}
.baru{position:absolute;left:96px;right:24px;top:440px}.baru h2{font-size:18px;margin:0 0 14px}.kar{display:inline-block;width:250px;margin-right:18px;vertical-align:top;font-size:13px}
.kar .g{height:150px;border-radius:10px;background:#e7e2f8;margin-bottom:8px}`,
`${rel("Beranda")}<div class="atas"><div style="margin-left:auto;display:flex;align-items:center;gap:18px">${ik(L.Settings, 20, "#494f5a")}${ik(L.Bell, 20, "#494f5a")}<div style="width:34px;height:34px;border-radius:50%;background:#ff8a65;color:#fff;display:grid;place-items:center;font-weight:700">R</div></div></div>
<div class="spanduk"><h1>Apa yang akan Anda desain hari ini?</h1><div class="tab"><span class="on">Desain Anda</span><span>Template</span><span>Canva AI</span></div>
<div class="cari">${ik(L.Search, 20, "#6b7280")}Cari desain, folder, dan unggahan Anda</div></div>
<div class="jenis">${JENIS.map(([i, t, c]) => `<div class="j"${t === "Situs Web" ? ' id="situs"' : ""}><div class="b" style="background:${c}">${ik(L[i], 24, "#fff")}</div>${t}</div>`).join("")}</div>
<div class="baru"><h2>Terbaru</h2><div class="kar"><div class="g" style="background:linear-gradient(135deg,#f4e2d0,#d7b497)"></div>Undangan Mawar<br><span style="color:#6b7280">Situs Web</span></div><div class="kar"><div class="g"></div>Katalog Rina WO<br><span style="color:#6b7280">Presentasi</span></div><div class="kar"><div class="g" style="background:#dff3ee"></div>Daftar harga<br><span style="color:#6b7280">Dokumen</span></div></div>`);

// Strip semua halaman (grid ringkas di panggung): 20 bagian + laptop, untuk adegan susunan bagian.
export const BAGIAN = ["Sampul", "Salam Pembuka", "Ayat / Kutipan", "Profil Mempelai", "Kisah Cinta", "Simpan Tanggal", "Hitung Mundur", "Galeri Foto", "Video", "Rangkaian Acara",
  "Dress Code", "Susunan Acara", "RSVP & Ucapan", "Siaran Langsung", "Bingkai Story", "Amplop Digital", "Aturan Tamu", "Turut Mengundang", "Salam Penutup", "Kaki Halaman"];
const grid = `<div style="display:grid;grid-template-columns:repeat(7,140px);gap:14px 18px;padding:8px 0">${BAGIAN.map((b, i) => `<div id="g${i + 1}"><div style="height:120px;border-radius:4px;background:${i ? "#fbf3ec" : "linear-gradient(160deg,#e5c9b0,#c9a487)"};box-shadow:0 1px 3px rgba(0,0,0,.14);position:relative;overflow:hidden">
${i ? `<div style="position:absolute;left:20px;right:20px;top:22px;height:8px;border-radius:4px;background:#d9c2ad"></div><div style="position:absolute;left:30px;right:30px;top:40px;height:5px;border-radius:3px;background:#eadbcd"></div><div style="position:absolute;left:30px;right:42px;top:52px;height:5px;border-radius:3px;background:#eadbcd"></div>` : `<div style="position:absolute;left:0;right:0;top:66px;text-align:center;font:500 20px 'Great Vibes';color:#5a3b28">Rani & Dimas</div>`}
${MELATI(96, 82, 0.5, 0.8)}</div><div style="font-size:11px;margin-top:5px;color:#0d1216;white-space:nowrap"><b>${i + 1}</b> ${b}</div></div>`).join("")}
<div id="g21"><div style="height:120px;border-radius:4px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.14);display:flex;overflow:hidden"><div style="width:60%;background:linear-gradient(160deg,#e5c9b0,#c9a487)"></div><div style="flex:1;background:#fbf3ec"></div></div><div style="font-size:11px;margin-top:5px"><b>21</b> Tampilan laptop</div></div></div>`;

// Halaman laptop 60/40 (Canva: halaman terakhir, lanskap).
const LAPTOP = `<div class="lbl" style="width:860px"><b>Halaman 21 - Tampilan laptop 60/40</b><span></span></div>
<div class="hal" id="laptop" style="width:860px;height:484px;display:flex;background:#fff">
<div id="kiri" style="width:60%;position:relative;background:radial-gradient(circle at 50% 40%,#f4e2d0,#e5c9b0 70%,#d7b497)">${MELATI(-20, -20, 1.4, 0.9)}${MELATI(420, 380, 1.2, 0.9)}
<div style="position:absolute;left:178px;top:64px;width:160px;height:200px;border-radius:80px 80px 8px 8px;background:linear-gradient(160deg,#b99a82,#8f6f58);border:4px solid #fff"></div>
<div style="position:absolute;left:0;right:0;top:290px;text-align:center;font:600 13px Nunito;letter-spacing:.2em;color:#7a5b46">THE WEDDING OF</div>
<div style="position:absolute;left:0;right:0;top:310px;text-align:center;font:500 56px 'Great Vibes';color:#5a3b28">Rani & Dimas</div>
<div style="position:absolute;left:0;right:0;top:390px;text-align:center;font:700 14px Nunito;color:#7a5b46">Sabtu, 12 Desember 2026</div></div>
<div id="kanan" style="flex:1;background:#fbf3ec;position:relative;overflow:hidden;padding:30px 34px;color:#5a3b28">
<div style="font:600 italic 22px 'Playfair Display';text-align:center">Assalamu'alaikum</div><div style="font:400 12px/1.6 Nunito;text-align:center;margin-top:10px">Dengan memohon rahmat Allah, kami bermaksud menyelenggarakan pernikahan putra-putri kami.</div>
<div style="font:600 italic 20px 'Playfair Display';text-align:center;margin-top:28px">Profil Mempelai</div>
<div style="display:flex;justify-content:center;gap:26px;margin-top:14px">${["Rani", "Dimas"].map((n) => `<div style="text-align:center;font:700 12px Nunito"><div style="width:80px;height:96px;border-radius:40px 40px 6px 6px;background:linear-gradient(160deg,#b99a82,#8f6f58);margin-bottom:6px"></div>${n}</div>`).join("")}</div>
<div style="font:600 italic 20px 'Playfair Display';text-align:center;margin-top:24px">Rangkaian Acara</div>
<div style="position:absolute;right:8px;top:40px;width:5px;height:120px;border-radius:3px;background:#d9c2ad"></div></div></div>`;

// Panel kiri: Font (judul terpilih) dan Elemen.
const FONT = `<div class="panel"><div class="cari">${ik(L.Search, 18, "#6b7280")}Coba "Calligraphy" atau "Open Sans"</div>
<div style="font-size:13px;font-weight:600;margin:18px 0 10px">Font dokumen</div>
${[["Playfair Display", "font:600 18px 'Playfair Display'", true, "f1"], ["Nunito", "font:600 17px Nunito", false, "f2"]].map(([n, st, on, id]) =>
  `<div id="${id}" style="height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 10px;border-radius:6px;${on ? "background:#f1e8ff" : ""}"><span style="${st}">${n}</span>${on ? ik(L.Check, 18, UNGU, 2.5) : ""}</div>`).join("")}
<div style="font-size:13px;font-weight:600;margin:18px 0 10px">Font populer</div>
${[["Great Vibes", "font:400 22px 'Great Vibes'"], ["Open Sans", "font:500 16px 'Open Sans'"], ["Canva Sans", "font:600 16px Arial", "kanva"], ["Montserrat", "font:600 16px Arial"], ["Lora", "font:500 16px Georgia"]].map(([n, st, id]) =>
  `<div${id ? ` id="${id}"` : ""} style="height:42px;display:flex;align-items:center;padding:0 10px;font-size:16px"><span style="${st}">${n}</span></div>`).join("")}</div>`;
const FONT_ALAT = `<div class="k" style="width:200px;justify-content:space-between" id="pilihfont"><span style="font:600 14px 'Playfair Display'">Playfair Display</span>${ik(L.ChevronDown, 14, "#494f5a")}</div><div class="k">24</div><div class="k"><b>B</b></div><div class="k"><i>I</i></div><div class="k">${ik(L.AlignCenter, 16, "#494f5a")}</div>`;
const SALAM_PILIH = `<div class="lbl"><b>Halaman 2 - Salam Pembuka</b><span></span></div><div class="hal" style="height:300px">${MELATI(270, 200, 1, 0.8)}<div style="padding:46px 40px;text-align:center;color:#5a3b28">
<div id="judul" style="font:600 italic 24px 'Playfair Display';outline:2px solid ${UNGU};outline-offset:6px">Assalamu'alaikum</div><div id="isi" style="font:400 13px/1.6 Nunito;margin-top:22px">Dengan memohon rahmat Allah, kami bermaksud menyelenggarakan pernikahan putra-putri kami, Rani & Dimas.</div></div></div>
<div class="lbl"><b>Halaman 3 - Ayat / Kutipan</b><span></span></div><div class="hal" style="height:200px"></div>`;
const ORNAMEN = (pro, isi, id) => `<div${id ? ` id="${id}"` : ""} style="height:96px;border-radius:8px;background:#f6f7f9;position:relative;display:grid;place-items:center">${isi}${pro ? `<span style="position:absolute;right:6px;bottom:6px;width:20px;height:20px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.2)">${ik(L.Crown, 12, "#f5a623", 2.2)}</span>` : ""}</div>`;
const ELEMEN = `<div class="panel"><div class="cari">${ik(L.Search, 18, "#6b7280")}melati</div>
<div style="display:flex;gap:8px;margin:14px 0;font-size:13px">${["Semua", "Grafis", "Foto", "Bingkai"].map((t, i) => `<span style="padding:6px 12px;border-radius:16px;${i ? "border:1px solid #d6d9de" : `background:${UNGU};color:#fff`}">${t}</span>`).join("")}</div>
<div style="font-size:13px;font-weight:600;margin-bottom:10px">Grafis</div>
<div id="grafis" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[0, 1, 1, 0, 1, 0].map((p, i) => ORNAMEN(p, `<div style="position:relative;width:70px;height:70px">${MELATI(0, 0, 0.78, 1)}</div>`, i === 1 ? "pro" : "")).join("")}</div>
<div style="font-size:13px;font-weight:600;margin:16px 0 10px">Foto</div>
<div id="foto" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${["#e5c9b0", "#cfd8c4", "#d8c2d8"].map((c, i) => `<div style="height:84px;border-radius:8px;background:linear-gradient(160deg,${c},#8f6f58)"></div>`).join("")}</div></div>`;

// Panel Bagikan: akses tautan terbatas, menu pilihan, lalu siapa pun yang memiliki tautan + Dapat mengedit, lalu disalin.
const bagikan = (tahap) => {
  const terbuka = tahap !== "awal" && tahap !== "menu";
  const akses = `<div id="akses" style="display:flex;align-items:center;gap:12px;height:56px;padding:0 12px;border:1px solid ${tahap === "menu" ? UNGU : "#d6d9de"};border-radius:8px">
<span style="width:34px;height:34px;border-radius:50%;background:${terbuka ? "#e6f6ea" : "#f0f1f5"};display:grid;place-items:center">${ik(terbuka ? L.Globe : L.Lock, 17, terbuka ? "#1f8a43" : "#494f5a")}</span>
<div style="flex:1;font-size:14px;font-weight:600">${terbuka ? "Siapa pun yang memiliki tautan" : "Hanya Anda yang dapat mengakses"}</div>${ik(L.ChevronDown, 16, "#494f5a")}</div>`;
  const peran = terbuka ? `<div id="peran" style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;height:44px;padding:0 12px;border:1px solid #d6d9de;border-radius:8px;font-size:14px">
<span style="display:flex;align-items:center;gap:10px">${ik(L.Pencil, 16, "#494f5a")}Dapat mengedit</span>${ik(L.ChevronDown, 16, "#494f5a")}</div>` : "";
  const menu = tahap === "menu" ? `<div style="position:absolute;left:20px;right:20px;top:208px;background:#fff;border-radius:8px;box-shadow:0 10px 30px rgba(13,18,22,.2),0 0 0 1px #e3e5e8;padding:6px;z-index:2">
${[["Lock", "Hanya Anda yang dapat mengakses", true], ["Globe", "Siapa pun yang memiliki tautan", false, "semua"], ["Users", "Tim Anda"]].map(([i, t, on, id]) =>
  `<div${id ? ` id="${id}"` : ""} style="height:44px;display:flex;align-items:center;gap:12px;padding:0 10px;border-radius:6px;font-size:14px;${on ? "background:#f1e8ff" : ""}">${ik(L[i], 16, "#494f5a")}${t}</div>`).join("")}</div>` : "";
  const salin = tahap === "disalin" ? `${ik(L.Check, 18, "#fff", 2.5)}Tautan disalin!` : `${ik(L.Link, 18, "#fff")}Salin tautan`;
  return `<div style="position:absolute;right:12px;top:62px;width:400px;background:#fff;border-radius:10px;box-shadow:0 12px 40px rgba(13,18,22,.22),0 0 0 1px #e3e5e8;padding:20px;color:#0d1216" id="panelbagi">
<div style="font-size:16px;font-weight:700">Bagikan desain ini</div>
<div style="font-size:13px;font-weight:600;margin:16px 0 8px">Orang dengan akses</div>
<div style="display:flex;align-items:center;gap:10px"><div style="flex:1;height:40px;border:1px solid #d6d9de;border-radius:8px;display:flex;align-items:center;padding:0 12px;font-size:13px;color:#6b7280">Tambahkan orang, grup, atau tim</div><div style="width:34px;height:34px;border-radius:50%;background:#ff8a65;color:#fff;display:grid;place-items:center;font-weight:700">R</div></div>
<div style="font-size:13px;font-weight:600;margin:18px 0 8px">Akses tautan</div>${akses}${peran}${menu}
<div id="salin" style="margin-top:16px;height:44px;border-radius:8px;background:${tahap === "disalin" ? "#1f8a43" : UNGU};color:#fff;display:flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:600">${salin}</div>
<div style="display:flex;justify-content:space-around;margin-top:18px;font-size:12px;color:#494f5a;text-align:center">${[["Download", "Unduh"], ["Globe", "Terbitkan"], ["Presentation", "Presentasikan"], ["Ellipsis", "Lainnya"]].map(([i, t]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span style="width:44px;height:44px;border-radius:50%;background:#f0f1f5;display:grid;place-items:center">${ik(L[i], 18, "#0d1216")}</span>${t}</div>`).join("")}</div></div>`;
};

// ---- WhatsApp Web: obrolan dengan Admin Nikahin ----
export const WA_CSS = `body{background:#fcf5eb;font-family:-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#111b21}
.nav{position:absolute;left:0;top:0;bottom:0;width:64px;background:#f7f5f3;border-right:1px solid #e9edef;display:flex;flex-direction:column;align-items:center;padding-top:14px;gap:16px}
.daf{position:absolute;left:64px;top:0;bottom:0;width:400px;background:#fff;border-right:1px solid #e9edef}
.daf h1{font-size:22px;font-weight:700;margin:18px 20px 12px;color:#1daa61}
.cr{margin:0 14px 10px;height:40px;border-radius:20px;background:#f0f2f5;display:flex;align-items:center;gap:12px;padding:0 14px;font-size:14px;color:#667781}
.fl{display:flex;gap:8px;margin:0 14px 8px;font-size:14px}.fl span{padding:5px 12px;border-radius:16px;border:1px solid #e9edef;color:#54656f}.fl .on{background:#d9fdd3;color:#15603e;border-color:#d9fdd3}
.ob{display:flex;align-items:center;gap:12px;height:72px;padding:0 14px}.ob.on{background:#f0f2f5}.ob .t{flex:1;border-bottom:1px solid #f0f2f5;height:100%;display:flex;flex-direction:column;justify-content:center}
.ob b{font-size:16px;font-weight:500}.ob small{font-size:13px;color:#667781;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:270px}.ob .j{font-size:12px;color:#667781}
.av{width:48px;height:48px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:700;color:#fff}
.chat{position:absolute;left:464px;right:0;top:0;bottom:0;background:#efeae2}
.ch{height:60px;background:#fff;display:flex;align-items:center;gap:12px;padding:0 16px;border-bottom:1px solid #e9edef}
.ms{position:absolute;left:0;right:0;top:60px;bottom:62px;padding:16px 60px;display:flex;flex-direction:column;gap:6px;justify-content:flex-end}
.b{max-width:520px;padding:7px 10px 8px;border-radius:8px;font-size:14px;line-height:20px;box-shadow:0 1px .5px rgba(11,20,26,.13)}
.b.in{background:#fff;align-self:flex-start}.b.out{background:#d9fdd3;align-self:flex-end}.b .w{font-size:11px;color:#667781;float:right;margin:8px 0 -4px 12px;display:flex;align-items:center;gap:3px}
.tulis{position:absolute;left:0;right:0;bottom:0;min-height:62px;background:#f0f2f5;display:flex;align-items:flex-end;gap:12px;padding:10px 16px}
.kol{flex:1;background:#fff;border-radius:22px;padding:11px 16px;font-size:14px;line-height:20px;min-height:42px}`;
const PESAN = [
  ["salam", "Halo Admin Nikahin, saya mau mengajukan template dari Canva."],
  ["nama", "Nama template: <b>Melati Senja dari Rina WO</b>"],
  ["font", "Font: <b>Playfair Display</b> (judul), <b>Nunito</b> (isi)"],
  ["email", "Email NikahKit: <b>rina.wo@example.com</b>"],
  ["link", `Tautan: <span style="color:#027eb5;text-decoration:underline">${LINK}</span>`],
];
const pesanHtml = (pre) => PESAN.map(([k, t]) => `<div id="${pre}${k}" style="width:fit-content">${t}</div>`).join("");
const whatsapp = (terkirim) => halaman(WA_CSS, `<div class="nav">${ik(L.MessageSquareText, 24, "#54656f")}${ik(L.CircleDashed, 24, "#54656f")}${ik(L.Users, 24, "#54656f")}</div>
<div class="daf"><h1>WhatsApp</h1><div class="cr">${ik(L.Search, 18, "#667781")}Cari atau mulai chat baru</div><div class="fl"><span class="on">Semua</span><span>Belum dibaca</span><span>Favorit</span><span>Grup</span></div>
<div class="ob on" id="kontak"><div class="av" style="background:#b8460d">N</div><div class="t"><div style="display:flex;justify-content:space-between"><b>Admin Nikahin</b><span class="j">${terkirim ? "10.24" : "Kemarin"}</span></div><small>${terkirim ? "✓✓ Halo Admin Nikahin, saya mau mengajukan..." : "Sama-sama, Kak Rina. Semoga lancar!"}</small></div></div>
${[["Rani", "#6b9bd2", "Kak, undangannya cantik sekali 🥰", "Kemarin"], ["Ibu Sari (Klien)", "#c4532d", "Baik, saya transfer sore ini", "Senin"], ["Tim Rina WO", "#1b8755", "Dimas: jadwal fitting Sabtu ya", "Minggu"]].map(([n, c, s, j]) =>
  `<div class="ob"><div class="av" style="background:${c}">${n[0]}</div><div class="t"><div style="display:flex;justify-content:space-between"><b>${n}</b><span class="j">${j}</span></div><small>${s}</small></div></div>`).join("")}</div>
<div class="chat"><div class="ch"><div class="av" style="width:40px;height:40px;background:#b8460d">N</div><div style="flex:1"><div style="font-size:16px;font-weight:500">Admin Nikahin</div><div style="font-size:13px;color:#667781">Akun bisnis</div></div>${ik(L.Video, 22, "#54656f")}${ik(L.Search, 20, "#54656f")}${ik(L.EllipsisVertical, 20, "#54656f")}</div>
<div class="ms"${terkirim ? "" : ' style="bottom:150px"'}><div style="align-self:center;background:#fff;border-radius:8px;padding:5px 12px;font-size:12.5px;color:#54656f;margin-bottom:6px">${terkirim ? "HARI INI" : "KEMARIN"}</div>
<div class="b in">Sama-sama, Kak Rina. Semoga lancar!<span class="w">16.02</span></div>
${terkirim ? `<div class="b out" id="terkirim"><div style="background:#cfe9c7;border-radius:6px;padding:8px 10px;margin:-2px -4px 8px;display:flex;gap:10px;align-items:center"><span style="width:42px;height:42px;border-radius:6px;background:linear-gradient(135deg,#00c4cc,#7d2ae8);color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px">C</span><div><div style="font-weight:600;font-size:13px">${NAMA_DESAIN} - Situs Web</div><div style="font-size:12px;color:#54656f">canva.com</div></div></div>${pesanHtml("k-")}<span class="w">10.24 ${ik(L.CheckCheck, 15, "#53bdeb")}</span></div>` : ""}</div>
<div class="tulis">${ik(L.Plus, 24, "#54656f")}<div class="kol" id="kolom">${terkirim ? `<span style="color:#667781">Ketik pesan</span>` : pesanHtml("")}</div><div id="kirim" style="width:42px;height:42px;border-radius:50%;background:${terkirim ? "transparent" : "#1daa61"};display:grid;place-items:center">${terkirim ? ik(L.Mic, 22, "#54656f") : ik(L.SendHorizontal, 20, "#fff")}</div></div></div>`);

export const REPLIKA = {
  "canva-beranda": beranda,
  "canva-editor": editor({}),
  "canva-bagian": editor({ isi: grid, on: 1 }),
  "canva-laptop": editor({ isi: LAPTOP, on: 21 }),
  "canva-font": editor({ panel: { nama: "Teks", html: FONT, alat: FONT_ALAT }, sempit: true, on: 2, isi: SALAM_PILIH }),
  "canva-elemen": editor({ panel: { nama: "Elemen", html: ELEMEN }, sempit: true }),
  "canva-bagikan": editor({ aktif: true, isi: undefined }).replace("</body>", bagikan("awal") + "</body>"),
  "canva-akses": editor({ aktif: true }).replace("</body>", bagikan("menu") + "</body>"),
  "canva-edit": editor({ aktif: true }).replace("</body>", bagikan("edit") + "</body>"),
  "canva-disalin": editor({ aktif: true }).replace("</body>", bagikan("disalin") + "</body>"),
  "wa-tulis": whatsapp(false),
  "wa-terkirim": whatsapp(true),
};
const PESAN_K = (pre) => Object.fromEntries(PESAN.map(([k]) => [k, "#" + pre + k]));
export const KOTAK_REPLIKA = {
  "canva-beranda": { situs: "#situs" },
  "canva-editor": { bagikan: "#bagikan", sampul: "#sampul", nama: "#nama" },
  "canva-bagian": { ...Object.fromEntries(Array.from({ length: 21 }, (_, i) => ["g" + (i + 1), "#g" + (i + 1)])) },
  "canva-laptop": { laptop: "#laptop", kiri: "#kiri", kanan: "#kanan", th: "#th-laptop" },
  "canva-font": { pilihfont: "#pilihfont", f1: "#f1", f2: "#f2", judul: "#judul", isi: "#isi", kanva: "#kanva" },
  "canva-elemen": { grafis: "#grafis", pro: "#pro", foto: "#foto" },
  "canva-bagikan": { bagikan: "#bagikan", akses: "#akses", panel: "#panelbagi" },
  "canva-akses": { semua: "#semua", akses: "#akses" },
  "canva-edit": { akses: "#akses", peran: "#peran", salin: "#salin" },
  "canva-disalin": { salin: "#salin", akses: "#akses", peran: "#peran" },
  "wa-tulis": { kontak: "#kontak", kolom: "#kolom", kirim: "#kirim", ...PESAN_K("") },
  "wa-terkirim": { terkirim: "#terkirim", ...PESAN_K("k-") },
};
