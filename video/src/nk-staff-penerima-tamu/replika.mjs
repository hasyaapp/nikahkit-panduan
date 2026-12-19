// Halaman tangkapan untuk video member "NikahKit: Kode staff penerima tamu" (rekam-layar.mjs), isi jendela Chrome 1280 x 715.
// Yang asli di dalamnya: jendela Buku Tamu (nikahkit/dist/buku-tamu.html) dengan chrome.runtime tiruan yang menjawab seperti
// nk-bg.js -> worker /buku-tamu (bentuk = server/buku-tamu.mjs: daftar, detail, staff list/add/remove), data contoh.
// Replika dengan data contoh: dasbor Scalev bisnis member sendiri (Rina WO, toko tokomu.myscalev.com): sidebar pemilik dari
// panduan/anim/ui/kit.mjs scalevApp (ukuran 8 Nov), isi Landing Pages dan iframe Buku Tamu di atas <main> seperti
// nikahkit/src/buku-tamu-menu.js. WhatsApp Web dan chrome.runtime tiruan dipakai dari kreator-terbitkan/replika.mjs.
// ponytail: isi Landing Pages disalin dari kreator-terbitkan/replika.mjs scalevLp (bisnis Nikahin, sidebar 240); satukan
// di ui/ saat seri NikahKit selesai dibuat ulang.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";
import { scalevApp, svMenuBox } from "../../../anim/ui/kit.mjs";

export { tiruanEkstensi, waWeb } from "../kreator-terbitkan/replika.mjs";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const KEPALA = `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">`;
const DASAR = `*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}svg{display:block;flex:none}`;
const HURUF_ANIM = `Roboto,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`; // = panduan/anim/lib.mjs FONT

// ---- Data contoh: undangan di bisnis Scalev member sendiri, Dashboard pasangan terpasang di /kelola ----
export const W = "4877", LINK = "https://tokomu.myscalev.com/rani-dimas", DASH = "https://tokomu.myscalev.com/kelola", EMAIL = "rina.wo@example.com";
export const KODE = "STAFF234", STAFF = "Dewi";

// ---- Dasbor Scalev (sidebar pemilik 256, tinggi 715): Landing Pages, atau Buku Tamu (iframe di atas <main>) ----
const SV_CSS = `${DASAR}body{background:#f3f5f9;color:#0f161e}
.sb{position:absolute;left:0;top:0;width:256px;height:715px;overflow:hidden;background:#fff}
.tb{position:absolute;left:256px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid #e8ebef;display:flex;align-items:center;padding:0 24px;gap:14px}
.tb h1{font-size:19px;font-weight:600;margin:0;flex:1}.ref{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid #9fd8ee;border-radius:6px;background:#f2fbfe;color:#0899cf;font-size:13px;font-weight:500}
.av{width:32px;height:32px;border-radius:50%;background:#e8f2fd;color:#1d6fd6;display:grid;place-items:center;font-size:13px;font-weight:600}
.isi{position:absolute;left:256px;right:0;top:60px;bottom:0;padding:24px}.kartu{background:#fff;border-radius:10px;border:1px solid #e8ebef}
.btn{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:6px;background:#3b9fd8;color:#fff;font-size:13px;font-weight:500}
.kol{display:grid;grid-template-columns:36px 1.6fr .8fr .9fr .6fr 1.3fr .8fr;align-items:center;padding:0 12px;font-size:13px}
.kepala{background:#f6f9fc;height:36px;color:#5b6675;font-size:12px}.baris{height:62px;border-top:1px solid #e8ebef}
.cek{width:16px;height:16px;border:2px solid #b8c0ca;border-radius:4px}.nm{font-weight:500;font-size:14px}.slug{color:#0899cf}
.st{display:inline-block;padding:3px 10px;border-radius:12px;font-size:12px;font-weight:500}.st.pub{background:#e8f9ef;color:#15803d}
#menu-bt{position:absolute}
#nk-buku-tamu-frame{position:fixed;top:0;left:256px;width:calc(100vw - 256px);height:100vh;border:0;z-index:45;background:#fff}`;
const LP_BARIS = [["Undangan Rani & Dimas", "/rani-dimas", "rani"], ["Kelola Undangan", "/kelola", "kelola"], ["Undangan Sari & Bima", "/sari-bima", ""], ["Undangan Ayu & Fajar", "/ayu-fajar", ""],
  ["Landing Rina WO", "/rina-wo", ""]];
const sidebar = (aktif) => `<svg width="256" height="715" viewBox="0 0 256 715" font-family='${HURUF_ANIM}'>${scalevApp(0, 0, { active: aktif, h: 715, biz: "Rina WO" })}</svg>`;
// bt: alamat buku-tamu.html (menu Buku Tamu aktif, seperti buku-tamu-menu.js saat iframe terbuka).
export const scalev = (bt) => {
  const [x, y, w, h] = svMenuBox("Buku Tamu", { h: 715 });
  return `${KEPALA}<style>${SV_CSS}</style></head><body><div class="sb">${sidebar(bt ? "Buku Tamu" : "Landing Pages")}</div>
<div id="menu-bt" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>
<div class="tb"><h1>Landing Pages</h1><div class="ref">${ik(L.Link, 14, "#0899cf")}Referral Program</div>${ik(L.Eye, 20, "#5b6675")}${ik(L.Bell, 20, "#5b6675")}<div class="av">R</div>${ik(L.ChevronDown, 16, "#5b6675")}</div>
<div class="isi"><div style="display:flex;align-items:center;margin-bottom:18px"><span class="btn">+ Create Landing Page</span><span style="margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13px;color:#8d97a3">${ik(L.Search, 16, "#5b6675")}Cari landing page...</span></div>
<div class="kartu"><div style="padding:16px;font-size:14px;font-weight:600">All Landing Pages <span style="color:#5b6675;font-weight:400;margin-left:6px">${LP_BARIS.length}</span></div>
<div class="kol kepala"><span></span><span>Nama Landing Page</span><span>Folder</span><span>Slug</span><span>Mode</span><span>Domains</span><span>Status</span></div>
${LP_BARIS.map(([n, s, id]) => `<div class="kol baris"${id ? ` id="baris-${id}"` : ""}><span class="cek"></span><span class="nm">${n.replace("&", "&amp;")}</span><span style="color:#5b6675">${id === "kelola" ? "Marketing" : "Undangan"}</span><span class="slug">${s}</span><span>HTML</span><span style="color:#5b6675">tokomu.myscalev.com</span><span><span class="st pub">Published</span></span></div>`).join("")}
</div></div>${bt ? `<iframe id="nk-buku-tamu-frame" title="Buku Tamu" src="${bt}"></iframe>` : ""}</body></html>`;
};

// ---- Buku Tamu: tiga undangan Rina WO; Rani & Dimas sudah terbit dan disebar (ucapan dan RSVP contoh) ----
const jam = (h, m) => new Date(Date.UTC(2027, 1, h, 0, m - 7 * 60)).toISOString(); // tanggal Februari 2027, menit WIB
const UCAPAN = [
  ["Dewi Lestari", "Selamat menempuh hidup baru, Rani dan Dimas! Semoga sakinah, mawadah, warahmah.", jam(5, 19 * 60 + 12)],
  ["Om Hendra & Tante Lia", "Barakallahu lakuma. Doa terbaik untuk kalian berdua.", jam(6, 20 * 60 + 5)],
  ["Sari Wulandari", "Ikut bahagia, sampai jumpa di resepsi ya.", jam(8, 7 * 60 + 40)],
  ["Keluarga Besar Surya", "Selamat untuk kedua mempelai dan keluarga.", jam(10, 9 * 60 + 18)],
  ["Budi", "Selamat bro Dimas! Langgeng terus.", jam(11, 12 * 60 + 2)],
];
const RSVP = [["Dewi Lestari", "hadir", 2], ["Om Hendra & Tante Lia", "hadir", 2], ["Sari Wulandari", "hadir", 1], ["Keluarga Besar Surya", "hadir", 4], ["Budi", "ragu", 1], ["Andi Saputra", "tidak", 1]];
const DAFTAR = [
  { nama: "Undangan Rani & Dimas", weddingId: W, published: true, url: LINK, dashboard: DASH, total: UCAPAN.length, tampil: UCAPAN.length, hadirOrang: 9, tidak: 1, ragu: 1 },
  { nama: "Undangan Sari & Bima", weddingId: "4790", published: true, url: "https://tokomu.myscalev.com/sari-bima", dashboard: DASH, total: 24, tampil: 24, hadirOrang: 86, tidak: 5, ragu: 3 },
  { nama: "Undangan Ayu & Fajar", weddingId: "4912", published: true, url: "https://tokomu.myscalev.com/ayu-fajar", dashboard: DASH, total: 41, tampil: 40, hadirOrang: 132, tidak: 9, ragu: 6 },
];
const DETAIL = {
  comments: UCAPAN.map(([name, message, createdAt], i) => ({ id: "c" + i, name, message, createdAt, visible: true })).reverse(),
  rsvp: RSVP.map(([name, attendance, guestsCount], i) => ({ id: "r" + i, name, attendance, guestsCount, createdAt: UCAPAN[Math.min(i, 4)][2], visible: true, side: i % 2 ? "Dimas" : "Rani" })),
  invites: [],
};
// Staff (server/buku-tamu.mjs handleStaff): add menjawab kode polos sekali, remove menghapus; selalu daftar terbaru.
// ?tahap=ada: Dewi sudah terdaftar (sesudah acara). confirm() Cabut dijawab OK (kotak konfirmasi Chrome digambar video).
export const jawabBukuTamu = (tahap, dibuat) => `(window.confirm = () => true, window.__staff = ${tahap === "ada" ? JSON.stringify([{ id: "s1", name: STAFF, createdAt: dibuat }]) : "[]"}, (op, d) => {
  if (op === "status") return { ok: true, data: { email: ${JSON.stringify(EMAIL)} } };
  if (op === "list") return { ok: true, data: { undangan: ${JSON.stringify(DAFTAR)} } };
  if (op === "detail") return { ok: true, data: ${JSON.stringify(DETAIL)} };
  if (op === "staff") {
    let code = "";
    if (d.action === "add") { code = ${JSON.stringify(KODE)}; window.__staff.push({ id: "s1", name: d.name, createdAt: ${JSON.stringify(dibuat)} }); }
    if (d.action === "remove") window.__staff = window.__staff.filter((s) => s.id !== d.id);
    return { ok: true, data: { weddingId: d.weddingId, staff: window.__staff, ...(code && { code }) } };
  }
  return { ok: true, data: {} };
})`;
