// Replika HTML untuk video member NikahKit (Pasang ekstensi, Masuk dengan Google, Pilih paket, Bayar membership): layar di
// luar Nikahin dengan data contoh, tanpa akun asli (keputusan founder 30 Nov). Finder macOS, File Explorer Windows 11,
// halaman Extensions Chrome, pemilih folder macOS, Pilih akun Google, dasbor dan editor Scalev bisnis member (Rina WO,
// toko tokomu.myscalev.com), dan halaman tagihan Scalev. Tata letak umum versi 2024-2026, tidak diukur, kecuali: dasbor
// Scalev (ukuran 8 Nov dari panduan/anim/ui/kit.mjs scalevApp dan ui/scalev.mjs lpPage/lpRow, digeser ke lebar 1280),
// editor Landing Page Studio (kit.mjs scalevEditor 14 Okt, seperti kreator-buat-halaman/replika.mjs), dan halaman tagihan
// (label dari adegan panduan gabung-bayar-paket, "as seen live"). Editor memuat NikahKit asli (nikahkit/dist/nk-main.js,
// __NK_TEST__) dengan host Scalev tiruan; jawaban ekstensi (nk-bridge/nk-bg) dan pin.html ditiru di halaman, keadaannya
// diatur rekam-layar.mjs lewat window.__nk.
import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const SCALEV_IKON = "https://cdn.scalev.com/assets/images/icon.png";
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono&family=Google+Sans+Flex:wght@400;500;600&display=swap" rel="stylesheet">`;
const halaman = (css, body, { w = 1280, h = 715, font = "Roboto,Arial,sans-serif" } = {}) => `<!doctype html><html lang="id"><head><meta charset="utf-8">${FONTS}
<style>*{box-sizing:border-box}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:${font};-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;
const SF = `-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif`;
const SEGOE = `"Segoe UI Variable","Segoe UI",-apple-system,BlinkMacSystemFont,Arial,sans-serif`;
const GSANS = `"Google Sans Flex","Google Sans",Roboto,Arial,sans-serif`;
const G_LOGO = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
// Isi folder NikahKit di ZIP = isi nikahkit/dist (tanpa nomor versi di nama ZIP: aturan video).
export const ZIP = "nikahkit.zip";
export const NK_ISI = (dist) => fs.readdirSync(dist).filter((f) => !f.startsWith(".")).sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
  .map((f) => ({ nama: f, folder: fs.statSync(path.join(dist, f)).isDirectory() }));

// ---- Pilih akun Google (tab yang sama, dari tombol Unduh NikahKit di halaman pasang) ----
export const googlePasang = halaman(`body{background:#f0f4f9;font-family:${GSANS}}
.kartu{position:absolute;left:120px;top:96px;width:1040px;min-height:420px;background:#fff;border-radius:28px;padding:36px 40px;display:grid;grid-template-columns:1fr 1fr;column-gap:40px}
.atas{grid-column:1/-1;display:flex;align-items:center;gap:10px;font-size:14px;color:#1f1f1f;margin-bottom:26px}
h1{font-size:36px;font-weight:400;color:#1f1f1f;margin:0 0 16px}.sub{font-size:16px;color:#1f1f1f}.sub a{color:#0b57d0;font-weight:500;text-decoration:none}
.akun{display:flex;align-items:center;gap:14px;padding:13px 10px;border-bottom:1px solid #c4c7c5}.akun:first-child{border-top:1px solid #c4c7c5}
.av{width:30px;height:30px;border-radius:50%;background:#1a73e8;color:#fff;display:grid;place-items:center;font:500 14px Roboto}
.n{font-size:14px;font-weight:500;color:#1f1f1f}.e{font-size:12px;color:#444746;margin-top:2px}
.kaki{position:absolute;left:120px;right:120px;top:540px;display:flex;justify-content:space-between;font-size:12px;color:#444746}.kaki span{margin-left:28px}`,
`<div class="kartu"><div class="atas">${G_LOGO(18)}Login dengan Google</div>
<div><h1>Pilih akun</h1><div class="sub">untuk melanjutkan ke <a>NikahKit</a></div></div>
<div><div class="akun" id="akun"><div class="av">R</div><div><div class="n">Rina WO</div><div class="e">rina.wo@gmail.com</div></div></div>
<div class="akun">${ik(L.CircleUserRound, 30, "#444746", 1.5)}<div class="n">Gunakan akun lain</div></div></div></div>
<div class="kaki"><div>Indonesia ▾</div><div><span>Bantuan</span><span>Privasi</span><span>Persyaratan</span></div></div>`);

// Gelembung unduhan Chrome (disisipkan ke halaman pasang oleh rekam-layar; posisi tepat di bawah ikon unduhan bilah).
export const GELEMBUNG = `<div id="gelembung" style="position:fixed;right:96px;top:4px;width:380px;background:#fff;border-radius:12px;box-shadow:0 2px 6px rgba(0,0,0,.15),0 8px 24px rgba(0,0,0,.18);
font:13px ${GSANS};color:#1f1f1f;z-index:99999;padding:6px 0 8px">
<div style="padding:12px 18px 8px;font-size:15px;font-weight:500">Recent download history</div>
<div style="display:flex;align-items:center;gap:14px;padding:8px 18px;background:#f2f2f2">
<span style="width:32px;height:38px;border-radius:4px;background:#fff;border:1px solid #c4c7c5;display:grid;place-items:center;font:700 9px Helvetica,Arial,sans-serif;color:#5f6368">ZIP</span>
<div style="flex:1"><div style="font-size:14px">${ZIP}</div><div style="font-size:12px;color:#474747;margin-top:2px">350 KB • Done</div></div>
<span id="bukaFolder" style="width:32px;height:32px;border-radius:50%;display:grid;place-items:center">${ik(L.Folder, 20, "#474747", 1.8)}</span></div>
<div style="padding:10px 18px 2px;font-size:13px;color:#0b57d0">Full download history</div></div>`;

// ---- Finder macOS (jendela 1280 x 800) ----
const ikonFolderMac = (s = 64) => `<svg width="${s}" height="${s * 0.8}" viewBox="0 0 80 64"><path d="M4 10a6 6 0 0 1 6-6h18l6 6h36a6 6 0 0 1 6 6v4H4z" fill="#3d8ee0"/><rect x="4" y="16" width="72" height="44" rx="6" fill="#5fa8f0"/><rect x="4" y="16" width="72" height="3" fill="#8cc3f7"/></svg>`;
const ikonDok = (label, s = 64, warna = "#8e8e93") => `<svg width="${s * 0.78}" height="${s}" viewBox="0 0 50 64"><path d="M4 2h30l14 14v44a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#c7c7cc" stroke-width="1.5"/><path d="M34 2v12a2 2 0 0 0 2 2h12" fill="#ececf0" stroke="#c7c7cc" stroke-width="1.5"/>
<text x="25" y="50" font-family="-apple-system,Helvetica,Arial" font-size="9" font-weight="700" fill="${warna}" text-anchor="middle">${label}</text></svg>`;
const ikonZipMac = (s = 64) => `<svg width="${s * 0.78}" height="${s}" viewBox="0 0 50 64"><path d="M4 2h30l14 14v44a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#c7c7cc" stroke-width="1.5"/><path d="M34 2v12a2 2 0 0 0 2 2h12" fill="#ececf0" stroke="#c7c7cc" stroke-width="1.5"/>
${[6, 12, 18, 24, 30].map((y) => `<rect x="${y % 12 ? 21 : 25}" y="${y}" width="4" height="4" fill="#8e8e93"/>`).join("")}<rect x="21" y="36" width="8" height="10" rx="2" fill="#8e8e93"/><text x="25" y="58" font-family="-apple-system,Helvetica,Arial" font-size="8" font-weight="700" fill="#8e8e93" text-anchor="middle">ZIP</text></svg>`;
const JENIS_MAC = { js: ["JS", "#c7a400"], html: ["HTML", "#e2571e"], css: ["CSS", "#2965f1"], json: ["JSON", "#8e8e93"], svg: ["SVG", "#ff9500"], md: ["MD", "#8e8e93"], png: ["PNG", "#8e8e93"] };
const ikonBerkas = (nama, s) => { const [l, c] = JENIS_MAC[nama.split(".").pop()] || ["", "#8e8e93"]; return ikonDok(l, s, c); };
const finderCss = `body{background:#fff;font-family:${SF};color:#1d1d1f}
.sb{position:absolute;left:0;top:0;bottom:0;width:210px;background:#ececec;border-right:1px solid #d9d9d9}
.lampu{position:absolute;left:18px;top:18px;display:flex;gap:8px}.lampu i{width:12px;height:12px;border-radius:50%}
.grup{position:absolute;left:10px;right:10px}.grup h6{margin:0 0 4px 8px;font-size:11px;font-weight:600;color:#8e8e93}
.it{height:28px;border-radius:6px;display:flex;align-items:center;gap:8px;padding:0 8px;font-size:13px;color:#1d1d1f}.it.on{background:#d6d6d8}.it.seret{background:#0a64d8;color:#fff}
.alat{position:absolute;left:210px;right:0;top:0;height:52px;display:flex;align-items:center;gap:16px;padding:0 16px;border-bottom:1px solid #e5e5e5;color:#5c5c60}
.alat b{font-size:15px;font-weight:700;color:#1d1d1f;margin-left:6px}.alat .kn{margin-left:auto;display:flex;gap:18px;align-items:center}
.isi{position:absolute;left:210px;right:0;top:52px;bottom:26px;padding:22px 24px;display:flex;flex-wrap:wrap;align-content:flex-start;gap:14px 10px}
.f{width:112px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}.f .g{height:70px;width:92px;display:grid;place-items:center;border-radius:8px}
.f .n{font-size:12px;line-height:15px;padding:1px 5px;border-radius:4px;max-width:112px;word-break:break-all}.f.pilih .g{background:#e3e3e6}.f.pilih .n{background:#0a64d8;color:#fff}
.status{position:absolute;left:210px;right:0;bottom:0;height:26px;border-top:1px solid #e5e5e5;font-size:11px;color:#8e8e93;display:flex;align-items:center;justify-content:center}`;
const SIDEBAR_MAC = [["Favorit", [["CircleDot", "AirDrop"], ["Clock", "Terbaru"], ["LayoutGrid", "Aplikasi"], ["Monitor", "Desktop"], ["FileText", "Dokumen"], ["CircleArrowDown", "Unduhan"]]],
  ["iCloud", [["Cloud", "iCloud Drive"]]], ["Lokasi", [["HardDrive", "Macintosh HD"]]]];
function finder({ judul, isi, pilih, seret, status }) {
  let y = 52;
  const grup = SIDEBAR_MAC.map(([h, items]) => { const g = `<div class="grup" style="top:${y}px"><h6>${h}</h6>${items.map(([i, t]) =>
    `<div class="it${t === judul && !seret ? " on" : ""}${t === seret ? " seret" : ""}" id="sb-${t.replace(/\s/g, "")}">${ik(L[i], 16, t === seret ? "#fff" : "#0a64d8", 1.8)}${t}</div>`).join("")}</div>`; y += 26 + items.length * 28 + 14; return g; }).join("");
  const item = (f, k) => `<div class="f${pilih === f.nama ? " pilih" : ""}" id="f-${k}"><div class="g">${f.folder ? ikonFolderMac(64) : f.nama.endsWith(".zip") ? ikonZipMac(62) : ikonBerkas(f.nama, 60)}</div><div class="n">${f.nama}</div></div>`;
  return halaman(finderCss, `<div class="sb"><div class="lampu"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>${grup}</div>
<div class="alat">${ik(L.ChevronLeft, 20, "#5c5c60")}${ik(L.ChevronRight, 20, "#b8b8bc")}<b>${judul}</b><div class="kn">${ik(L.LayoutGrid, 17)}${ik(L.List, 17)}${ik(L.Columns3, 17)}${ik(L.Share, 17)}${ik(L.Tag, 17)}${ik(L.Ellipsis, 17)}${ik(L.Search, 17)}</div></div>
<div class="isi">${isi.map(item).join("")}</div><div class="status">${status}</div>`, { h: 800, font: SF });
}
export const FINDER = (isiNk) => ({
  "finder-zip": finder({ judul: "Unduhan", isi: [{ nama: ZIP }], pilih: ZIP, status: "1 dari 1 dipilih, 182,4 GB tersedia" }),
  "finder-folder": finder({ judul: "Unduhan", isi: [{ nama: "NikahKit", folder: true }, { nama: ZIP }], pilih: "NikahKit", status: "1 dari 2 dipilih, 182,4 GB tersedia" }),
  "finder-isi": finder({ judul: "NikahKit", isi: isiNk, pilih: "manifest.json", status: `1 dari ${isiNk.length} dipilih, 182,4 GB tersedia` }),
  "finder-seret": finder({ judul: "Unduhan", isi: [{ nama: "NikahKit", folder: true }, { nama: ZIP }], pilih: "NikahKit", seret: "Dokumen", status: "1 dari 2 dipilih, 182,4 GB tersedia" }),
  "finder-dokumen": finder({ judul: "Dokumen", isi: DOKUMEN.map((n) => ({ nama: n, folder: true })), pilih: "NikahKit", status: `1 dari ${DOKUMEN.length} dipilih, 182,4 GB tersedia` }),
});
export const KOTAK_FINDER = { zip: ".f.pilih .g", nama: ".f.pilih", folder: "#f-0", dokumen: "#sb-Dokumen", isi: ".isi", berkas: ".f" };
const DOKUMEN = ["Kontrak Klien", "NikahKit", "Portofolio", "Rekap Keuangan"];

// ---- File Explorer Windows 11 (jendela 1280 x 800, bahasa Inggris seperti tombol Extract All di panduan) ----
const ikonFolderWin = (s = 72, zip) => `<svg width="${s}" height="${s * 0.8}" viewBox="0 0 80 64"><path d="M4 10a4 4 0 0 1 4-4h20l6 6h38a4 4 0 0 1 4 4v4H4z" fill="#e8a317"/><rect x="4" y="16" width="72" height="44" rx="4" fill="#ffc83d"/>
${zip ? `<rect x="36" y="16" width="8" height="44" fill="#3a6fc4"/>${[20, 28, 36, 44].map((y) => `<rect x="${y % 16 ? 36 : 40}" y="${y}" width="4" height="4" fill="#cfe0fa"/>`).join("")}<rect x="35" y="48" width="10" height="9" rx="2" fill="#20457f"/>` : ""}</svg>`;
const winCss = `body{background:#f3f3f3;font-family:${SEGOE};color:#1b1b1b;font-size:13px}
.judul{position:absolute;left:0;right:0;top:0;height:42px;display:flex;align-items:flex-end;padding-left:8px}
.tab{height:34px;width:240px;background:#fff;border-radius:8px 8px 0 0;display:flex;align-items:center;gap:10px;padding:0 12px;font-size:12px}.tab .x{margin-left:auto}
.kontrol{position:absolute;right:0;top:0;display:flex}.kontrol span{width:46px;height:34px;display:grid;place-items:center}
.alamat{position:absolute;left:0;right:0;top:42px;height:46px;background:#fff;display:flex;align-items:center;gap:18px;padding:0 16px;color:#5d5d5d}
.bc{flex:1;height:32px;border-radius:4px;background:#f6f6f6;border:1px solid #e5e5e5;display:flex;align-items:center;gap:8px;padding:0 10px;color:#1b1b1b}
.cari{width:260px;height:32px;border-radius:4px;background:#f6f6f6;border:1px solid #e5e5e5;display:flex;align-items:center;gap:8px;padding:0 10px;color:#7a7a7a}
.perintah{position:absolute;left:0;right:0;top:88px;height:48px;background:#fff;border-bottom:1px solid #e5e5e5;display:flex;align-items:center;gap:22px;padding:0 16px;color:#1b1b1b}
.perintah .s{width:1px;height:24px;background:#e0e0e0}.perintah .t{display:flex;align-items:center;gap:6px}
.nav{position:absolute;left:0;top:136px;bottom:24px;width:220px;background:#fff;border-right:1px solid #ececec;padding:8px 6px}
.nav div{height:30px;border-radius:4px;display:flex;align-items:center;gap:10px;padding:0 12px}.nav div.on{background:#e5f1fb}.nav hr{border:0;border-top:1px solid #e5e5e5;margin:8px 6px}
.isi{position:absolute;left:220px;right:0;top:136px;bottom:24px;background:#fff;padding:16px 20px;display:flex;gap:6px;align-content:flex-start;flex-wrap:wrap}
.f{width:104px;padding:6px 4px;border-radius:4px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;border:1px solid transparent}.f.pilih{background:#cce8ff;border-color:#99d1ff}
.stat{position:absolute;left:0;right:0;bottom:0;height:24px;background:#fff;border-top:1px solid #ececec;font-size:12px;display:flex;align-items:center;gap:24px;padding:0 14px;color:#1b1b1b}
.menu{position:absolute;width:290px;background:#f9f9f9;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.2),0 0 0 1px rgba(0,0,0,.08);padding:4px;z-index:3}
.menu .ats{display:flex;justify-content:space-around;padding:6px 4px;border-bottom:1px solid #e5e5e5;margin-bottom:4px}
.menu .m{height:32px;border-radius:4px;display:flex;align-items:center;gap:12px;padding:0 12px;font-size:13px}.menu .m.on{background:#e8e8e8}.menu .m kbd{margin-left:auto;font:12px ${SEGOE};color:#6b6b6b}
.menu hr{border:0;border-top:1px solid #e5e5e5;margin:4px 0}
.dlg{position:absolute;left:330px;top:150px;width:620px;height:470px;background:#fff;box-shadow:0 12px 40px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.12);z-index:4}
.dlg .tb{height:40px;display:flex;align-items:center;gap:12px;padding:0 12px;font-size:12px;border-bottom:1px solid #f0f0f0}.dlg .tb .x{margin-left:auto}
.dlg h2{font:400 18px ${SEGOE};color:#1e3287;margin:22px 40px 26px}.dlg label{display:block;margin:0 40px 6px}.dlg .in{margin:0 40px;display:flex;gap:10px}
.dlg .fld{flex:1;height:28px;border:1px solid #7a7a7a;padding:0 6px;display:flex;align-items:center}.dlg .btn{height:28px;min-width:86px;border:1px solid #adadad;background:#e1e1e1;display:grid;place-items:center;padding:0 10px}
.dlg .cek{margin:18px 40px;display:flex;align-items:center;gap:8px}.dlg .cek i{width:14px;height:14px;border:1px solid #333;display:grid;place-items:center}
.dlg .bawah{position:absolute;left:0;right:0;bottom:0;height:62px;background:#f0f0f0;display:flex;align-items:center;justify-content:flex-end;gap:10px;padding:0 14px}
.dlg .btn.utama{border:2px solid #0078d4}`;
function explorer({ jalur, isi, pilih, status, tambahan = "" }) {
  const navi = [["House", "Home"], ["Image", "Gallery"], "-", ["Monitor", "Desktop"], ["CircleArrowDown", "Downloads"], ["FileText", "Documents"], ["Image", "Pictures"], ["Music", "Music"], ["Video", "Videos"], "-", ["Laptop", "This PC"], ["Network", "Network"]];
  return halaman(winCss, `<div class="judul"><div class="tab">${ikonFolderWin(18)}${jalur.at(-1)}<span class="x">${ik(L.X, 14, "#444")}</span></div><span style="margin:0 0 8px 10px">${ik(L.Plus, 16, "#444")}</span>
<div class="kontrol"><span>${ik(L.Minus, 16, "#333", 1.4)}</span><span>${ik(L.Square, 13, "#333", 1.4)}</span><span>${ik(L.X, 16, "#333", 1.4)}</span></div></div>
<div class="alamat">${ik(L.ArrowLeft, 18)}${ik(L.ArrowRight, 18, "#b5b5b5")}${ik(L.ArrowUp, 18)}${ik(L.RotateCw, 16)}<div class="bc">${ik(L.Monitor, 16, "#5d5d5d")}${jalur.map((j) => `${ik(L.ChevronRight, 14, "#5d5d5d")}<span>${j}</span>`).join("")}</div><div class="cari">Search ${jalur.at(-1)}<span style="margin-left:auto">${ik(L.Search, 15, "#5d5d5d")}</span></div></div>
<div class="perintah"><span class="t">${ik(L.CirclePlus, 18, "#0067c0")}New ${ik(L.ChevronDown, 12)}</span><span class="s"></span>${ik(L.Scissors, 17)}${ik(L.Copy, 17)}${ik(L.ClipboardPaste, 17)}${ik(L.TextCursorInput, 17)}${ik(L.Share2, 17)}${ik(L.Trash2, 17)}<span class="s"></span>
<span class="t">${ik(L.ArrowUpDown, 16)}Sort ${ik(L.ChevronDown, 12)}</span><span class="t">${ik(L.LayoutGrid, 16)}View ${ik(L.ChevronDown, 12)}</span>${pilih?.endsWith(".zip") ? `<span class="t">${ik(L.FolderOpen, 16)}Extract all</span>` : ""}<span class="t">${ik(L.Ellipsis, 16)}</span><span class="t" style="margin-left:auto">${ik(L.PanelRight, 16)}Details</span></div>
<div class="nav">${navi.map((n) => n === "-" ? "<hr>" : `<div class="${n[1] === jalur[0] ? "on" : ""}">${ik(L[n[0]], 16, n[1] === "Downloads" ? "#1a8f3c" : n[1] === "Documents" ? "#3f7ad6" : "#5d5d5d", 1.8)}${n[1]}</div>`).join("")}</div>
<div class="isi">${isi.map((f, k) => `<div class="f${pilih === f.nama ? " pilih" : ""}" id="w-${k}">${ikonFolderWin(72, f.nama.endsWith(".zip"))}<span>${f.nama}</span></div>`).join("")}</div>
<div class="stat"><span>${isi.length} item${isi.length > 1 ? "s" : ""}</span>${status ? `<span>${status}</span>` : ""}</div>${tambahan}`, { h: 800, font: SEGOE });
}
const MENU_WIN = `<div class="menu" id="menuWin" style="left:300px;top:250px"><div class="ats">${[L.Scissors, L.Copy, L.TextCursorInput, L.Share2, L.Trash2].map((I) => ik(I, 17, "#333")).join("")}</div>
<div class="m">${ik(L.FolderOpen, 16)}Open<kbd>Enter</kbd></div><div class="m">${ik(L.AppWindow, 16)}Open with</div><div class="m on" id="extractAll">${ik(L.FolderOutput, 16)}Extract All...</div>
<div class="m">${ik(L.Pin, 16)}Pin to Start</div><div class="m">${ik(L.FileArchive, 16)}Compress to...</div><div class="m">${ik(L.Link, 16)}Copy as path<kbd>Ctrl+Shift+C</kbd></div>
<div class="m">${ik(L.Wrench, 16)}Properties<kbd>Alt+Enter</kbd></div><hr><div class="m">${ik(L.SquareArrowOutUpRight, 16)}Show more options</div></div>`;
const DLG_WIN = `<div class="dlg"><div class="tb">${ik(L.ArrowLeft, 16, "#888")}${ikonFolderWin(16, true)}Extract Compressed (Zipped) Folders<span class="x">${ik(L.X, 16, "#333", 1.4)}</span></div>
<h2>Select a Destination and Extract Files</h2><label>Files will be extracted to this folder:</label>
<div class="in"><div class="fld">C:\\Users\\Rina\\Downloads\\nikahkit</div><div class="btn">Browse...</div></div>
<div class="cek"><i>${ik(L.Check, 12, "#000", 3)}</i>Show extracted files when complete</div>
<div class="bawah"><div class="btn utama" id="extract">Extract</div><div class="btn">Cancel</div></div></div>`;
export const EXPLORER = {
  "win-zip": explorer({ jalur: ["Downloads"], isi: [{ nama: ZIP }], pilih: ZIP, status: "1 item selected  350 KB" }),
  "win-menu": explorer({ jalur: ["Downloads"], isi: [{ nama: ZIP }], pilih: ZIP, status: "1 item selected  350 KB", tambahan: MENU_WIN }),
  "win-ekstrak": explorer({ jalur: ["Downloads"], isi: [{ nama: ZIP }], pilih: ZIP, status: "1 item selected  350 KB", tambahan: DLG_WIN }),
  "win-hasil": explorer({ jalur: ["Downloads", "nikahkit"], isi: [{ nama: "NikahKit" }], pilih: "NikahKit", status: "1 item selected" }),
};
export const KOTAK_EXPLORER = { zip: "#w-0", extractAll: "#extractAll", extract: "#extract", folder: "#w-0", menu: "#menuWin", bc: ".bc" };

// ---- Halaman Extensions Chrome (isi jendela 1280 x 715; Chrome bahasa Inggris seperti tombol di panduan) ----
// o: { dev: Developer mode menyala, nk: kartu NikahKit sudah ada, picker: pemilih folder macOS terbuka (pilih = baris terpilih) }
const DOCS_IKON = `<svg width="48" height="48" viewBox="0 0 48 48"><path d="M12 4h17l11 11v27a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#4285f4"/><path d="M29 4v9a2 2 0 0 0 2 2h9z" fill="#a1c2fa"/><rect x="16" y="22" width="18" height="2.5" rx="1" fill="#fff"/><rect x="16" y="28" width="18" height="2.5" rx="1" fill="#fff"/><rect x="16" y="34" width="12" height="2.5" rx="1" fill="#fff"/></svg>`;
const extCss = `body{background:#fff;font-family:${GSANS};color:#1f1f1f}
.kepala{position:absolute;left:0;right:0;top:0;height:64px;display:flex;align-items:center;padding:0 16px 0 20px;gap:18px}
.kepala h1{font:400 22px ${GSANS};margin:0;width:200px}.cari{position:absolute;left:50%;transform:translateX(-50%);top:12px;width:680px;height:40px;border-radius:20px;background:#e9eef6;display:flex;align-items:center;gap:14px;padding:0 16px;font-size:14px;color:#444746}
.dev{margin-left:auto;display:flex;align-items:center;gap:12px;font-size:14px;color:#1f1f1f}
.tog{position:relative;width:36px;height:20px;border-radius:10px;border:2px solid #747775;background:#e1e3e1}.tog i{position:absolute;left:3px;top:3px;width:10px;height:10px;border-radius:50%;background:#747775}
.tog.on{background:#0b57d0;border-color:#0b57d0}.tog.on i{left:18px;top:1px;width:14px;height:14px;background:#fff}
.alatdev{position:absolute;left:0;right:0;top:64px;height:56px;display:flex;align-items:center;gap:10px;padding:0 20px;border-bottom:1px solid #e3e3e3}
.pil{height:36px;padding:0 16px;border-radius:18px;border:1px solid #747775;color:#0b57d0;font-size:14px;font-weight:500;display:flex;align-items:center}
.samping{position:absolute;left:0;top:${"T"}px;width:256px;padding-top:8px}.samping div{height:48px;margin-right:16px;border-radius:0 24px 24px 0;display:flex;align-items:center;gap:16px;padding-left:24px;font-size:14px;color:#1f1f1f}
.samping div.on{background:#d3e3fd;color:#041e49;font-weight:500}.samping p{margin:18px 24px;font-size:13px;line-height:19px;color:#444746}.samping p a{color:#0b57d0}
.utama{position:absolute;left:280px;right:24px;top:${"T"}px;padding-top:20px;display:flex;flex-wrap:wrap;gap:20px}
.kartu{width:400px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px #e3e3e3,0 1px 3px rgba(0,0,0,.08);display:flex;flex-direction:column}
.kartu .atas{display:flex;gap:18px;padding:20px 20px 16px;min-height:118px}.kartu b{display:block;font-size:15px;font-weight:500}.kartu .d{font-size:13px;line-height:19px;color:#444746;margin-top:4px}
.kartu .id{font-size:12px;color:#444746;margin-top:8px;line-height:18px}.kartu .id a{color:#0b57d0}
.kartu .bawah{display:flex;align-items:center;gap:8px;padding:10px 20px 14px}.kartu .tb{height:32px;padding:0 14px;border-radius:16px;border:1px solid #c4c7c5;color:#0b57d0;font-size:13px;font-weight:500;display:flex;align-items:center}
.kartu .bawah .ka{margin-left:auto;display:flex;align-items:center;gap:16px}
.selubung{position:absolute;inset:0;z-index:5}
.panel{position:absolute;left:250px;top:90px;width:780px;height:470px;background:#fff;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.15);z-index:6;font-family:${SF};overflow:hidden}
.panel .sbp{position:absolute;left:0;top:0;bottom:0;width:190px;background:#ececec;padding-top:48px}.panel .sbp h6{margin:0 0 4px 18px;font-size:11px;font-weight:600;color:#8e8e93}
.panel .sbp div{height:28px;margin:0 10px;border-radius:6px;display:flex;align-items:center;gap:8px;padding:0 8px;font-size:13px}.panel .sbp div.on{background:#d6d6d8}
.panel .alatp{position:absolute;left:190px;right:0;top:0;height:52px;display:flex;align-items:center;gap:14px;padding:0 14px;border-bottom:1px solid #e5e5e5;color:#5c5c60}
.panel .lok{height:28px;border-radius:6px;background:#f0f0f0;display:flex;align-items:center;gap:6px;padding:0 10px;font-size:13px;color:#1d1d1f}
.panel .kol{position:absolute;left:190px;right:0;top:52px;height:28px;display:grid;grid-template-columns:1fr 170px 90px;align-items:center;padding:0 16px;font-size:11px;color:#6e6e73;border-bottom:1px solid #e5e5e5}
.panel .daf{position:absolute;left:190px;right:0;top:80px}.panel .br{height:28px;display:grid;grid-template-columns:1fr 170px 90px;align-items:center;padding:0 16px;font-size:13px}
.panel .br:nth-child(even){background:#f5f5f7}.panel .br span:first-child{display:flex;align-items:center;gap:8px}.panel .br.pilih{background:#0a64d8;color:#fff}
.panel .kaki{position:absolute;left:190px;right:0;bottom:0;height:56px;border-top:1px solid #e5e5e5;display:flex;align-items:center;gap:10px;padding:0 16px}
.panel .tbm{height:28px;padding:0 16px;border-radius:7px;background:#fff;box-shadow:0 0 0 1px #c7c7cc,0 1px 1px rgba(0,0,0,.06);font-size:13px;display:flex;align-items:center}
.panel .tbm.pri{background:#0a64d8;color:#fff;box-shadow:none}.panel .tbm.mati{background:#e8e8ea;color:#a1a1a6;box-shadow:none}`;
function ekstensi(o = {}) {
  const T = o.dev ? 120 : 64;
  const kartu = (id, ikon, nama, desk, idEks, nk) => `<div class="kartu" id="${id}"><div class="atas">${ikon}<div><b>${nama}</b><div class="d">${desk}</div>
${o.dev ? `<div class="id">ID: ${idEks}<br>${nk ? `Inspect views <a>service worker</a>` : `Inspect views <a>background page (Inactive)</a>`}</div>` : ""}</div></div>
<div class="bawah"><span class="tb">Details</span><span class="tb">Remove</span><span class="ka">${o.dev && nk ? `<span id="muatUlang">${ik(L.RotateCw, 18, "#444746")}</span>` : ""}<span class="tog on" id="${id}-tog"><i></i></span></span></div></div>`;
  const nkKartu = o.nk ? kartu("kartuNk", `<img src="/nk/icons/icon-128.png" width="48" height="48" style="flex:none">`, "NikahKit",
    "Buat undangan pernikahan digital di Scalev HTML Mode: pilih template, warna, font, musik, dan isi data.", "hkdmpgnafbolmiodehmcfjeinobfaplk", true) : "";
  const docs = kartu("kartuDocs", `<span style="flex:none">${DOCS_IKON}</span>`, "Google Docs Offline", "Edit, create, and view your documents, spreadsheets, and presentations, all without internet access.", "ghbmnnjooekpmoecnnnilnnbdlolhkhi");
  const PILIHAN = ["Kontrak Klien", "NikahKit", "Portofolio", "Rekap Keuangan"];
  const panel = o.picker ? `<div class="selubung"></div><div class="panel" id="pemilih"><div class="lampu" style="position:absolute;left:18px;top:18px;display:flex;gap:8px">${["#ff5f57", "#febc2e", "#28c840"].map((c) => `<i style="width:12px;height:12px;border-radius:50%;background:${c}"></i>`).join("")}</div>
<div class="sbp"><h6>Favorit</h6>${[["Monitor", "Desktop"], ["FileText", "Dokumen"], ["CircleArrowDown", "Unduhan"]].map(([i, t]) => `<div class="${t === "Dokumen" ? "on" : ""}" id="p-${t}">${ik(L[i], 16, "#0a64d8", 1.8)}${t}</div>`).join("")}</div>
<div class="alatp">${ik(L.ChevronLeft, 18)}${ik(L.ChevronRight, 18, "#b8b8bc")}<span class="lok">${ikonFolderMac(18)}Dokumen ${ik(L.ChevronsUpDown, 13)}</span><span style="margin-left:auto">${ik(L.Search, 16)}</span></div>
<div class="kol"><span>Nama</span><span>Tanggal Diubah</span><span>Ukuran</span></div>
<div class="daf">${PILIHAN.map((n, k) => `<div class="br${o.pilih === n ? " pilih" : ""}" id="p-${k}"><span>${ikonFolderMac(18)}${n}</span><span>${n === "NikahKit" ? "Hari ini 19.48" : ["12 Nov 2026 10.02", "", "3 Okt 2026 14.20", "28 Nov 2026 09.15"][k]}</span><span>--</span></div>`).join("")}</div>
<div class="kaki"><span class="tbm">Show Options</span><span style="margin-left:auto" class="tbm" id="batal">Cancel</span><span class="tbm ${o.pilih ? "pri" : "mati"}" id="select">Select</span></div></div>` : "";
  return halaman(extCss.replaceAll(`${"T"}px`, `${T}px`).replace(/top:Tpx/g, `top:${T}px`), `<div class="kepala">${ik(L.Menu, 22, "#444746")}<h1>Extensions</h1><div class="cari">${ik(L.Search, 20, "#444746")}Search extensions</div>
<div class="dev" id="dev">Developer mode <span class="tog${o.dev ? " on" : ""}" id="tog"><i></i></span></div></div>
${o.dev ? `<div class="alatdev" id="alatDev"><span class="pil" id="load">Load unpacked</span><span class="pil">Pack extension</span><span class="pil">Update</span></div>` : ""}
<div class="samping" style="top:${T}px"><div class="on">${ik(L.Puzzle, 20, "#041e49", 1.8)}My extensions</div><div>${ik(L.Keyboard, 20, "#444746", 1.8)}Keyboard shortcuts</div>
<p>${ik(L.ShoppingBag, 18, "#444746", 1.8).replace("<svg", '<svg style="display:inline;vertical-align:-3px;margin-right:6px"')}Discover more extensions and themes on the <a>Chrome Web Store</a></p></div>
<div class="utama" style="top:${T}px">${docs}${nkKartu}</div>${panel}`, { font: GSANS });
}
export const EKSTENSI = {
  ext: ekstensi(), "ext-dev": ekstensi({ dev: true }), "ext-pemilih": ekstensi({ dev: true, picker: true }), "ext-pilih": ekstensi({ dev: true, picker: true, pilih: "NikahKit" }),
  "ext-nk": ekstensi({ dev: true, nk: true }),
};
export const KOTAK_EKSTENSI = { tog: "#tog", dev: "#dev", load: "#load", alat: "#alatDev", pemilih: "#pemilih", dokumen: "#p-Dokumen", nk: "#p-1", select: "#select", kartu: "#kartuNk",
  kartuTog: "#kartuNk-tog", muatUlang: "#muatUlang" };

// ---- Dasbor Scalev bisnis member (Rina WO): Home dan Landing Pages, ukuran kit.mjs scalevApp + ui/scalev.mjs pada 1280 ----
const SVN = { line: "#e6e6e6", text: "#5b6675", ink: "#1a1a1a", on: "#008ecb", onBg: "#f0faff", grey: "#656565", dark: "#3d3d3d", page: "#f3f5f9", blue: "#048bc5", field: "#dbdfe5",
  mute: "#8d8b8f", sky: "#0899cf", navy: "#223548" };
const MENU_SV = [["House", "Home"], ["Banknote", "E-Payment"], ["Package", "Products", 1], ["FileText", "Landing Pages"], ["BookOpen", "Buku Tamu"], ["Route", "Checkout Flows"],
  ["Receipt", "Orders", 1], ["RefreshCcw", "Subscriptions"], ["Megaphone", "Ads & WhatsApp", 1], ["Store", "Stores"], ["Users", "Customers"]];
const dasborCss = `body{background:${SVN.page};color:${SVN.ink}}
.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid ${SVN.line}}
.biz{position:absolute;left:0;top:0;width:255px;height:60px;border-bottom:1px solid ${SVN.line}}
.biz .a{position:absolute;left:16px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SVN.dark};color:#fff;display:grid;place-items:center;font-size:14px;font-weight:600}
.biz b{position:absolute;left:62px;top:12px;font-size:14px;font-weight:600;color:${SVN.dark}}.biz small{position:absolute;left:62px;top:31px;font-size:12px;color:${SVN.grey};display:flex;align-items:center;gap:4px}
.biz small i{font-style:normal;font-weight:500;color:#464646}.biz .ud{position:absolute;left:221px;top:19.5px}
.carim{position:absolute;left:12.5px;top:72.5px;width:230px;height:39px;border:1px solid ${SVN.line};border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:9px;padding:0 12px;font-size:13px;color:#989898}
.m{position:absolute;left:8px;width:239px;height:37px;border-radius:6px;display:flex;align-items:center;gap:12px;padding-left:10px;font-size:14px;color:${SVN.text}}.m.on{background:${SVN.onBg};color:${SVN.on}}
.m .cv{position:absolute;right:10px}
.tb{position:absolute;left:256px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid ${SVN.line}}
.tb h1{position:absolute;left:24px;top:0;margin:0;line-height:60px;font-size:19px;font-weight:700;color:${SVN.ink}}
.tb .kn{position:absolute;right:24px;top:12px;display:flex;align-items:center;gap:12px}
.ref{height:35px;padding:0 12px;border:1px solid ${SVN.field};border-radius:6px;background:${SVN.onBg};color:${SVN.blue};font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px}
.mata{width:35px;height:35px;border:1px solid ${SVN.line};border-radius:6px;display:grid;place-items:center}
.av{width:36px;height:36px;border-radius:50%;background:${SVN.onBg};color:${SVN.blue};display:grid;place-items:center;font-size:12px;font-weight:700}`;
function dasbor(aktif, judul, isi) {
  const menu = MENU_SV.map(([i, t, sub], k) => `<div class="m${t === aktif ? " on" : ""}" id="m-${t.replace(/\W/g, "")}" style="top:${126 + k * 37}px">${ik(L[i], 16, t === aktif ? SVN.on : SVN.text, 1.8)}${t}${sub ? `<span class="cv">${ik(L.ChevronDown, 16, SVN.text, 1.6)}</span>` : ""}</div>`).join("") +
    [["Video", "Tutorials", 131], ["ShoppingBag", "Billing", 94], ["Settings", "Settings", 57]].map(([i, t, up]) => `<div class="m" style="top:${715 - up}px">${ik(L[i], 16, SVN.text, 1.8)}${t}</div>`).join("");
  return `<div class="sb"><div class="biz"><div class="a">R</div><b>Rina WO</b><small>Powered by <span style="width:12px;height:12px;border-radius:50%;background:#2d8ceb;display:grid;place-items:center">${ik(L.Check, 8, "#fff", 3)}</span><i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, SVN.grey, 1.6)}</span></div><div class="carim">${ik(L.Search, 16, "#989898")}Search menu...</div>${menu}</div>
<div class="tb"><h1>${judul}</h1><div class="kn"><div class="ref">${ik(L.Link, 15, SVN.blue)}Referral Program</div><div class="mata">${ik(L.Eye, 18, SVN.text)}</div>${ik(L.Bell, 22, SVN.dark)}<div class="av">RW</div>${ik(L.ChevronDown, 18, SVN.text, 1.6)}</div></div>${isi}`;
}
const garis = (w, h = 10) => `<div style="width:${w}px;height:${h}px;border-radius:${h / 2}px;background:#e9edf2;margin-bottom:22px"></div>`;
const homeIsi = `<div style="position:absolute;left:280px;right:24px;top:84px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[0, 1, 2].map(() =>
  `<div style="background:#fff;border:1px solid #e5e8ec;border-radius:6px;height:120px;padding:24px 20px">${garis(120)}${garis(200, 18)}${garis(150)}</div>`).join("")}</div>
<div style="position:absolute;left:280px;right:24px;top:228px;height:460px;background:#fff;border:1px solid #e5e8ec;border-radius:6px;padding:36px 24px">${[520, 380, 600, 300, 460, 340].map((w) => garis(w).replace("margin-bottom:22px", "margin-bottom:42px")).join("")}</div>`;
const LP_ROWS = [["Undangan Rani & Dimas", "/rani-dimas", true], ["Undangan Sari & Bima", "/sari-bima", true], ["Contoh Undangan", "/contoh", true], ["Katalog Rina WO", "/katalog", false]];
const lpCss = `.alat{position:absolute;left:256px;right:0;top:60px;height:60px;background:#fff;box-shadow:0 2px 0 rgba(16,24,40,.07),0 4px 0 rgba(16,24,40,.04)}
.buat{position:absolute;left:24px;top:14px;height:32px;padding:0 12px;border-radius:6px;background:#4497ca;color:#fff;font-size:14px;font-weight:500;display:flex;align-items:center}
.cari2{position:absolute;right:64px;top:21px;display:flex;align-items:center;gap:6px;font-size:12px;color:#a6adb7}
.saring{position:absolute;right:24px;top:14px;width:32px;height:32px;border:1px solid ${SVN.field};border-radius:6px;background:#f6f9fc;display:grid;place-items:center}
.kartu{position:absolute;left:280px;right:24px;top:144px;bottom:24px;background:#fff;border:1px solid #e8ebef;border-radius:6px;display:grid;grid-template-columns:200px 1fr}
.fold{border-right:1px solid #e8ebef;padding:16px}.fold h3{margin:0;font-size:14px;font-weight:700;color:${SVN.navy}}.fold p{margin:6px 0 14px;font-size:12px;line-height:16px;color:${SVN.mute}}
.f{height:36px;border-radius:6px;display:flex;align-items:center;gap:9px;padding:0 10px;font-size:14px;color:#676569;margin-bottom:2px}.f.on{background:#e8f6fb;color:${SVN.sky};font-weight:500}.f span{margin-left:auto;font-size:12px;font-weight:500;color:${SVN.mute}}.f.on span{color:${SVN.sky}}
.daf h3{margin:0;padding:16px 15px 14px;font-size:14px;font-weight:700;color:${SVN.navy};display:flex;align-items:center;gap:8px}.daf h3 span{background:#f6f9fc;border-radius:6px;font-size:12px;font-weight:500;color:${SVN.mute};padding:1px 6px}
.kol{display:grid;grid-template-columns:36px 1.9fr 1fr .8fr 1fr .8fr 1fr;align-items:center;padding-left:15px}.kepala{height:38px;background:${SVN.page};font-size:12px;font-weight:500;color:${SVN.mute}}
.baris{height:71px;border-bottom:1px solid #e8ebef}.cek{width:14.5px;height:14.5px;border:1.5px solid ${SVN.text};border-radius:2px;background:#fff}
.nm{font-size:14px;font-weight:500;color:${SVN.sky}}.fo{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 9px;border-radius:6px;background:#f7f9fc;font-size:12px;font-weight:500;color:#676569}
.sl{font-size:14px;color:${SVN.sky}}.mode{display:inline-block;padding:6px 8px;border-radius:6px;background:#e8f6fb;font-size:12px;font-weight:600;color:${SVN.sky}}
.st{display:inline-block;padding:7px 12px;border-radius:6px;font-size:12px;font-weight:500}.st.pub{background:#e6f6ec;color:#00a344}.st.dr{background:#eaeaeb;color:${SVN.text}}`;
const lpIsi = `<div class="alat"><div class="buat">+ Create Landing Page</div><div class="cari2">${ik(L.Search, 18, SVN.text)}Cari landing page...</div><div class="saring">${ik(L.Funnel, 16, "#414042")}</div></div>
<div class="kartu"><div class="fold"><h3>Folders</h3><p>Kelompokkan landing page per campaign, produk, atau klien.</p>
${[["LayoutGrid", "All Landing Pages", 4], ["FileText", "Ungrouped", 4], ["Folder", "Page", 0], ["Folder", "Undangan", 0]].map(([i, t, n], k) => `<div class="f${k ? "" : " on"}">${ik(L[i], 18, k ? "#676569" : SVN.sky)}${t}<span>${n}</span></div>`).join("")}</div>
<div class="daf"><h3>All Landing Pages <span>${LP_ROWS.length}</span></h3><div class="kol kepala"><span class="cek"></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Status</span></div>
${LP_ROWS.map(([n, s, pub], k) => `<div class="kol baris" id="lp-${k}"><span class="cek"></span><span class="nm" id="lpn-${k}">${n.replace("&", "&amp;")}</span><span><span class="fo">${ik(L.FileText, 14, "#676569")}Ungrouped</span></span><span class="sl">${s}</span>
<span><span class="mode" id="mode-${k}">HTML Mode</span></span><span style="color:#676569">-</span><span><span class="st ${pub ? "pub" : "dr"}">${pub ? "Published" : "Draft"}</span></span></div>`).join("")}</div></div>`;
export const DASBOR = {
  "sv-home": halaman(dasborCss, dasbor("Home", "Halo, Rina", homeIsi)),
  "sv-lp": halaman(dasborCss + lpCss, dasbor("Landing Pages", "Landing Pages", lpIsi)),
};
export const KOTAK_DASBOR = { landing: "#m-LandingPages", nama: "#lpn-0", baris: "#lp-0", mode: "#mode-0" };

// ---- Halaman tagihan Scalev (nikahin.myscalev.com/pay/…), label dari adegan panduan gabung-bayar-paket ----
const bayarCss = `body{background:#f5f6f8;color:#223548}.kt{position:absolute;left:390px;top:24px;width:500px;height:640px;background:#fff;border:1px solid #e6e8ec;border-radius:10px}
.kt h1{margin:0;height:62px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:18px;font-weight:700;border-bottom:1px solid #eef0f3}
.bg{padding:16px 24px 0}.ab{display:flex;justify-content:space-between;align-items:baseline}.kc{font-size:12px;color:#8d97a3}.kc b{font-weight:700}
.opsi{height:40px;border:1px solid #dcdfe4;border-radius:6px;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:14px;font-weight:500}.opsi.on{border:2px solid #0899cf;background:#f0faff}
.opsi i{width:16px;height:16px;border-radius:50%;border:1.5px solid #b8c0ca;margin-left:auto}.opsi.on i{border:5px solid #0899cf}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bayar{margin:22px 24px 0;height:48px;border-radius:6px;background:#0899cf;color:#fff;font-size:15px;font-weight:700;display:grid;place-items:center}`;
const bayar = (qris) => halaman(bayarCss, `<div class="kt" id="tagihan"><h1><img src="${SCALEV_IKON}" width="24" height="24" style="border-radius:50%">Nikahin</h1><div class="bg">
<div class="ab"><span class="kc"><b>RINGKASAN PESANAN</b></span><span class="kc">Invoice #261130RWQPTK</span></div>
<div id="ringkas"><div class="ab" style="margin-top:12px;font-size:14px"><span>NikahKit Membership - Tahunan</span><span>Rp349.000</span></div><div class="kc" style="margin-top:4px">1 x Rp349.000</div>
<div class="ab" style="margin-top:14px;font-size:14px;font-weight:700"><span>Total Tagihan</span><span style="font-size:16px">Rp349.000</span></div></div>
<div style="border-top:1px solid #eef0f3;margin:16px -24px 0"></div>
<div class="ab" style="margin-top:14px" id="batas"><span style="font-size:12px;font-weight:700">BAYAR SEBELUM 3 DES 2026, 19.42</span><span class="kc">Sisa waktu 71:58:43</span></div>
<div id="metode"><div class="kc" style="margin:18px 0 10px"><b>PILIH METODE PEMBAYARAN</b></div><div class="opsi${qris ? " on" : ""}" id="qris">${ik(L.QrCode, 18, "#223548")}QRIS<i></i></div>
<div class="kc" style="margin:16px 0 10px"><b>Virtual Account</b></div><div class="grid">${["BCA", "BNI", "BRI", "Bank Mandiri", "Bank Permata"].map((b) => `<div class="opsi">${b}<i></i></div>`).join("")}</div></div></div>
<div class="bayar" id="bayar">Bayar ke Nikahin</div><div class="kc" style="text-align:center;margin-top:14px">${ik(L.Lock, 12, "#8d97a3").replace("<svg", '<svg style="display:inline;vertical-align:-1px;margin-right:4px"')}Pembayaran diproses dengan aman dan terenkripsi</div></div>`);
export const BAYAR = { bayar: bayar(false), "bayar-qris": bayar(true) };
export const KOTAK_BAYAR = { tagihan: "#tagihan", ringkas: "#ringkas", batas: "#batas", metode: "#metode", qris: "#qris", bayar: "#bayar" };

// ---- Editor Landing Page Studio (1280 x 715) dengan NikahKit asli; seperti kreator-buat-halaman/replika.mjs, bisnis member ----
export const PAGE = "Undangan Rani & Dimas", SLUG = "rani-dimas", ID = "365671";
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
.pv{position:absolute;left:401px;right:0;top:92px;bottom:0;display:flex;justify-content:center;padding:14px 0 16px}
.pv iframe{width:390px;height:100%;border:0;background:#fff;box-shadow:0 0 0 1px rgba(16,24,40,.06)}
.pv[data-device=desktop] iframe{width:calc(100% - 32px)}.pv[data-device=tablet] iframe{width:768px}
.kode{position:absolute;inset:0;background:#fff;font:13px/20px "Roboto Mono",monospace;color:#223548;padding-top:10px}
.kode div{display:flex;white-space:pre}.kode i{width:44px;padding-right:14px;text-align:right;color:#9aa5b1;font-style:normal;flex:none}`;
const KODE = ['<!DOCTYPE html>', '<html lang="id">', '<head>', '  <meta charset="UTF-8">', '  <meta name="viewport" content="width=device-width, initial-scale=1.0">', '  <title>Rani &amp; Dimas</title>', '</head>', '<body>', '', '</body>', '</html>'];
const TABS = ["Code", "Media", "Security", "Settings"];
export function editor() {
  const body = `<div class="atas"><span class="x">${ik(L.X, 18, "#fff", 2.5)}</span><span class="logo"><img src="${SCALEV_IKON}" width="18" height="18"></span>
<div class="jalur"><span>Landing Page Studio</span>•<span id="jalur">${PAGE.replace("&", "&amp;")}</span></div><div class="saya">RINA WO<b>RW</b></div></div>
<div id="studio-editor-sidebar"><ul class="sclv-tab-strip">${TABS.map((t) => `<li><button type="button" class="${t === "Code" ? "on" : ""}" id="tab-${t}">${t}</button></li>`).join("")}<span id="garis"></span></ul>
<div class="region"><div class="kode">${KODE.map((l, i) => `<div><i>${i + 1}</i>${l.replace(/</g, "&lt;")}</div>`).join("")}</div></div></div>
<div class="alatbar"><span class="ik" style="left:18px">${ik(L.PanelLeft, 20, SVE.tab)}</span><span class="ik" style="left:51px">${ik(L.Layers, 20, SVE.tab)}</span>
<div class="edit">Only you are editing this page</div><div class="alat2">${[L.Monitor, L.Laptop, L.Tablet, L.Smartphone].map((I, k) => `<span class="${k === 3 ? "on" : ""}">${ik(I, 14, SVE.tab)}</span>`).join("")}</div>
<div class="cari3">${ik(L.Search, 16, SVE.tab)}</div><div class="simpan">Simpan${ik(L.FileText, 15, SVE.strong)}</div><div class="terbit">Simpan &amp; Terbitkan${ik(L.Rocket, 15, "#fff")}</div></div>
<div class="pv" id="pvwrap" data-device="mobile"><iframe id="pv" title="HTML Mode preview"></iframe></div>
<script>(() => { const on = document.querySelector("ul.sclv-tab-strip button.on"), g = document.getElementById("garis");
  g.style.left = (on.offsetLeft + on.offsetWidth / 2 - 14) + "px"; })();</script>${NIKAHKIT}`;
  return halaman(editorCss, body);
}
// NikahKit asli: host tiruan (tools/demo-nikahkit.js) dan peniru nk-bridge/nk-bg; keadaan di window.__nk (diatur rekam-layar).
// pin.html dari nikahkit/dist (/nk/) bertanya lewat chrome.runtime tiruan (dipasang rekam-layar) ke __pinAsk di sini.
const NIKAHKIT = `<script>window.__NK_TEST__ = true;</script><script src="/nk/nk-main.js"></script>
<script>
(() => {
let doc = "<!DOCTYPE html><html lang=\\"id\\"><head><meta charset=\\"UTF-8\\"><title>Rani &amp; Dimas</title></head><body></body></html>", subs = [], past = [], devSubs = [];
const pv = document.getElementById("pv"); let t = 0;
const CANVAS = '<script>window.__NK_CANVAS_EDITOR__ = parent.location.origin<\\/script><script src="/nk/nk-canvas.js"><\\/script>';
function show() { clearTimeout(t); t = setTimeout(() => { pv.srcdoc = doc.replace("</body>", CANVAS + "</body>"); }, 50); }
const host = {
  getDocument: () => doc,
  applyEdits(edits, origin) { past.push(doc); edits.forEach((e) => { doc = doc.slice(0, e.from) + e.insert + doc.slice(e.to); }); show(); subs.forEach((f) => f(origin)); },
  undo() {}, redo() {}, history: () => ({ undo: past.length, redo: 0 }),
  getDevice: () => document.getElementById("pvwrap").dataset.device,
  setDevice(d) { document.getElementById("pvwrap").dataset.device = d; devSubs.forEach((f) => f(d)); },
  onDeviceChange(f) { devSubs.push(f); return () => {}; },
  getPageInfo: () => ({ id: "${ID}", slug: "${SLUG}", publicUrl: "https://tokomu.myscalev.com/${SLUG}", isNew: false }),
  getBusiness: () => ({ name: "Rina WO", phone: "", member: false, id: "rinawo" }),
  isDirty: () => false, scrollPreviewAfterRender() {}, revealSource() {}, fillPageMeta() {},
  onDocumentChange(f) { subs.push(f); return () => {}; }, ensureCsp: () => "added",
  listMedia: () => [], hasMoreMedia: () => false, loadMedia: () => Promise.resolve(), onMediaChange: () => () => {}, uploadMedia: () => Promise.reject(new Error("tiruan")),
  locateTabStrip: () => document.querySelector("#studio-editor-sidebar ul.sclv-tab-strip"),
  locatePanelRegion: () => document.querySelector(".region"), locateSidebar: () => document.getElementById("studio-editor-sidebar"), locateSocialPreview: () => null
};
show();
window.__nk = { ent: { signedIn: false, features: [], wedding: null }, user: null, biz: [], billing: { license: { plan: null, tier: null, status: "none", periodEnd: null }, pending: [] }, tahanStatus: false };
let templates = null;
const OPS = {
  getEntitlements: () => window.__nk.ent,
  openLogin: () => ({ url: location.origin + "/nk/pin.html" }),
  listTemplates: async () => ({ templates: templates || (templates = await (await fetch("/templates.json")).json()) }),
  getUpdate: () => ({ current: "1.0.0", latest: null, available: false, store: true }),
  getBrand: () => null, listOrders: () => ({ orders: [] }), listSales: () => ({ sales: [] })
};
window.addEventListener("message", (e) => {
  const m = e.data;
  if (e.source !== window || !m || m.nk !== "nk-ext") return;
  const f = OPS[m.op];
  Promise.resolve(f ? f(m.data) : null).then((data) => window.postMessage({ nk: "nk-ext-reply", id: m.id, ok: !!f, status: f ? 200 : 0, data: data || {} }, location.origin));
});
let lepas, lepasStatus;
window.__lepasLogin = () => { window.__nk.user = { email: "rina.wo@gmail.com" }; lepas({ ok: true, data: window.__nk.user }); };
window.__lepasStatus = () => lepasStatus && lepasStatus();
window.__pinAsk = ({ op, data }) => {
  const nk = window.__nk;
  if (op === "login") return new Promise((r) => { lepas = (v) => { r(v); window.postMessage({ nk: "nk-ext-event", op: "auth" }, location.origin); }; });
  if (op === "status") return new Promise((r) => { const v = () => r({ ok: true, data: nk.user }); if (nk.tahanStatus) lepasStatus = v; else v(); });
  if (op === "scalev") return Promise.resolve({ ok: true, data: { businesses: nk.biz } });
  if (op === "billing" && data && data.plan) { nk.billing.pending = [{ plan: data.plan }]; return Promise.resolve({ ok: true, data: { url: "https://nikahin.myscalev.com/pay/contoh" } }); }
  if (op === "billing") return Promise.resolve({ ok: true, data: JSON.parse(JSON.stringify(nk.billing)) });
  return Promise.resolve({ ok: false, data: { error: "failed" } });
};
window.__app = window.__NK__.mount(host, window.__NK__.E);
})();
</script>`;

// Jendela Google terpisah (chrome.identity membuka jendela sendiri), 460 x 560: seperti kreator-buat-halaman/replika.mjs.
export const POPUP = { w: 460, h: 560 };
export const GOOGLE_POPUP = `<!doctype html><html lang="id"><head><meta charset="utf-8">${FONTS}
<style>*{box-sizing:border-box}html,body{margin:0;width:${POPUP.w}px;height:${POPUP.h}px;overflow:hidden;background:#fff;font-family:${GSANS};-webkit-font-smoothing:antialiased;color:#1f1f1f}
svg{display:block;flex:none}.bar{height:40px;background:#dfe3eb;display:flex;align-items:center;gap:8px;padding:0 10px}.bar i{width:12px;height:12px;border-radius:50%;flex:none}
.url{flex:1;height:26px;border-radius:13px;background:#fff;display:flex;align-items:center;gap:7px;padding:0 12px;font:12px Roboto,Arial,sans-serif;color:#1f1f1f}
.isi{padding:30px 32px}.atas{display:flex;align-items:center;gap:10px;font-size:14px}h1{margin:34px 0 10px;font-size:30px;font-weight:400}.sub{font-size:16px}.sub a{color:#0b57d0;font-weight:500}
.akun{display:flex;align-items:center;gap:14px;padding:14px 8px;border-bottom:1px solid #e3e3e3}.daftar{margin-top:34px;border-top:1px solid #e3e3e3}
.av{width:32px;height:32px;border-radius:50%;background:#7cacf8;color:#fff;display:grid;place-items:center;font:600 14px Roboto}.n{font-size:14px;font-weight:500}.e{font-size:12px;color:#5e5e5e;margin-top:2px}
.kaki{position:absolute;left:32px;right:32px;bottom:22px;display:flex;justify-content:space-between;font-size:12px;color:#444746}.kaki span{margin-left:22px}</style></head>
<body><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><div class="url">${ik(L.Lock, 12, "#474747")}accounts.google.com</div></div>
<div class="isi"><div class="atas">${G_LOGO(20)}Login dengan Google</div><h1>Pilih akun</h1><div class="sub">untuk melanjutkan ke <a>NikahKit</a></div>
<div class="daftar"><div class="akun" id="akun"><div class="av">R</div><div><div class="n">Rina WO</div><div class="e" id="email">rina.wo@gmail.com</div></div></div>
<div class="akun" id="lain">${ik(L.CircleUserRound, 32, "#444746", 1.5)}<div class="n">Gunakan akun lain</div></div></div></div>
<div class="kaki"><div>Indonesia ▾</div><div><span>Bantuan</span><span>Privasi</span><span>Persyaratan</span></div></div></body></html>`;
