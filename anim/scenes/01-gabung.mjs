// Mulai + Gabung dan pasang: peta perjalanan, checklist per bagian, istilah alamat, pasang ekstensi, masuk, bayar, kode
// uji, Scalev, Kreator Nikahin, update. Every scene is one 1440x900 desktop screen (lib v4). Chrome pages sit in a maximized Chrome window
// (page from y 85, viewport 1440 x 815); the Scalev editor and app are drawn at their measured 1440 layout from y 85.
// Real screens come from ui/: the Scalev Landing Pages list, editor Settings and Security tabs (ui/scalev), the Template
// and Konten panels (ui/editor-panels), Template > Marketing (ui/marketing), the invitation cover (ui/invitation), the
// Bagikan and Pesanan masuk dialogs (ui/bagikan, ui/pesanan). Drawn here, measured: pasang.html at 1440 x 815 in headless
// Chromium (14 Okt 2026), chrome://extensions at 1440 (labels in Bahasa Indonesia), the NikahKit account dialog from
// pin.html + pin.js (440 or 760 wide, centred, max-height 100vh - 32px) and src/pin-frame.js (36 px close button 12 px
// from the corner), the panel gate from nikahkit/src/ui/App.jsx, the update banner from nikahkit/src/ui/help.jsx. No
// extension version numbers: the banner and the ZIP names keep their place, the number is left out. Not measured
// (generic, grey bars instead of unverified labels): Scalev and Google login/consent windows, Windows Explorer, the
// Chrome download bubble, folder picker, extension menu and prompt box.
import { C, PHONE, rect, text, para, line, circle, group, clipped, shadow, icon, iconX, tw, wrap, clamp, textWidth, mid, grow, waCode, waInline } from "../lib.mjs";
import {
  CHROME_TOP, nkBtn, nkBtnBox, nkHead, nkRail, chrome, toggleCr, nkLogo, scalevEditor, scalevApp,
  svMenuAt, svMenuBox, favScalev, favChrome, ED, dim, crDownload, SV_KREATOR, svSimpan, nkToast, phoneDesk, nkInput, nkLabel
} from "../ui/kit.mjs";
import {
  securityPanel, settingsPanel, slugText, slugFocus, SLUG as SLUG_BOX, SLUG_LENS, DOMAIN_ACC, lpScreen, lpPage, lpRow, lpNameBox, LP_ALL, head, genericBody,
  CREATE, CREATE_ROW, createMenu, BIZ_BOX, BIZ_ROW, bizMenu, storeScrolled, payDialog, payTicked, ALLPAY_ROW, ALLPAY_TICK
} from "../ui/scalev.mjs";
import { templatePanel, cardAt, kList, panelBody, panelBg, seg, library, LOCKED, ACCOUNT } from "../ui/editor-panels.mjs";
import { brandClosed, brandOpen, mkCards, mkCard, dipakaiAt, BOX, MKY, cardXY, SEG, MARKETING_BOX } from "../ui/marketing.mjs";
import { pvCover, pvBlank, pvKenang, photo, PHOTO_DEFS } from "../ui/invitation.mjs";
import { shareTop, shareBtns, shareBox, NO_NOTE, urlBox as shareUrlBox, BAGIKAN_TOOL, accessHead, forCouple, pinBtn, pinBox, pinHint, ACC_Y, COUPLE_Y } from "../ui/bagikan.mjs";
import { gate, gLogo, gBtn, GBTN_W, kreatorHead, KR_CHIP_BOX } from "../ui/gate.mjs";
import { ordersDlg, linkOpen, salinBtn, SALIN_BOX, LIST_Y, LINK_Y, badgeAt } from "../ui/pesanan.mjs";
import { landingTop } from "./07-jualan.mjs";

const W = 1440, CT = CHROME_TOP, VIEW = 900 - CT; // Chrome content top 85, page viewport 1440 x 815
const ID = "365671", SLUG = "rani-dimas", PAGE = "Undangan Rani & Dimas", URL = "app.scalev.com/pages/" + ID;
const EMAIL = "rina.wo@gmail.com";
const BIZ = "Rina Wedding Organizer (@rinawo)";
const LIC_NONE = ["Belum berlangganan. Pilih paket untuk mulai."];
const LIC_YEAR = ["Paket Tahunan, aktif sampai 14 Oktober 2027."];
const LIC_ON = { license: LIC_YEAR, choose: "Perpanjang atau ganti paket", active: true };
const PASANG_SERIF = "Gelica, Georgia, serif"; // pasang.html title font (measured)
const BAR = "#e3e5e8";

// ---- Small shared pieces --------------------------------------------------------------------------------------------
const bars = (x, y, ws, gap = 26, fill = BAR) => ws.map((w, k) => rect(x, y + k * gap, w, 10, { r: 5, fill })).join("");
// Chrome: maximized window, its top strip alone (tab or address changes), the page viewport.
const win = (o) => PHOTO_DEFS + chrome(0, 0, W, 900, o);
const crTop = (o) => clipped(0, 0, W, CT, chrome(0, 0, W, CT + 10, o));
const vp = (svg) => clipped(0, CT, W, VIEW, svg);
const urlBox = (url) => [164, 54, tw(url, 14) + 4, 18]; // the address text in the omnibox
const TOOLBAR = [0, 41, W, 44];
const TAB_ED = { title: PAGE, active: true, fav: favScalev };
const TAB1 = [84, 6, 240, 35], TAB2 = [332, 6, 240, 35]; // Chrome tab shapes (first, second)
// Editor (measured 1440 layout) in the Chrome page area.
const LEFT = [0, CT + 44, 400, VIEW - 44]; // Scalev tab row + left area
const TOP = [0, 0, W, CT + 92]; // Chrome top + Scalev top bar and tab row
const TAB_NK_BOX = [228, CT + 56, 82, 20], TAB_NK = [ED.tab.NikahKit[0], CT + ED.tab.NikahKit[1]];
// Simpan + Simpan & Terbitkan together (editor at y 0).
const SAVE_PAIR = [ED.simpanBox[0], ED.simpanBox[1], ED.terbitkanBox[0] + ED.terbitkanBox[2] - ED.simpanBox[0], ED.simpanBox[3]];
const tabBox = (name, x, on, T = CT) => [x - 2, T + 57, tw(name, 12, on ? 700 : 500) + 4, 18];
const editor = (tab = "Code", rail) => scalevEditor(0, CT, { tab, rail }) + atY(CT, pvCover("Rani & Dimas"));
const DIM = dim(0, CT, W, VIEW); // the NikahKit dialog backdrop over the page viewport
const yesIc = (cx, cy) => circle(cx, cy, 7.5, { stroke: C.ok, sw: 1.7 }) + `<path d="M${cx - 3} ${cy} l2.2 2.2 l4 -4" fill="none" stroke="${C.ok}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
const noIc = (cx, cy) => circle(cx, cy, 7.5, { stroke: C.off, sw: 1.7 }) + `<path d="M${cx - 2.6} ${cy - 2.6} l5.2 5.2 M${cx + 2.6} ${cy - 2.6} l-5.2 5.2" fill="none" stroke="${C.off}" stroke-width="1.7" stroke-linecap="round"/>`;
const PIN_ICON = '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>';
const pinIc = (cx, cy, size, color) => `<g transform="translate(${cx - size / 2} ${cy - size / 2}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PIN_ICON}</g>`;
// Guide annotation card (guide colours, not part of any real screen).
const guideCard = (x, y, w, h, title) => rect(x + 3, y + 5, w, h, { r: 12, fill: "rgba(43,26,7,.12)" }) + rect(x, y, w, h, { r: 12, fill: C.tint, stroke: C.accent, sw: 2 }) +
  (title ? text(x + 28, y + 44, title, { size: 22, weight: 700, fill: C.accent }) : "");

// ---- NikahKit account dialog (pin.html framed by src/pin-frame.js) ---------------------------------------------------
// Opened from the gate or the account chip ("openLogin"): no ID, so no "ID" line and no PIN dashboard card. o.pin ("none" |
// "made"): opened from Bagikan > Kelola PIN dashboard ("openPin" with the ID): ID line and the PIN dashboard card (pin.js
// showState: Buat PIN, or the PIN with Salin PIN, the WhatsApp handover icon, Lihat PIN and Buat PIN baru).
// Returns { svg, h, at, X, Y, box } with the dialog at (X, Y), 440 wide. at.* = element rects [x, y, w, h].
function pinDlg(X, Y, o = {}) {
  const st = o.state ?? "in", at = {};
  let s = "", c = 64;
  const card = (top, h) => rect(X + 16.5, top + 0.5, 407, h - 1, { r: 8, fill: C.white, stroke: C.line });
  const btn = (x, y, label, variant, key) => { const w = tw(label, 14, 500) + 24; at[key] = [x, y, w, 36]; return [nkBtn(x, y, label, { variant, size: 14, w }), w]; };
  if (st === "checking") { s += text(X + 16, Y + c + 16, "Memeriksa login...", { size: 12, fill: C.faint }); c += 20 + 12; }
  // #out card (pin.html): h3 "Masuk ke NikahKit", #outhint (o.hint: the waiting text while Google's window is open; the
  // button then only carries aria-busy, so it stays at full strength), the Google button 12 below the hint.
  if (st === "out") {
    const top = Y + c, hint = o.hint ?? "Pakai akun Google yang dipakai saat berlangganan.";
    s += card(top, 128) + text(X + 33, top + 28, "Masuk ke NikahKit", { size: 12, weight: 700 }) + text(X + 33, top + 54, hint, { size: 12, fill: C.faint }) + gBtn(X + 33, top + 71);
    at.hint = [X + 33, top + 41, tw(hint, 12), 18]; at.google = [X + 33, top + 71, GBTN_W, 40]; c += 128 + 12;
  }
  if (st === "in") {
    at.email = [X + 16, Y + c, tw(o.email ?? EMAIL, 12, 700), 16];
    s += text(X + 16, Y + c + 12, o.email ?? EMAIL, { size: 12, weight: 700, fill: C.faint }) + text(X + 424, Y + c + 12, "Keluar", { size: 12, weight: 500, fill: C.strong, anchor: "end", underline: true });
    c += 28;
    const lic = o.license ?? LIC_NONE, top = Y + c;
    let L = top + 40 + 20 * lic.length, inner = text(X + 33, top + 28, "Paket", { size: 12, weight: 700 }) + para(X + 33, top + 55, lic, { size: 14, fill: C.text, lh: 20 });
    const choose = o.choose === undefined ? "Pilih paket" : o.choose;
    let bx = X + 33;
    if (choose || o.paid) {
      if (choose) { const [b, w] = btn(bx, L + 8, choose, "primary", "choose"); inner += b; bx += w + 8; }
      if (o.paid) inner += btn(bx, L + 8, "Cek pembayaran", "quiet", "paid")[0];
      L += 44;
    } else L += 8;
    if (!o.active) { inner += text(X + 33, L + 20, "Punya kode uji?", { size: 12, weight: 500, fill: C.strong, underline: true }); at.redeem = [X + 33, L + 8, tw("Punya kode uji?", 12, 500), 16]; L += 24; }
    at.licCard = [X + 16, top, 408, L + 17 - top];
    s += card(top, L + 17 - top) + inner;
    c = L + 17 - Y + 12;
    if (o.pin) {
      const pt = Y + c, made = o.pin === "made", ph = made ? 164 : 116;
      at.pinCard = [X + 16, pt, 408, ph];
      let p = text(X + 33, pt + 28, "PIN dashboard", { size: 12, weight: 700 }) +
        text(X + 33, pt + 52, made ? "PIN aktif (versi 1). Lupa? Lihat lagi kapan saja." : "Undangan ini belum punya PIN.", { size: 12, fill: C.faint });
      // .pin (measured in pin.html at the dialog's 440 px): the output (flex 1, 224 wide), then Salin PIN (36) and the
      // WhatsApp button (106, the official inline logo 86 x 20 inside), 4 px apart.
      if (made) {
        at.pinField = [X + 33, pt + 64, 224, 40]; at.copyPin = [X + 261, pt + 66, 36, 36]; at.handover = [X + 301, pt + 66, 106, 36];
        p += rect(...at.pinField, { r: 4, fill: C.mutedBg }) + text(X + 45, pt + 91, "482913", { size: 16, weight: 700, fill: C.strong, mono: true }).replace("<text", '<text letter-spacing="6"') +
          icon("copy", X + 279, pt + 84, 18, C.text) + waInline(X + 311, pt + 74);
        const [b, w] = btn(X + 33, pt + 112, "Lihat PIN", "primary", "reveal");
        p += b + btn(X + 33 + w + 8, pt + 112, "Buat PIN baru", "quiet", "regen")[0];
      } else p += btn(X + 33, pt + 64, "Buat PIN", "primary", "create")[0];
      s += card(pt, ph) + p;
      c += ph + 12;
    }
    const biz = o.biz ? [o.biz] : ["Belum terhubung."], bt = Y + c;
    const bL = bt + 40 + 20 * biz.length + 8;
    at.bizCard = [X + 16, bt, 408, bL + 36 + 17 - bt];
    s += card(bt, bL + 36 + 17 - bt) + text(X + 33, bt + 28, "Bisnis yang dihubungkan", { size: 12, weight: 700 }) + para(X + 33, bt + 55, biz, { size: 14, fill: C.text, lh: 20 }) +
      btn(X + 33, bL, o.biz ? "Hubungkan ulang" : "Hubungkan bisnis Scalev", "quiet", "connect")[0];
    c = bL + 36 + 17 - Y + 12;
  }
  const msg = o.msg === undefined ? (st === "in" ? ["Sudah masuk. Kembali ke editor Scalev."] : null) : o.msg;
  if (msg) { const h = 20 + msg.length * 18; at.msg = [X + 16, Y + c, 408, h]; s += rect(X + 16, Y + c, 408, h, { r: 4, fill: C.primarySoft }) + para(X + 28, Y + c + 23, msg, { size: 12, fill: C.strong, lh: 18 }); c += h + 16; }
  else c += 4;
  const h = c;
  at.close = [X + 392, Y + 12, 36, 36];
  const head = shadow(X, Y, 440, h, 8, 3) + rect(X, Y, 440, h, { r: 8, fill: C.white }) + nkLogo(X + 32, Y + 32, 32) + text(X + 58, Y + (o.pin ? 34 : 38), "NikahKit", { size: 16, weight: 700 }) +
    (o.pin ? text(X + 58, Y + 52, "ID " + ID, { size: 12, fill: C.faint }) : "") + iconX("x", X + 410, Y + 30, 18, C.text);
  return { svg: head + s, h, at, X, Y, box: [X, Y, 440, h] };
}
// The dialog centred in the page viewport (pin-frame: fixed, flex-centred).
const dlg = (o) => pinDlg(W / 2 - 220, CT + Math.round((VIEW - pinDlg(0, 0, o).h) / 2), o);
// pin.js: the #outhint text while Google's own window is open (Masuk dengan Google clicked).
const WAIT_HINT = "Pilih akun di jendela Google yang terbuka.";

// Wide dialog: "Pilih paket" comparison (pin.html #compare, body.wide = 760) at (X, Y), card height H (max 100vh - 32px).
const PLAN_ROWS = [
  [["Masa aktif"], ["30 hari"], ["1 tahun"], ["Selama layanan", "Nikahin berjalan"]],
  [["Jumlah undangan"], ["Tanpa batas"], ["Tanpa batas"], ["Tanpa batas"]],
  [["Editor NikahKit di Scalev"], 1, 1, 1],
  [[[{ t: "Buku Tamu Digital", w: 700, fill: C.strong }, ": RSVP, ucapan,"], "check-in QR, tanpa kuota"], 1, 1, 1],
  [["Kode staff penerima tamu, tanpa", "membagi PIN"], 0, 1, 1],
  [["Impor tamu dari CSV (kategori,", "jumlah, WhatsApp)"], 0, 1, 1],
  [["Undangan khusus: hanya lewat", "tautan pribadi tamu"], 0, 1, 1],
  [["PIN dashboard dan tautan tamu"], 1, 1, 1],
  [["Semua template saat ini"], 1, 1, 1],
  [[[{ t: "Custom", w: 700, fill: C.strong }, ": kesempatan request"], "desain"], ["1 kali"], ["15 kali"], ["50 kali"]],
  [["Saat masa aktif habis"], ["Tenggang 7 hari,", "undangan tetap", "tampil"], ["Tenggang 7 hari,", "undangan tetap", "tampil"], ["Tidak perlu", "perpanjang"]]
];
const PLANS = [["", "Bulanan", "Rp99.000", ["per 30 hari"], "ghost"], ["Paling hemat", "Tahunan", "Rp349.000", ["per tahun, setara", "Rp29.083/bulan"], "primary"], ["", "Sekali Bayar", "Rp799.000", ["sekali bayar, tanpa", "perpanjang"], "ghost"]];
function planDlg(X, Y, H) {
  const Wd = 760, tx = X + 16, tw0 = 728, fc = 247, pc = (tw0 - fc) / 3, col = (i) => tx + fc + i * pc;
  const t0 = Y + 112;
  const back = [X + Wd - 16 - (tw("Kembali", 14, 500) + 24), Y + 64, tw("Kembali", 14, 500) + 24, 36];
  let body = nkLogo(X + 32, Y + 32, 32) + text(X + 58, Y + 38, "NikahKit", { size: 16, weight: 700 }) +
    text(X + 16, Y + 86, "Pilih paket", { size: 12, weight: 700 }) + nkBtn(back[0], back[1], "Kembali", { variant: "quiet", size: 14, w: back[2] });
  const rowsH = PLAN_ROWS.map((r) => 24 + 20 * Math.max(...r.map((v) => (Array.isArray(v) ? v.length : 1))));
  const head = 170, tH = head + rowsH.reduce((a, b) => a + b, 0);
  body += rect(tx + 0.5, t0 + 0.5, tw0 - 1, tH - 1, { r: 8, fill: C.white, stroke: C.line }) + rect(col(1), t0 + 1, pc, tH - 2, { fill: C.page });
  const btns = [];
  PLANS.forEach(([tag, name, price, per, v], i) => {
    const x = col(i) + 12;
    if (tag) body += rect(x, t0 + 12, tw(tag, 10, 600) + 12, 18, { r: 4, fill: C.primarySoft }) + text(x + 6, t0 + 25, tag, { size: 10, weight: 600, fill: C.action });
    body += text(x, t0 + 49, name, { size: 14, weight: 700 }) + text(x, t0 + 75, price, { size: 16, weight: 700, fill: C.primary }) + para(x, t0 + 94, per, { size: 12, fill: C.faint, lh: 16 });
    btns.push([x, t0 + 122, pc - 24, 36]);
    body += nkBtn(x, t0 + 122, "Pilih", { variant: v, size: 14, w: pc - 24 });
  });
  const rowY = []; let y = t0 + head;
  PLAN_ROWS.forEach((r, i) => {
    rowY.push(y);
    body += line(tx + 1, y, tx + tw0 - 1, y);
    r[0].forEach((l, k) => (body += Array.isArray(l) ? text(tx + 12, y + 27 + 20 * k, l, { size: 14, fill: C.text }) : text(tx + 12, y + 27 + 20 * k, l, { size: 14, fill: C.text })));
    r.slice(1).forEach((v, j) => (body += v === 1 ? yesIc(col(j) + 21, y + 22) : v === 0 ? noIc(col(j) + 21, y + 22) : para(col(j) + 12, y + 27, v, { size: 14, weight: 500, fill: C.strong, lh: 20 })));
    y += rowsH[i];
  });
  body += para(tx, t0 + tH + 20, wrap("Request desain custom tambahan Rp50.000 per request. Belum termasuk biaya layanan Scalev. Perpanjang kapan saja, sisa masa aktif tetap dihitung.", tw0, 12), { size: 12, fill: C.faint, lh: 16 });
  const frame = shadow(X, Y, Wd, H, 8, 3) + rect(X, Y, Wd, H, { r: 8, fill: C.white }), close = iconX("x", X + Wd - 30, Y + 30, 18, C.text);
  const svg = frame + clipped(X, Y, Wd, H, body) + close;
  // The window scrolls when the table is taller than it (Custom sits low): frame and body as separate elements, the body
  // clipped to the window (clip on the element, so a scroll step moves only the content); end = scroll to the bottom.
  const clip = (id) => `<style>.e-${id}{clip-path:url(#cl-${id})}</style><defs><clipPath id="cl-${id}"><rect x="${X}" y="${Y}" width="${Wd}" height="${H}"/></clipPath></defs>`;
  const end = Math.max(0, 112 + tH + 40 - H);
  return { svg, frame: frame + close, body, clip, end, X, Y, H, box: [X, Y, Wd, H], col, pc, t0, tx, rowY, rowsH, btns, back };
}
const table = () => planDlg((W - 760) / 2, CT + 16, VIEW - 32);

// ---- NikahKit panel states inside the Scalev editor at (0, ey) ------------------------------------------------------
// AccessGate (ui/gate) for this page: signed out, no plan, business not connected.
const GATE_OUT = (ey) => gate({ state: "signedOut", slug: SLUG }, ey);
const GATE_NONE = (ey) => gate({ state: "unlicensed", slug: SLUG }, ey);
const GATE_BIZ = (ey) => gate({ state: "unassigned", slug: SLUG, chip: "Tahunan" }, ey);
// The editor's NikahKit tab with a gate, over a Code-tab editor (tab row + left area).
const gateEl = (g) => clipped(...LEFT, scalevEditor(0, CT, { tab: "NikahKit", rail: "" }) + g.svg);

// NikahKit panels with the editor at 0,0 (atY moves them into the Chrome page): the Template panel (ui/editor-panels,
// with the update banner above the switch when o.banner), the Marketing side of Template, the Konten list.
const atY = (y, svg) => group({ transform: `translate(0 ${y})` }, svg);
const panelShell = (title) => rect(72, 92, 327, 808, { fill: C.white }) + nkHead(0, 0, title, { account: ACCOUNT });
const tplPanel = (o = {}) => nkRail(0, 0, "Template") + panelShell("Template") +
  panelBody(o.banner ? atY(BANNER_H + (o.hint ? 36 : 0), templatePanel()) : templatePanel()) + (o.banner ? updateBanner(o) : "");
const TPL_CARD = [...cardAt(0, 371), 134, 167]; // first template card (Kenang Krisan)
// Template > Marketing (ui/marketing): Profil merek closed + the two page cards, or Profil merek open and filled.
const marketing = (o = {}) => panelShell("Template") + panelBody(panelBg(), seg("marketing"),
  o.open ? brandOpen({ name: "Rina WO", wa: "0812 3456 7890", ready: true }) : brandClosed(BOX) + mkCards(MKY));
// Konten panel: the group list (Acara & Tanggal not filled yet); KONTEN.at = each group bar's y.
const KONTEN = kList({ todo: ["Acara & Tanggal"] });
const kontenP = () => panelShell("Konten") + KONTEN.svg;
const KONTEN_TOP3 = [88, KONTEN.at.Sampul, 279, KONTEN.at["Acara & Tanggal"] + 50 - KONTEN.at.Sampul];
// Update banner (help.jsx UpdateBox, nk-note--warn at 88,169 279 wide). Version numbers are left out on purpose.
const BANNER_H = 112, BANNER = (ey) => [88, ey + 169, 279, 100];
function updateBanner(o = {}) {
  const x = 88, y = 169, h = 100 + (o.hint ? 36 : 0);
  const bar = (bx, by, w) => rect(bx, by - 9, w, 11, { r: 3, fill: "rgba(154,52,18,.22)" });
  const w1 = tw("NikahKit ", 12, 700);
  let s = rect(x, y, 279, h, { r: 4, fill: C.warnSoft }) + text(x + 12, y + 23, "NikahKit", { size: 12, weight: 700, fill: C.warnStrong }) + bar(x + 12 + w1, y + 23, 34) +
    text(x + 12 + w1 + 40, y + 23, "tersedia.", { size: 12, weight: 700, fill: C.warnStrong }) + text(x + 12 + w1 + 40 + tw("tersedia. ", 12, 700), y + 23, "Anda memakai", { size: 12, fill: C.warnStrong }) +
    bar(x + 12, y + 41, 34) + text(x + 48, y + 41, ".", { size: 12, fill: C.warnStrong });
  s += nkBtn(x + 12, y + 54, "Update", { icon: "download", w: 86 }) + nkBtn(x + 106, y + 54, "Cara update", { variant: "quiet", w: 91 });
  if (o.hint) s += para(x + 12, y + 110, ["Ekstrak ZIP, timpa isi folder NikahKit, lalu", "klik ↻ di chrome://extensions."], { size: 12, fill: C.faint, lh: 16 });
  return s;
}
// The panel after access is granted (rail + Template panel, optional banner), editor at y ey.
const nkOpen = (ey, o = {}) => atY(ey, rect(0, 92, 400, 808, { fill: C.white }) + tplPanel(o));
// Bagikan dialog (ui/bagikan) for guest "Andi"; Pesanan masuk dialog (ui/pesanan).
const shareDlg = shareTop(NO_NOTE, { name: "Andi", page: SLUG }) + shareBtns(NO_NOTE);

// ---- chrome://extensions (measured from chrome-extensions.png at 1440 wide) -------------------------------------------
const DEV_BTNS = ["Muat yang belum dibuka", "Kemas ekstensi", "Perbarui"];
const devBtnRects = (x, y) => { let bx = x + 24; return DEV_BTNS.map((l) => { const w = tw(l, 13, 500) + 34, r = [bx, y + 66, w, 36]; bx += w + 19; return r; }); };
function extPage(x, y, o = {}) {
  const w = 1440, dy = o.dev ? 0 : -57, SW_X = 692;
  let s = rect(x, y, w, 900, { fill: C.white }) + iconX("puzzle", x + 33, y + 28, 22, "#8e918f") + text(x + 67, y + 37, "Ekstensi", { size: 22, fill: C.crText }) +
    rect(x + (w - SW_X) / 2, y + 10, SW_X, 36, { r: 18, fill: C.crOmni }) + iconX("search", x + (w - SW_X) / 2 + 20, y + 28, 16, C.crIcon) + text(x + (w - SW_X) / 2 + 36, y + 33, "Telusuri ekstensi", { size: 13, fill: C.crSub }) +
    text(x + w - 54, y + 33, "Mode developer", { size: 13, fill: C.crText, anchor: "end" }) + toggleCr(x + w - 43, y + 19, !!o.dev);
  if (o.dev) devBtnRects(x, y).forEach(([bx, by, bw, bh], i) => (s += rect(bx + 0.5, by + 0.5, bw - 1, bh - 1, { r: 18, fill: C.white, stroke: "#a8b4c4" }) + text(bx + bw / 2, by + 23, DEV_BTNS[i], { size: 13, weight: 500, fill: C.crBlue, anchor: "middle" })));
  s += line(x, y + 113.5 + dy, x + w, y + 113.5 + dy, { stroke: "#e3e3e3" }) +
    `<path d="M${x} ${y + 122 + dy} h234 a20 20 0 0 1 0 40 h-234 z" fill="${C.crBlueSoft}"/>` + iconX("puzzle", x + 34, y + 142 + dy, 17, C.crBlue) + text(x + 64, y + 147 + dy, "Ekstensi saya", { size: 14, weight: 500, fill: C.crBlue }) +
    rect(x + 26, y + 176 + dy, 16, 11, { r: 2, stroke: C.crIcon, sw: 1.5 }) + text(x + 64, y + 187 + dy, "Pintasan keyboard", { size: 14, weight: 500, fill: C.crText }) +
    line(x, y + 210.5 + dy, x + 256, y + 210.5 + dy, { stroke: "#e3e3e3" });
  if (o.card) s += extCard(x, y);
  return s;
}
const EXT_CARD = [384, 203, 400, 208]; // relative to the page top
const pillCr = (x, y, l) => { const w = tw(l, 13, 500) + 34; return rect(x + 0.5, y + 0.5, w - 1, 35, { r: 18, fill: C.white, stroke: "#a8b4c4" }) + text(x + w / 2, y + 23, l, { size: 13, weight: 500, fill: C.crBlue, anchor: "middle" }); };
const extCard = (px, py) => { const x = px + 384, y = py + 203; return text(x, py + 182, "Semua Ekstensi", { size: 16, fill: C.crText }) + shadow(x, y, 400, 208, 8, 1) + rect(x + 0.5, y + 0.5, 399, 207, { r: 8, fill: C.white, stroke: "#e3e3e3" }) + nkLogo(x + 43, y + 40, 34) +
  text(x + 92, y + 31, "NikahKit", { size: 13, weight: 500, fill: C.crText }) +
  para(x + 92, y + 55, ["Buat undangan pernikahan digital di Scalev", "HTML Mode: pilih template, warna, font, musik,", "dan isi data."], { size: 13, fill: C.crSub, lh: 20 }) +
  text(x + 92, y + 119, "ID: ibljeopjjcapnmcclgcggefhgnolmmeb", { size: 13, fill: C.crSub }) +
  pillCr(x + 8, y + 166, "Detail") + pillCr(x + 8 + tw("Detail", 13, 500) + 34 + 8, y + 166, "Hapus") + iconX("rotate-cw", x + 325, y + 184, 16, C.crIcon) + toggleCr(x + 353, y + 175, true); };
const RELOAD = [384 + 325, CT + 203 + 184];

// ---- Desktop windows (generic: Windows Explorer) ----------------------------------------------------------------------
function explorer(x, y, w, h, o = {}) {
  let s = rect(x + 4, y + 10, w, h, { r: 10, fill: "rgba(0,0,0,.14)" }) + rect(x, y, w, h, { r: 8, fill: C.white, stroke: "#cfd3d8" }) +
    rect(x, y, w, 36, { r: 8, fill: "#f3f3f3" }) + rect(x, y + 28, w, 8, { fill: "#f3f3f3" }) + iconX("folder", x + 22, y + 18, 15, "#e5a531") +
    text(x + 38, y + 23, o.title, { size: 13, fill: "#1f1f1f" }) + line(x + w - 126, y + 18, x + w - 114, y + 18, { stroke: "#444" }) + rect(x + w - 76, y + 13, 10, 10, { stroke: "#444" }) + iconX("x", x + w - 24, y + 18, 13, "#444") +
    rect(x, y + 36, w, 44, { fill: "#f9f9f9" }) + iconX("arrow-left", x + 22, y + 58, 15, "#666") + iconX("arrow-right", x + 50, y + 58, 15, "#bbb") +
    rect(x + 72, y + 44, w - 92, 28, { r: 4, fill: C.white, stroke: "#dcdcdc" }) + text(x + 84, y + 63, o.path, { size: 13, fill: "#1f1f1f" }) + line(x, y + 80.5, x + w, y + 80.5, { stroke: "#e5e5e5" }) +
    rect(x, y + 81, 180, h - 82, { fill: "#fafafa" }) + line(x + 180.5, y + 81, x + 180.5, y + h, { stroke: "#e5e5e5" });
  ["Desktop", "Dokumen", "Unduhan"].forEach((n, i) => (s += (n === o.side ? rect(x + 8, y + 94 + i * 32, 164, 28, { r: 4, fill: "#e5eefb" }) : "") + iconX("folder", x + 26, y + 108 + i * 32, 15, n === o.side ? "#e5a531" : "#c49a3a") + text(x + 44, y + 113 + i * 32, n, { size: 13, fill: "#1f1f1f" })));
  return s;
}
const sideRow = (x, y, i) => [x + 8, y + 94 + i * 32, 164, 28]; // Explorer sidebar row (Desktop, Dokumen, Unduhan)
const SEL = (x, y) => [x - 22, y - 8, 108, 112]; // icon selection box
const selBox = (x, y) => rect(...SEL(x, y), { r: 4, fill: "#cce4f7", stroke: "#99c9ef" });
const zipIcon = (x, y, label, sel) => (sel ? selBox(x, y) : "") + rect(x, y, 64, 72, { r: 6, fill: "#e8eaed", stroke: "#c4c7c5" }) +
  [0, 1, 2, 3, 4].map((i) => rect(x + 26, y + i * 8, 12, 4, { fill: "#9aa0a6" })).join("") + rect(x + 24, y + 40, 16, 12, { r: 2, stroke: "#9aa0a6", sw: 1.5 }) + text(x + 32, y + 92, label, { size: 13, fill: "#1f1f1f", anchor: "middle" });
const folderIcon = (x, y, label, sel) => (sel ? selBox(x, y - 4) : "") + rect(x, y + 4, 64, 58, { r: 6, fill: "#e5a531" }) + rect(x, y, 28, 14, { r: 4, fill: "#e5a531" }) + rect(x, y + 16, 64, 46, { r: 6, fill: "#f2b84b" }) +
  text(x + 32, y + 82, label, { size: 13, fill: "#1f1f1f", anchor: "middle", weight: label === "NikahKit" ? 600 : undefined });
const fileIcon = (x, y, label, sel) => (sel ? selBox(x, y) : "") + `<path d="M${x + 12} ${y} h28 l14 14 v54 h-42 z" fill="#ffffff" stroke="#9aa0a6" stroke-width="1.5"/>` +
  `<path d="M${x + 40} ${y} v14 h14" fill="none" stroke="#9aa0a6" stroke-width="1.5"/>` + [24, 32, 40, 48].map((d) => rect(x + 20, y + d, 26, 2, { fill: "#c4c7c5" })).join("") + text(x + 32, y + 88, label, { size: 13, fill: "#1f1f1f", anchor: "middle" });
const NK_FILES = ["manifest.json", "nk-bg.js", "pin.html", "nk-bridge.js"];
const DOC_FOLDERS = ["Faktur", "NikahKit", "Foto klien"];

// ---- Scalev pages ---------------------------------------------------------------------------------------------------
// Landing Pages list and the editor Settings tab come from ui/scalev (editor or dashboard at 0,0).
const LP_NAME = (y) => { const b = lpNameBox(0); return [b[0], y + b[1], b[2], b[3]]; }; // first row's page name
// The dashboard's Home route in Chrome's page area (viewport VIEW high, greeting in the topbar).
const HOME = { active: "Home", h: VIEW };
const homeVp = () => atY(CT, scalevApp(0, 0, HOME) + head("Halo, Rina") + genericBody());
const SLUG_FIELD = (T) => [SLUG_BOX[0], T + SLUG_BOX[1], SLUG_BOX[2], SLUG_BOX[3]];
const settingsP = () => settingsPanel({}) + slugText(SLUG);
// Scalev PayLink invoice page (nikahin.myscalev.com/pay/…, labels as seen live), Tahunan Rp349.000, in the viewport.
const PAY = { x: W / 2 - 250, w: 500 }, PAY_BTN = [PAY.x + 24, CT + 500, PAY.w - 48, 48], PAY_CARD = [PAY.x, CT + 30, PAY.w, 560];
const payPage = () => {
  const L = PAY.x + 24, R = PAY.x + PAY.w - 24, f = { size: 14, fill: C.strong }, sm = { size: 12, fill: C.faint }, rule = (y) => line(PAY.x, y + 0.5, PAY.x + PAY.w, y + 0.5, { stroke: "#eef0f3" });
  const opt = (x, y, w, label) => rect(x + 0.5, y + 0.5, w - 1, 35, { r: 6, fill: C.white, stroke: "#dcdfe4" }) + text(x + 14, y + 23, label, { size: 14, weight: 500, fill: C.strong });
  const half = (PAY.w - 48 - 10) / 2, cx = PAY.x + PAY.w / 2;
  return rect(0, CT, W, VIEW, { fill: "#f5f6f8" }) + rect(PAY.x, CT + 30, PAY.w, 560, { r: 10, fill: C.white, stroke: "#e6e8ec" }) +
    text(cx, CT + 66, "Nikahin", { size: 18, weight: 700, fill: C.strong, anchor: "middle" }) + rule(CT + 86) +
    text(L, CT + 112, "RINGKASAN PESANAN", { ...sm, weight: 700 }) + text(R, CT + 112, "Invoice #261014KXRWQPT", { ...sm, anchor: "end" }) +
    text(L, CT + 138, "NikahKit Membership - Tahunan", f) + text(R, CT + 138, "Rp349.000", { ...f, anchor: "end" }) + text(L, CT + 156, "1 x Rp349.000", sm) +
    text(L, CT + 184, "Total Tagihan", { ...f, weight: 700 }) + text(R, CT + 184, "Rp349.000", { size: 16, weight: 700, fill: C.strong, anchor: "end" }) + rule(CT + 200) +
    text(L, CT + 224, "BAYAR SEBELUM 17 OKT 2026, 09.30", { size: 12, weight: 700, fill: C.strong }) + text(R, CT + 224, "Sisa waktu 71:58:43", { ...sm, anchor: "end" }) +
    text(L, CT + 254, "PILIH METODE PEMBAYARAN", { ...sm, weight: 700 }) + opt(L, CT + 266, PAY.w - 48, "QRIS") +
    text(L, CT + 326, "Virtual Account", { ...sm, weight: 700 }) + opt(L, CT + 338, half, "BCA") + opt(L + half + 10, CT + 338, half, "BNI") +
    opt(L, CT + 382, half, "BRI") + opt(L + half + 10, CT + 382, half, "Bank Mandiri") + opt(L, CT + 426, half, "Bank Permata") +
    rect(...PAY_BTN, { r: 6, fill: C.primary }) + text(cx, CT + 529, "Bayar ke Nikahin", { size: 15, weight: 700, fill: C.white, anchor: "middle" }) +
    text(cx, CT + 572, "Pembayaran diproses dengan aman dan terenkripsi", { ...sm, anchor: "middle" });
};
const TABS_PAY = [{ ...TAB_ED, active: false }, { title: "nikahin.myscalev.com", active: true, fav: favScalev }];
// The pay tab: its own Chrome top + the invoice page.
const payTab = () => crTop({ tabs: TABS_PAY, url: "nikahin.myscalev.com/pay/…" }) + payPage();
// A popup window (OAuth): Chrome popup frame with its address, generic content.
const popup = (x, y, w, h, url) => shadow(x, y, w, h, 10, 4) + rect(x, y, w, h, { r: 10, fill: C.white, stroke: "#d0d4d9" }) + rect(x, y, w, 40, { r: 10, fill: C.crFrame }) + rect(x, y + 30, w, 10, { fill: C.crFrame }) +
  rect(x + 10, y + 7, w - 20, 26, { r: 13, fill: C.white }) + icon("lock", x + 26, y + 20, 12, C.crIcon) + text(x + 40, y + 25, url, { size: 12, fill: C.crText });
// Separate Scalev window (OAuth): login, then consent with the business chosen. Not measured: grey bars.
const SW = { x: 960, y: 130, w: 460, h: 560 };
const SW_BTN = [SW.x + 40, SW.y + SW.h - 120, SW.w - 80, 48];
const scalevWin = (consent) => {
  const { x, y, w, h } = SW;
  let s = popup(x, y, w, h, "app.scalev.com/oauth/authorize") +
    circle(x + w / 2 - 4, y + 96, 22, { fill: "#3b7dd8" }) + circle(x + w / 2 - 10, y + 90, 5, { fill: C.white }) + circle(x + w / 2 + 2, y + 102, 5, { fill: C.white }) +
    rect(x + 90, y + 142, 280, 14, { r: 7, fill: BAR }) + rect(x + 130, y + 168, 200, 10, { r: 5, fill: "#eceef1" });
  if (!consent) return s + [0, 1].map((k) => rect(x + 40, y + 222 + k * 92, 120, 10, { r: 5, fill: BAR }) + rect(x + 40.5, y + 240.5 + k * 92, w - 81, 43, { r: 6, fill: C.white, stroke: "#d5dae1" })).join("") +
    rect(...SW_BTN, { r: 6, fill: C.primary });
  return s + rect(x + 40, y + 212, w - 80, 64, { r: 8, fill: C.white, stroke: C.primary, sw: 2 }) + circle(x + 72, y + 244, 14, { fill: C.primary }) + text(x + 72, y + 249, "R", { size: 12, weight: 700, fill: C.white, anchor: "middle" }) +
    text(x + 96, y + 249, "Rina Wedding Organizer", { size: 14, weight: 500, fill: C.strong }) + bars(x + 40, y + 302, [320, 260, 300]) + rect(...SW_BTN, { r: 6, fill: C.primary });
};
const SW_BIZ = [SW.x + 40, SW.y + 212, SW.w - 80, 64];

// ---- Small screens used by the overview scenes ------------------------------------------------------------------------
// pin.html PIN card with a PIN shown (openPin with an ID): PIN, copy, handover, Lihat PIN / Buat PIN baru, message.
function pinCard(x, y) {
  return rect(x + 0.5, y + 0.5, 407, 213, { r: 8, fill: C.white, stroke: C.line }) + text(x + 17, y + 28, "PIN dashboard", { size: 12, weight: 700 }) +
    text(x + 17, y + 52, "PIN aktif (versi 1). Lupa? Lihat lagi kapan saja.", { size: 12, fill: C.faint }) +
    rect(x + 17, y + 64, 224, 40, { r: 4, fill: C.mutedBg }) + text(x + 29, y + 91, "482190", { size: 16, weight: 700, fill: C.strong, mono: true }).replace("<text", '<text letter-spacing="6"') +
    icon("copy", x + 263, y + 84, 18, C.text) + waInline(x + 295, y + 74) +
    nkBtn(x + 17, y + 116, "Lihat PIN", { size: 14, w: tw("Lihat PIN", 14, 500) + 24 }) + nkBtn(x + 17 + tw("Lihat PIN", 14, 500) + 32, y + 116, "Buat PIN baru", { variant: "quiet", size: 14, w: tw("Buat PIN baru", 14, 500) + 24 }) +
    rect(x + 17, y + 166, 374, 32, { r: 4, fill: C.primarySoft }) + text(x + 29, y + 187, "WhatsApp dibuka. Pilih chat pengantin, lalu kirim.", { size: 12, fill: C.strong });
}
const PIN_MSG_IC = [285, 66, 106, 36], PIN_FIELD = [17, 64, 224, 40], PIN_COPIED = [17, 166, 374, 32];
// Bisnis yang dihubungkan card (linked) over the Landing Pages row of the undangan.
function lpRowCard(x, y) {
  return rect(x, y + 10, 408, 121, { r: 8, fill: C.white, stroke: C.line }) + text(x + 16, y + 38, "Bisnis yang dihubungkan", { size: 12, weight: 700 }) +
    text(x + 16, y + 65, BIZ, { size: 14, fill: C.text }) + nkBtn(x + 16, y + 81, "Hubungkan ulang", { variant: "quiet", size: 14, w: tw("Hubungkan ulang", 14, 500) + 24 }) +
    rect(x, y + 160, 408, 120, { r: 6, fill: C.white, stroke: "#e6e8ec" }) + rect(x, y + 160, 408, 34, { r: 6, fill: "#f5f6f8" }) + text(x + 14, y + 182, "Nama Landing Page", { size: 12, fill: "#5b6675" }) + text(x + 294, y + 182, "Mode", { size: 12, fill: "#5b6675" }) +
    text(x + 14, y + 228, PAGE, { size: 14, weight: 500, fill: C.primary }) + rect(x + 294, y + 210, 83, 28, { r: 4, fill: "#e6f4fb" }) + text(x + 335, y + 228, "HTML Mode", { size: 12, weight: 600, fill: "#1f86c2", anchor: "middle" });
}
// Couple dashboard, Hari-H tab (dash-hari-h-hp.png), 390x844 at (x, y).
function scanScreen(x, y) {
  const G = "#57a96b";
  return rect(x, y, 390, 844, { fill: "#f3f0eb" }) + rect(x, y, 390, 64, { fill: C.white }) + text(x + 16, y + 29, "Scan tamu", { size: 16, fill: "#0a0a0a" }) + text(x + 16, y + 48, "/" + SLUG, { size: 12, fill: "#666" }) +
    rect(x + 16, y + 80, 358, 40, { r: 20, fill: G }) + text(x + 195, y + 106, "Buka kamera", { size: 15, weight: 700, fill: C.white, anchor: "middle" }) +
    text(x + 20, y + 146, "Atau tempel link tamu", { size: 13, fill: "#555" }) + rect(x + 16, y + 155, 358, 52, { r: 26, fill: C.white }) +
    text(x + 36, y + 187, "https://…?to=Nama&u=KODE", { size: 16, fill: "#8a8a8a" }) + circle(x + 348, y + 181, 20, { fill: G }) + icon("send", x + 348, y + 181, 16, C.white) +
    rect(x, y + 773, 390, 71, { fill: C.white }) + line(x, y + 773.5, x + 390, y + 773.5, { stroke: "#e5e5e5" }) +
    [["Beranda", 36], ["Kirim", 102], ["Tamu", 166], ["Ucapan", 231], ["Hari-H", 296]].map(([l, cx]) => (l === "Hari-H" ? rect(x + 264, y + 784, 64, 32, { r: 16, fill: "#d9fdd3" }) : "") +
      circle(x + cx, y + 800, 8, { stroke: "#0a0a0a", sw: 1.6 }) + text(x + cx, y + 833, l, { size: 12, fill: "#0a0a0a", anchor: "middle" })).join("");
}

// ---- Checklist (journey) screens: one desktop screen, the checklist left, the real screen of the current row right --
// The row being explained and the preview pane are the focus (the other rows stay skeleton, ticks stay green). The
// preview shows the real UI at 1:1; mark and lens point at the element the row is about.
// pv(svg, sx, sy, mark, o): svg in its own coordinates, its point (sx, sy) lands on the pane's inner top-left.
const PANE = { x: 600, y: 40, w: 800, h: 820, pad: 16 };
const pv = (svg, sx, sy, mark, o = {}) => ({ svg, sx, sy, mark, r: o.r ?? 4, more: o.more ?? [], lens: o.lens ?? grow(mark, 24), lensAt: o.lensAt, zoom: o.zoom ?? 2 });
function checklist(title, heading, sub, rows) {
  const x = 40, w = 520, y0 = 150, n = rows.length, RH = Math.min(96, Math.floor((860 - y0) / n)), bh = RH - 12;
  const base = [PHOTO_DEFS, rect(0, 0, W, 900, { fill: "#f7f3ef" }), text(x, 78, heading, { size: 34, weight: 700, fill: C.cocoa }), text(x, 114, sub, { size: 18, fill: "#6f675f" }),
    rect(PANE.x + 3, PANE.y + 6, PANE.w, PANE.h, { r: 12, fill: "rgba(43,26,7,.08)" }), rect(PANE.x, PANE.y, PANE.w, PANE.h, { r: 12, fill: C.svPreview, stroke: "#e6dcd3" })];
  const els = {}, steps = [];
  const ox = PANE.x + PANE.pad, oy = PANE.y + PANE.pad;
  rows.forEach(([label, caption, p], i) => {
    const y = y0 + i * RH, cy = y + bh / 2, lines = wrap(label, w - 84, 20, 500);
    base.push(rect(x, y, w, bh, { r: 10, fill: C.white, stroke: "#e6dcd3" }) + rect(x + 16, cy - 13, 26, 26, { r: 6, fill: C.white, stroke: "#b9aa9c", sw: 1.5 }) +
      para(x + 60, cy + 7 - (lines.length - 1) * 13, lines, { size: 20, weight: 500, fill: C.cocoa, lh: 26 }));
    els["k" + i] = { svg: rect(x + 16, cy - 13, 26, 26, { r: 6, fill: C.ok }) + `<path d="M${x + 22} ${cy} l5 5 l9 -10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, enter: "pop", origin: [x + 29, cy] };
    const dx = ox - p.sx, dy = oy - p.sy, sh = (b) => [b[0] + dx, b[1] + dy, b[2], b[3]];
    const marks = [{ box: sh(p.mark), r: p.r }, ...p.more.map(([b, r]) => ({ box: sh(b), r: r ?? 4 }))];
    els["p" + i] = { svg: clipped(PANE.x + 1, PANE.y + 1, PANE.w - 2, PANE.h - 2, group({ transform: `translate(${dx} ${dy})` }, p.svg)), enter: "fade" };
    steps.push({ caption, dur: 3.4, focus: [[x - 4, y - 4, w + 8, bh + 8], [PANE.x, PANE.y, PANE.w, PANE.h]], show: ["k" + i, "p" + i], hide: i ? ["p" + (i - 1)] : [],
      mark: marks, lens: { src: sh(p.lens), zoom: p.zoom, at: p.lensAt ?? lensSpot(p.lens, marks.map((m) => m.box), p.zoom) } });
  });
  return { title, base, els, steps };
}
// Lens inside the pane, clear of the marks: centred in the larger band above or below them, else beside them
// (stage coordinates, scale 2/3).
function lensSpot(src, boxes, zoom) {
  const S = 2 / 3, lw = src[2] * zoom * S, lh = src[3] * zoom * S, g = 6;
  const m = [Math.min(...boxes.map((b) => b[0])) - g, Math.min(...boxes.map((b) => b[1])) - g, Math.max(...boxes.map((b) => b[0] + b[2])) + g, Math.max(...boxes.map((b) => b[1] + b[3])) + g].map((v) => v * S);
  const P = [PANE.x * S + 8, PANE.y * S + 8, (PANE.x + PANE.w) * S - 8, (PANE.y + PANE.h) * S - 8];
  const cx = Math.min(P[2] - lw, Math.max(P[0], (P[0] + P[2]) / 2 - lw / 2)), cy = Math.min(P[3] - lh, Math.max(P[1], (m[1] + m[3]) / 2 - lh / 2));
  const cands = [[cx, m[3] + 16], [cx, m[1] - 16 - lh], [m[2] + 24, cy], [m[0] - 24 - lw, cy]];
  const ok = (p) => p[0] >= 12 && p[1] >= 12 && p[0] + lw <= 948 && p[1] + lh <= 588 && !(p[0] < m[2] && m[0] < p[0] + lw && p[1] < m[3] && m[1] < p[1] + lh);
  const p = cands.find(ok) ?? cands[0];
  return [+p[0].toFixed(1), +p[1].toFixed(1)];
}
// Preview sources (drawn at 0,0 in their own coordinates).
const edLeft = (inner, o = {}) => clipped(0, o.top ?? 92, 400, 900 - (o.top ?? 92), scalevEditor(0, 0, { tab: o.tab ?? "NikahKit", rail: o.rail ?? "Template" }) + inner);
// Landing Klasik's Pesan undangan button (lpBtn at LPY.cta in 07-jualan, 178.8 x 52).
const LAND_CTA = [20, 253.9, 178.8, 52];
const PV = {
  dialog: (o, key, lens) => { const d = pinDlg(0, 0, o); return pv(d.svg, -164, -40, d.at[key], { r: key === "bizCard" || key === "licCard" ? 8 : 4, lens: lens?.(d) }); },
  ext: () => pv(extPage(0, 0, { dev: true, card: true }), 360, 120, EXT_CARD, { r: 8, lens: [376, 195, 416, 158] }),
  files: () => pv(explorer(10, 40, 600, 460, { title: "NikahKit", path: "Unduhan › nikahkit-… › NikahKit", side: "Unduhan" }) + NK_FILES.map((f, i) => fileIcon(214 + i * 96, 150, f, i === 0)).join(""),
    -74, -60, SEL(214, 150), { lens: [184, 130, 400, 128] }),
  plans: () => { const t = planDlg(0, 0, 788); return pv(t.svg, 4, 0, [t.col(1), t.t0, t.pc, 170], { r: 4, lens: [t.col(0), t.t0, 3 * t.pc, 168] }); },
  gate: (g, key) => pv(edLeft(g.svg, { tab: "NikahKit", rail: "", top: 44 }), -184, 44, g.at[key], { lens: [0, 44, 400, g.area[1] + g.area[3] - 44] }),
  template: () => pv(edLeft(tplPanel()), -184, 92, TPL_CARD, { lens: [80, 363, 150, 241] })
};

// ---- Google account chooser (generic): a popup at the right, Rina WO's account first ---------------------------------
// googleCard: its content at (GX, GY), GW wide; the account row at [GX + 32, GY + 204, GW - 64, 66].
const googleCard = (GX, GY, GW) => gLogo(GX + 32, GY + 70, 24) + text(GX + 32, GY + 140, "Pilih akun", { size: 26, fill: "#1f1f1f" }) +
  line(GX + 32, GY + 200.5, GX + GW - 32, GY + 200.5, { stroke: "#e3e3e3" }) + circle(GX + 52, GY + 236, 16, { fill: "#7cacf8" }) + text(GX + 52, GY + 241, "R", { size: 14, weight: 600, fill: C.white, anchor: "middle" }) +
  text(GX + 80, GY + 231, "Rina WO", { size: 14, weight: 500, fill: "#1f1f1f" }) + text(GX + 80, GY + 250, EMAIL, { size: 12, fill: C.crSub }) + line(GX + 32, GY + 272.5, GX + GW - 32, GY + 272.5, { stroke: "#e3e3e3" }) +
  circle(GX + 52, GY + 304, 14, { stroke: C.crSub }) + text(GX + 80, GY + 309, "Gunakan akun lain", { size: 14, weight: 500, fill: "#1f1f1f" }) + line(GX + 32, GY + 336.5, GX + GW - 32, GY + 336.5, { stroke: "#e3e3e3" });
const GG = { x: 960, y: 130, w: 440, h: 560 }, GOOGLE_ACCT = [GG.x + 32, GG.y + 204, GG.w - 64, 66];
const googleWin = popup(GG.x, GG.y, GG.w, GG.h, "accounts.google.com") + googleCard(GG.x, GG.y, GG.w);

// ---- Kreator Nikahin (docs/Panduan Kreator.md; screens observed 15 Okt 2026) -----------------------------------------
// Measured from docs/gambar/kreator: the Terms dialog (ketentuan.jpg, 468 x 741, centred), Tawaran Bergabung ke Bisnis
// (tawaran-bergabung.jpg, 488 x 620, centred), the Buku Tamu row (buku-tamu-kreator.jpg, laid out like the member's Buku
// Tamu). From ui/scalev (new dashboard, 8 Nov 2026): Choose Business, the + Create Landing Page menu, the Landing Pages
// list with the Nikahin business's page tags; the Kreator sidebar is ui/kit SV_KREATOR.
// Generic, with the labels as observed: the invitation email and the Scalev login page. Generic without labels (they were
// not recorded): the WhatsApp number check after Bergabung ke Bisnis. The owner's name on the offer card stays a bar.
const KR = { biz: "Nikahin", ...SV_KREATOR };
const krApp = (active) => scalevApp(0, 0, { active, ...KR });
const krRow = (name) => ({ box: svMenuBox(name, KR), r: 6 }); // a Kreator sidebar row (mark)
// The Kreator's own page in the Nikahin business list: saved, not published, with the tags the Nikahin business adds.
const KR_LP = { rows: [{ name: PAGE, slug: "/" + SLUG, pub: false }], tags: [["Peran: Kreator"], ["Pembuat:", EMAIL]] };
const svLogo = (cx, cy, r) => circle(cx, cy, r, { fill: "#3b7dd8" }) + circle(cx - r * 0.3, cy - r * 0.25, r * 0.25, { fill: C.white }) + circle(cx + r * 0.3, cy + r * 0.25, r * 0.25, { fill: C.white });
// Invitation email (Gmail in Chrome, generic layout; subject and body as received).
const MAIL_TAB = { title: "Gmail", active: true }, SV_TAB = { title: "Scalev", active: true, fav: favScalev };
const MAIL_SUBJ = [270, CT + 41, tw("You are invited to join Scalev", 22) + 4, 30], MAIL_BTN = [620, CT + 400, 200, 46];
const mailPage = () => rect(0, CT, W, VIEW, { fill: "#f6f8fc" }) + rect(16, CT + 16, 200, 52, { r: 16, fill: "#c2e7ff" }) + bars(40, CT + 37, [120]) + bars(36, CT + 100, [150, 120, 140, 110, 130]) +
  rect(240, CT + 8, W - 256, VIEW - 16, { r: 16, fill: C.white }) + text(272, CT + 64, "You are invited to join Scalev", { size: 22, fill: "#1f1f1f" }) +
  circle(292, CT + 112, 20, { fill: "#3b7dd8" }) + text(292, CT + 118, "S", { size: 16, weight: 700, fill: C.white, anchor: "middle" }) +
  text(324, CT + 108, "Scalev", { size: 14, weight: 700, fill: "#1f1f1f" }) + rect(382, CT + 99, 160, 10, { r: 5, fill: BAR }) + rect(324, CT + 118, 90, 9, { r: 4.5, fill: BAR }) +
  rect(420.5, CT + 160.5, 599, 560, { r: 8, fill: C.white, stroke: "#e3e5e8" }) + svLogo(720, CT + 214, 22) +
  text(720, CT + 290, "Selamat datang di Scalev", { size: 22, weight: 700, fill: "#1f2d3d", anchor: "middle" }) +
  para(720, CT + 330, wrap("Anda diundang oleh Nikahin untuk bergabung dengan Scalev, platform yang dirancang untuk membantu Anda mengelola bisnis Anda dengan lebih efisien.", 520, 15), { size: 15, fill: "#3b4350", anchor: "middle", lh: 22 }) +
  rect(...MAIL_BTN, { r: 6, fill: "#3b8fd0" }) + text(720, CT + 429, "Terima Undangan", { size: 15, weight: 600, fill: C.white, anchor: "middle" }) +
  text(720, CT + 488, "Atau dengan cara klik tautan di bawah ini", { size: 14, fill: "#3b4350", anchor: "middle" }) + rect(520, CT + 504, 400, 10, { r: 5, fill: "#cfe3f7" }) +
  para(720, CT + 556, wrap("Abaikan email ini jika Anda tidak merasa diundang oleh Nikahin untuk bergabung dengan Scalev.", 520, 13), { size: 13, fill: "#6b7480", anchor: "middle", lh: 19 });
// Scalev login page (generic layout, labels as observed): Login, Email, Password, Continue, or, Login dengan Google.
const LG = { x: 520, w: 400 }, LG_GOOGLE = [LG.x, CT + 480, LG.w, 44];
const loginPage = () => {
  const { x, w } = LG, gx = 720 - Math.round((30 + tw("Login dengan Google", 14, 500)) / 2), field = (y) => rect(x + 1, y + 1, w - 2, 42, { r: 4, fill: C.white, stroke: "#d5dae1", sw: 2 });
  return rect(0, CT, W, VIEW, { fill: "#f8f9fb" }) + rect(x - 39.5, CT + 70.5, w + 79, 499, { r: 12, fill: C.white, stroke: "#e5e8ec" }) + svLogo(720, CT + 116, 18) +
    text(x, CT + 180, "Login", { size: 24, weight: 700, fill: "#1f2d3d" }) + text(x, CT + 222, "Email", { size: 13, weight: 500, fill: "#5b6675" }) + field(CT + 232) +
    text(x, CT + 300, "Password", { size: 13, weight: 500, fill: "#5b6675" }) + field(CT + 310) +
    rect(x, CT + 376, w, 44, { r: 4, fill: "#3b8fd0" }) + text(720, CT + 403, "Continue", { size: 14, weight: 600, fill: C.white, anchor: "middle" }) +
    line(x, CT + 452.5, 704, CT + 452.5, { stroke: "#e5e8ec" }) + line(736, CT + 452.5, x + w, CT + 452.5, { stroke: "#e5e8ec" }) + text(720, CT + 457, "or", { size: 13, fill: "#6b7480", anchor: "middle" }) +
    rect(x + 0.5, CT + 480.5, w - 1, 43, { r: 4, fill: C.white, stroke: "#d5dae1" }) + gLogo(gx, CT + 492, 20) + text(gx + 30, CT + 507, "Login dengan Google", { size: 14, weight: 500, fill: "#1f2d3d" });
};
// Terms dialog for new Scalev accounts (ketentuan.jpg): line baselines relative to the dialog top, bullet on a group's first line.
const TD = { x: 486, y: CT + 37, w: 468, h: 741 }, TD_BOX = [TD.x, TD.y, TD.w, TD.h];
const TD_CHECK = [TD.x + 12, TD.y + 626, 436, 26], TD_CLOSE = [TD.x + 264, TD.y + 682, 78, 42], TD_ACCEPT = [TD.x + 364, TD.y + 682, 80, 42];
const TD_LINES = [
  [120, "Ketentuan Web Analytics menjelaskan pengukuran kunjungan", 1], [139, "dan konversi pesanan serta tanggung jawab Scalev dan"], [158, "pemilik toko."],
  [178, "Persetujuan menggunakan Scalev tidak menggantikan izin", 1], [197, "pengunjung untuk analitik dan iklan jika izin tersebut"], [216, "diperlukan."],
  [237, "Ketentuan penggunaan penyedia layanan, pelindungan data,", 1], [256, "dan penghapusan data diperjelas."],
  [276, "Pemberitahuan perubahan layanan, banding atas pembatasan", 1], [295, "akun, dan tanggung jawab masing-masing pihak diperjelas"], [315, "tanpa mengurangi hak yang dijamin hukum."],
  [404, "Dijelaskan data yang digunakan, tujuan penggunaannya, pihak", 1], [423, "yang menerima data, dan masa penyimpanannya."],
  [443, "Web Analytics dapat menghubungkan kunjungan dengan", 1], [462, "pembuatan dan pembayaran pesanan untuk mengukur"], [482, "konversi."],
  [502, "Pilihan analitik dan iklan dijelaskan secara terpisah.", 1], [521, "Pengunjung dapat mengubah pilihan privasinya tanpa"], [541, "menghalangi belanja atau pembayaran."],
  [561, "Akses asisten AI, penggunaan penyedia layanan, pelindungan", 1], [580, "data, dan cara meminta akses atau penghapusan data"], [600, "diperjelas."]
];
const termsDlg = () => {
  const { x, y, w, h } = TD, doc = (by) => text(x + 16, y + by, "Click here to see the document", { size: 12, fill: "#3b8fd0" });
  return shadow(x, y, w, h, 8, 3) + rect(x, y, w, h, { r: 8, fill: C.white }) + text(x + 16, y + 32, "Changes to Our Terms and Privacy Policy", { size: 16, weight: 600, fill: "#374151" }) +
    text(x + 16, y + 79, "Terms and Conditions", { size: 16, weight: 700, fill: "#111827" }) + doc(97) + text(x + 16, y + 363, "Privacy Policy", { size: 16, weight: 700, fill: "#111827" }) + doc(381) +
    TD_LINES.map(([by, s, dot]) => (dot ? circle(x + 40, y + by - 4, 2.2, { fill: "#111827" }) : "") + text(x + 48, y + by, s, { size: 14, fill: "#111827" })).join("") +
    rect(x + 18, y + 633, 13, 13, { r: 3, fill: C.white, stroke: "#4b5563", sw: 2 }) + text(x + 40, y + 645, "I accept all of the changes above and continue to use Scalev.", { size: 14, fill: "#111827" }) +
    rect(TD_CLOSE[0] + 1, TD_CLOSE[1] + 1, 76, 40, { r: 4, fill: C.white, stroke: "#d1d5db", sw: 2 }) + text(TD_CLOSE[0] + 39, TD_CLOSE[1] + 26, "Close", { size: 14, weight: 500, fill: "#374151", anchor: "middle" }) +
    rect(...TD_ACCEPT, { r: 4, fill: "#f3f4f6" }) + text(TD_ACCEPT[0] + 40, TD_ACCEPT[1] + 26, "Accept", { size: 14, weight: 500, fill: "#9ca3af", anchor: "middle" });
};
// Ticked: the box checked and Accept enabled (its enabled colour is inferred: Scalev's primary blue).
const termsOn = rect(TD.x + 17, TD.y + 632, 15, 15, { r: 3, fill: "#3b8fd0" }) + iconX("check", TD.x + 24.5, TD.y + 639.5, 11, C.white, 3) +
  rect(...TD_ACCEPT, { r: 4, fill: "#3b8fd0" }) + text(TD_ACCEPT[0] + 40, TD_ACCEPT[1] + 26, "Accept", { size: 14, weight: 500, fill: C.white, anchor: "middle" });
// Tawaran Bergabung ke Bisnis (tawaran-bergabung.jpg), the Scalev app at 0,0. The illustration is drawn simplified.
const TW = { x: 476, y: 140, w: 488, h: 620 }, TW_BOX = [TW.x, TW.y, TW.w, TW.h];
const TW_INPUT = [TW.x + 16, TW.y + 445, 456, 44], TW_JOIN = [TW.x + 312, TW.y + 535, 160, 40], PHONE_NO = "812-3456-7890";
const tawaran = () => {
  const { x, y, w, h } = TW, cardBg = (cx) => rect(cx, y + 332, 220, 59, { r: 6, fill: "#f5f7fa" }), av = (cx) => circle(cx, y + 358, 15, { fill: C.white, stroke: "#e2e8f0" });
  return shadow(x, y, w, h, 8, 3) + rect(x, y, w, h, { r: 8, fill: C.white }) + iconX("x", x + 466, y + 24, 16, "#e0434b", 2.5) +
    `<ellipse cx="${x + 250}" cy="${y + 150}" rx="170" ry="100" fill="#f4f5f7"/>` + rect(x + 156, y + 64, 254, 176, { r: 4, fill: "#e5e7eb" }) +
    [0, 1, 2, 3].map((k) => rect(x + 176 + k * 56, y + 84, 40, 46, { fill: "#f9fafb" })).join("") + [0, 1, 2].map((k) => rect(x + 232, y + 146 + k * 14, 150, 7, { fill: "#d1d5db" })).join("") +
    rect(x + 90, y + 196, 170, 44, { fill: "#d1d5db" }) + rect(x + 90, y + 192, 170, 6, { fill: "#6b7280" }) +
    rect(x + 86, y + 110, 70, 90, { r: 30, fill: "#5aa9e6" }) + circle(x + 121, y + 96, 14, { fill: "#f2c5a0" }) + rect(x + 162, y + 116, 70, 84, { r: 30, fill: "#3b8fd0" }) + circle(x + 197, y + 102, 14, { fill: "#f2c5a0" }) +
    rect(x + 130, y + 174, 26, 18, { r: 2, fill: "#f6c23e" }) + rect(x + 362, y + 222, 18, 18, { fill: "#2f3e8f" }) + circle(x + 371, y + 212, 10, { fill: "#5aa9e6" }) +
    text(x + w / 2, y + 287, "Tawaran Bergabung ke Bisnis", { size: 22, weight: 700, fill: "#2d3748", anchor: "middle" }) +
    text(x + w / 2, y + 311, "Kamu telah di undang untuk bergabung menjadi staf anggota oleh", { size: 14, fill: "#4a5568", anchor: "middle" }) +
    cardBg(x + 16) + rect(x + 32, y + 348, 64, 10, { r: 5, fill: "#cbd2da" }) + text(x + 32, y + 377, "Pemilik Bisnis", { size: 12, fill: "#718096" }) + av(x + 204) +
    cardBg(x + 252) + text(x + 268, y + 367, "Nikahin", { size: 14, weight: 700, fill: "#2d3748" }) + av(x + 450) + text(x + 450, y + 363, "N", { size: 13, weight: 500, fill: "#2d3748", anchor: "middle" }) +
    text(x + 16, y + 429, ["Nomor Telepon Bisnis ", { t: "*", fill: "#e53e3e" }], { size: 12, weight: 500, fill: "#4a5568" }) +
    rect(x + 17, y + 446, 454, 42, { r: 4, fill: C.white, stroke: "#cbd5e0", sw: 2 }) + rect(x + 28, y + 460, 20, 7, { fill: "#e53e3e" }) + rect(x + 28.5, y + 460.5, 19, 13, { stroke: "#e2e8f0" }) +
    text(x + 54, y + 472, "+62", { size: 14, fill: "#2d3748" }) + icon("chevron-down", x + 98, y + 467, 12, "#a0aec0") + line(x + 112.5, y + 447, x + 112.5, y + 487, { stroke: "#cbd5e0" }) +
    text(x + 112, y + 560, "Lewati", { size: 14, fill: "#a0aec0" }) + rect(x + 163, y + 535, 139, 40, { r: 4, fill: "#fdf2f2" }) +
    text(x + 232.5, y + 560, "Tolak Penawaran", { size: 14, weight: 500, fill: "#e53e3e", anchor: "middle" }) + rect(...TW_JOIN, { r: 4, fill: "#4299d6" }) +
    text(x + 392, y + 560, "Bergabung ke Bisnis", { size: 14, weight: 500, fill: C.white, anchor: "middle" }) + text(x + 472, y + 600, "Metode verifikasi lain", { size: 14, fill: "#3b8fd0", anchor: "end" });
};
// The WhatsApp number check after Bergabung ke Bisnis: generic, no labels (not recorded).
const VF = { x: 520, y: 290, w: 400, h: 300 }, VF_BOX = [VF.x, VF.y, VF.w, VF.h];
const verifyWa = shadow(VF.x, VF.y, VF.w, VF.h, 8, 3) + rect(...VF_BOX, { r: 8, fill: C.white }) + circle(720, VF.y + 70, 28, { fill: "#25d366" }) + iconX("message-circle", 720, VF.y + 70, 26, C.white) +
  bars(560, VF.y + 126, [320]) + bars(600, VF.y + 152, [240]) + bars(580, VF.y + 178, [280]) + rect(VF.x + 40, VF.y + 226, VF.w - 80, 44, { r: 6, fill: "#25d366" }) + rect(640, VF.y + 243, 160, 10, { r: 5, fill: "rgba(255,255,255,.6)" });
// Template panel on a new HTML Sales Page: counted as empty (no warning), the library on top, the rail locked but Template
// and Media.
const tplNew = () => nkRail(0, 0, "Template") + rect(72, 92, 327, 808, { fill: C.white }) + kreatorHead("Template") + panelBody(panelBg(), seg(), library(219)) + LOCKED;
const KENANG_CARD = [...cardAt(0, 371), 134, 167];
// Media panel (App.jsx MediaPanel) as a Kreator sees it: only their own uploads (host/scalev.js mediaTag), "Belum ada foto."
// before the first upload, and Muat lainnya while the business Media still has more pages.
const MS = 89, mTile = (i, k) => photo(88 + (i % 3) * (MS + 6), 239 + Math.floor(i / 3) * (MS + 6), MS, MS, k);
const UNGGAH = [88, 169, 279, 36];
const mediaK = (ks) => nkRail(0, 0, "Media") + rect(72, 92, 327, 808, { fill: C.white }) + kreatorHead("Media") + nkBtn(88, 169, "Unggah foto", { w: 279, icon: "upload", size: 14 }) +
  text(88, 223, "Atau seret ke sini.", { size: 12, fill: C.faint }) +
  (ks.length ? ks.map((k, i) => mTile(i, k)).join("") : text(88, 255, "Belum ada foto.", { size: 12, fill: C.faint })) +
  nkBtn(88, ks.length ? 239 + Math.ceil(ks.length / 3) * (MS + 6) + 4 : 271, "Muat lainnya", { variant: "quiet", w: 279 });
// The system file window (generic), in the gap between panel and preview: one photo picked, Buka.
const FW = { x: 403, y: 290, w: 320, h: 370 }, FW_BOX = [FW.x, FW.y, FW.w, FW.h], BUKA = [FW.x + FW.w - 96, FW.y + FW.h - 40, 80, 28];
const fileWin = (sel) => {
  const { x, y, w, h } = FW;
  return shadow(x, y, w, h, 10, 3) + rect(x, y, w, h, { r: 10, fill: C.white, stroke: "#d0d4da" }) + rect(x, y, w, 36, { r: 10, fill: "#eceef1" }) + rect(x, y + 26, w, 10, { fill: "#eceef1" }) +
    circle(x + 18, y + 18, 6, { fill: "#ff5f57" }) + circle(x + 38, y + 18, 6, { fill: "#febc2e" }) + circle(x + 58, y + 18, 6, { fill: "#28c840" }) + iconX("folder", x + 90, y + 18, 16, C.text) +
    text(x + 106, y + 23, "Foto Rani & Dimas", { size: 13, weight: 500, fill: C.crText }) +
    [["akad-1.jpg", 4], ["akad-2.jpg", 1], ["resepsi.jpg", 8], ["lamaran.jpg", 3]].map(([n, k], i) => {
      const fx = x + 20 + (i % 2) * 154, fy = y + 56 + Math.floor(i / 2) * 124;
      return (sel && !i ? rect(fx, fy - 8, 108, 128, { r: 8, fill: C.crBlueSoft }) : "") + photo(fx + 14, fy, 80, 80, k) + text(fx + 54, fy + 104, n, { size: 13, fill: C.crText, anchor: "middle" });
    }).join("") +
    line(x, y + h - 56, x + w, y + h - 56, { stroke: "#e3e5e8" }) + rect(...BUKA, { r: 6, fill: sel ? C.crBlue : "#c4c7c5" }) + text(BUKA[0] + 40, BUKA[1] + 19, "Buka", { size: 13, weight: 500, fill: C.white, anchor: "middle" });
};
// Buku Tamu (ext/buku-tamu.html over Scalev's main, content box 392..1304) with the Kreator's one invitation.
const BT = { x: 392, w: 912 }, BT_CARD = [BT.x, 150, BT.w, 74];
const bukuTamuK = () => {
  const { x, w } = BT, n = "Undangan Rani & Dimas";
  return rect(256, 0, 1184, 900, { fill: C.page }) + nkLogo(x + 16, 40, 32) + text(x + 42, 46, "Buku Tamu", { size: 16, weight: 700, fill: C.strong }) +
    text(x, 84, EMAIL, { size: 12, weight: 700, fill: C.faint }) + text(x + w, 84, "Keluar", { size: 12, weight: 500, fill: C.strong, anchor: "end", underline: true }) +
    rect(x + 0.5, 100.5, w - 1, 37, { r: 4, fill: C.white, stroke: C.field }) + text(x + 11, 124, "Cari nama atau ID undangan", { size: 14, fill: C.faint }) +
    rect(x + 0.5, 150.5, w - 1, 73, { r: 8, fill: C.white, stroke: C.line }) + text(x + 17, 181, [{ t: n, w: 700 }, ` /${ID} · Belum terbit`], { fill: C.text }) +
    text(x + 17, 201, "Ucapan 0 (tampil 0) · Hadir 0 orang · Tidak 0 · Ragu 0", { size: 14, fill: C.text }) + text(x, 252, "Menampilkan 1–1 dari 1", { size: 12, fill: C.faint });
};
// Template > Marketing for an active Kreator in the Nikahin business (panels-style.jsx TemplatePanel, central): no
// Dashboard card (the business has one), the three Landing cards in the two-column grid, then the central hint. on: the
// card marked Dipakai (its badge row grows the first grid row). KL holds the boxes the steps mark.
const KL_IDS = ["landing", "etalase", "langit"], KL_AT = { landing: [88, 0], etalase: [234, 0], langit: [88, 241] };
const klXY = (id, on) => [KL_AT[id][0], MKY + KL_AT[id][1] + (KL_AT[id][1] && on ? dipakaiAt(on, 0, 0)[1] : 0)];
const KL_HINT = wrap("Landing memakai paket dan harga Nikahin pusat. Klien bayar online ke toko Nikahin, kamu dapat komisi 60%.", 279, 12, 400, textWidth);
const klHintY = (on) => klXY("langit", on)[1] + 249;
const KL = { card: [88, MKY, 134, 167], hint: (on) => [88, klHintY(on) - 12, 279, KL_HINT.length * 16 + 2] };
// A Landing page is no invitation (store phase "start"); its panel head still has the Pesanan masuk icon (App.jsx).
const mkKreator = (on) => nkRail(0, 0, "Template") + rect(72, 92, 327, 808, { fill: C.white }) + kreatorHead("Template") +
  panelBody(panelBg(), seg("marketing"), brandClosed(BOX), KL_IDS.map((id) => mkCard(...klXY(id, on), id, on === id)).join(""),
    para(88, klHintY(on), KL_HINT, { size: 12, fill: C.faint, lh: 16 }));
// Profil merek open for a Kreator in the Nikahin business (panels-style.jsx BrandForm, central): Nama bisnis and Nomor
// WhatsApp start empty for a team member (store.brandStart), Logo (opsional), the central hint instead of the packages,
// Simpan profil. Same field metrics as ui/marketing brandOpen; the box, then the Landing cards 12 below it.
const KB_HINT = wrap("Paket dan harga mengikuti paket Nikahin pusat.", 253, 12, 400, textWidth);
const KB_SIMPAN = 524 + KB_HINT.length * 16, KB_END = KB_SIMPAN + 48, KB_LOGO = nkBtnBox(101, 456, "Pilih foto", { icon: "image" });
const KB_SAVE = nkBtnBox(101, KB_SIMPAN, "Simpan profil", { w: 110 }), KB_HINT_BOX = [101, 508, 253, KB_HINT.length * 16 + 2];
const brandK = () => rect(85.5, BOX - 2.5, 284, KB_END - BOX + 6, { r: 6, stroke: C.primarySoft, sw: 3 }) + rect(88.5, BOX + 0.5, 278, KB_END - BOX - 1, { r: 4, fill: C.white, stroke: C.primary }) +
  text(101, BOX + 30, "Profil merek", { size: 14, weight: 500 }) + badgeAt(354, BOX + 16, "Belum diisi", "plain") + line(89, BOX + 49, 366, BOX + 49) +
  nkLabel(101, 292, "Nama bisnis") + nkInput(101, 300, 253, "") + nkLabel(101, 360, "Nomor WhatsApp") + nkInput(101, 368, 253, "0812 3456 7890", { placeholder: true }) +
  text(101, 420, "Untuk tombol Tanya lewat WhatsApp.", { size: 12, fill: C.faint }) + nkLabel(101, 448, "Logo (opsional)") + nkBtn(101, 456, "Pilih foto", { variant: "quiet", icon: "image" }) +
  para(101, 520, KB_HINT, { size: 12, fill: C.faint, lh: 16 }) + nkBtn(101, KB_SIMPAN, "Simpan profil", { w: 110 });
const mkKreatorOpen = () => nkRail(0, 0, "Template") + rect(72, 92, 327, 808, { fill: C.white }) + kreatorHead("Template") +
  panelBody(panelBg(), seg("marketing"), brandK(), KL_IDS.map((id) => mkCard(KL_AT[id][0], KB_END + 12 + KL_AT[id][1], id, false)).join(""));
// The blank Landing page of the Kreator (bisnis Nikahin), tab NikahKit on Template.
const KL_BASE = [PHOTO_DEFS, scalevEditor(0, 0, { rail: "Template", page: "Landing Rina WO" }), pvBlank(),
  nkRail(0, 0, "Template") + rect(72, 92, 327, 808, { fill: C.white }) + kreatorHead("Template") + panelBody(panelBg(), seg(), library(219, null))];
// Pasang dialog (panels-style.jsx nk-confirm) and the toast after it (store.js applyMarketing).
const KL_DLG = [540, 383, 360, 134], KL_DLG_O = [720, 450], KL_PASANG = [816, 461, 64, 36];
const klDlg = rect(0, 0, 1440, 900, { fill: "rgba(255,255,255,.92)" }) + shadow(...KL_DLG, 8, 3) + rect(...KL_DLG, { r: 8, fill: C.white }) +
  text(560, 418, "Pasang Landing Klasik di halaman ini?", { size: 14, weight: 600 }) + text(560, 442, "Seluruh isi halaman diganti. Bisa diurungkan.", { size: 12, fill: C.faint }) +
  nkBtn(745, 461, "Batal", { variant: "quiet", w: 63 }) + nkBtn(816, 461, "Pasang", { w: 64 });
const KL_TOAST = ["Landing Klasik dipasang. Tekan", "Simpan di Scalev."];
// Handover in the Nikahin business (App.jsx ShareDialog + ResellerPin, ext/pin.html + pin.js): the invitation's editor with
// the Kreator chip, Bagikan with the page's nikahin.id address (host/scalev.js getPageInfo) and Untuk pengantin (the business's Dashboard, so
// no "Pasang Dashboard pasangan dulu"), then pin.html with the Kreator's account (Paket Sekali Bayar without a button, no
// business linked). The handover message links nikahin.id/dashboard (server buku-tamu.mjs dashboardFor).
const HO_BASE = [PHOTO_DEFS, scalevEditor(0, 0, { rail: "Konten" }), pvKenang(), nkRail(0, 0, "Konten") + rect(72, 92, 327, 808, { fill: C.white }) + kreatorHead("Konten") + kList().svg];
const hoShare = rect(0, 92, 399, 808, { fill: C.white }) + shareTop(NO_NOTE) + shareUrlBox(NO_NOTE + 311, [`https://nikahin.id/${SLUG}?`, "to=Nama+Tamu"]) + shareBtns(NO_NOTE) +
  accessHead(ACC_Y, false) + forCouple(COUPLE_Y) + pinHint(COUPLE_Y);
const hoDlg = (pin, msg) => {
  const o = { license: ["Paket Sekali Bayar, aktif selama layanan Nikahin", "berjalan."], choose: "", active: true, pin, msg };
  return pinDlg(W / 2 - 220, Math.round((900 - pinDlg(0, 0, o).h) / 2), o);
};
const HO_A = hoDlg("none", null), HO_B = hoDlg("made", ["PIN dibuat. Lihat lagi kapan saja lewat Lihat PIN."]), HO_C = hoDlg("made", ["WhatsApp dibuka. Pilih chat pengantin, lalu kirim."]);
// The sent message on a phone (WhatsApp-like chat, not captured: no labels beyond the message, wrapped as on a phone).
// "" = the blank line pin.js puts between the parts; a third item = inline code after the text (the PIN in backticks),
// a fourth = text after that code.
const HO_WA = [["Halo Kak Rani & Dimas 🤍 Undangan", 0], ["digitalnya sudah jadi!", 0], ["", 0], ["Undangan siap:", 0], [`https://nikahin.id/${SLUG}`, 1], ["", 0],
  ["Kelola undangan (kirim ke tamu, RSVP,", 0], ["ucapan, check-in):", 0], ["https://nikahin.id/dashboard?", 1], [`w=${ID}&link=https%3A%2F%2Fnikahin.id`, 1], [`%2F${SLUG}`, 1], ["", 0],
  ["PIN: ", 0, "482913", "(rahasia, cukup untuk"], ["kalian berdua)", 0], ["", 0], ["Video panduan kirim undangan ke tamu:", 0], ["https://www.instagram.com/reel/", 1], ["DgKjwyMBFnO/", 1], ["", 0],
  ["Ada yang mau direvisi? Langsung chat", 0], ["di sini ya 🙏", 0]];
const HO_BUBBLE = [PHONE.x + 60, PHONE.y + 100, 318, 24 + HO_WA.length * 20];
// Rows of the message (row i's baseline at top + 24 + i * 20): greeting and links are rows 0-10, PIN to closing 12-20.
const hoRows = (from, to) => [HO_BUBBLE[0], HO_BUBBLE[1] + 6 + from * 20, HO_BUBBLE[2], (to - from) * 20 + 26];
const hoWa = () => {
  const { x, y, h } = PHONE, [bx, by, bw, bh] = HO_BUBBLE;
  return rect(x, y, 390, h, { fill: "#efeae2" }) + rect(x, y, 390, 64, { fill: "#f0f2f5" }) + iconX("arrow-left", x + 20, y + 32, 20, "#54656f") + circle(x + 58, y + 32, 18, { fill: "#c8d0d6" }) +
    rect(x + 86, y + 25, 90, 12, { r: 6, fill: "#d6dbe0" }) + rect(bx, by, bw, bh, { r: 8, fill: C.waSoft }) +
    HO_WA.map(([l, link, code, after], i) => (!l ? "" : code ? waCode(bx + 12, by + 24 + i * 20, l, code, { fill: "#111b21", after })
      : text(bx + 12, by + 24 + i * 20, l, { size: 14, fill: link ? "#027eb5" : "#111b21", underline: !!link }))).join("") +
    text(bx + bw - 12, by + bh - 8, "10.02", { size: 11, fill: "#667781", anchor: "end" }) + rect(x, y + h - 64, 390, 64, { fill: "#f0f2f5" }) +
    rect(x + 12, y + h - 54, 310, 42, { r: 21, fill: C.white }) + circle(x + 354, y + h - 33, 21, { fill: C.wa }) + icon("send", x + 353, y + h - 33, 18, C.white);
};

// ---- Papan Kursi Kreator (server/pages/src/kreator-nikahin/index.html + shared/header.html, Chrome at 1440) ----------
// Geometry from the page CSS: header (shell 1024: 24 + nav 54 + 18, dashed line 2), main 760 wide from 64 below it,
// eyebrow 13/800 caps, h1 Gelica 68, intro 18, the Kursimu card (.me: 24 padding, h2 24, text 16/1.6, one .btn 48 high,
// then the .more links 14/600 underlined in a 44 row, 20 apart), .stats (3 columns, Gelica 34 + 14), the .board tables
// (th 13/700, td 15 with 16 padding, name + masked email), Aturan (28 px numbers, 16/1.6). Assumed, not in the page CSS:
// the 16 px body text and its 1.5 line height. Texts per state from renderMe/render. Other seat holders stay grey bars
// (no example names for them); four seats, as the worker's default. Chrome's confirm() box is drawn generic.
const KB = { cocoa: "#2b1a07", ink: "#171717", muted: "#6f675f", mark: "#b8460d", tint: "#f7efe9", line: "rgba(43,26,7,.28)", you: "#fff3e8" };
const KX = 340, KW = 760, KT = CT + 162, KURSI_URL = "nikahin.id/kreator-nikahin";
const TAB_KURSI = { title: "Kursi Kreator · Nikahin", active: true, fav: favScalev };
const serif = (x, y, s, size, o = {}) => text(x, y, s, { size, fill: KB.cocoa, font: PASANG_SERIF, ...o });
// Rich text wrapped greedily at a Mac's widths: parts [{ t, w?, u? }] -> lines of runs for text().
function richLines(parts, width, size) {
  const words = parts.flatMap((p) => p.t.split(" ").map((t) => ({ ...p, t })));
  const lines = [[]], sp = textWidth(" ", size);
  let used = 0;
  for (const wd of words) {
    const ww = textWidth(wd.t, size, wd.w ?? 400);
    if (used && used + sp + ww > width) { lines.push([]); used = 0; }
    lines.at(-1).push(wd); used += (used ? sp : 0) + ww;
  }
  // Neighbouring words of one style become one run, so an underline spans its spaces.
  return lines.map((l) => l.reduce((runs, wd, i) => { const last = runs.at(-1), t = (i ? " " : "") + wd.t;
    if (last && last.w === wd.w && last.u === wd.u) last.t += t; else runs.push({ t, w: wd.w, u: wd.u });
    return runs; }, []));
}
const runsWidth = (l, size) => l.reduce((a, r) => a + textWidth(r.t, size, r.w ?? 400), 0);
const kBtn = (x, y, label, quiet) => { const w = textWidth(label, 15, 700) + 44;
  return { w, svg: rect(x + 0.9, y + 0.9, w - 1.8, 46.2, { r: 14, fill: quiet ? C.white : KB.cocoa, stroke: KB.cocoa, sw: 1.8 }) + text(x + w / 2, y + 29, label, { size: 15, weight: 700, fill: quiet ? KB.cocoa : C.white, anchor: "middle" }) }; };
const pill = (x, y, on) => { const l = on ? "Aktif" : "Diundang", w = textWidth(l, 13, 700) + 24; return rect(x, y, w, 26, { r: 13, fill: on ? "#e3f4e8" : "#fff0d6" }) + text(x + w / 2, y + 18, l, { size: 13, weight: 700, fill: on ? "#1d6b34" : "#8a4b00", anchor: "middle" }); };
// renderMe per seat state: the card text, the main button (none: Minta kursi + Ganti akun buttons), the .more links,
// and the stats (kursi terpakai, orang antre, kursi kosong) and seat holders (you: [active, Terakhir aktif, Bisa digantikan]).
const ME = {
  out: { text: [{ t: "Email mitra terdaftar langsung antre." }], main: "Minta kursi dengan Google", stats: ["4 / 4", "0", "0"], others: 4 },
  queued: { text: [{ t: "Antre nomor 1.", w: 700 }, { t: "Masuk ±25 menit (10.45 WIB)." }], more: ["Keluar antrean", "Ganti akun"], stats: ["4 / 4", "1", "0"], others: 4, queue: true },
  invited: { text: [{ t: "Undangan terkirim.", w: 700 }, { t: "Cek email Scalev", w: 700, u: true }, { t: "dan klik Terima Undangan. Di Scalev, klik kotak bisnis di kiri atas, pilih Nikahin, lalu Bergabung ke Bisnis. Sisa waktu" }, { t: "4:52.", w: 700 }],
    main: "Buka Gmail", more: ["Keluar dari bisnis", "Ganti akun"], stats: ["4 / 4", "0", "0"], others: 3, you: [false, "belum mulai", "4:52"] },
  active: { text: [{ t: "Kursi milikmu.", w: 700 }, { t: "Buat undangan sekarang." }], main: "Buka Landing Pages", more: ["Kelola undangan", "Pasang NikahKit", "Keluar dari bisnis", "Ganti akun"],
    stats: ["4 / 4", "0", "0"], others: 3, you: [true, "baru saja", "bila ada antrean"] },
  none: { text: [{ t: "Belum memegang kursi.", w: 700 }, { t: "Minta sekarang, masuk antrean." }], main: "Minta kursi", quiet: "Ganti akun", stats: ["3 / 4", "0", "1"], others: 3 }
};
// The Kursimu card at top: { svg, h, at: { text, main, quiet, more: { label: box } } }.
function meCard(st, top) {
  const s = ME[st], X = KX + 24, lines = richLines(s.text, KW - 48, 16), at = { more: {} };
  let y = top + 60, svg = serif(X, top + 44, "Kursimu", 24) + lines.map((l, i) => text(X, y + 18 + i * 25.6, l, { size: 16, fill: KB.ink })).join("");
  at.text = [X, y, Math.max(...lines.map((l) => runsWidth(l, 16))), lines.length * 25.6];
  y += lines.length * 25.6 + 20;
  if (s.main) {
    const b = kBtn(X, y, s.main); svg += b.svg; at.main = [X, y, b.w, 48];
    if (s.quiet) { const q = kBtn(X + b.w + 12, y, s.quiet, true); svg += q.svg; at.quiet = [X + b.w + 12, y, q.w, 48]; }
    y += 48 + (s.more ? 12 : 0);
  }
  let lx = X;
  for (const l of s.more ?? []) { const w = textWidth(l, 14, 600); at.more[l] = [lx, y + 10, w, 24]; svg += text(lx, y + 27, l, { size: 14, weight: 600, fill: KB.muted, underline: true }); lx += w + 20; }
  if (s.more) y += 44;
  const h = y + 24 - top;
  return { svg: rect(KX + 0.9, top + 0.9, KW - 1.8, h - 1.8, { r: 16, fill: KB.tint, stroke: KB.cocoa, sw: 1.8 }) + svg, h, at };
}
// A table (.list): head row, then rows of cells [x offset, (x, row top) => markup], rows 75.6 high (name + email), or
// the empty line. Returns { svg, h }.
const COLS = { holders: [["Kreator", 12], ["Status", 292], ["Terakhir aktif", 432], ["Bisa digantikan", 592]], queue: [["No.", 12], ["Kreator", 72], ["Antre sejak", 352], ["Perkiraan masuk", 532]] };
const who = (x, y, you) => you ? text(x, y + 32, "Rina WO (kamu)", { size: 15, weight: 700, fill: KB.cocoa }) + text(x, y + 54, "ri***@gmail.com", { size: 13, fill: KB.muted })
  : rect(x, y + 22, 120, 11, { r: 5.5, fill: BAR }) + rect(x, y + 44, 150, 9, { r: 4.5, fill: BAR });
function kTable(top, cols, rows, empty) {
  let svg = cols.map(([l, x]) => text(KX + x, top + 24, l, { size: 13, weight: 700, fill: KB.muted })).join("") + rect(KX, top + 38, KW, 1.5, { fill: KB.cocoa });
  let y = top + 39.5;
  if (!rows.length) return { svg: svg + text(KX + 12, y + 35, empty, { size: 15, fill: KB.muted }) + line(KX, y + 64.5, KX + KW, y + 64.5, { stroke: KB.line }), h: 39.5 + 65 };
  for (const r of rows) {
    svg += (r.you ? rect(KX, y, KW, 75.6, { fill: KB.you }) : "") + r.cells.map(([x, f]) => f(KX + x, y)).join("") + line(KX, y + 75.6, KX + KW, y + 75.6, { stroke: KB.line });
    y += 76.6;
  }
  return { svg, h: y - top };
}
const RULES = ["4 kursi. Antre sesuai waktu masuk.", "Kursi kosong langsung diisi lewat email undangan Scalev.", "Ada antrean? Kursi yang diam 30 menit pindah.",
  "Undangan tidak diterima 5 menit? Kursinya pindah ke antrean.", "Undanganmu tetap tayang walau kursi pindah."];
// The whole page for a seat state, Chrome page at CT: { svg, me, at: { rules: [box per rule] } }.
function kursiPage(st) {
  const s = ME[st], mt = KT + 159, me = meCard(st, mt), sy = mt + me.h + 32, cw = (KW - 24) / 3;
  const hl = (txt) => (x, y) => text(x, y + 32, txt, { size: 15, fill: KB.ink });
  const holders = [...(s.you ? [{ you: true, cells: [[12, (x, y) => who(x, y, true)], [292, (x, y) => pill(x, y + 16, s.you[0])], [432, hl(s.you[1])], [592, (x, y) => text(x, y + 32, s.you[2], { size: 15, weight: s.you[0] ? 400 : 700, fill: KB.ink })]] }] : []),
    ...["hari ini 09.10 WIB", "12 menit lalu", "hari ini 08.40 WIB", "baru saja"].slice(0, s.others).map((t, i) => ({ cells: [[12, (x, y) => who(x, y)], [292, (x, y) => pill(x, y + 16, true)], [432, hl(t)],
      [592, hl(s.queue ? ["±25 menit (10.45 WIB)", "±40 menit (11.00 WIB)", "±55 menit (11.15 WIB)", "±1 jam (11.20 WIB)"][i] : "bila ada antrean")]] }))];
  const queue = s.queue ? [{ you: true, cells: [[12, (x, y) => circle(x + 16, y + 32, 16, { fill: KB.tint }) + text(x + 16, y + 37, "1", { size: 15, weight: 800, fill: KB.cocoa, anchor: "middle" })],
    [72, (x, y) => who(x, y, true)], [352, hl("baru saja")], [532, hl("±25 menit (10.45 WIB)")]] }] : [];
  const b1 = sy + 99 + 56, t1 = kTable(b1 + 62, COLS.holders, holders), b2 = b1 + 62 + t1.h + 56, t2 = kTable(b2 + 62, COLS.queue, queue, "Kosong. Minta sekarang, langsung diundang."), b3 = b2 + 62 + t2.h + 56;
  const rules = RULES.map((_, i) => [KX, b3 + 62 + i * 42, KW, 28]);
  const svg = rect(0, CT, W, b3 + 1400 - CT, { fill: C.white }) + // white below the page too, for a scrolled state over another
    serif(208, CT + 61, "Nikahin", 28, { weight: 700 }) + rect(1232 - 166, CT + 33, 166, 36, { r: 14, fill: C.white, stroke: KB.cocoa, sw: 1.8 }) + icon("mail", 1232 - 166 + 22, CT + 51, 16, KB.cocoa) +
    text(1232 - 166 + 38, CT + 56, "Pesan undangan", { size: 14, weight: 600, fill: KB.cocoa }) + line(208, CT + 97, 1232, CT + 97, { stroke: "#d2bbad", sw: 2 }).replace("/>", ' stroke-dasharray="6 6"/>') +
    text(KX, KT + 15, "KREATOR NIKAHIN", { size: 13, weight: 800, fill: KB.mark }).replace("<text", '<text letter-spacing="1.3"') + serif(KX, KT + 86, "Jadi Kreator Nikahin", 68) +
    text(KX, KT + 119, "Bikin undangan di bisnis Nikahin. Tanpa akun Scalev sendiri.", { size: 18, fill: KB.muted }) + me.svg +
    [["kursi terpakai", s.stats[0]], ["orang antre", s.stats[1]], ["kursi kosong", s.stats[2]]].map(([l, v], i) => { const x = KX + i * (cw + 12);
      return rect(x + 0.75, sy + 0.75, cw - 1.5, 97.5, { r: 16, fill: C.white, stroke: KB.line, sw: 1.5 }) + serif(x + 20, sy + 47, v, 34, { weight: 700 }) + text(x + 20, sy + 74, l, { size: 14, fill: KB.muted }); }).join("") +
    serif(KX, b1 + 31, "Sedang memegang kursi", 38) + t1.svg + serif(KX, b2 + 31, "Antrean", 38) + t2.svg + serif(KX, b3 + 31, "Aturan", 38) +
    RULES.map((r, i) => circle(KX + 14, b3 + 76 + i * 42, 14, { fill: KB.tint }) + text(KX + 14, b3 + 80.5 + i * 42, String(i + 1), { size: 13, weight: 800, fill: KB.cocoa, anchor: "middle" }) +
      text(KX + 40, b3 + 82 + i * 42, r, { size: 16, fill: KB.ink })).join("") + text(KX, b3 + 62 + 196 + 37, "Diperbarui baru saja.", { size: 13, fill: KB.muted });
  return { svg: `<g font-family="Nunito,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">${svg}</g>`, me: { ...me, top: mt }, at: { rules } };
}
const KP = Object.fromEntries(Object.keys(ME).map((k) => [k, kursiPage(k)]));
const kursiTop = (url = KURSI_URL, tabs = [TAB_KURSI]) => crTop({ tabs, url });
// Google's chooser in the same tab (the page sends the whole tab to accounts.google.com), card centred.
const GT = { x: 500, y: CT + 60, w: 440 }, GT_ACCT = [GT.x + 32, GT.y + 204, GT.w - 64, 66];
const googleTab = kursiTop("accounts.google.com", [{ title: "accounts.google.com", active: true }]) + vp(rect(0, CT, W, VIEW, { fill: "#f0f4f9" }) +
  rect(GT.x, GT.y, GT.w, 420, { r: 28, fill: C.white }) + googleCard(GT.x, GT.y, GT.w));
// Chrome's confirm() for Keluar dari bisnis: generic box under the toolbar (origin line and buttons as bars), the
// message from the page.
const CF = { x: 495, y: CT + 8, w: 450 }, CF_MSG = wrap("Keluar dari bisnis Nikahin? Undangan Scalev dibatalkan atau kamu dikeluarkan dari tim, dan kursimu diberikan ke antrean berikutnya. Undangan pernikahan yang sudah kamu buat tetap tayang.", 402, 14, 400, textWidth);
const CF_H = 98 + CF_MSG.length * 20, CF_OK = [CF.x + CF.w - 24 - 76, CF.y + CF_H - 56, 76, 36];
const confirmBox = shadow(CF.x, CF.y, CF.w, CF_H, 10, 4) + rect(CF.x, CF.y, CF.w, CF_H, { r: 10, fill: C.white }) + rect(CF.x + 24, CF.y + 24, 200, 11, { r: 5.5, fill: BAR }) +
  para(CF.x + 24, CF.y + 66, CF_MSG, { size: 14, fill: C.crText, lh: 20 }) + rect(CF_OK[0] - 84.5, CF_OK[1] + 0.5, 75, 35, { r: 18, fill: C.white, stroke: "#c4c7c5" }) + rect(CF_OK[0] - 70, CF_OK[1] + 13, 46, 10, { r: 5, fill: BAR }) +
  rect(...CF_OK, { r: 18, fill: C.crBlue }) + rect(CF_OK[0] + 18, CF_OK[1] + 13, 40, 10, { r: 5, fill: "rgba(255,255,255,.6)" });

// ---- Ajukan template dari Canva (gabung/ajukan-template-canva.mdx): guide graphics in the guide's own words ----------
// The process runs in Canva and WhatsApp, outside our UI, so these are infographics (guide colours, 20-24 px text so
// they read without a lens), not product screens.
const SECTIONS = ["Sampul", "Salam Pembuka", "Ayat / Kutipan", "Profil Mempelai", "Kisah Cinta", "Simpan Tanggal", "Hitung Mundur", "Galeri Foto", "Video", "Rangkaian Acara",
  "Dress Code", "Susunan Acara", "RSVP & Ucapan", "Siaran Langsung", "Bingkai Story", "Amplop Digital", "Aturan Tamu", "Turut Mengundang", "Salam Penutup", "Kaki Halaman"];
const infoCard = (x, y, w, h) => shadow(x, y, w, h, 14, 2) + rect(x, y, w, h, { r: 14, fill: C.white });
// A card with an icon tile, a bold title and a line or two under it.
const factCard = (x, y, w, h, ic, title, sub = []) => infoCard(x, y, w, h) + rect(x + 20, y + 22, 50, 50, { r: 12, fill: C.tint }) + iconX(ic, x + 45, y + 47, 26, C.accent) +
  text(x + 88, y + 50, title, { size: 24, weight: 700, fill: C.ink }) + para(x + 88, y + 84, sub, { size: 21, fill: C.text, lh: 28 });
const secRow = (i) => { const c = i < 10 ? 0 : 1, x = 70 + c * 330, y = 322 + (i % 10) * 52;
  return circle(x + 18, y, 18, { fill: C.tint }) + text(x + 18, y + 7, String(i + 1), { size: 18, weight: 700, fill: C.accent, anchor: "middle" }) + text(x + 48, y + 8, SECTIONS[i], { size: 22, fill: C.ink }); };
const SEC_BOX = [40, 236, 700, 600];
const secHead = infoCard(...SEC_BOX) + text(70, 284, "20 bagian standar, berurutan", { size: 24, weight: 700, fill: C.ink });
// HP: one column of the 20 sections; laptop 60/40: the stage (cover photo, names) left, the same column right.
const colBars = (x, y, w, n, gap) => Array.from({ length: n }, (_, k) => rect(x, y + k * gap, w * [1, 0.7, 0.85, 0.6][k % 4], 8, { r: 4, fill: "#e6d6c8" })).join("");
const devices = infoCard(780, 100, 620, 410) + group({ transform: "translate(0 -116)" }, 
  rect(820, 250, 150, 300, { r: 18, fill: C.white, stroke: C.ink, sw: 3 }) + colBars(840, 280, 110, 12, 21) + text(895, 584, "HP", { size: 22, weight: 700, fill: C.ink, anchor: "middle" }) +
  rect(1010, 250, 380, 240, { r: 12, fill: C.white, stroke: C.ink, sw: 3 }) + rect(1013, 253, 225, 234, { fill: "#e9d8c9" }) + circle(1125, 345, 34, { fill: "#d2bbad" }) +
  text(1125, 420, "Rani & Dimas", { size: 20, weight: 700, fill: C.accent, anchor: "middle" }) + colBars(1252, 270, 120, 8, 24) + rect(1180, 490, 40, 22, { fill: C.ink }) + rect(1120, 510, 160, 8, { r: 4, fill: C.ink }) +
  text(1125, 470, "60%", { size: 18, weight: 700, fill: C.ink, anchor: "middle" }) + text(1312, 470, "40%", { size: 18, weight: 700, fill: C.ink, anchor: "middle" }) +
  text(1200, 584, "Tampilan laptop 60/40", { size: 22, weight: 700, fill: C.ink, anchor: "middle" }));
const DEV_BOX = [780, 100, 620, 410];
// Cara mengajukan, steps 3 to 6, as cards in a 2 x 2 grid with arrows.
const AJ = [["share-2", "Bagikan tautan", ["Akses: siapa pun yang punya", "tautan bisa mengedit. Salin."]], ["message-circle", "Kirim lewat WhatsApp", ["Ke admin Nikahin: nama template,", "dua font, Gmail NikahKit."]],
  ["timer", "Tim Nikahin memeriksa", ["Paling lama 7 hari, bisa lebih", "cepat."]], ["layout-grid", "Template siap dipakai", ["Di menu Template akunmu saja,", "dan di Landing page milikmu."]]];
const AJ_XY = [[60, 120], [760, 120], [60, 390], [760, 390]], AJ_W = 620, AJ_H = 160;
const ajArrow = (i) => { const [x1, y1] = AJ_XY[i], [x2, y2] = AJ_XY[i + 1];
  if (y1 === y2) return line(x1 + AJ_W + 12, y1 + AJ_H / 2, x2 - 12, y2 + AJ_H / 2, { stroke: C.accent, sw: 3, cap: "round" }) + `<path d="M${x2 - 22} ${y2 + AJ_H / 2 - 8} L${x2 - 12} ${y2 + AJ_H / 2} L${x2 - 22} ${y2 + AJ_H / 2 + 8}" fill="none" stroke="${C.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<path d="M${x1 + AJ_W / 2} ${y1 + AJ_H + 10} V${y1 + AJ_H + 45} H${x2 + AJ_W / 2} V${y2 - 10}" fill="none" stroke="${C.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${x2 + AJ_W / 2 - 8} ${y2 - 20} L${x2 + AJ_W / 2} ${y2 - 10} L${x2 + AJ_W / 2 + 8} ${y2 - 20}" fill="none" stroke="${C.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; };
const AJ_WARN = [60, 620, 1320, 90];
const ajWarn = rect(...AJ_WARN, { r: 14, fill: C.warnSoft, stroke: C.warn, sw: 2 }) + text(100, 675, "Jangan ubah atau hapus desain Canva selama pengajuan diproses.", { size: 24, weight: 600, fill: C.warnStrong });
// Bonus: the 10% card with the example, and the facts beside it.
const BONUS_CARD = [60, 120, 600, 660];
const bonusCard = infoCard(...BONUS_CARD) + rect(100, 160, 64, 64, { r: 16, fill: C.tint }) + iconX("gift", 132, 192, 34, C.accent) +
  text(100, 330, "10%", { size: 96, weight: 700, fill: C.accent }) + para(100, 380, ["dari harga paket setelah diskon,", "untuk setiap pesanan lunas dari", "Landing-mu yang memilih templatemu."], { size: 24, fill: C.text, lh: 34 });
const BONUS_EX = [100, 500, 520, 240];
const bonusEx = rect(...BONUS_EX, { r: 12, fill: C.tint }) + text(130, 548, "Contoh", { size: 22, weight: 700, fill: C.accent }) + text(130, 596, "Paket Lengkap tanpa diskon", { size: 24, fill: C.ink }) +
  text(590, 596, "Rp229.000", { size: 24, fill: C.ink, anchor: "end" }) + line(130, 626, 590, 626, { stroke: "#e6d6c8", sw: 2 }) + text(130, 680, "Bonusmu, 10%", { size: 26, weight: 700, fill: C.ink }) +
  text(590, 680, "Rp22.900", { size: 30, weight: 700, fill: C.accent, anchor: "end" });
const BONUS_FACTS = [["landmark", "Ditransfer bersama komisi", ["Per pesanan, 2 hari kerja setelah klien", "membayar, ke rekening komisi yang", "kamu daftarkan."]], ["heart", "Di luar komisi 60%", ["Bonus ditambah ke komisi pesanan", "yang sama."]],
  ["palette", "Desain tetap milikmu", ["Boleh dipakai atau dijual di luar", "Nikahin. Di NikahKit hanya untukmu."]]];
const BF_XY = (i) => [720, 120 + i * 226], BF_W = 680, BF_H = 200;

// ---- Scenes ---------------------------------------------------------------------------------------------------------
export const scenes = {
  // Home page overview: eight stops, each with a glimpse of the screen involved.
  "mulai-peta-perjalanan": checklist("Peta perjalanan member NikahKit", "Perjalanan member NikahKit", "Dari gabung sampai jualan, delapan titik.", [
    ["1. Gabung: pilih paket, bayar", "Gabung: pilih paket dan bayar membership di jendela NikahKit.", PV.dialog({ msg: null }, "choose", (d) => grow(d.at.licCard, 8))],
    ["2. Pasang: ekstensi di Chrome", "Pasang NikahKit di Chrome komputer lewat chrome://extensions.", PV.ext()],
    ["3. Scalev: hubungkan bisnis", "Scalev: hubungkan bisnismu, buat halaman dengan HTML Mode.", pv(lpRowCard(0, 0), -180, -200, [0, 10, 408, 121], { r: 8, lens: [-8, 2, 424, 137] })],
    ["4. Buat undangan: template, Konten", "Buat undangan: pilih template, isi Konten, lalu Simpan.", PV.template()],
    ["5. Serahkan: tautan, Dashboard, PIN", "Serahkan ke pasangan: tautan undangan, Dashboard, dan PIN.", pv(pinCard(0, 0), -180, -240, PIN_FIELD, { more: [[PIN_MSG_IC]], lens: [0, 8, 408, 104] })],
    ["6. Tamu: tautan pribadi, RSVP", "Tamu membuka undangan lewat tautan pribadi berisi namanya.", pv(pvCover("Rani & Dimas", { guest: "Andi" }), 538, 106, [802, 619, 240, 26], { lens: [762, 596, 320, 54] })],
    ["7. Hari-H: check-in tamu", "Hari-H: tamu dicatat lewat check-in di Dashboard pasangan.", pv(scanScreen(0, 0), -189, 0, [16, 80, 358, 40], { r: 20, lens: [0, 0, 390, 136] })],
    ["8. Jualan: landing page, pesanan", "Jualan: landing page milikmu, pesanan klien masuk ke NikahKit.", pv(clipped(0, 92, 399, 808, ordersDlg), -184, 92, [16, LIST_Y, 366, 114], { lens: [8, 162, 382, LIST_Y + 122 - 162] })]
  ]),

  // /mulai/alur-lengkap, one checklist per Bagian; rows = the page's step titles.
  "mulai-alur-gabung": checklist("Bagian 1: gabung dan pasang", "Bagian 1: Gabung dan pasang", "Langkah 1 sampai 6.", [
    ["1. Unduh dan ekstrak ZIP NikahKit", "Unduh (masuk Google dulu), lalu ekstrak: folder NikahKit berisi manifest.json.", PV.files()],
    ["2. Pasang lewat Load unpacked", "Di chrome://extensions: Developer mode, Load unpacked, folder NikahKit.", PV.ext()],
    ["3. Masuk dengan Google", "Di tab NikahKit editor Scalev, klik Masuk dengan Google.", PV.gate(GATE_OUT(0), "google")],
    ["4. Pilih paket membership", "Klik Pilih paket: Bulanan, Tahunan, atau Sekali Bayar.", PV.plans()],
    ["5. Bayar membership", "Klik Pilih, bayar di Scalev, lalu Cek pembayaran.",
      PV.dialog({ paid: true, msg: ["Bayar di tab baru, lalu tekan Cek pembayaran."] }, "paid", (d) => grow(d.at.licCard, 8))],
    ["6. Hubungkan bisnis Scalev", "Di kartu Bisnis yang dihubungkan, klik Hubungkan bisnis Scalev dan setujui.", PV.dialog({ ...LIC_ON, biz: BIZ, msg: ["Bisnis Scalev terhubung."] }, "bizCard", (d) => grow(d.at.bizCard, 8))]
  ]),
  "mulai-alur-scalev": checklist("Bagian 2: siapkan Scalev", "Bagian 2: Siapkan Scalev", "Langkah 1 dan 2.", [
    ["1. Pastikan paket Scalev cukup", "Satu undangan memakai satu halaman Scalev. Cek batas halaman paketmu.",
      pv(lpScreen(), 276, 124, LP_ALL, { lens: [281, 148, 480, 124] })],
    ["2. Buat halaman undangan dengan HTML Mode", "Di menu + Create Landing Page, pilih HTML Sales Page.",
      pv(lpScreen() + createMenu(), 264, 40, CREATE_ROW(1), { lens: grow(CREATE_ROW(1), 10) })]
  ]),
  "mulai-alur-undangan": checklist("Bagian 3: buat undangan", "Bagian 3: Buat undangan", "Langkah 1 sampai 8.", [
    ["1. Kenali editor NikahKit", "Rail kiri: Template, Gaya, Audio, Media, Lapisan, Konten.", pv(edLeft(tplPanel()), -184, 92, [0, 104, 72, 332], { lens: [0, 98, 72, 342] })],
    ["2. Pilih template", "Pilih template di panel Template.", PV.template()],
    ["3. Isi Konten", "Isi Konten: mulai dari sampul, mempelai, dan acara.", pv(edLeft(kontenP(), { rail: "Konten" }), -184, 92, KONTEN_TOP3, { lens: grow(KONTEN_TOP3, 8), zoom: 1.5 })],
    ["4. Rapikan foto, musik, gaya, dan lapisan", "Rapikan lewat Gaya, Audio, Media, dan Lapisan di rail kiri.", pv(edLeft(tplPanel()), -184, 92, [0, 160, 72, 220], { lens: [0, 156, 72, 228] })],
    ["5. Cek izin domain", "Di tab Security, cek domain yang diizinkan, mulai dari Connect Sources.",
      pv(edLeft(securityPanel(0, { at: "connect" }), { tab: "Security", rail: "", top: 44 }), -184, 44, [105, 57, tw("Security", 12, 700) + 8, 18],
        { more: [[[16, 136, 351, 43]]], lens: [0, 44, 399, 140] })],
    ["6. Pahami Simpan dan Simpan & Terbitkan", "Simpan menyimpan halaman. Simpan & Terbitkan menayangkannya ke tamu.",
      pv(scalevEditor(0, 0, { tab: "NikahKit" }) + nkOpen(0) + pvCover("Rani & Dimas"), 672, 0, SAVE_PAIR, { lens: grow(SAVE_PAIR, 5) })],
    ["7. Atur alamat dan domain sendiri", "Di tab Settings, atur Slug URL di bagian DOMAIN / URL.",
      pv(edLeft(settingsP(), { tab: "Settings", top: 44 }), -184, 44, SLUG_FIELD(0), { lens: SLUG_LENS.src })],
    ["8. Simpan & Terbitkan", "Tekan Simpan & Terbitkan supaya tamu melihat versi terbaru.",
      pv(scalevEditor(0, 0, { tab: "NikahKit" }) + nkOpen(0) + pvCover("Rani & Dimas"), 672, 0, ED.terbitkanBox, { lens: grow(SAVE_PAIR, 5) })]
  ]),
  "mulai-alur-serahkan": checklist("Bagian 4: bagikan dan serahkan", "Bagian 4: Bagikan dan serahkan", "Langkah 1 sampai 5.", [
    ["1. Cek tampilan tamu lewat Bagikan", "Bagikan: isi nama tamu, lalu klik Lihat sebagai tamu.", pv(edLeft(shareDlg), -184, 92, shareBox("lihat", NO_NOTE), { lens: [8, 166, 384, 204] })],
    ["2. Pasang Dashboard pasangan milikmu (sekali saja)", "Template > Marketing: pasang Dashboard pasangan, sekali saja.",
      pv(edLeft(marketing()), -184, 92, [...cardXY("dashboard"), 134, 167], { lens: [cardXY("dashboard")[0] - 8, MKY - 8, 150, 245] })],
    ["3. Buat PIN dashboard", "Buat PIN dashboard di jendela NikahKit.", pv(pinCard(0, 0), -180, -240, PIN_FIELD, { lens: [0, 8, 408, 104] })],
    ["4. Serahkan ke pasangan", "Klik ikon WhatsApp, pilih chat pengantin, lalu kirim.", pv(pinCard(0, 0), -180, -240, PIN_MSG_IC, { more: [[PIN_COPIED]], lens: [0, 58, 408, 148] })],
    ["5. Siapkan hari-H (opsional)", "Hari-H: tamu di-check-in dari Dashboard pasangan.", pv(scanScreen(0, 0), -189, 0, [16, 80, 358, 40], { r: 20, lens: [0, 0, 390, 136] })]
  ]),
  "mulai-alur-jualan": checklist("Bagian 5: jualan", "Bagian 5: Jualan", "Langkah 1 sampai 6.", [
    ["1. Pahami alur kerja dengan klien", "Alur dimulai dari klien: buka landing page-mu, lalu klik Pesan undangan.",
      pv(landingTop(0, 0, "Rina WO"), -189, 0, LAND_CTA, { r: 20, lens: [10, 246, 370, 68] })],
    ["2. Isi Profil merek", "Template > Marketing: isi Profil merek, nama bisnis dan WhatsApp.", pv(edLeft(marketing({ open: true })), -184, 92, [101, 300, 253, 104], { lens: [93, 274, 269, 138] })],
    ["3. Pasang Landing page jualan", "Pasang salah satu Landing page (Klasik, Etalase, Langit) di Marketing.", pv(edLeft(marketing()), -184, 92, [...cardXY("landing"), 134, 167], { lens: [cardXY("landing")[0] - 8, MKY - 8, 150, 245] })],
    ["4. Siapkan produk, paket, dan harga di Scalev", "Di toko Scalev, centang ALL E-Payment supaya klien bisa membayar paketmu.",
      pv(storeScrolled() + dim(0, 0, 1440, 900) + payDialog(true, 2) + payTicked, 328, 80, ALLPAY_TICK, { more: [[ALLPAY_ROW]], lens: [531, 372, 348, 68] })],
    ["5. Bagikan form data klien dan proses Pesanan masuk", "Kirim link form ke klien. Pesanannya masuk ke Pesanan masuk.",
      pv(clipped(0, 92, 399, 808, ordersDlg + linkOpen + salinBtn), -184, 92, SALIN_BOX, { lens: [8, LINK_Y - 8, 382, SALIN_BOX[1] + 44 - LINK_Y + 8] })],
    ["6. Tarik saldo hasil penjualan", "Di dasbor Scalev, klik E-Payment. Saldo Active bisa ditarik.",
      pv(scalevApp(0, 0, { active: "E-Payment" }) + head("E-Payment") + genericBody(), 0, 0, svMenuBox("E-Payment", { active: "E-Payment" }), { r: 6, lens: [0, 118, 256, 120] })]
  ]),

  // Istilah: ID undangan (address bar), slug (Settings), tab NikahKit, then the terms (guide card over the preview).
  "mulai-istilah-alamat": (() => {
    const urlX = 166 + tw("app.scalev.com/pages/", 14), idBox = [urlX - 2, 54, tw(ID, 14) + 4, 18];
    const nk = clipped(...LEFT, scalevEditor(0, CT, { tab: "NikahKit", rail: "Template" }) + atY(CT, tplPanel()));
    const CARD = [452, CT + 120, 960, 360], cx = CARD[0] + 28, cy = CARD[1];
    const terms = guideCard(...CARD, "Alamat umum: domain atau subdomain, lalu slug") + text(cx, cy + 86, "https://tokomu.myscalev.com/" + SLUG, { size: 26, fill: C.cocoa }) +
      text(cx, cy + 138, "Tautan pribadi: alamat umum ditambah ?to=Nama", { size: 22, weight: 700, fill: C.accent }) +
      text(cx, cy + 178, ["https://tokomu.myscalev.com/" + SLUG, { t: "?to=Andi", w: 700, fill: C.accent }], { size: 26, fill: C.cocoa });
    const keys = text(cx, cy + 236, "Untuk masuk Dashboard pasangan", { size: 22, weight: 700, fill: C.accent }) +
      text(cx, cy + 276, [{ t: "PIN dashboard", w: 700 }, ": pasangan, pemilik undangan"], { size: 22, fill: C.cocoa }) +
      text(cx, cy + 312, [{ t: "Kode staff", w: 700 }, ": penerima tamu, khusus Tahunan dan Sekali Bayar"], { size: 22, fill: C.cocoa });
    return {
      title: "ID undangan, slug, alamat, dan tautan pribadi",
      base: [win({ tabs: [TAB_ED], url: URL }), editor("Code")],
      els: {
        settings: { svg: clipped(...LEFT, scalevEditor(0, CT, { tab: "Settings" }) + atY(CT, settingsP())), enter: "fade" },
        nk: { svg: nk, enter: "fade", skel: true },
        terms: { svg: terms, enter: "pop", origin: mid(CARD) }, keys
      },
      steps: [
        { caption: "Buka halaman di editor Scalev. Angka di alamat adalah ID undangan.", focus: [TOOLBAR], at: mid(idBox), mark: { box: idBox, r: 3 }, lens: { src: [130, 46, 330, 36] }, dur: 3.6 },
        { caption: "Klik tab Settings di editor Scalev.", focus: [LEFT], at: [ED.tab.Settings[0], CT + ED.tab.Settings[1]], click: true, show: ["settings"], mark: tabBox("Settings", 169, false), lens: { src: [0, CT + 44, 330, 48] } },
        { caption: "Kolom Slug URL berisi slug, bagian akhir alamat: rani-dimas.", mark: SLUG_FIELD(CT), lens: { src: [SLUG_LENS.src[0], CT + SLUG_LENS.src[1], SLUG_LENS.src[2], SLUG_LENS.src[3]] }, dur: 3.6 },
        { caption: "Klik tab NikahKit.", at: TAB_NK, click: true, hide: ["settings"], show: ["nk"], mark: TAB_NK_BOX, lens: { src: [0, CT + 44, 330, 48] }, dur: 3 },
        { caption: "Rail kiri: Template, Gaya, Audio, Media, Lapisan, Konten.", mark: [0, CT + 104, 72, 332], lens: { src: [0, CT + 98, 72, 342] }, dur: 3.6 },
        { caption: "Cocokkan istilah: alamat umum, lalu tautan pribadi berisi nama tamu.", focus: [CARD], show: ["terms"], dur: 4 },
        { caption: "PIN dashboard untuk pasangan, kode staff untuk penerima tamu.", show: ["keys"], dur: 3.8 }
      ]
    };
  })(),

  // Pasang bagian 1: pasang.html, unduh, ikon unduhan, folder Unduhan, ekstrak (Windows, Mac), isi folder, pindah ke Dokumen.
  "gabung-ekstrak-zip": (() => {
    const PURL = "assets.nikahin.workers.dev/brand-assets/nikahkit/pasang.html";
    // pasang.html at 1440 x 815 (measured): main 160..1280; title + download button row; steps list beside the player.
    const y = CT, DL = [1014, y + 65, 237, 52];
    const LI = [[201, 100], [307, 100], [413, 79], [498, 100], [605, 100], [711, 100]];
    const ST = [["Unduh dan ekstrak", "Windows: klik kanan ZIP, Extract All.", "Mac: klik dua kali."], ["Buka chrome://extensions", "Ketik di kolom alamat Chrome, lalu", "Enter."],
      ["Nyalakan Developer mode", "Tombol geser di kanan atas."], ["Klik Load unpacked", "Pilih folder NikahKit yang berisi", "manifest.json, lalu Select."],
      ["NikahKit terpasang", "Jangan hapus atau pindahkan", "foldernya."], ["Masuk di editor Scalev", "Halaman HTML Mode, tab NikahKit,", "Masuk dengan Google."]];
    // The 14px meta line under the button (.meta, right-aligned): text, a grey bar for the date or version, text.
    const meta = (y0, [a, bw, b]) => {
      const xr = 1280 - tw(b, 14), xb = xr - 6 - bw, xa = xb - 6 - tw(a, 14);
      return text(xa, y0 + 142, a, { size: 14, fill: "#6f675f" }) + rect(xb, y0 + 132, bw, 11, { r: 5.5, fill: "#e6e1dc" }) + text(xr, y0 + 142, b, { size: 14, fill: "#6f675f" });
    };
    let page = rect(0, y, W, VIEW, { fill: C.white }) + text(160, y + 104, "Cara pasang NikahKit", { size: 60, fill: C.cocoa, font: PASANG_SERIF }) +
      text(160, y + 148, "Untuk Google Chrome di komputer Windows atau Mac.", { size: 18, fill: "#6f675f" }) +
      meta(y, ["Rilis", 76, "· ZIP ±350 KB · masuk dengan Google"]) +
      rect(...DL, { r: 16, fill: C.cocoa }) + text(1038, y + 97, "Unduh NikahKit", { size: 16, weight: 800, fill: C.white }) + rect(1169, y + 87, 52, 9, { r: 4.5, fill: "rgba(255,255,255,.35)" });
    ST.forEach(([b, ...t], i) => {
      const top = y + LI[i][0];
      if (i === 0) page += rect(160.5, top + 0.5, 319, LI[i][1] - 1, { r: 12, fill: "#f6efe9", stroke: C.cocoa });
      page += circle(190, top + 30, 15, i === 0 ? { fill: C.cocoa } : { stroke: "#6f675f", sw: 1.5 }) + text(190, top + 35, String(i + 1), { size: 14, weight: 800, fill: i === 0 ? C.white : "#6f675f", anchor: "middle" }) +
        text(217, top + 32, b, { size: 17, weight: 700, fill: C.cocoa }) + para(217, top + 56, t, { size: 14.5, fill: "#6f675f", lh: 21 });
    });
    page += rect(508.5, y + 201.5, 771, 482, { r: 16, fill: C.white, stroke: "#d9d3cd" }) + clipped(509, y + 202, 770, 481, rect(509, y + 202, 770, 32, { fill: "#dee1e6" }) +
      rect(518, y + 207, 185, 27, { r: 6, fill: C.white }) + text(530, y + 224, "Tab baru", { size: 11, fill: "#3c4043" }) + [528, 550, 572].map((dx) => circle(dx, y + 250, 5, { fill: "#c4c7c5" })).join("") +
      rect(597, y + 239, 594, 22, { r: 11, fill: "#f1f3f4" }) + line(509, y + 266.5, 1279, y + 266.5, { stroke: "#e3e3e3" }) + text(541, y + 300, "Tab baru", { size: 12, fill: "#5f6368" })) +
      rect(1155, y + 650, 112, 23, { r: 6, fill: "rgba(255,255,255,.9)" }) + text(1163, y + 666, "Simulasi tampilan", { size: 12, fill: "#5f6368" });
    // Unduh NikahKit sends the page to Google's account chooser (same tab), then back here, where the meta line becomes
    // "Unduhan NikahKit <versi> dimulai." and the ZIP downloads (pasang.html: /reseller/session, /install/download).
    const GPX = (W - 440) / 2, GPY = CT + 90, GP_ACCT = [GPX + 32, GPY + 204, 376, 66];
    const gPage = crTop({ tabs: [{ title: "Masuk - Akun Google", active: true }], url: "accounts.google.com" }) + vp(rect(0, CT, W, VIEW, { fill: C.white }) +
      rect(GPX + 0.5, GPY + 0.5, 439, 399, { r: 28, fill: C.white, stroke: "#dadce0" }) + googleCard(GPX, GPY, 440));
    const started = rect(880, y + 126, 410, 24, { fill: C.white }) + meta(y, ["Unduhan NikahKit", 44, "dimulai."]);
    const DLI = [1300, 63], DLI_BOX = [1286, 49, 28, 28];
    const dlIcon = rect(1270, 44, 62, 38, { fill: C.white }) + rect(1244, 46, 34, 34, { r: 17, fill: C.crOmni }) + iconX("download", DLI[0], DLI[1], 18, C.crBlue) + circle(DLI[0], DLI[1], 14, { stroke: C.crBlue, sw: 2 });
    // Chrome's download bubble (kit crDownload, 360x76) under the download icon, with the folder button at its right.
    const BX = 1032, BY = 90, FOLDER = [BX + 330, BY + 38], FOLDER_BOX = [FOLDER[0] - 11, FOLDER[1] - 11, 22, 22];
    const bubble = crDownload(BX, BY, "nikahkit-….zip", { sub: "350 KB" }) + iconX("folder", FOLDER[0], FOLDER[1], 18, C.crIcon);
    const EX = 200, EY = 150, EW = 1040, EH = 620, IX = EX + 220, IY = EY + 110, menuY = IY + 40, XWIN = [EX, EY, EW, EH];
    const content = (path) => rect(EX + 181, EY + 81, EW - 182, EH - 82, { fill: C.white }) + rect(EX + 72, EY + 44, EW - 92, 28, { r: 4, fill: C.white, stroke: "#dcdcdc" }) + text(EX + 84, EY + 63, path, { size: 13, fill: "#1f1f1f" });
    const EXTRACT = [EX + 520, EY + 368, 96, 32], MENU_ROW = [IX + 76, menuY + 46, 208, 30], MAC = [EX + 240, EY + 400, 640, 110];
    return {
      title: "Mengunduh dan mengekstrak ZIP NikahKit",
      base: [win({ tabs: [{ title: "Cara pasang NikahKit · Nikahin", active: true }], url: PURL }), page],
      els: {
        google: { svg: gPage, enter: "fade", skel: true },
        started: { svg: started, enter: "fade" },
        dlIcon: { svg: dlIcon, enter: "pop", origin: DLI },
        bubble: { svg: bubble, enter: "pop", origin: [DLI[0], 90] },
        files: { svg: explorer(EX, EY, EW, EH, { title: "Unduhan", path: "Unduhan", side: "Unduhan" }) + zipIcon(IX, IY, "nikahkit-….zip", true), enter: "pop", origin: mid(XWIN) },
        menu: { svg: shadow(IX + 70, menuY, 220, 168, 6, 2) + rect(IX + 70, menuY, 220, 168, { r: 6, fill: C.white, stroke: "#dcdcdc" }) + rect(...MENU_ROW, { r: 4, fill: "#e5eefb" }) +
          [0, 2, 3, 4].map((k) => rect(IX + 92, menuY + 16 + k * 32, [90, 0, 120, 70, 100][k], 9, { r: 4, fill: BAR })).join("") + text(IX + 92, menuY + 66, "Extract All...", { size: 13, fill: "#1f1f1f", weight: 500 }), enter: "pop", origin: [IX + 70, menuY] },
        extract: { svg: shadow(EX + 160, EY + 120, 580, 300, 8, 3) + rect(EX + 160, EY + 120, 580, 300, { r: 8, fill: C.white, stroke: "#cfd3d8" }) + text(EX + 184, EY + 156, "Extract Compressed (Zipped) Folders", { size: 15, weight: 500, fill: "#1f1f1f" }) +
          rect(EX + 184, EY + 196, 532, 32, { r: 4, fill: C.white, stroke: "#9aa0a6" }) + text(EX + 196, EY + 217, "C:\\Users\\Rina\\Downloads\\nikahkit-…", { size: 13, fill: "#1f1f1f" }) +
          rect(...EXTRACT, { r: 4, fill: "#0067c0" }) + text(EX + 568, EY + 389, "Extract", { size: 13, weight: 500, fill: C.white, anchor: "middle" }) +
          rect(EX + 624, EY + 368, 92, 32, { r: 4, fill: C.white, stroke: "#c4c7c5" }) + text(EX + 670, EY + 389, "Cancel", { size: 13, fill: "#1f1f1f", anchor: "middle" }), enter: "pop", origin: [EX + 450, EY + 270] },
        outer: { svg: folderIcon(IX + 160, IY + 4, "nikahkit-…", true) + rect(IX - 24, IY - 10, 112, 116, { fill: C.white }) + zipIcon(IX, IY, "nikahkit-….zip", false), enter: "pop", origin: [IX + 192, IY + 40] },
        inside: { svg: content("Unduhan › nikahkit-…") + folderIcon(IX, IY + 4, "NikahKit", true), enter: "fade" },
        mac: { svg: guideCard(...MAC) + text(MAC[0] + 28, MAC[1] + 44, "Mac: klik dua kali file ZIP.", { size: 20, weight: 700, fill: C.cocoa }) +
          text(MAC[0] + 28, MAC[1] + 78, "Folder NikahKit langsung muncul di folder Unduhan.", { size: 20, fill: C.cocoa }), enter: "pop", origin: mid(MAC) },
        nkFiles: { svg: content("Unduhan › nikahkit-… › NikahKit") + NK_FILES.map((f, i) => fileIcon(IX + i * 120, IY, f, i === 0)).join("") + text(IX + 4 * 120 + 32, IY + 50, "…", { size: 20, fill: "#9aa0a6", anchor: "middle" }), enter: "fade" },
        moved: { svg: explorer(EX, EY, EW, EH, { title: "Dokumen", path: "Dokumen", side: "Dokumen" }) + DOC_FOLDERS.map((f, i) => folderIcon(IX + i * 120, IY + 4, f, f === "NikahKit")).join(""), enter: "fade" }
      },
      steps: [
        { caption: "Buka halaman Cara pasang NikahKit di Chrome komputer.", focus: [TOOLBAR, [140, CT + 40, 1160, 140]], at: mid(urlBox(PURL)), mark: { box: urlBox(PURL), r: 3 }, lens: { src: [150, 46, 480, 36], at: [120, 200] }, dur: 3 },
        { caption: "Klik Unduh NikahKit. Halaman Google terbuka: klik akunmu.", focus: [[GPX, GPY, 440, 400]], at: mid(DL), click: true, show: ["google"], mark: { box: DL, r: 16 }, lens: { src: [GPX, GPY + 100, 440, 180] }, dur: 3.4 },
        { caption: "Unduhan dimulai: ZIP NikahKit, sekitar 350 KB.", focus: [[880, CT + 50, 420, 120], [1230, 41, 210, 44]], at: mid(GP_ACCT), click: true, hide: ["google"], show: ["started", "dlIcon"],
          mark: GP_ACCT, note: "Rina WO", lens: { src: [880, CT + 50, 420, 110] }, dur: 3.4 },
        { caption: "Buka folder Unduhan: klik ikon unduhan di kanan atas Chrome.", focus: [[BX, 41, 1440 - BX, 44]], at: DLI, click: true, show: ["bubble"], mark: { box: DLI_BOX, r: 14 }, lens: { src: [BX, BY, 360, 76] } },
        { caption: "Klik ikon folder di sebelah nama file. Folder Unduhan terbuka.", focus: [[BX, 41, 1440 - BX, 44], XWIN], at: FOLDER, click: true, show: ["files"], mark: FOLDER_BOX, lens: { src: [BX + 8, BY + 12, 344, 52] }, dur: 3.4 },
        { caption: "Ekstrak ZIP (Windows): klik kanan file ZIP.", focus: [XWIN], at: [IX + 32, IY + 36], click: true, hide: ["bubble"], show: ["menu"], mark: SEL(IX, IY), lens: { src: [IX - 30, IY - 16, 340, 232] } },
        { caption: "Pilih Extract All... (di Windows Indonesia: Ekstrak Semua...).", at: mid(MENU_ROW), click: true, hide: ["menu"], show: ["extract"], mark: MENU_ROW, note: "Extract All..." },
        { caption: "Klik Extract. Muncul folder bernama sama dengan ZIP.", at: mid(EXTRACT), click: true, hide: ["extract"], show: ["outer"], mark: EXTRACT, note: "Extract" },
        { caption: "Buka folder itu. Di dalamnya ada folder NikahKit.", at: [IX + 192, IY + 40], click: true, show: ["inside"], mark: SEL(IX + 160, IY), lens: { src: [IX - 30, IY - 16, 340, 130] } },
        { caption: "Mac: cukup klik dua kali file ZIP. Folder NikahKit langsung muncul.", focus: [MAC], show: ["mac"], dur: 3.4 },
        { caption: "Buka folder NikahKit: harus ada manifest.json, nk-bg.js, pin.html.", focus: [XWIN], at: [IX + 32, IY + 40], click: true, hide: ["mac"], show: ["nkFiles"], mark: SEL(IX, IY), lens: { src: [IX - 30, IY - 16, 520, 130] }, dur: 3.6 },
        { caption: "Seret folder NikahKit ke Dokumen. Jangan disimpan di Unduhan.", at: mid(sideRow(EX, EY, 1)), click: true, show: ["moved"], mark: sideRow(EX, EY, 1), lens: { src: [EX, EY + 86, 180, 106] }, dur: 3.6 }
      ]
    };
  })(),

  // Pasang bagian 2: chrome://extensions, Mode developer, Muat yang belum dibuka, pilih folder, kartu, sematkan.
  "pasang-load-unpacked": (() => {
    const url = "chrome://extensions", dev = devBtnRects(0, CT), TOG = [W - 43, CT + 19, 36, 18];
    const PW = 760, PH = 470, PX = (W - PW) / 2, PY = CT + 130, ROW = [PX + 200, PY + 122, PW - 216, 30], SELECT = [PX + PW - 120, PY + PH - 48, 100, 32];
    const row = (ry, label, sel) => (sel ? rect(PX + 200, ry, PW - 216, 30, { r: 5, fill: "#d3e3fd" }) : "") + iconX("folder", PX + 222, ry + 15, 16, "#e5a531") + text(PX + 242, ry + 20, label, { size: 13, fill: "#1f1f1f", weight: sel ? 600 : undefined });
    const picker = shadow(PX, PY, PW, PH, 10, 4) + rect(PX, PY, PW, PH, { r: 10, fill: C.white, stroke: "#cfd3d8" }) + rect(PX, PY, PW, 44, { r: 10, fill: "#f3f3f3" }) + rect(PX, PY + 34, PW, 10, { fill: "#f3f3f3" }) +
      text(PX + PW / 2, PY + 27, "Pilih folder ekstensi", { size: 13, weight: 600, fill: "#333", anchor: "middle" }) + line(PX, PY + 44.5, PX + PW, PY + 44.5, { stroke: "#e3e3e3" }) +
      rect(PX, PY + 45, 184, PH - 45 - 64, { fill: "#f6f6f6" }) + ["Desktop", "Dokumen", "Unduhan"].map((n, i) => (n === "Dokumen" ? rect(PX + 8, PY + 58 + i * 32, 168, 28, { r: 5, fill: "#e4e4e4" }) : "") + iconX("folder", PX + 26, PY + 72 + i * 32, 15, "#5e8fd8") + text(PX + 44, PY + 77 + i * 32, n, { size: 13, fill: "#1f1f1f" })).join("") +
      text(PX + 204, PY + 74, "Dokumen", { size: 12, weight: 600, fill: "#5e5e5e" }) + DOC_FOLDERS.map((f, i) => row(PY + 88 + i * 34, f, false)).join("") +
      line(PX, PY + PH - 64.5, PX + PW, PY + PH - 64.5, { stroke: "#e3e3e3" }) +
      rect(PX + PW - 232, PY + PH - 48, 100, 32, { r: 6, fill: C.white, stroke: "#c4c7c5" }) + text(PX + PW - 182, PY + PH - 27, "Batal", { size: 13, fill: "#1f1f1f", anchor: "middle" }) +
      rect(...SELECT, { r: 6, fill: "#0a7cff" }) + text(PX + PW - 70, PY + PH - 27, "Select", { size: 13, weight: 600, fill: C.white, anchor: "middle" });
    const PUZ = [W - 100, 63], MX = W - 400, PINAT = [MX + 272, 152], CARD = [376, CT + 165, 416, 252];
    const TOGR = [1150, CT, 290, 60], DEVR = [0, CT + 56, 620, 56], MENUR = [1020, 0, 420, 290];
    const extTop = crTop({ tabs: [{ title: "Ekstensi", active: true, fav: favChrome }], url });
    return {
      title: "Memasang NikahKit lewat Muat yang belum dibuka",
      base: [win({ tabs: [{ title: "Tab baru", active: true }] })],
      els: {
        typed: text(166, 68, url, { size: 14, fill: C.crText }),
        page: { svg: extTop + extPage(0, CT), enter: "fade", delay: 1.3, skel: true },
        devPage: { svg: extTop + extPage(0, CT, { dev: true }), enter: "fade", skel: true },
        picker: { svg: rect(0, CT, W, VIEW, { fill: "rgba(0,0,0,.32)" }) + picker, enter: "pop", origin: [PX + PW / 2, PY + PH / 2] },
        rowSel: row(PY + 122, "NikahKit", true),
        card: extCard(0, CT),
        menu: { svg: shadow(MX, 80, 340, 190, 10, 3) + rect(MX, 80, 340, 190, { r: 10, fill: C.white }) + text(MX + 22, 114, "Ekstensi", { size: 15, weight: 500, fill: C.crText }) +
          nkLogo(MX + 32, 152, 20) + text(MX + 54, 157, "NikahKit", { size: 13, fill: C.crText }) + pinIc(PINAT[0], 152, 17, C.crIcon) + iconX("more-vertical", MX + 310, 152, 17, C.crIcon) +
          line(MX, 196, MX + 340, 196, { stroke: "#e3e3e3" }) + iconX("settings", MX + 32, 232, 17, C.crIcon) + text(MX + 54, 237, "Kelola ekstensi", { size: 13, fill: C.crText }), enter: "pop", origin: [PUZ[0], 80] },
        pinOn: { svg: rect(PINAT[0] - 12, 140, 24, 24, { r: 12, fill: C.crBlueSoft }) + pinIc(PINAT[0], 152, 17, C.crBlue) + rect(W - 168, 44, 50, 38, { fill: C.white }) + rect(W - 196, 46, 34, 34, { r: 17, fill: C.crOmni }) + nkLogo(W - 140, 63, 18), enter: "fade" }
      },
      steps: [
        { caption: "Klik kolom alamat Chrome, ketik chrome://extensions, lalu tekan Enter.", focus: [TOOLBAR], at: [300, 63], click: true, type: [{ id: "typed", n: url.length, box: [166, 52, tw(url, 14), 22] }],
          show: ["typed", "page"], mark: { box: [124, 46, 1184, 34], r: 17 }, lens: { src: [124, 41, 330, 44] }, dur: 3.6 },
        { caption: "Nyalakan Developer mode (Mode developer) di kanan atas sampai biru.", focus: [TOGR, DEVR], at: mid(TOG), click: true, show: ["devPage"], mark: { box: TOG, r: 9 }, lens: { src: [1170, CT + 6, 266, 44] } },
        { caption: "Klik Load unpacked (Muat yang belum dibuka). Pemilih folder terbuka.", focus: [[PX, PY, PW, PH]], at: mid(dev[0]), click: true, show: ["picker"], mark: { box: dev[0], r: 18 }, note: "Muat yang belum dibuka", dur: 3.4 },
        { caption: "Di Dokumen, klik sekali folder NikahKit (berisi manifest.json).", focus: [[PX, PY, PW, PH]], at: [PX + 280, PY + 137], click: true, show: ["rowSel"], mark: { box: ROW, r: 5 }, lens: { src: [PX + 190, PY + 56, 330, 104] }, dur: 3.6 },
        { caption: "Klik Select. Chrome memasang NikahKit dari folder itu.", focus: [CARD], at: mid(SELECT), click: true, hide: ["picker", "rowSel"], show: ["card"], mark: { box: SELECT, r: 6 }, note: "Select" },
        { caption: "Kartu NikahKit muncul dengan sakelar biru menyala.", focus: [CARD], mark: { box: [384 + 353, CT + 203 + 175, 36, 18], r: 9 }, lens: { src: [384, CT + 362, 400, 56] }, dur: 3.4 },
        { caption: "Sematkan (opsional): klik ikon puzzle di kanan atas Chrome.", focus: [MENUR], at: PUZ, click: true, show: ["menu"], mark: { box: [PUZ[0] - 13, 50, 26, 26], r: 13 }, lens: { src: [1040, 90, 340, 106], at: [300, 300] } },
        { caption: "Klik ikon pin di samping NikahKit. Ikonnya tampil di toolbar.", at: PINAT, click: true, show: ["pinOn"], mark: { box: [PINAT[0] - 12, 140, 24, 24], r: 12 }, lens: { src: [1040, 90, 340, 106], at: [300, 300] }, dur: 3.4 }
      ]
    };
  })(),

  // Pasang bagian 3: app.scalev.com, Landing Pages, halaman HTML Mode, tab NikahKit, panel Masuk ke NikahKit.
  "gabung-tab-nikahkit-muncul": (() => {
    const g = GATE_OUT(CT), lp = svMenuBox("Landing Pages", HOME), LPROW = [lp[0], CT + lp[1], lp[2], lp[3]];
    return {
      title: "Tab NikahKit muncul di editor Scalev",
      base: [win({ tabs: [TAB_ED], url: URL }), scalevEditor(0, CT, { tab: "Code" })],
      els: {
        dash: { svg: crTop({ tabs: [{ title: "Scalev", active: true, fav: favScalev }], url: "app.scalev.com" }) + vp(homeVp()), skel: true },
        list: { svg: vp(atY(CT, lpScreen({ h: VIEW }))), enter: "fade", skel: true },
        gate: { svg: gateEl(g), enter: "fade" }
      },
      steps: [
        { caption: "Buka app.scalev.com. Editor sudah terbuka? Muat ulang dengan F5.", focus: [TOOLBAR], at: [330, 63], mark: { box: urlBox("app.scalev.com"), r: 3 }, lens: { src: [124, 44, 300, 40] }, dur: 3 },
        { caption: "Klik menu Landing Pages. Daftar halamanmu tampil.", focus: [[0, CT, 256, VIEW], [256, CT, 1184, 404]], at: [110, CT + lp[1] + 18.5], click: true, show: ["list"], mark: { box: LPROW, r: 6 }, lens: { src: [0, CT + 226, 256, 172] } },
        { caption: "Klik halaman undangan yang memakai HTML Mode. Editor terbuka.", focus: [TOP], at: mid(LP_NAME(CT)), click: true, hide: ["dash", "list"], mark: LP_NAME(CT), note: PAGE, dur: 3.4 },
        { caption: "Klik tab NikahKit di samping Settings.", focus: [LEFT], at: TAB_NK, click: true, show: ["gate"], mark: TAB_NK_BOX, lens: { src: [0, CT + 44, 400, g.area[1] + g.area[3] - CT - 44] } },
        { caption: "Panel menampilkan Masuk ke NikahKit. dan tombol Masuk dengan Google.", mark: g.at.google, lens: { src: g.area }, dur: 3.6 }
      ]
    };
  })(),

  // Masuk dengan Google: editor, tab NikahKit, jendela NikahKit, jendela Google, masuk berhasil.
  "gabung-masuk-google": (() => {
    const g = GATE_OUT(CT);
    const chk = dlg({ state: "checking", msg: null }), out = dlg({ state: "out", msg: null, hint: WAIT_HINT }), inn = dlg({});
    const { x: GX, y: GY, w: GW, h: GH } = GG, ACCT = GOOGLE_ACCT, google = googleWin;
    return {
      title: "Masuk ke NikahKit dengan akun Google",
      base: [win({ tabs: [TAB_ED], url: URL }), editor("Code")],
      els: {
        gate: { svg: gateEl(g), enter: "fade", skel: true },
        dim: { svg: DIM, enter: "fade" },
        chk: { svg: chk.svg, enter: "pop", origin: mid(chk.box) },
        out: { svg: out.svg, enter: "fade", delay: 1 },
        google: { svg: google, enter: "pop", origin: [GX + GW / 2, GY + GH / 2], delay: 1.1 },
        inn: { svg: inn.svg, enter: "fade" }
      },
      steps: [
        { caption: "Buka editor halaman Scalev yang memakai HTML Mode.", focus: [TOOLBAR, [0, CT, W, 44]], at: mid(urlBox(URL)), mark: { box: urlBox(URL), r: 3 }, lens: { src: [0, 44, 480, 88] }, dur: 3 },
        { caption: "Klik tab NikahKit. Panel menampilkan Masuk ke NikahKit.", focus: [LEFT], at: TAB_NK, click: true, show: ["gate"], mark: TAB_NK_BOX, lens: { src: [0, CT + 44, 400, g.area[1] + g.area[3] - CT - 44] } },
        { caption: "Klik Masuk dengan Google. Tertulis Pilih akun di jendela Google yang terbuka.", focus: "none", at: mid(g.at.google), click: true,
          show: ["dim", "chk", "out", "google"], mark: g.at.google, lens: { src: [out.X + 8, out.at.hint[1] - 36, 424, 64] }, dur: 4.4 },
        { caption: "Pilih akun Google: klik akunmu. Jendela Google menutup sendiri.", focus: "none", at: mid(ACCT), click: true, hide: ["google", "chk", "out"], show: ["inn"],
          mark: ACCT, note: "Rina WO", dur: 3.6 },
        { caption: "Lihat jendela NikahKit: email, Keluar, kartu Paket dan Bisnis yang dihubungkan.", focus: [inn.box], mark: inn.at.email, lens: { src: [inn.X + 8, inn.Y + 56, 424, inn.at.licCard[1] + inn.at.licCard[3] + 8 - inn.Y - 56] }, dur: 3.6 },
        { caption: "Di bawah kartu tertulis Sudah masuk. Kembali ke editor Scalev.", mark: inn.at.msg, lens: { src: [inn.X, inn.at.msg[1] - 12, 440, 62] }, dur: 3.4 }
      ]
    };
  })(),

  // Pilih paket (steps): editor, tab NikahKit, Pilih paket di panel, kartu Paket, tabel, Pilih.
  "gabung-pilih-paket": (() => {
    const g = GATE_NONE(CT), d0 = dlg({}), t = table();
    return {
      title: "Membuka tabel Pilih paket di NikahKit",
      base: [win({ tabs: [TAB_ED], url: URL }), editor("Code")],
      els: {
        gate: { svg: gateEl(g), enter: "fade", skel: true },
        dim: { svg: DIM, enter: "fade" },
        d0: { svg: d0.svg, enter: "pop", origin: mid(d0.box) },
        table: { svg: t.frame, enter: "pop", origin: mid(t.box) },
        tableBody: { svg: t.clip("tableBody") + t.body, enter: "pop", origin: mid(t.box) },
        pay: { svg: payTab(), enter: "fade", skel: true }
      },
      steps: [
        { caption: "Buka editor halaman Scalev yang memakai HTML Mode.", focus: [TOOLBAR, [0, CT, W, 44]], at: mid(urlBox(URL)), mark: { box: urlBox(URL), r: 3 }, lens: { src: [0, 44, 480, 88] }, dur: 3 },
        { caption: "Klik tab NikahKit di samping Settings. Panel NikahKit terbuka.", focus: [LEFT], at: TAB_NK, click: true, show: ["gate"], mark: TAB_NK_BOX, lens: { src: [0, CT + 44, 400, g.area[1] + g.area[3] - CT - 44] } },
        { caption: "Akun belum berlangganan? Klik Pilih paket. Muncul kartu Paket.", focus: [d0.box], at: mid(g.at.choose), click: true, show: ["dim", "d0"],
          mark: g.at.choose, lens: { src: g.area }, dur: 3.4 },
        { caption: "Klik Pilih paket di kartu Paket. Tabel Pilih paket muncul.", focus: [t.box], at: mid(d0.at.choose), click: true, hide: ["d0"], show: ["table", "tableBody"], mark: d0.at.choose, note: "Pilih paket", dur: 3.4 },
        { caption: "Baca tabelnya: Bulanan Rp99.000, Tahunan Rp349.000, Sekali Bayar Rp799.000.", focus: [t.box], at: [t.col(1) + 60, t.t0 + 70],
          mark: [t.col(0) + 8, t.t0 + 58, 3 * t.pc - 16, 26], lens: { src: [t.col(0), t.t0 + 34, 3 * t.pc, 86] }, dur: 3.8 },
        { caption: "Tanda silang: kode staff dan impor CSV tidak ada di Bulanan.", at: [t.col(0) + 21, t.rowY[4] + 22],
          mark: [t.tx + 4, t.rowY[4] + 2, 720, t.rowsH[4] + t.rowsH[5] - 4], lens: { src: [t.tx, t.rowY[4] - 4, 728, t.rowsH[4] + t.rowsH[5] + 8], zoom: 1.5 }, dur: 3.8 },
        { caption: "Gulir ke bawah. Custom: kesempatan request desain, 1, 15, atau 50 kali.", focus: [t.box], scroll: { id: "tableBody", dy: t.end },
          at: [t.col(1) + 40, t.rowY[9] - t.end + 27], mark: [t.tx + 4, t.rowY[9] - t.end + 2, 720, t.rowsH[9] - 4],
          lens: { src: [t.tx, t.rowY[9] - t.end - 4, 728, t.rowsH[9] + 8], zoom: 1.5 }, dur: 4.2 },
        { caption: "Gulir ke atas lagi ke baris harga dan tombol Pilih.", focus: [t.box], scroll: { id: "tableBody", dy: -t.end },
          at: mid(t.btns[1]), mark: [t.col(0) + 8, t.t0 + 112, 3 * t.pc - 16, 56], dur: 3 },
        { caption: "Klik Pilih di kolom paket yang kamu mau. Halaman bayar terbuka di tab baru.", focus: [PAY_CARD], at: mid(t.btns[1]), click: true,
          hide: ["table", "tableBody", "dim"], show: ["pay"], mark: t.btns[1], note: "Pilih", dur: 4 }
      ]
    };
  })(),

  // Pilih paket, bayar di tab Scalev, Cek pembayaran, tutup, Periksa lagi.
  "gabung-bayar-paket": (() => {
    const gn = GATE_NONE(CT), t = table();
    const d0 = dlg({}), d1 = dlg({ paid: true, msg: ["Bayar di tab baru, lalu tekan Cek pembayaran."] });
    const d2 = dlg({ ...LIC_ON, msg: ["Langganan aktif. Tekan Periksa lagi di panel."] });
    const tabs2 = crTop({ tabs: [TAB_ED, { title: "nikahin.myscalev.com", active: false, fav: favScalev }], url: URL });
    return {
      title: "Memilih paket dan membayar di Scalev",
      base: [win({ tabs: [TAB_ED], url: URL }), editor("NikahKit", ""), gn.svg],
      els: {
        dim: { svg: DIM, enter: "fade" },
        d0: { svg: d0.svg, enter: "fade" },
        table: { svg: t.svg, enter: "pop", origin: mid(t.box) },
        d1: { svg: d1.svg, enter: "fade" },
        pay: { svg: payTab(), enter: "fade", skel: true },
        tabs2: { svg: tabs2, skel: true },
        d2: { svg: d2.svg, enter: "fade" },
        open: { svg: nkOpen(CT), enter: "fade" }
      },
      steps: [
        { caption: "Klik Pilih paket di kartu Paket. Tabel Pilih paket muncul.", focus: [t.box], at: mid(d0.at.choose), click: true, hide: ["d0"], show: ["table"], mark: d0.at.choose, note: "Pilih paket" },
        { caption: "Klik Pilih di kolom paket yang kamu mau. Halaman bayar terbuka di tab baru.", focus: [PAY_CARD], at: mid(t.btns[1]), click: true, hide: ["table", "dim"], show: ["pay"],
          mark: t.btns[1], note: "Pilih", dur: 3.6 },
        { caption: "Pilih QRIS atau Virtual Account. Bayar sebelum batas waktu.", focus: [PAY_CARD], at: [PAY.x + 120, CT + 284],
          mark: { box: [PAY.x + 24, CT + 266, PAY.w - 48, 196], r: 6 }, lens: { src: [PAY.x + 12, CT + 206, PAY.w - 24, 100], at: [162, 452] }, dur: 3.6 },
        { caption: "Klik Bayar ke Nikahin, lalu ikuti petunjuknya sampai selesai.", at: mid(PAY_BTN), click: true, mark: { box: PAY_BTN, r: 6 }, note: "Bayar ke Nikahin", dur: 3 },
        { caption: "Kembali ke tab editor Scalev. Di kartu Paket ada tombol Cek pembayaran.", focus: [[0, 0, W, 41], d1.box], at: mid(TAB1), click: true, hide: ["pay"], show: ["tabs2", "dim", "d1"],
          mark: { box: TAB1, r: 9 }, lens: { src: [76, 2, 502, 39] }, dur: 3.6 },
        { caption: "Klik Cek pembayaran. Kartu Paket berubah, muncul Langganan aktif.", focus: [d2.box], at: mid(d1.at.paid), click: true, hide: ["d1"], show: ["d2"], mark: d1.at.paid,
          note: "Cek pembayaran", dur: 3.8 },
        { caption: "Tutup jendela NikahKit: klik ×, tekan Esc, atau klik area gelap.", focus: "none", at: mid(d2.at.close), click: true, hide: ["d2", "dim"], mark: d2.at.close, note: "Tutup" },
        { caption: "Klik Periksa lagi di panel. Rail editor NikahKit muncul.", focus: [LEFT], at: mid(gn.at.recheck), click: true, show: ["open"], mark: gn.at.recheck, note: "Periksa lagi", dur: 3.6 }
      ]
    };
  })(),

  // Punya kode uji? (pin.js: prompt("Kode uji"), then "Kode diterima. ..."; the review code grants Bulanan for 30 days).
  "gabung-kode-uji": (() => {
    const d0 = dlg({}), d1 = dlg({ license: ["Paket Bulanan, aktif sampai 13 November 2026."], choose: "Perpanjang atau ganti paket", active: true, msg: ["Kode diterima. Tekan Periksa lagi di panel."] });
    const QW = 448, QX = (W - QW) / 2, QY = CT + 8, QH = 176, code = "KODE-UJI", Q = [QX, QY, QW, QH], INPUT = [QX + 24, QY + 80, 400, 36], OKE = [QX + 360, QY + 128, 64, 32];
    const prompt = shadow(QX, QY, QW, QH, 12, 3) + rect(QX, QY, QW, QH, { r: 12, fill: C.white }) + rect(QX + 24, QY + 24, 200, 10, { r: 5, fill: BAR }) +
      text(QX + 24, QY + 66, "Kode uji", { size: 14, fill: C.crText }) + rect(QX + 24.5, QY + 80.5, 399, 35, { r: 4, fill: C.white, stroke: C.crBlue, sw: 2 }) +
      rect(QX + 280.5, QY + 128.5, 71, 31, { r: 16, fill: C.white, stroke: "#747775" }) + text(QX + 316, QY + 149, "Batal", { size: 13, weight: 500, fill: C.crBlue, anchor: "middle" }) +
      rect(...OKE, { r: 16, fill: C.crBlue }) + text(QX + 392, QY + 149, "Oke", { size: 13, weight: 500, fill: C.white, anchor: "middle" });
    return {
      title: "Memakai kode uji di jendela NikahKit",
      base: [win({ tabs: [TAB_ED], url: URL }), editor("NikahKit", ""), GATE_NONE(CT).svg, DIM],
      els: {
        d0: d0.svg,
        prompt: { svg: prompt, enter: "pop", origin: [QX + QW / 2, QY] },
        code: text(QX + 36, QY + 104, code, { size: 14, fill: C.crText }),
        d1: { svg: d1.svg, enter: "fade" }
      },
      steps: [
        { caption: "Klik Punya kode uji? di bawah kartu Paket. Kotak Kode uji muncul.", focus: [Q], at: mid(d0.at.redeem), click: true, show: ["prompt"], mark: d0.at.redeem, lens: { src: grow(d0.at.licCard, 8) }, dur: 3.4 },
        { caption: "Ketik kode dari tim Nikahin di kotak Kode uji.", focus: [Q], at: [QX + 300, QY + 98], click: true, type: [{ id: "code", n: code.length, box: [QX + 36, QY + 87, tw(code, 14), 22] }], show: ["code"],
          mark: INPUT, lens: { src: [QX + 12, QY + 50, QW - 24, 74] } },
        { caption: "Klik Oke.", focus: [d1.box], at: mid(OKE), click: true, hide: ["prompt", "code", "d0"], show: ["d1"], mark: { box: OKE, r: 16 }, note: "Oke", dur: 3 },
        { caption: "Muncul Kode diterima. Tekan Periksa lagi di panel.", focus: [d1.box], mark: [{ box: d1.at.msg, r: 4 }, { box: d1.at.licCard, r: 8 }], lens: { src: [d1.X, d1.at.msg[1] - 12, 440, 64] }, dur: 3.8 }
      ]
    };
  })(),

  // Hubungkan bisnis Scalev: editor, gate, jendela NikahKit, kartu Bisnis yang dihubungkan, jendela Scalev, Hubungkan ulang, tutup, Periksa lagi.
  "gabung-hubungkan-scalev": (() => {
    const gb = GATE_BIZ(CT);
    const d1 = dlg(LIC_ON), d2 = dlg({ ...LIC_ON, biz: BIZ, msg: ["Bisnis Scalev terhubung."] }), SWR = [SW.x, SW.y, SW.w, SW.h];
    return {
      title: "Menghubungkan bisnis Scalev ke akun NikahKit",
      base: [win({ tabs: [TAB_ED], url: URL }), editor("Code")],
      els: {
        gate: { svg: gateEl(gb), enter: "fade", skel: true },
        dim: { svg: DIM, enter: "fade" },
        d1: { svg: d1.svg, enter: "pop", origin: mid(d1.box) },
        login: { svg: scalevWin(false), enter: "pop", origin: mid(SWR) },
        consent: { svg: scalevWin(true), enter: "fade" },
        d2: { svg: d2.svg, enter: "fade" },
        open: { svg: nkOpen(CT), enter: "fade" }
      },
      steps: [
        { caption: "Buka editor halaman undangan di Scalev. Pastikan halaman sudah disimpan.", focus: [TOOLBAR, [0, CT, W, 44]], at: mid(urlBox(URL)), mark: { box: urlBox(URL), r: 3 }, lens: { src: [0, 44, 480, 88] }, dur: 3 },
        { caption: "Klik tab NikahKit. Panel: Hubungkan bisnis Scalev dulu.", focus: [LEFT], at: TAB_NK, click: true, show: ["gate"], mark: TAB_NK_BOX, lens: { src: [0, CT + 44, 400, gb.area[1] + gb.area[3] - CT - 44] } },
        { caption: "Klik Hubungkan bisnis Scalev di panel. Jendela NikahKit muncul.", focus: [d1.box], at: mid(gb.at.connect), click: true, show: ["dim", "d1"],
          mark: gb.at.connect, lens: { src: gb.area }, dur: 3.4 },
        { caption: "Cari kartu Bisnis yang dihubungkan, paling bawah: Belum terhubung.", focus: [d1.box], at: [d1.X + 360, d1.at.bizCard[1] + 30], mark: { box: d1.at.bizCard, r: 8 }, lens: { src: grow(d1.at.bizCard, 8) } },
        { caption: "Klik Hubungkan bisnis Scalev di kartu itu. Jendela Scalev terbuka.", focus: [d1.box], at: mid(d1.at.connect), click: true, show: ["login"], mark: d1.at.connect, lens: { src: grow(d1.at.bizCard, 8) }, dur: 3.4 },
        { caption: "Masuk ke Scalev bila diminta, dengan akun pemilik bisnis halamanmu.", at: mid(SW_BTN), click: true, hide: ["login"], show: ["consent"],
          mark: [{ box: SW_BTN, r: 6 }, { box: SW_BIZ, r: 8 }], dur: 3.4 },
        { caption: "Setujui akses NikahKit. Ada pilihan bisnis? Pilih bisnis halamanmu.", focus: [d2.box], at: mid(SW_BTN), click: true, hide: ["consent", "d1"], show: ["d2"],
          mark: { box: SW_BTN, r: 6 }, dur: 3.6 },
        { caption: "Kartu menampilkan nama bisnismu, tombolnya jadi Hubungkan ulang.", focus: [d2.box], mark: [{ box: d2.at.bizCard, r: 8 }, { box: d2.at.msg, r: 4 }],
          lens: { src: [d2.X + 8, d2.at.bizCard[1] - 8, 424, d2.at.msg[1] + d2.at.msg[3] - d2.at.bizCard[1] + 16] }, dur: 3.6 },
        { caption: "Tutup jendela NikahKit: klik ×, tekan Esc, atau klik area gelap.", focus: "none", at: mid(d2.at.close), click: true, hide: ["d2", "dim"], mark: d2.at.close, note: "Tutup" },
        { caption: "Klik Periksa lagi di panel. Rail editor NikahKit muncul.", focus: [LEFT], at: mid(gb.at.recheck), click: true, show: ["open"], mark: gb.at.recheck, note: "Periksa lagi", dur: 3.6 }
      ]
    };
  })(),

  // Kreator Nikahin 1: email undangan, Terima Undangan, Login dengan Google, ketentuan Scalev untuk akun baru.
  "gabung-kreator-terima-undangan": (() => {
    const tabs2 = [{ ...MAIL_TAB, active: false }, SV_TAB], LOGIN = [LG.x - 40, CT + 70, LG.w + 80, 500];
    return {
      title: "Menerima undangan Scalev dari bisnis Nikahin",
      base: [win({ tabs: [MAIL_TAB], url: "mail.google.com" }), mailPage()],
      els: {
        top2: { svg: crTop({ tabs: tabs2, url: "app.scalev.com/login" }), skel: true },
        login: { svg: loginPage(), enter: "fade", skel: true },
        google: { svg: googleWin, enter: "pop", origin: [GG.x + GG.w / 2, GG.y + GG.h / 2] },
        dash: { svg: crTop({ tabs: tabs2, url: "app.scalev.com/dashboard" }) + vp(homeVp()), enter: "fade", skel: true },
        dim: { svg: DIM, enter: "fade" },
        terms: { svg: termsDlg(), enter: "pop", origin: mid(TD_BOX) },
        tick: { svg: termsOn, enter: "fade" }
      },
      steps: [
        { caption: "Buka email You are invited to join Scalev dari Scalev.", focus: [[256, CT + 20, 760, 120]], at: mid(MAIL_SUBJ), mark: { box: MAIL_SUBJ, r: 3 }, lens: { src: [256, CT + 30, 420, 104] }, dur: 3.4 },
        { caption: "Klik Terima Undangan. Halaman Login Scalev terbuka di tab baru.", focus: [[0, 0, W, CT], LOGIN], at: mid(MAIL_BTN), click: true, show: ["top2", "login"],
          mark: { box: MAIL_BTN, r: 6 }, note: "Terima Undangan", dur: 3.6 },
        { caption: "Klik Login dengan Google. Jendela Google terbuka.", focus: [LOGIN, [GG.x, GG.y, GG.w, GG.h]], at: mid(LG_GOOGLE), click: true, show: ["google"], mark: LG_GOOGLE,
          lens: { src: [LG.x - 8, CT + 436, LG.w + 16, 96] } },
        { caption: "Klik akun Google yang menerima undangan. Jendela Google menutup.", focus: [TD_BOX], at: mid(GOOGLE_ACCT), click: true, hide: ["google", "login", "top2"],
          show: ["dash", "dim", "terms"], mark: GOOGLE_ACCT, note: "Rina WO", dur: 3.6 },
        { caption: "Akun Scalev baru? Centang I accept all of the changes above.", at: [TD.x + 24, TD.y + 639], click: true, show: ["tick"], mark: TD_CHECK,
          lens: { src: [TD.x, TD.y + 612, TD.w, 120] }, dur: 3.8 },
        { caption: "Klik Accept. Jangan klik Close: akunmu langsung keluar dari Scalev.", at: mid(TD_ACCEPT), click: true, hide: ["terms", "tick", "dim"], mark: TD_ACCEPT,
          note: "Accept", dur: 3.6 },
        { caption: "Kamu sudah masuk Scalev. Lanjut ke kotak bisnis di kiri atas.", focus: [[0, CT, 256, 140]], at: [127.5, CT + 30], mark: { box: [BIZ_BOX[0], CT + BIZ_BOX[1], BIZ_BOX[2], BIZ_BOX[3]], r: 6 },
          lens: { src: [0, CT, 256, 120] }, dur: 3 }
      ]
    };
  })(),

  // Kreator Nikahin 2: Choose Business > Nikahin (Undangan belum diterima): Scalev switches to Nikahin, opens Home and the
  // join offer (Tawaran Bergabung ke Bisnis); nomor HP sendiri, verifikasi, menu Kreator. Under the offer the sidebar is
  // drawn with the Kreator menu (the menu of a not yet accepted membership was not captured).
  "gabung-kreator-bergabung": {
    title: "Bergabung ke bisnis Nikahin sebagai Kreator",
    base: [scalevApp(0, 0, { active: "Home" }), head("Halo, Rina"), genericBody()],
    els: {
      kr: { svg: krApp("Home") + head("Halo, Rina") + genericBody(), enter: "fade", skel: true },
      menu: { svg: bizMenu([{ name: "Rina WO", cur: true }, { name: "Nikahin", invite: true }]), enter: "pop", origin: [127, 67] },
      dim: { svg: dim(0, 0, W, 900), enter: "fade" },
      offer: { svg: tawaran(), enter: "pop", origin: mid(TW_BOX) },
      num: text(TW.x + 125, TW.y + 472, PHONE_NO, { size: 14, fill: "#2d3748" }),
      verify: { svg: verifyWa, enter: "pop", origin: mid(VF_BOX) }
    },
    steps: [
      { caption: "Klik kotak bisnis di kiri atas. Muncul Choose Business.", focus: [[0, 0, 300, 420]], at: mid(BIZ_BOX), click: true, show: ["menu"], mark: { box: BIZ_BOX, r: 6 },
        lens: { src: [6, 62, 244, 309], zoom: 1.5 }, dur: 3.4 },
      { caption: "Klik Nikahin, yang bertanda tanya kuning. Muncul Tawaran Bergabung ke Bisnis.", focus: [TW_BOX], at: mid(BIZ_ROW(1)), click: true, hide: ["menu"], show: ["kr", "dim", "offer"],
        mark: { box: BIZ_ROW(1), r: 6 }, note: "Nikahin", dur: 3.4 },
      { caption: "Isi Nomor Telepon Bisnis dengan nomor HP-mu sendiri.", at: [TW.x + 300, TW.y + 467], click: true, show: ["num"],
        type: [{ id: "num", n: PHONE_NO.length, box: [TW.x + 124, TW.y + 456, tw(PHONE_NO, 14) + 4, 22] }], mark: TW_INPUT, lens: { src: [TW.x, TW.y + 410, TW.w, 90] }, dur: 3.6 },
      { caption: "Klik Bergabung ke Bisnis.", focus: [VF_BOX], at: mid(TW_JOIN), click: true, hide: ["offer", "num"], show: ["verify"], mark: TW_JOIN, note: "Bergabung ke Bisnis" },
      { caption: "Verifikasi nomor HP lewat WhatsApp. Ikuti petunjuk di layar Scalev.", mark: { box: VF_BOX, r: 8 }, at: [720, VF.y + 248], dur: 3.6 },
      { caption: "Bisnis Nikahin terbuka: Home, Landing Pages, Buku Tamu, Checkout Flows.", focus: [[0, 0, 256, 352]], hide: ["verify", "dim"],
        mark: [{ box: BIZ_BOX, r: 6 }, { box: [8, 126, 239, 148], r: 6 }], lens: { src: [0, 0, 256, 280], at: [580, 110] }, dur: 4 }
    ]
  },

  // Kreator Nikahin 3: Landing Pages (hanya halaman sendiri), + Create Landing Page > HTML Sales Page, slug, Simpan.
  "gabung-kreator-buat-halaman": {
    title: "Membuat halaman HTML Sales Page di bisnis Nikahin",
    base: [krApp("Home"), head("Halo, Rina"), genericBody()],
    els: {
      lp: { svg: krApp("Landing Pages") + lpPage(0), enter: "fade", skel: true },
      cmenu: { svg: createMenu(), enter: "pop", origin: [382, 73] },
      ed: { svg: scalevEditor(0, 0, { tab: "Code" }) + pvBlank(), enter: "fade", skel: true },
      simpan: { svg: svSimpan(), skel: true },
      set: { svg: scalevEditor(0, 0, { tab: "Settings" }) + settingsPanel({ pub: false }) + pvBlank(), enter: "fade", skel: true },
      sf: { svg: slugFocus, enter: "fade" },
      slug: slugText(SLUG)
    },
    steps: [
      { caption: "Di bisnis Nikahin, klik Landing Pages. Isinya hanya halaman buatanmu.", focus: [[0, 0, 256, 352], [256, 0, 1184, 520]], at: svMenuAt("Landing Pages", KR), click: true,
        show: ["lp"], mark: krRow("Landing Pages"), lens: { src: [0, 116, 256, 128], at: [520, 330] }, dur: 3.6 },
      { caption: "Klik + Create Landing Page. Muncul empat pilihan.", focus: [[270, 64, 230, 232]], at: mid(CREATE), click: true, show: ["cmenu"], mark: { box: CREATE, r: 6 }, lens: { src: [274, 66, 216, 219], zoom: 1.5 } },
      { caption: "Klik HTML Sales Page. Editor halaman baru terbuka.", focus: [[0, 44, 399, 48]], at: mid(CREATE_ROW(1)), click: true, hide: ["cmenu", "lp"], show: ["ed", "simpan"],
        mark: CREATE_ROW(1), note: "HTML Sales Page", dur: 3.4 },
      { caption: "Klik tab Settings. Bagian DOMAIN / URL berisi Slug URL.", focus: [[0, 44, 399, 48], DOMAIN_ACC], at: ED.tab.Settings, click: true, show: ["set"], hide: ["ed"],
        mark: { box: [161, 52, 69, 28], r: 6 }, lens: { src: [0, 44, 392, 280], at: [300, 40] } },
      { caption: "Isi Slug URL, misalnya rani-dimas.", focus: DOMAIN_ACC, at: [SLUG_BOX[0] + 200, SLUG_BOX[1] + 21], click: true, show: ["sf", "slug"],
        type: [{ id: "slug", n: SLUG.length, box: [48, 285, 76, 22] }], mark: SLUG_BOX, lens: SLUG_LENS, dur: 3.4 },
      { caption: "Klik Simpan. Halaman tersimpan dan punya ID undangan.", focus: [[1183, 44, 257, 48]], at: ED.simpan, click: true, press: "simpan", mark: ED.simpanBox,
        lens: { src: [1180, 44, 260, 50] }, dur: 3.4 }
    ]
  },

  // Kreator Nikahin 4: tab NikahKit, Masuk dengan Google, jendela menutup sendiri (paket aktif), chip Kreator, kartu Bisnis yang dihubungkan.
  "gabung-kreator-masuk": (() => {
    const g = GATE_OUT(CT), chk = dlg({ state: "checking", msg: null }), out = dlg({ state: "out", msg: null, hint: WAIT_HINT });
    const acct = dlg({ license: ["Paket Sekali Bayar, aktif selama layanan Nikahin", "berjalan."], choose: "", active: true });
    const CHIP = [KR_CHIP_BOX[0], CT + KR_CHIP_BOX[1], KR_CHIP_BOX[2], KR_CHIP_BOX[3]], HEAD = [0, CT + 92, 400, 62];
    const cards = [acct.X + 16, acct.at.licCard[1], 360, acct.at.bizCard[1] + acct.at.bizCard[3] - acct.at.licCard[1]];
    return {
      title: "Masuk ke NikahKit sebagai Kreator Nikahin",
      base: [win({ tabs: [TAB_ED], url: URL }), scalevEditor(0, CT, { tab: "Code" }), atY(CT, pvBlank())],
      els: {
        gate: { svg: gateEl(g), enter: "fade", skel: true },
        dim: { svg: DIM, enter: "fade" },
        chk: { svg: chk.svg, enter: "pop", origin: mid(chk.box) },
        out: { svg: out.svg, enter: "fade", delay: 1 },
        google: { svg: googleWin, enter: "pop", origin: [GG.x + GG.w / 2, GG.y + GG.h / 2], delay: 1.1 },
        open: { svg: clipped(...LEFT, atY(CT, tplNew())), enter: "fade", skel: true },
        dim2: { svg: DIM, enter: "fade" },
        acct: { svg: acct.svg, enter: "pop", origin: mid(acct.box) }
      },
      steps: [
        { caption: "Buka editor halaman yang tadi kamu simpan di bisnis Nikahin.", focus: [TOOLBAR, [0, CT, W, 44]], at: mid(urlBox(URL)), mark: { box: urlBox(URL), r: 3 }, lens: { src: [0, 44, 480, 88] }, dur: 3 },
        { caption: "Klik tab NikahKit. Panel menampilkan Masuk ke NikahKit.", focus: [LEFT], at: TAB_NK, click: true, show: ["gate"], mark: TAB_NK_BOX, lens: { src: [0, CT + 44, 400, g.area[1] + g.area[3] - CT - 44] } },
        { caption: "Klik Masuk dengan Google. Tertulis Pilih akun di jendela Google yang terbuka.", focus: "none", at: mid(g.at.google), click: true,
          show: ["dim", "chk", "out", "google"], mark: g.at.google, lens: { src: [out.X + 8, out.at.hint[1] - 36, 424, 64] }, dur: 4.4 },
        { caption: "Pilih akunmu. Paketmu sudah aktif, jadi jendela menutup sendiri.", focus: [LEFT], at: mid(GOOGLE_ACCT), click: true, hide: ["google", "chk", "out", "dim"],
          show: ["open"], mark: GOOGLE_ACCT, note: "Rina WO", dur: 3.8 },
        { caption: "Editor NikahKit terbuka tanpa bayar. Chip akun bertuliskan Kreator.", at: mid(CHIP), mark: { box: CHIP, r: 14 }, lens: { src: HEAD }, dur: 3.6 },
        { caption: "Klik Kreator. Jendela akun NikahKit terbuka.", focus: [acct.box], at: mid(CHIP), click: true, show: ["dim2", "acct"], mark: { box: CHIP, r: 14 }, lens: { src: HEAD } },
        { caption: "Paket Sekali Bayar aktif. Bisnis yang dihubungkan: Belum terhubung, biarkan.", mark: [{ box: acct.at.licCard, r: 8 }, { box: acct.at.bizCard, r: 8 }], lens: { src: cards, zoom: 1.3 }, dur: 4.2 },
        { caption: "Tutup jendela NikahKit: klik ×, tekan Esc, atau klik area gelap.", focus: [LEFT], at: mid(acct.at.close), click: true, hide: ["acct", "dim2"], mark: acct.at.close, note: "Tutup" }
      ]
    };
  })(),

  // Kreator Nikahin 5: kartu Kenang Krisan langsung terpasang (halaman baru dihitung kosong), Media > Unggah foto, Simpan.
  "gabung-kreator-template": {
    title: "Memilih template, mengunggah foto, dan menyimpan",
    base: [PHOTO_DEFS, scalevEditor(0, 0, { rail: "Template" }), pvBlank()],
    els: {
      tpl: { svg: tplNew(), skel: true },
      picked: { svg: nkRail(0, 0, "Template") + rect(72, 92, 327, 808, { fill: C.white }) + kreatorHead("Template") + panelBody(panelBg(), seg(), library(219, "kenang-krisan")), enter: "fade", skel: true },
      pvD: { svg: pvKenang(), enter: "fade", delay: 0.2, skel: true },
      media: { svg: mediaK([]), enter: "fade", skel: true },
      win: { svg: fileWin(false), enter: "pop", origin: [FW.x + FW.w / 2, FW.y] },
      winSel: { svg: fileWin(true), enter: "fade", delay: 0.9 },
      up: { svg: mediaK([4]), enter: "fade", skel: true },
      simpan: { svg: svSimpan(), skel: true }
    },
    steps: [
      { caption: "Panel Template terbuka. Halaman baru masih kosong, jadi tanpa catatan.", focus: [[0, 92, 399, 808]], at: [230, 247], mark: [88, 169, 279, 38], lens: { src: [80, 161, 295, 122], at: [290, 70] }, dur: 3.4 },
      { caption: "Klik kartu template, misalnya Kenang Krisan. Template langsung terpasang.", focus: [[0, 92, 399, 808], [726, 105, 392, 786]], at: mid(KENANG_CARD), click: true,
        hide: ["tpl"], show: ["picked", "pvD"], mark: { box: KENANG_CARD, r: 8 }, dur: 3.8 },
      { caption: "Klik Media di rail kiri. Isinya hanya foto unggahanmu: masih kosong.", focus: [[0, 92, 399, 808]], at: ED.rail.Media, click: true, show: ["media"], mark: { box: [0, ED.rail.Media[1] - 26, 71, 52], r: 0 },
        lens: { src: [0, 96, 384, 116], at: [300, 40] } },
      { caption: "Klik Unggah foto, lalu pilih foto di jendela file.", focus: [[72, 154, 327, 84], FW_BOX], at: mid(UNGGAH), click: true, show: ["win", "winSel"], mark: UNGGAH,
        lens: { src: [80, 161, 295, 70] }, dur: 3.6 },
      { caption: "Klik Buka. Fotomu tampil di Media; foto anggota lain tidak tampil.", focus: [[72, 154, 327, 300], FW_BOX], at: mid(BUKA), click: true, hide: ["win", "winSel"], show: ["up"],
        mark: [{ box: BUKA, r: 6 }, { box: [88, 239, MS, MS], r: 4 }], lens: { src: [80, 230, 295, 110], at: [12, 420] }, dur: 3.6 },
      { caption: "Klik Simpan di kanan atas Scalev.", focus: [[1183, 44, 257, 48]], at: ED.simpan, click: true, press: "simpan", mark: ED.simpanBox, lens: { src: [1180, 44, 260, 50] } }
    ]
  },

  // Kreator Nikahin 6: menu Buku Tamu di bisnis Nikahin, baris undangan milik Kreator.
  "gabung-kreator-buku-tamu": {
    title: "Melihat undangan Kreator di Buku Tamu",
    base: [krApp("Landing Pages"), lpPage(1), lpRow(0, KR_LP)],
    els: { bt: { svg: krApp("Buku Tamu") + bukuTamuK(), enter: "fade", skel: true } },
    steps: [
      { caption: "Di menu kiri bisnis Nikahin, klik Buku Tamu.", focus: [[0, 0, 256, 352], [BT.x - 8, 0, BT.w + 16, 270]], at: svMenuAt("Buku Tamu", KR), click: true, show: ["bt"],
        mark: krRow("Buku Tamu"), lens: { src: [0, 158, 256, 84], at: [520, 330] }, dur: 3.4 },
      { caption: "Undanganmu tampil: Undangan Rani & Dimas /365671 · Belum terbit.", focus: [[BT.x - 8, 92, BT.w + 16, 180]], at: [760, 186], mark: { box: BT_CARD, r: 8 },
        lens: { src: [BT.x, 144, 560, 86] }, dur: 3.8 }
    ]
  },

  // Kreator Nikahin, serah terima: Bagikan > Kelola PIN dashboard, then Buat PIN and the WhatsApp handover icon. Captions
  // are the member scenes' own (pasangan-kelola-pin 1-3, tamu-pin-salin 1-4), word for word: the steps are the same and
  // the narration is shared; only the screens differ (Kreator account, nikahin.id links).
  "gabung-kreator-pin": {
    title: "Membuka Kelola PIN dashboard sebagai Kreator Nikahin",
    base: HO_BASE,
    els: {
      share: { svg: hoShare, enter: "fade", skel: true },
      kelola: { svg: pinBtn(COUPLE_Y), enter: "fade" },
      backdrop: { svg: dim(0, 0, W, 900), enter: "fade" },
      dlg: { svg: HO_A.svg, enter: "pop", origin: mid(HO_A.box) }
    },
    steps: [
      { caption: "Di editor undangan, klik Bagikan di lajur kiri NikahKit.", focus: [0, 92, 399, 808], mark: BAGIKAN_TOOL, note: "Bagikan", at: mid(BAGIKAN_TOOL), click: true, show: ["share", "kelola"] },
      { caption: "Di bawah Untuk pengantin ada bagian PIN dashboard.", focus: [0, COUPLE_Y - 5, 399, 244], mark: [12, COUPLE_Y + 147, 374, 84], lens: { src: [0, COUPLE_Y - 3, 399, 238] },
        at: [200, COUPLE_Y + 109], dur: 3.4 },
      { caption: "Klik Kelola PIN dashboard. Jendela NikahKit terbuka di atas editor.", focus: [HO_A.box], mark: pinBox(COUPLE_Y), note: "Kelola PIN dashboard", at: mid(pinBox(COUPLE_Y)),
        click: true, press: "kelola", show: ["backdrop", "dlg"], dur: 3.6 }
    ]
  },

  "gabung-kreator-pin-salin": {
    title: "Membuat PIN dan mengirim pesan untuk pengantin sebagai Kreator Nikahin",
    base: [...HO_BASE, hoShare, pinBtn(COUPLE_Y), dim(0, 0, W, 900)],
    els: {
      dlgA: { svg: HO_A.svg, skel: true },
      dlgB: { svg: HO_B.svg, enter: "fade", skel: true },
      copied: { svg: HO_C.svg, enter: "fade", skel: true },
      wa: { svg: phoneDesk(hoWa()), enter: "fade", delay: 0.1, skel: true }
    },
    steps: [
      { caption: "Jendela NikahKit terbuka. Baca status PIN: Undangan ini belum punya PIN.", focus: [HO_A.box], mark: { box: HO_A.at.pinCard, r: 8 },
        lens: { src: [HO_A.X + 16, HO_A.at.pinCard[1] + 8, 408, 100] }, dur: 3.4 },
      { caption: "Klik Buat PIN. PIN 6 angka langsung tampil.", focus: [HO_B.at.pinCard, HO_B.at.msg], mark: HO_A.at.create, lens: { src: [HO_B.X + 16, HO_B.at.pinCard[1], 408, 108] },
        at: mid(HO_A.at.create), click: true, hide: ["dlgA"], show: ["dlgB"], dur: 3.6 },
      { caption: "Klik ikon WhatsApp. WhatsApp terbuka dengan pesan sudah terisi.", mark: HO_B.at.handover, lens: { src: [HO_B.X + 16, HO_B.at.pinField[1] - 8, 408, 56], zoom: 1.5 },
        at: mid(HO_B.at.handover), click: true, show: ["copied"], dur: 3.6 },
      { caption: "Pilih chat pengantin, lalu kirim: sapaan, link undangan, dan tautan kelola.", focus: grow(HO_BUBBLE, 8), mark: { box: hoRows(0, 10), r: 8 }, lens: { src: grow(hoRows(0, 10), 6), zoom: 1.6 },
        at: [PHONE.x + 160, PHONE.y + PHONE.h - 33], show: ["wa"], dur: 4.2 },
      { caption: "Di bawahnya PIN, video panduan kirim undangan, dan penutup.", focus: grow(HO_BUBBLE, 8), mark: { box: hoRows(12, 20), r: 8 }, lens: { src: grow(hoRows(12, 20), 6), zoom: 1.6 }, dur: 3.6 }
    ]
  },

  // Kreator Nikahin: Profil merek before the first Landing (a new HTML page in bisnis Nikahin, Template > Marketing). Captions
  // 1, 4 and 6 are the member's jualan-profil-merek captions word for word (same steps; narration shared).
  "gabung-kreator-profil-merek": {
    title: "Mengisi Profil merek sebagai Kreator Nikahin",
    base: KL_BASE,
    els: {
      open: { svg: mkKreatorOpen(), enter: "fade", skel: true },
      nmF: { svg: nkInput(101, 300, 253, "", { focus: true }), enter: "fade" },
      nmB: { svg: rect(97, 296, 261, 44, { fill: C.white }) + nkInput(101, 300, 253, ""), enter: "fade" },
      nm: text(112, 323, "Rina WO", { size: 14 }),
      waF: { svg: rect(97, 364, 261, 44, { fill: C.white }) + nkInput(101, 368, 253, "", { focus: true }), enter: "fade" },
      wa: text(112, 391, "0812 3456 7890", { size: 14 }),
      done: { svg: mkKreator(null), enter: "fade", delay: 0.15, skel: true }
    },
    steps: [
      { caption: "Di Kategori, klik Marketing. Kotak Profil merek terbuka: Belum diisi.", focus: [[72, 153, 327, 747]], at: SEG.marketing, click: true, show: ["open"],
        mark: { box: MARKETING_BOX, r: 4 }, lens: { src: [80, 161, 295, 116] }, dur: 3.4 },
      { caption: "Isi Nama bisnis, misalnya Rina WO.", at: [228, 318], click: true, show: ["nmF", "nm"], type: [{ id: "nm", n: 7, box: [112, 303, tw("Rina WO", 14) + 2, 30] }],
        mark: { box: [101, 300, 253, 36], r: 4 }, lens: { src: [92, 276, 282, 68] }, dur: 3 },
      { caption: "Isi Nomor WhatsApp milikmu.", at: [228, 386], click: true, hide: ["nmF"], show: ["nmB", "waF", "wa"], type: [{ id: "wa", n: 14, box: [112, 371, tw("0812 3456 7890", 14) + 2, 30] }],
        mark: { box: [101, 368, 253, 36], r: 4 }, lens: { src: [92, 344, 282, 88] }, dur: 3.2 },
      { caption: "Logo (opsional): klik Pilih foto untuk memilih gambar dari Media.", mark: { box: KB_LOGO, r: 4 }, lens: { src: [92, 430, 282, 72] }, dur: 3.2 },
      { caption: "Paket dan harga mengikuti paket Nikahin pusat.", mark: { box: KB_HINT_BOX, r: 4 }, lens: { src: grow(KB_HINT_BOX, 8) }, dur: 3 },
      { caption: "Klik Simpan profil. Kotak menutup dengan label Terisi.", at: mid(KB_SAVE), click: true, hide: ["waF"], show: ["done"], mark: { box: KB_SAVE, r: 4 },
        lens: { src: [80, BOX - 8, 295, 64] }, dur: 3.4 }
    ]
  },

  // Kreator Nikahin 7: halaman baru di bisnis Nikahin, Template > Marketing (tiga kartu Landing, tanpa Dashboard), Pasang
  // Landing Klasik, lalu Simpan dan Terbitkan.
  "gabung-kreator-landing": {
    title: "Memasang Landing sebagai Kreator Nikahin",
    base: KL_BASE,
    els: {
      mk: { svg: mkKreator(null), enter: "fade", skel: true },
      dlg: { svg: klDlg, enter: "pop", origin: KL_DLG_O },
      done: { svg: clipped(727, 106, 390, 784, landingTop(727, 106, "Rina WO")) + mkKreator("landing"), enter: "fade", skel: true },
      t1: { svg: nkToast(KL_TOAST), enter: "slide", delay: 0.3 }
    },
    steps: [
      { caption: "Buka halaman HTML baru di bisnis Nikahin, tab NikahKit, lalu Template.", focus: [[0, 92, 399, 808]], at: ED.rail.Template, mark: { box: [0, 104, 71, 52], r: 0 },
        lens: { src: [0, 96, 384, 116], at: [300, 40] }, dur: 3.2 },
      { caption: "Di Kategori, klik Marketing. Profil merek harus berlabel Terisi.", focus: [[72, 153, 327, 747]], at: SEG.marketing, click: true, show: ["mk"],
        mark: [{ box: MARKETING_BOX, r: 4 }, { box: [88, BOX, 279, 50], r: 4 }], lens: { src: [80, 161, 295, 116] }, dur: 3.6 },
      { caption: "Tiga kartu Landing tampil. Paket dan harga Nikahin pusat, komisi 60%.", mark: { box: grow([88, MKY, 279, KL.hint(null)[1] + KL.hint(null)[3] - MKY], 4), r: 6 },
        lens: { src: grow(KL.hint(null), 8), at: [430, 200] }, dur: 4 },
      { caption: "Klik kartu Landing Klasik. Dialog Pasang Landing Klasik muncul.", at: mid(KL.card), click: true, show: ["dlg"], mark: { box: KL.card, r: 8 },
        lens: { src: [548, 396, 344, 56] }, dur: 3.6 },
      { caption: "Klik Pasang. Pratinjau menjadi Landing Klasik dengan nama bisnismu.", at: mid(KL_PASANG), click: true, hide: ["dlg"], show: ["done", "t1"], mark: { box: KL_PASANG, r: 4 },
        lens: { src: [727, 106, 390, 74], zoom: 1.6 }, dur: 3.8 },
      { caption: "Klik Simpan di kanan atas editor Scalev.", at: ED.simpan, click: true, focus: [[1180, 44, 260, 48]], mark: { box: ED.simpanBox, r: 4 }, lens: { src: [1180, 44, 260, 50] }, dur: 3 },
      { caption: "Klik Terbitkan, lalu kirim alamat halamannya ke klien.", at: ED.terbitkan, click: true, focus: [[1180, 44, 260, 48]], mark: { box: ED.terbitkanBox, r: 4 },
        lens: { src: [1180, 44, 260, 50] }, dur: 3.4 }
    ]
  },

  // Papan Kursi Kreator 1: Minta kursi dengan Google (Google in the same tab), antre, undangan terkirim, Buka Gmail.
  "gabung-kreator-kursi-minta": (() => {
    const [P0, PQ, PI] = [KP.out, KP.queued, KP.invited], meBox = (p) => [KX - 24, p.me.top - 8, KW + 48, p.me.h + 16];
    const SAT = (p) => [KX - 24, p.me.top + p.me.h + 24, KW + 48, 115]; // the stats row
    return {
      title: "Meminta kursi Kreator di papan Kursi Kreator",
      base: [win({ tabs: [TAB_KURSI], url: KURSI_URL }), vp(P0.svg)],
      els: {
        google: { svg: googleTab, enter: "fade", skel: true },
        queued: { svg: vp(PQ.svg), enter: "fade", skel: true },
        invited: { svg: vp(PI.svg), enter: "fade", skel: true }
      },
      steps: [
        { caption: "Buka halaman papan Kursi Kreator.", focus: [TOOLBAR, [KX - 24, CT + 100, KW + 48, P0.me.top + P0.me.h - CT - 92]], at: mid(urlBox(KURSI_URL)),
          mark: { box: urlBox(KURSI_URL), r: 3 }, lens: { src: [0, 44, 520, 88] }, dur: 3 },
        { caption: "Klik Minta kursi dengan Google.", focus: [meBox(P0), [GT.x, GT.y, GT.w, 420]], at: mid(P0.me.at.main), click: true, show: ["google"],
          mark: { box: P0.me.at.main, r: 14 }, note: "Minta kursi dengan Google", dur: 3 },
        { caption: "Pilih akunmu. Kursi penuh? Kamu antre dengan nomornya.", focus: [meBox(PQ), SAT(PQ)], at: mid(GT_ACCT), click: true, hide: ["google"], show: ["queued"],
          mark: GT_ACCT, lens: { src: grow(PQ.me.at.text, 12), zoom: 1.6 }, dur: 3.8 },
        { caption: "Kursi kosong: undangan Scalev terkirim, dengan sisa waktu.", focus: [meBox(PI)], hide: ["queued"], show: ["invited"],
          mark: { box: grow(PI.me.at.text, 6), r: 6 }, lens: { src: grow(PI.me.at.text, 12), zoom: 1.15 }, dur: 4 },
        { caption: "Klik Buka Gmail, lalu terima undangan dari Scalev.", at: mid(PI.me.at.main), click: true, mark: { box: PI.me.at.main, r: 14 },
          lens: { src: [KX, PI.me.at.main[1] - 10, 440, 112] }, dur: 3.4 }
      ]
    };
  })(),

  // Papan Kursi Kreator 2: Kursi milikmu, Buka Landing Pages, Kelola undangan, Keluar dari bisnis, aturan 30 menit.
  "gabung-kreator-kursi-milikmu": (() => {
    const [PA, PN] = [KP.active, KP.none], at = PA.me.at, more = at.more, D = PN.at.rules[0][1] - 62 - (CT + 140);
    const meBox = (p) => [KX - 24, p.me.top - 8, KW + 48, p.me.h + 16], rule = (i) => { const [x, y, , h] = PN.at.rules[i]; return [x - 6, y - D - 6, textWidth(RULES[i], 16) + 52, h + 12]; };
    return {
      title: "Memakai dan melepas kursi Kreator",
      base: [win({ tabs: [TAB_KURSI], url: KURSI_URL })],
      els: {
        page: { svg: PA.svg, skel: true },
        none: { svg: PN.svg, enter: "fade", skel: true },
        top: { svg: kursiTop(), skel: true },
        cf: { svg: confirmBox, enter: "pop", origin: [720, CF.y + 20] }
      },
      steps: [
        { caption: "Sudah bergabung? Papan menulis Kursi milikmu.", focus: [meBox(PA)], at: [at.text[0] + 160, at.text[1] + 40], mark: { box: grow(at.text, 4), r: 4 },
          lens: { src: [KX, PA.me.top, 480, 100], zoom: 1.6 }, dur: 3 },
        { caption: "Klik Buka Landing Pages untuk membuat undangan.", at: mid(at.main), click: true, mark: { box: at.main, r: 14 }, lens: { src: [KX, at.main[1] - 10, 460, 68] }, dur: 3 },
        { caption: "Kelola undangan dan Pasang NikahKit ada di bawahnya.", at: mid(more["Kelola undangan"]), mark: [grow(more["Kelola undangan"], 4), grow(more["Pasang NikahKit"], 4)],
          lens: { src: [KX, more["Kelola undangan"][1] - 10, 560, 44] }, dur: 3.2 },
        { caption: "Selesai? Klik Keluar dari bisnis, lalu setujui.", focus: [meBox(PA), [CF.x, CF.y, CF.w, CF_H]], at: mid(more["Keluar dari bisnis"]), click: true, show: ["cf"],
          mark: grow(more["Keluar dari bisnis"], 4), lens: { src: [CF.x, CF.y, CF.w, CF_H], zoom: 1.1 }, dur: 3.4 },
        { caption: "Kursi dilepas. Undangan yang sudah kamu buat tetap tayang.", focus: [meBox(PN)], at: mid(CF_OK), click: true, hide: ["cf"], show: ["none"],
          mark: { box: CF_OK, r: 18 }, lens: { src: [KX, PN.me.top + 8, 480, 84], zoom: 1.6 }, dur: 3.8 },
        { caption: "Aturan papan: ada antrean? Kursi yang diam 30 menit pindah.", focus: [[KX - 24, CT + 120, KW + 48, 300]], scroll: { id: "none", dy: D },
          mark: [rule(2), rule(3)], lens: { src: [KX - 8, rule(2)[1] - 8, 560, 100], zoom: 1.4 }, dur: 4 }
      ]
    };
  })(),

  // Ajukan template dari Canva 1: Situs Web, 20 bagian, Tampilan laptop 60/40, font (infographic).
  "gabung-kreator-canva-desain": {
    title: "Menyiapkan template undangan di Canva",
    bg: C.tint,
    base: [rect(0, 0, 1440, 900, { fill: C.tint }), text(60, 70, "Siapkan template di Canva", { size: 34, weight: 700, fill: C.ink })],
    els: {
      web: { svg: factCard(40, 100, 700, 116, "monitor", "Desain baru jenis Situs Web", ["Di Canva: Situs Web (Website)."]), enter: "pop", origin: [390, 158] },
      secs: { svg: secHead, enter: "fade" },
      ...Object.fromEntries(SECTIONS.map((_, i) => [`s${i}`, { svg: secRow(i), enter: "rise", delay: 0.15 + i * 0.07 }])),
      dev: { svg: devices, enter: "pop", origin: [1090, 305] },
      font: { svg: factCard(780, 540, 620, 150, "type", "Font dari Google Fonts", ["Paling banyak 2: judul dan isi."]), enter: "pop", origin: [1090, 615] }
    },
    steps: [
      { caption: "Di Canva, buat desain baru jenis Situs Web.", focus: "all", show: ["web"], mark: { box: [40, 100, 700, 116], r: 14 }, dur: 3 },
      { caption: "Susun 20 bagian standar, dari Sampul sampai Kaki Halaman.", show: ["secs", ...SECTIONS.map((_, i) => `s${i}`)], mark: { box: SEC_BOX, r: 14 }, dur: 4 },
      { caption: "Tambahkan halaman Tampilan laptop 60/40.", show: ["dev"], mark: { box: DEV_BOX, r: 14 }, dur: 3.4 },
      { caption: "Pakai paling banyak 2 font dari Google Fonts.", show: ["font"], mark: { box: [780, 540, 620, 150], r: 14 }, dur: 3.2 }
    ]
  },

  // Ajukan template dari Canva 2: bagikan tautan, kirim lewat WhatsApp, diperiksa paling lama 7 hari, template siap.
  "gabung-kreator-canva-ajukan": {
    title: "Mengajukan template Canva ke tim Nikahin",
    bg: C.tint,
    base: [rect(0, 0, 1440, 900, { fill: C.tint }), text(60, 76, "Kirim dan tunggu", { size: 34, weight: 700, fill: C.ink })],
    els: {
      ...Object.fromEntries(AJ.map(([ic, t, sub], i) => [`c${i}`, { svg: factCard(...AJ_XY[i], AJ_W, AJ_H, ic, t, sub), enter: "pop", origin: [AJ_XY[i][0] + AJ_W / 2, AJ_XY[i][1] + AJ_H / 2] }])),
      ...Object.fromEntries([0, 1, 2].map((i) => [`a${i}`, { svg: ajArrow(i), enter: "fade", delay: 0.2 }])),
      warn: { svg: ajWarn, enter: "rise", delay: 0.3 }
    },
    steps: [
      { caption: "Klik Bagikan, ubah akses tautan ke bisa mengedit, lalu salin.", focus: "all", show: ["c0"], mark: { box: [...AJ_XY[0], AJ_W, AJ_H], r: 14 }, dur: 3.6 },
      { caption: "Kirim lewat WhatsApp: nama template, dua font, dan Gmail NikahKit.", show: ["a0", "c1"], mark: { box: [...AJ_XY[1], AJ_W, AJ_H], r: 14 }, dur: 4 },
      { caption: "Tim Nikahin memeriksa, paling lama 7 hari. Jangan ubah desainnya.", show: ["a1", "c2", "warn"], mark: [{ box: [...AJ_XY[2], AJ_W, AJ_H], r: 14 }, { box: AJ_WARN, r: 14 }], dur: 4 },
      { caption: "Templatemu muncul hanya di akunmu dan Landing-mu.", show: ["a2", "c3"], mark: { box: [...AJ_XY[3], AJ_W, AJ_H], r: 14 }, dur: 3.4 }
    ]
  },

  // Ajukan template dari Canva 3: bonus 10%, contoh, transfer bersama komisi, kepemilikan.
  "gabung-kreator-canva-bonus": {
    title: "Bonus pemakaian template Kreator",
    bg: C.tint,
    base: [rect(0, 0, 1440, 900, { fill: C.tint }), text(60, 76, "Bonus pemakaian template", { size: 34, weight: 700, fill: C.ink })],
    els: {
      card: { svg: bonusCard, enter: "pop", origin: [360, 300] },
      ex: { svg: bonusEx, enter: "rise", delay: 0.1 },
      ...Object.fromEntries(BONUS_FACTS.map(([ic, t, sub], i) => [`f${i}`, { svg: factCard(...BF_XY(i), BF_W, BF_H, ic, t, sub), enter: "pop", origin: [BF_XY(i)[0] + BF_W / 2, BF_XY(i)[1] + BF_H / 2] }]))
    },
    steps: [
      { caption: "Tiap pesanan lunas yang memilih templatemu: bonus 10%.", focus: "all", show: ["card"], mark: { box: [80, 248, 560, 236], r: 12 }, dur: 3.6 },
      { caption: "Contoh: Paket Lengkap Rp229.000, bonusmu Rp22.900.", show: ["ex"], mark: { box: BONUS_EX, r: 12 }, dur: 3.6 },
      { caption: "Bonus ditransfer bersama komisi, dua hari kerja setelah klien bayar.", show: ["f0", "f1"], mark: { box: [...BF_XY(0), BF_W, BF_H], r: 14 }, dur: 4 },
      { caption: "Desain tetap milikmu dan boleh dipakai di luar Nikahin.", show: ["f2"], mark: { box: [...BF_XY(2), BF_W, BF_H], r: 14 }, dur: 3.4 }
    ]
  },

  // Update: banner (nomor versi tidak ditampilkan), unduh, ekstrak, salin, timpa folder lama, ↻ di chrome://extensions, muat ulang.
  "gabung-update": (() => {
    const tabsEd = [TAB_ED, { title: "Ekstensi", active: false, fav: favChrome }];
    const tabsExt = [{ ...TAB_ED, active: false }, { title: "Ekstensi", active: true, fav: favChrome }];
    const EX = 200, EY = 150, EW = 1040, EH = 620, IX = EX + 220, IY = EY + 110, XWIN = [EX, EY, EW, EH];
    const files = (sel) => NK_FILES.map((f, i) => fileIcon(IX + i * 130, IY, f, sel)).join("");
    const RX = EX + 250, RY = EY + 160, REPL = [RX + 24, RY + 80, 492, 52];
    const replace = shadow(RX, RY, 540, 250, 8, 3) + rect(RX, RY, 540, 250, { r: 8, fill: C.white, stroke: "#cfd3d8" }) + rect(RX + 24, RY + 30, 260, 12, { r: 6, fill: BAR }) +
      rect(...REPL, { r: 6, fill: "#e5eefb", stroke: "#99c9ef" }) + iconX("check", RX + 48, RY + 106, 18, "#0067c0", 2.5) + text(RX + 72, RY + 111, "Replace the files in the destination", { size: 14, weight: 500, fill: "#1f1f1f" }) +
      rect(RX + 24, RY + 146, 492, 40, { r: 6, fill: C.white }) + rect(RX + 72, RY + 162, 180, 9, { r: 4, fill: BAR });
    const UPD = nkBtnBox(100, CT + 223, "Update", { icon: "download", w: 86 }), NEWPATH = "Unduhan › nikahkit-… › NikahKit", PATHBOX = [EX + 82, EY + 50, tw(NEWPATH, 13) + 4, 18];
    const CARD = [376, CT + 165, 416, 252], STRIP = [0, 0, W, 41];
    return {
      title: "Memperbarui NikahKit ke versi terbaru",
      base: [win({ tabs: tabsEd, url: URL }), editor("NikahKit", "Template"), nkOpen(CT, { banner: true })],
      els: {
        hint: { svg: nkOpen(CT, { banner: true, hint: true }), enter: "fade", skel: true },
        newWin: { svg: explorer(EX, EY, EW, EH, { title: "NikahKit", path: NEWPATH, side: "Unduhan" }) + files(false), enter: "pop", origin: mid(XWIN) },
        sel: { svg: files(true), enter: "fade", delay: 0.9 },
        old: { svg: explorer(EX, EY, EW, EH, { title: "NikahKit", path: "Dokumen › NikahKit", side: "Dokumen" }) + files(false), enter: "fade" },
        replace: { svg: replace, enter: "pop", origin: [RX + 270, RY + 125], delay: 0.9 },
        pasted: { svg: files(true), enter: "fade" },
        ext: { svg: crTop({ tabs: tabsExt, url: "chrome://extensions" }) + vp(extPage(0, CT, { dev: true, card: true })), enter: "fade", skel: true },
        code: { svg: crTop({ tabs: tabsEd, url: URL }) + vp(editor("Code")), enter: "fade", skel: true },
        after: { svg: clipped(...LEFT, scalevEditor(0, CT, { tab: "NikahKit", rail: "Template" }) + nkOpen(CT)), enter: "fade" }
      },
      steps: [
        { caption: "Ada versi baru? Banner kuning muncul di panel. Tidak ada? Bantuan, Cek update.", focus: [grow(BANNER(CT), 8)], at: [mid(UPD)[0] + 60, UPD[1] - 30], mark: BANNER(CT),
          lens: { src: [80, CT + 161, 296, 116] }, dur: 3.6 },
        { caption: "Klik Update. ZIP terunduh, banner menampilkan petunjuk singkat.", focus: [[80, CT + 161, 296, 156]], at: mid(UPD), click: true, show: ["hint"], mark: UPD, lens: { src: [80, CT + 161, 296, 156] }, dur: 3.4 },
        { caption: "Ekstrak ZIP baru, lalu buka folder NikahKit yang baru.", focus: [XWIN], at: [IX + 300, IY + 220], show: ["newWin"], mark: PATHBOX, lens: { src: [EX, EY + 36, 420, 50] } },
        { caption: "Pilih semua isinya (Ctrl+A atau Cmd+A), lalu salin (Ctrl+C atau Cmd+C).", at: [IX + 420, IY + 240], show: ["sel"], mark: [IX - 22, IY - 8, 3 * 130 + 108, 112],
          lens: { src: [IX - 30, IY - 16, 520, 130] }, dur: 3.6 },
        { caption: "Buka folder NikahKit lama, misalnya di Dokumen. Tempel (Ctrl+V).", at: mid(sideRow(EX, EY, 1)), click: true, hide: ["newWin", "sel"], show: ["old", "replace"], mark: sideRow(EX, EY, 1),
          lens: { src: [EX, EY + 86, 180, 106] }, dur: 3.6 },
        { caption: "Pilih Replace the files in the destination: ganti semua file.", at: mid(REPL), click: true, hide: ["replace"], show: ["pasted"], mark: { box: REPL, r: 6 }, note: "Replace the files in the destination", dur: 3.4 },
        { caption: "Buka chrome://extensions di tab Ekstensi.", focus: [[0, 0, 600, 41], CARD], at: mid(TAB2), click: true, hide: ["old", "pasted"], show: ["ext"], mark: { box: TAB2, r: 9 }, lens: { src: [76, 2, 502, 39] } },
        { caption: "Klik ↻ di kartu NikahKit, di samping sakelar.", focus: [CARD], at: RELOAD, click: true, mark: { box: [RELOAD[0] - 14, RELOAD[1] - 14, 28, 28], r: 14 }, lens: { src: [384, CT + 350, 400, 64] } },
        { caption: "Kembali ke tab editor, lalu tekan F5 (Cmd+R di Mac) untuk memuat ulang.", focus: [[0, 0, 600, 41], [0, CT + 44, 400, 48]], at: mid(TAB1), click: true, hide: ["ext"], show: ["code"], mark: { box: TAB1, r: 9 }, lens: { src: [76, 2, 502, 39] } },
        { caption: "Klik tab NikahKit. Banner update hilang: NikahKit sudah versi terbaru.", focus: [LEFT], at: TAB_NK, click: true, show: ["after"], mark: TAB_NK_BOX, lens: { src: [0, CT + 44, 400, 166] }, dur: 3.8 }
      ]
    };
  })()
};
