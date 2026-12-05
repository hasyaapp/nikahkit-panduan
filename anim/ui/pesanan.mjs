// Pesanan masuk dialog of the NikahKit panel (nikahkit/src/ui/orders.jsx), covering rail and panel (x 0..399) of the
// Scalev editor at 0,0. Measured from /tmp/ref/editor-pesanan.png (boxes, rows, badges); the open states (Tempel data
// pesanan, Link form klien, Hapus?) follow orders.jsx and base.css at the same metrics. Example data only.
// Intro and status lines are .nk-lead (margin 0 0 12px; the measured .nk-hint had 4px above and none below), so the
// line sits LEAD_UP higher and everything under it D lower than in the screenshot.
import { C, icon, iconX, rect, text, para, line, group, wrap, textWidth } from "../lib.mjs";
import { nkDialogHead, nkBtn, nkBtnBox, nkHint, nkBadge, nkBadgeBox, nkAcc } from "./kit.mjs";

// A badge right-aligned at `right` (Terisi, Baru, Sudah diisi, Dipakai...): tone ok | todo | off | plain. Its box for a
// mark: kit nkBadgeBox(right, y, label, { end: true }).
const TONE = { ok: [C.okSoft, C.ok], todo: [C.warnSoft, C.warnStrong], off: [C.mutedBg, C.text], plain: ["none", C.strong] };
export const badgeAt = (right, y, label, tone) => nkBadge(right, y, label, { fill: TONE[tone][0], fg: TONE[tone][1], end: true });
// Inbox count on the panel head's inbox icon (.nk-inbox__count: top 2, right 0 of the 36px icon button centred at cx;
// the member's head has it at 236, a Kreator's at KR_INBOX).
export const inboxCount = (n, cx = 236) => rect(cx + 2, 106, 16, 16, { r: 8, fill: C.danger }) + text(cx + 10, 118, n, { size: 10, weight: 600, fill: C.white, anchor: "middle" });

// One order row: couple, meta line, badge, trash icon. Rows start at ROW1 / ROW2 (57 px each).
export function orderRow(y, couple, meta, badge) {
  return text(28, y + 26, couple, { size: 14, weight: 600 }) + text(28, y + 42, meta, { size: 10, fill: C.text }) + badge + icon("trash", 357, y + 28, 18, C.text);
}
const LEAD_UP = 4, D = 12 - LEAD_UP;
export const LIST_Y = 189 + D, ROW1 = LIST_Y + 1, ROW2 = ROW1 + 57;
// Bars of the two closed boxes under the list (Tempel data pesanan, Link form klien) and the Isi undangan button.
export const PASTE_Y = 319 + D, LINK_Y = 377 + D, ISI_Y = 488 + D;
export const ROW_A = ["Rani & Dimas", "Basic + QR check-in tamu · 14 Okt, 10.20"], ROW_B = ["Ayu & Fajar", "Premium · 2 Okt, 09.00"];
// .nk-box summary row, closed (the kit accordion bar, 366 wide at x 16).
export const boxRow = (y, l) => nkAcc(16, y, 366, l);
const ordersTop = nkDialogHead(0, 0, "Pesanan masuk") + nkHint(16, 181 - LEAD_UP, "Klik nama untuk mengisi undangan.");
// The dialog with two orders (Baru, Sudah diisi) and both boxes closed.
export const ordersDlg = ordersTop + rect(16.5, LIST_Y + 0.5, 365, 113, { r: 4, fill: C.white, stroke: C.line }) + line(17, ROW2 - 0.5, 381, ROW2 - 0.5) +
  orderRow(ROW1, ...ROW_A, badgeAt(331, ROW1 + 19, "Baru", "todo")) + orderRow(ROW2, ...ROW_B, badgeAt(331, ROW2 + 19, "Sudah diisi", "ok")) + boxRow(PASTE_Y, "Tempel data pesanan") + boxRow(LINK_Y, "Link form klien");
// ordersDlg for the steps that read a row (jualan-pesanan-masuk): the client's Catatan untuk tim under the first order
// (orders.jsx .nk-order__notes, styles.js: 12 px text on a 16 px line, 4 px below the row's first line and 4 px above its
// bottom padding), so that row is NOTE_H higher and the second row and both boxes sit NOTE_H lower.
export const NOTE_H = 24, NOTE_Y = ROW1 + 56, ROW2N = ROW2 + NOTE_H;
export const ordersNoted = ordersTop + rect(16.5, LIST_Y + 0.5, 365, 113 + NOTE_H, { r: 4, fill: C.white, stroke: C.line }) + line(17, ROW2N - 0.5, 381, ROW2N - 0.5) +
  orderRow(ROW1, ...ROW_A, badgeAt(331, ROW1 + 19, "Baru", "todo")) + text(28, NOTE_Y + 12, "Catatan: Nama ayah pakai gelar H.", { size: 12, fill: C.text }) +
  orderRow(ROW2N, ...ROW_B, badgeAt(331, ROW2N + 19, "Sudah diisi", "ok")) + boxRow(PASTE_Y + NOTE_H, "Tempel data pesanan") + boxRow(LINK_Y + NOTE_H, "Link form klien");

// Over ordersDlg: Tempel data pesanan open (OrderPaste), empty or with a pasted message (PASTE_AREA); Isi undangan at (28, ISI_Y).
export const PASTE_AREA = [28, PASTE_Y + 62, 341, 95];
export const pasteOpen = (filled) => rect(16, PASTE_Y - 4, 366, 300, { fill: C.white }) + rect(16.5, PASTE_Y + 0.5, 365, 214, { r: 4, fill: C.white, stroke: C.line }) +
  icon("chevron-down", 38, PASTE_Y + 25, 18, C.strong) + text(59, PASTE_Y + 30, "Tempel data pesanan", { size: 14, weight: 500 }) +
  rect(PASTE_AREA[0] + 0.5, PASTE_AREA[1] + 0.5, 340, 94, { r: 4, fill: C.white, stroke: filled ? C.primary : C.field, sw: filled ? 2 : 1 }) +
  (filled ? para(38, PASTE_Y + 82, ["Desain: Dasar", " ", "*Pemesan*", "Nama: Rani Kusuma"], { size: 14, fill: C.strong, lh: 20 })
    : para(38, PASTE_Y + 82, ["Tempel pesan WhatsApp dari klien"], { size: 14, fill: C.faint, lh: 20 })) +
  group({ opacity: filled ? 1 : 0.5 }, nkBtn(28, ISI_Y, "Isi undangan")) + boxRow(PASTE_Y + 226, "Link form klien");
// Over ordersDlg: Link form klien open (lead, link text box); salinBtn is its Salin link form button. The lead inside
// the box body is .nk-lead too (one line): the text LEAD_UP higher, the link box under it after the 12 px gap.
const LT = LINK_Y + 70 - LEAD_UP, LU = LINK_Y + 99 + D - 16;
export const linkOpen = rect(16.5, LINK_Y + 0.5, 365, LU + 102 - LINK_Y, { r: 4, fill: C.white, stroke: C.line }) + icon("chevron-down", 38, LINK_Y + 25, 18, C.strong) + text(59, LINK_Y + 30, "Link form klien", { size: 14, weight: 500 }) +
  para(28, LT, ["Kirim ke klien. Isiannya masuk ke daftar ini."], { size: 12, fill: C.faint, lh: 16 }) +
  rect(28, LU, 341, 52, { r: 4, fill: C.mutedBg }) + text(38, LU + 22, "https://nikahin.id/order?", { size: 12, mono: true }) + text(38, LU + 40, "k=rn7kq4mx", { size: 12, mono: true });
export const SALIN_Y = LU + 58;
export const salinBtn = nkBtn(28, SALIN_Y, "Salin link form", { variant: "quiet", icon: "copy" }), SALIN_BOX = nkBtnBox(28, SALIN_Y, "Salin link form", { icon: "copy" });
// Hapus: the trash of row 2 becomes a red Hapus? button (nk-btn--danger, HAPUS_BOX) and the badge moves left of it;
// afterDelete is the list with only row 1.
const HAPUS_W = nkBtnBox(0, 0, "Hapus?")[2];
export const HAPUS_BOX = nkBtnBox(375 - HAPUS_W, ROW2 + 10, "Hapus?");
export const hapusRow = rect(17, ROW2 + 1, 364, 55, { fill: C.primarySoft }) + text(28, ROW2 + 26, ROW_B[0], { size: 14, weight: 600 }) + text(28, ROW2 + 42, ROW_B[1], { size: 10, fill: C.text }) +
  badgeAt(HAPUS_BOX[0] - 8, ROW2 + 19, "Sudah diisi", "ok");
export const hapusBtn = nkBtn(HAPUS_BOX[0], HAPUS_BOX[1], "Hapus?", { variant: "danger" });
export const afterDelete = rect(15, LIST_Y - 3, 368, 400, { fill: C.white }) + rect(16.5, LIST_Y + 0.5, 365, 56, { r: 4, fill: C.white, stroke: C.line }) + orderRow(ROW1, ...ROW_A, badgeAt(331, ROW1 + 19, "Baru", "todo")) +
  boxRow(LIST_Y + 73, "Tempel data pesanan") + boxRow(LIST_Y + 131, "Link form klien");

// A Kreator's Pesanan masuk (orders.jsx Sales, styles.js .nk-box[open]): one order from the Landing, then Penjualan
// katalog open (the total commission on its title row, the lead, the paid orders with their data status and commission,
// Buka /slug), then Tempel data pesanan and Link form klien closed. Example sales: the three Nikahin packages at 60%;
// Ayu Lestari has not filled the form yet (Belum isi data), so hers is the link the steps copy (SALES_COPY).
export const KR_ROW = ["Rani & Dimas", "Undangan Inti · 19 Okt, 10.20"];
const SALES = [["Rani Kusuma", "Undangan Inti · 19 Okt, 09.55", "Rp77.400", true], ["Ayu Lestari", "Paket Lengkap · 12 Okt, 14.05", "Rp137.400", false],
  ["Dewi Lestari", "Paket Istimewa · 3 Okt, 19.30", "Rp227.400", true]];
const COPY_ROW = SALES.findIndex((r) => !r[3]);
export const SALES_COPY = SALES[COPY_ROW][0];
const SALES_TOTAL = "Rp442.200", SALES_LEAD = wrap("3 pesanan lunas. Komisi 60% dari harga paket setelah diskon.", 342, 12, 400, textWidth);
// A paid order row (.nk-orders__row, 4 px padding): the .nk-order column holds name 20, meta 14 and the status badge 18
// with 2 px gaps (56), so the row is 64 high; the commission badge and the 36 px copy button centre on it.
const SR = 64, SRS = SR + 1, status = (ok) => (ok ? ["Data masuk", "ok"] : ["Belum isi data", "todo"]);
// Box geometry: summary 50, body padding 12, lead 16 per line + 12, list rows SR + 1 px rules + 16, the button 36.
const SY = LIST_Y + 73, LEAD_Y = SY + 63, SL_Y = LEAD_Y + SALES_LEAD.length * 16 + 12, SL_H = SALES.length * SRS + 1, BUKA_Y = SL_Y + SL_H + 16, SH = BUKA_Y + 36 + 12 - SY;
const rowY = (i) => SL_Y + 1 + i * SRS;
// Boxes the steps mark: the whole box, the total badge, the lead, the paid orders, each row's status badge, the
// Salin link form icon button of the Belum isi data row (nk-iconbtn 36 px at the row's right, 6 px padding), Buka /rina-wo.
export const SALES_AT = { box: [16, SY, 366, SH], total: nkBadgeBox(369, SY + 16, SALES_TOTAL, { end: true }), lead: [28, LEAD_Y - 1, 342, SALES_LEAD.length * 16 + 2],
  list: [28, SL_Y, 342, SL_H], status: SALES.map((r, i) => nkBadgeBox(40, rowY(i) + 42, status(r[3])[0])), copy: [327, rowY(COPY_ROW) + 14, 36, 36], buka: [28, BUKA_Y, 342, 36] };
// One paid order: name, meta, status badge, commission badge, then the copy icon (badge ends 8 px left of the 36 px button).
const salesRow = (y, [name, meta, fee, ok]) => { const [label, tone] = status(ok);
  return text(40, y + 20, name, { size: 14, weight: 600 }) + text(40, y + 36, meta, { size: 10, fill: C.text }) + nkBadge(40, y + 42, label, { fill: TONE[tone][0], fg: TONE[tone][1] }) +
    badgeAt(319, y + 23, fee, "ok") + icon("copy", 345, y + 32, 18, C.text); };
const salesBox = rect(13, SY - 3, 372, SH + 6, { r: 7, fill: C.primarySoft }) + rect(16.5, SY + 0.5, 365, SH - 1, { r: 4, fill: C.white, stroke: C.primary }) +
  icon("chevron-down", 38, SY + 25, 18, C.strong) + text(59, SY + 30, "Penjualan katalog", { size: 14, weight: 500 }) + badgeAt(369, SY + 16, SALES_TOTAL, "ok") +
  para(28, LEAD_Y + 11, SALES_LEAD, { size: 12, fill: C.faint, lh: 16 }) + rect(28.5, SL_Y + 0.5, 341, SL_H - 1, { r: 4, fill: C.white, stroke: C.line }) +
  SALES.map((r, i) => (i ? line(29, SL_Y + i * SRS + 0.5, 369, SL_Y + i * SRS + 0.5) : "") + salesRow(rowY(i), r)).join("") +
  rect(28.5, BUKA_Y + 0.5, 341, 35, { r: 4, fill: C.surface, stroke: C.line }) + iconX("link", 48, BUKA_Y + 18, 16, C.strong) + text(64, BUKA_Y + 22, "Buka /rina-wo", { size: 12, weight: 500, fill: C.strong });
export const KR_PASTE_Y = SY + SH + 8;
export const kreatorOrders = ordersTop + rect(16.5, LIST_Y + 0.5, 365, 56, { r: 4, fill: C.white, stroke: C.line }) + orderRow(ROW1, ...KR_ROW, badgeAt(331, ROW1 + 19, "Baru", "todo")) +
  salesBox + boxRow(KR_PASTE_Y, "Tempel data pesanan") + boxRow(KR_PASTE_Y + 58, "Link form klien");
