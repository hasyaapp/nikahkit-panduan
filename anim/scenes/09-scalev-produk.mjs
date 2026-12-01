// Scalev product setup scenes for scalev/produk-dan-harga: Settings > Verifikasi, Create Product (paket with three
// variants, add-on with one variant), the "Your Product is live" dialog, Order Bump Settings with the Pilih Produk Varian
// picker. Measured from the live dashboard (1 Des 2026, 1892 x 952 at DPR 1, qa-final/scalev-produk/*.png): CSS px are
// world px; the onboarding banner on top (58 px) is left out, so page y = shot y - 58; content centred in the main area
// moves left by 226 (1892 → 1440), content pinned right by 452; dialogs are centred in the 900 high world.
// Sample data replaces the account's (Ngundang → Rina WO, ngundang.myscalev.com → tokomu.myscalev.com).
// Inferred (not captured): the fields under Satu Varian (drawn like one variant of Daftar Varian), the done state of a
// verification step (a green check instead of its number), the lower part of an Order Bump (Tambah Gambar, Auto Centang
// Order Bump, + Tambah Order Bump (1/3)), the picker rows for add-on products, the Products list after Finish. Each
// variant of Daftar Varian is drawn with Tipe Harga and Harga (Rp) / Kode SKU only (Tipe Akses, Benefit and its
// Description are left out to keep the three prices on one screen).
import { C, rect, text, line, circle, group, clipped, shadow, icon, iconX, textWidth, mid, clamp } from "../lib.mjs";
import { scalevApp, svMenuBox, svMenuAt, dim } from "../ui/kit.mjs";
import { SVC, head, genericBody, bar } from "../ui/scalev.mjs";

// ---- shared pieces --------------------------------------------------------------------------------------------------
const BLUE = "#4497ca", RING = "#3b9ad5", PAGE = "#f3f5f9", LINE = "#e3e6ea", FIELD = "#f6f9fc";
// Sidebar as on the live dashboard (1 Des 2026): Products is a folder with Products, Bundles, Inventory.
const MENU = [["Home", "home", ["Home", "Insights", "Web Analytics"]], ["E-Payment", "banknote"], ["Products", "package", ["Products", "Bundles", "Inventory"]],
  ["Landing Pages", "file-text"], ["Buku Tamu", "book-open"], ["Checkout Flows", "route"], ["Orders", "receipt", 1], ["Subscriptions", "refresh-ccw"],
  ["Ads & WhatsApp", "megaphone", 1], ["Stores", "store"], ["Customers", "users"], ["Mailev", "mailev", 0, "ext"], ["Waylev", "waylev", 0, "ext"]];
const HOME = { active: "Home", menu: MENU }, PRODS = { active: "Products", menu: MENU };
const homeScreen = scalevApp(0, 0, HOME) + head("Halo, Rina") + genericBody();
const shell = (active, title) => scalevApp(0, 0, { active, menu: MENU }) + head(title);
// Text by its vertical centre (as measured), and the pieces Scalev's forms are built from.
const t = (x, cy, s, size = 14, o = {}) => text(x, +(cy + size * 0.36).toFixed(1), s, { size, fill: SVC.title, ...o });
const field = (x, y, w, h = 40, o = {}) => rect(x + 0.5, y + 0.5, w - 1, h - 1, { r: 4, fill: o.fill ?? FIELD, stroke: o.stroke ?? LINE, sw: o.sw ?? 1 });
const label = (x, cy, s, req) => t(x, cy, s, 12, { weight: 500, fill: SVC.sub }) + (req ? t(x + textWidth(s, 12, 500) + 4, cy, "*", 12, { fill: SVC.red }) : "");
const radio = (cx, cy, on) => (on ? circle(cx, cy, 9, { fill: "#d6ebf7" }) + circle(cx, cy, 6.5, { fill: RING }) : circle(cx, cy, 8, { fill: C.white, stroke: LINE }));
const choice = (x, y, w, h, title, on, sub) => rect(x + 0.5, y + 0.5, w - 1, h - 1, { r: 4, fill: FIELD, stroke: on ? RING : LINE }) +
  (sub ? t(x + 13, y + h / 2 - 8, title, 13, { weight: 600 }) + t(x + 13, y + h / 2 + 10, sub, 12, { fill: SVC.sub }) : t(x + 13, y + h / 2, title, 14, { weight: 500 })) + radio(x + w - 20, y + h / 2, on);
const toggle = (x, cy, on) => rect(x, cy - 8, 31, 16, { r: 8, fill: on ? RING : "#cfd4da" }) + circle(on ? x + 23 : x + 8, cy, 6, { fill: C.white });
const btn = (b, s, o = {}) => rect(b[0], b[1], b[2], b[3], { r: 4, fill: o.fill ?? BLUE }) + t(b[0] + b[2] / 2, b[1] + b[3] / 2, s, o.size ?? 14, { weight: 500, fill: o.fg ?? C.white, anchor: "middle" });
const ghost = (b, s, o = {}) => rect(b[0] + 0.5, b[1] + 0.5, b[2] - 1, b[3] - 1, { r: 4, fill: C.white, stroke: o.stroke ?? LINE }) + t(b[0] + b[2] / 2, b[1] + b[3] / 2, s, o.size ?? 14, { weight: 500, fill: o.fg ?? SVC.title, anchor: "middle" });
const info = (cx, cy, color = BLUE) => circle(cx, cy, 8, { stroke: color, sw: 1.6 }) + line(cx, cy - 1, cx, cy + 4, { stroke: color, sw: 1.8, cap: "round" }) + circle(cx, cy - 4, 1.1, { fill: color });
const greenCheck = (cx, cy, r) => circle(cx, cy, r, { fill: "#3c9a6b" }) + iconX("check", cx, cy, r * 1.15, C.white, 3);
// A white band under the topbar with its soft shadow (Products, Create Product).
const band = (y0, y1) => rect(256, y0, 1184, y1 - y0, { fill: C.white }) + [0.07, 0.04, 0.02].map((a, k) => rect(256, y1 + 2 * k, 1184, 2, { fill: `rgba(16,24,40,${a})` })).join("");
// Clip for a scrolling element: on the element's class, so the clip stays put while its inner group scrolls.
const clipCss = (id, x, y, w, h) => `<style>.e-${id}{clip-path:url(#cl-${id})}</style><defs><clipPath id="cl-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`;
// Delay that shows an element of a click step at the start of the next step (pointer hit + 0.1 s is the click).
const tail = (dur) => +(dur - Math.max(0.6, dur * 0.35) - 0.1).toFixed(2);

// ---- Products list (01-products) --------------------------------------------------------------------------------------
const CREATE = [280, 76, 127, 30];
const ROW = (i) => [279, 176 + i * 94, 1138, 86];
const prodRow = (i, name, n = 1) => {
  const [x, y, w, h] = ROW(i), c = y + h / 2;
  return rect(x, y, w, h, { r: 6, fill: C.white }) + rect(295, c - 24, 48, 48, { r: 4, fill: "#f1f3f5" }) + icon("image", 319, c, 16, "#9aa3ad") +
    t(355, c, name, 14, { weight: 500, fill: SVC.blue }) + icon("external-link", 607, c, 18, SVC.text) +
    t(664, c, String(n), 14) + t(668 + textWidth(String(n), 14), c, "Varian", 12, { fill: SVC.off }) + t(808, c - 11, "Digital", 14) + rect(808, c + 6, 30, 17, { r: 4, fill: "#e8f6fb" }) + t(823, c + 14.5, "File", 10, { weight: 500, fill: SVC.blue, anchor: "middle" }) +
    t(981, c, "1 Des 2026, 10.15", 14) + t(1203, c, "-", 14, { fill: SVC.mute }) + [0, 1, 2].map((k) => circle(1382 + k * 6, c, 2.2, { fill: SVC.title })).join("");
};
const prodList = (names) => shell("Products", "Products") + band(60, 120) + btn(CREATE, "+ Create Product") +
  iconX("search", 1259, 91, 16, SVC.sub) + t(1280, 91, "Cari produk...", 12, { fill: "#a6adb7" }) + rect(1385.5, 76.5, 31, 31, { r: 6, fill: FIELD, stroke: SVC.field }) + iconX("funnel", 1401, 92, 16, SVC.text) +
  [["Nama Produk", 295], ["Varian", 664], ["Jenis Produk", 808], ["Terakhir Diubah", 981], ["Collaboration", 1203]].map(([s, x]) => t(x, 150, s, 12, { weight: 500, fill: SVC.mute })).join("") +
  names.map(([n, v], i) => prodRow(i, n, v)).join("");
const nameBox = (i, name) => [355, ROW(i)[1] + 33, textWidth(name, 14, 500), 20];

// ---- Create Product (02, 03, 24, 25) ----------------------------------------------------------------------------------
// Fixed parts: band with breadcrumb, Cancel / Save, and the sticky right card Tambahkan Produk Ini ke Toko.
const SAVE = [1371, 76, 44, 31], CANCEL = [1297, 76, 57, 31], STORE_CHIP = [1110, 205, 128, 26];
const saveOff = rect(...SAVE, { r: 4, fill: "#f0f1f3" }) + t(SAVE[0] + 22, SAVE[1] + 15.5, "Save", 12, { weight: 500, fill: SVC.grey, anchor: "middle" });
const saveOn = rect(...SAVE, { r: 4, fill: BLUE }) + t(SAVE[0] + 22, SAVE[1] + 15.5, "Save", 12, { weight: 500, fill: C.white, anchor: "middle" });
const createFrame = (title = "Create Product") => shell("Products", title) + band(60, 122) +
  t(280, 91, "Products", 12, { weight: 500, fill: SVC.blue }) + t(280 + textWidth("Products", 12, 500) + 4, 91, "/ Create Product", 12, { fill: SVC.sub }) +
  ghost(CANCEL, "Cancel", { size: 12 }) + saveOff +
  rect(1078, 145, 339, 117, { r: 6, fill: C.white }) + label(1102, 177, "Tambahkan Produk Ini ke Toko") + field(1102, 198, 291, 40, { fill: C.white }) +
  t(1121, 218, "Rina WO's Store", 14) + icon("circle-check", 1121 + textWidth("Rina WO's Store", 14) + 14, 218, 15, "#3c9a6b") +
  iconX("x", 1121 + textWidth("Rina WO's Store", 14) + 34, 218, 13, "#d42a2a", 3) + icon("chevron-down", 1377, 218, 12, SVC.mute);
// The left column, in page coordinates (y 0 = top of the unscrolled page). o: { name, pub, desc, short (values shown),
// multi (Beberapa Varian), opsi: "size" | "empty" | "paket" | "chips", chips (count shown in Daftar Varian), prices }.
const L = 303, FW = 726, HALF = 355, R = 674; // field left, full width, half width, right half left
const DESC = ["Semua paket: RSVP dan ucapan, amplop digital, galeri foto, aktif 6 bulan, revisi 2x.", "Paket Lengkap: ditambah live streaming dan video, kado, ngunduh mantu.", "Paket Istimewa: ditambah QR check-in, undangan khusus, dibantu sampai jadi."];
const SHORT = "Undangan digital siap dibagikan ke tamu lewat WhatsApp.";
const descLines = (y) => DESC.map((s, k) => t(317, y + k * 22, s, 14)).join("");
const toolbar = (x, y, w) => rect(x + 1, y + 1, w - 2, 62, { fill: "#eef1f4" }) +
  ["B", "I", "A", "A", "U", "S"].map((s, k) => t(x + 18 + k * 23, y + 18, s, 13, { weight: 700, fill: "#3d3d3d", anchor: "middle" })).join("") +
  [[x + 160, 30], [x + 184, 16], [x + 206, 16], [x + 230, 16]].map(([bx, w2]) => bar(bx, y + 14, w2, 8, "#9aa3ad")).join("") +
  t(x + 262, y + 18, "Normal", 13, { fill: "#3d3d3d" }) + t(x + 343, y + 18, "16px", 13, { fill: "#3d3d3d" }) + t(x + 400, y + 18, "Page Font", 13, { fill: "#3d3d3d" }) + t(x + 508, y + 18, "1.5", 13, { fill: "#3d3d3d" }) +
  bar(x + 18, y + 44, 14, 8, "#9aa3ad");
const card = (y0, y1) => rect(279, y0, 774, y1 - y0, { r: 6, fill: C.white });
// One price block (Tipe Harga, Harga (Rp), Kode SKU) at y (label row); value: the price shown.
const priceBlock = (y, value) => label(L, y, "Tipe Harga", true) +
  choice(L, y + 16, HALF, 52, "Harga Tetap", true, "Gunakan harga produk seperti yang anda inginkan.") + choice(R, y + 16, HALF, 52, "Custom Harga", false, "Pembeli bisa menentukan nominal sendiri.") +
  label(L, y + 96, "Harga (Rp)", true) + label(R, y + 96, "Kode SKU") + field(L, y + 114, HALF, 40) + field(R, y + 114, HALF, 40) + t(R + 12, y + 134, "Contoh: 000198LKJ", 14, { fill: SVC.ph }) +
  (value ? t(L + HALF - 12, y + 134, value, 14, { anchor: "end" }) : "");
const VAR = { top: 1499, head: 1600, row: 1652, pitch: 236 };
const VARIANTS = [["Paket Inti", "129.000"], ["Paket Lengkap", "229.000"], ["Paket Istimewa", "379.000"]];
const varRow = (i, prices) => {
  const y = VAR.row + i * VAR.pitch;
  return toggle(L, y, true) + t(347, y, VARIANTS[i][0], 15, { weight: 500 }) + rect(347 + textWidth(VARIANTS[i][0], 15, 500) + 10, y - 11, 34, 22, { r: 4, fill: "#e6f4ee" }) +
    t(347 + textWidth(VARIANTS[i][0], 15, 500) + 27, y, "New", 11, { weight: 500, fill: "#3c9a6b", anchor: "middle" }) + priceBlock(y + 44, prices && VARIANTS[i][1]) + line(L, y + 212.5, L + FW, y + 212.5, { stroke: LINE });
};
// A value chip of Opsi Produk (24): drag handle, image glyph, name, pencil, red cross.
const chipW = (s) => 78 + textWidth(s, 14);
const chip = (x, cy, s, o = {}) => rect(x, cy - 13, chipW(s), 26, { r: 4, fill: C.white }) +
  (o.handle === false ? "" : [0, 1, 2].map((k) => circle(x + 9, cy - 5 + k * 5, 1.2, { fill: SVC.sub }) + circle(x + 13, cy - 5 + k * 5, 1.2, { fill: SVC.sub })).join("")) +
  rect(x + 24, cy - 6, 12, 12, { r: 2, stroke: SVC.blue, sw: 1.3 }) + t(x + 42, cy, s, 14) + icon("pencil", x + 52 + textWidth(s, 14), cy, 11, SVC.blue) + iconX("x", x + 66 + textWidth(s, 14), cy, 11, "#d42a2a", 3);
const CHIP_X = (i) => 316 + VARIANTS.slice(0, i).reduce((a, [s]) => a + chipW(s) + 8, 0);
function formContent(o = {}) {
  let s = rect(256, 0, 822, 3200, { fill: PAGE }) +
    card(145, 701) + label(L, 177, "Name", true) + field(L, 196, FW) + (o.name ? t(L + 12, 216, o.name) : t(L + 12, 216, "Enter name...", 14, { fill: SVC.ph })) +
    label(L, 269, "Public Name (for Product Page)", true) + field(L, 288, FW) + (o.pub ? t(L + 12, 308, o.pub) : t(L + 12, 308, "Enter public name...", 14, { fill: SVC.ph })) +
    label(L, 362, "Description") + info(L + 78, 362, SVC.sub) + field(L, 381, FW, 161) + toolbar(L, 381, FW) + (o.desc ? descLines(470) : t(317, 470, "Insert text here ...", 15, { fill: SVC.sub, italic: true })) +
    label(L, 576, "Short Description") + info(L + 110, 576, SVC.sub) + field(L, 595, FW, 81) + t(317, 616, o.short ? SHORT : "Tulis deskripsi singkat produk ...", 14, { fill: o.short ? SVC.title : SVC.ph }) +
    card(727, 888) + t(L, 762, "Product", 17, { weight: 700 }) + label(L, 800, "Pilih Jenis Produk") + choice(L, 819, HALF, 46, "Digital", true) + choice(R, 819, HALF, 46, "Physical", false) +
    card(914, 1078) + t(L, 950, "Inventory Setup", 17, { weight: 700 }) + label(L, 987, "Pencatatan Inventori") + choice(L, 1006, HALF, 48, "Tidak Dicatat di Inventori", true) + choice(R, 1006, HALF, 48, "Tercatat di Inventori", false);
  if (!o.multi) {
    // Satu Varian: the one variant's fields right under Jumlah Varian (inferred).
    return s + card(1102, 1712) + t(L, 1138, "Variants Setup", 17, { weight: 700 }) + label(L, 1177, "Jumlah Varian") + choice(L, 1195, HALF, 47, "Satu Varian", true) + choice(R, 1195, HALF, 47, "Beberapa Varian", false) +
      label(L, 1276, "Tipe Akses") + field(L, 1295, FW, 39) + t(L + 12, 1314.5, "Permanent", 14) + icon("chevron-down", L + FW - 18, 1314.5, 12, SVC.mute) +
      label(L, 1369, "Benefit") + choice(L, 1385, HALF, 76, "Files / Links", false, "Kirimkan file atau link kepada pembeli.") + choice(R, 1385, HALF, 76, "LMS", false, "Berikan akses ke kursus di platform LMS Scalev.") +
      rect(L + HALF - 54, 1415, 40, 18, { fill: FIELD }) + toggle(L + HALF - 48, 1423, true) + rect(R + HALF - 54, 1415, 40, 18, { fill: FIELD }) + toggle(R + HALF - 48, 1423, false) +
      priceBlock(1494, o.price);
  }
  s += card(1102, 1475) + t(L, 1138, "Variants Setup", 17, { weight: 700 }) + label(L, 1177, "Jumlah Varian") + choice(L, 1195, HALF, 47, "Satu Varian", false) + choice(R, 1195, HALF, 47, "Beberapa Varian", true) +
    label(L, 1276, "Opsi Produk", true) + field(L, 1295, FW, 40) + (o.opsi === "size" ? t(L + 12, 1315, "Size", 14) : o.opsi === "empty" ? "" : t(L + 12, 1315, "Paket", 14)) +
    field(L, 1343, FW, 39) + (o.opsi === "size" ? chip(316, 1362.5, "Small", { handle: false }) + t(316 + chipW("Small") + 10, 1362.5, "Tulis variasi opsi produk ...", 14, { fill: SVC.ph })
      : o.opsi === "chips" ? VARIANTS.map(([v], i) => chip(CHIP_X(i), 1362.5, v)).join("") + t(CHIP_X(3) + 2, 1362.5, "Tulis variasi opsi produk ...", 14, { fill: SVC.ph })
      : t(316, 1362.5, "Tulis variasi opsi produk ...", 14, { fill: SVC.ph })) +
    line(L, 1407.5, L + FW, 1407.5, { stroke: LINE }) + t(L, 1441, "+ Tambah Opsi Produk", 12, { weight: 600, fill: SVC.blue }) +
    card(VAR.top, 3200) + rect(L, 1525, FW, 34, { r: 4, fill: "#f1f3f5" }) + t(L + 12, 1542, "Belum ada foto utama dipilih. Pilih satu foto untuk dijadikan foto utama produk.", 12, { fill: SVC.sub }) +
    t(L, VAR.head, "Daftar Varian", 17, { weight: 700 }) + t(1029, VAR.head, "Ubah Massal", 14, { weight: 500, fill: SVC.blue, anchor: "end" });
  if (o.chips) s += varCount(o.chips) + VARIANTS.map((_, i) => varRow(i, o.prices)).join("");
  return s;
}
const varCount = (n) => rect(835, VAR.head - 12, 104, 24, { r: 4, fill: "#e6f4ee" }) + t(887, VAR.head, `${n} Varian Produk`, 12, { weight: 500, fill: "#3c9a6b", anchor: "middle" });
// The column at scroll dy: a static state (no scroll animation).
const formAt = (dy, o) => clipped(256, 122, 822, 778, group({ transform: `translate(0 ${-dy})` }, formContent(o)));
// The column drawn at scroll dy0 as a scrolling element (scene step scroll moves it further).
const formScroll = (id, dy0, o) => clipCss(id, 256, 122, 822, 778) + group({ transform: `translate(0 ${-dy0})` }, formContent(o));
const at = (dy) => (b) => [b[0], b[1] - dy, b[2], b[3]]; // a page box on screen at scroll dy

// ---- "Your Product is live" dialog (26): centred in the world (shot y - 26) ---------------------------------------
const LIVE = [451, 180, 539, 540], COPY = [870, 386, 105, 39], FINISH = [894, 664, 80, 40];
const liveDlg = (name) => dim(0, 0, 1440, 900) + shadow(...LIVE, 6, 2) + rect(...LIVE, { r: 6, fill: C.white }) + iconX("x", 969, 203, 14, "#d42a2a", 3) +
  greenCheck(720, 231, 20) + t(720, 285, name, 22, { weight: 500, anchor: "middle" }) + t(720, 320, "Your Product is live and ready for visitor", 14, { fill: SVC.sub, anchor: "middle" }) +
  t(720, 351, "Send traffic to your page!", 14, { fill: SVC.sub, anchor: "middle" }) +
  field(468, 386, 507, 39, { fill: C.white }) + clipped(470, 388, 396, 35, t(480, 405.5, "https://tokomu.myscalev.com/p/" + slugOf(name), 14)) +
  rect(870, 387, 104, 37, { fill: "#eef1f4" }) + icon("copy", 888, 405.5, 15, SVC.title) + t(900, 405.5, "Copy URL", 13, { weight: 600 }) +
  icon("eye", 476, 451, 15, SVC.blue) + t(492, 451, "View page", 14, { fill: SVC.blue }) +
  rect(467, 479, 508, 153, { r: 4, fill: "#e9f5f9" }) + info(493, 507) + t(522, 506, "Produkmu sudah aktif", 14, { weight: 600 }) +
  t(522, 530, "Verifikasi identitas dan profil bisnis agar kamu bisa mencairkan", 14, { fill: SVC.dark }) + t(522, 551, "dana dan mengaktifkan pembayaran online.", 14, { fill: SVC.dark }) +
  btn([522, 575, 127, 39], "Mulai verifikasi", { size: 13 }) + btn(FINISH, "Finish");
const slugOf = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ---- Settings > Bisnis / Verifikasi (13, 14) --------------------------------------------------------------------------
const SUB = ["Bisnis", "Verifikasi", "Anggota", "Peran", "Gudang", "Payment Methods", "Discount Code", "Courier", "Tracking", "Privasi pelanggan", "Domain", "Integrations",
  "Agent Skills", "Billing", "Add-ons", "Bahasa", "Suppressed IPs", "OAuth Apps", "Developers", "Profil"];
const subBox = (n) => [303, 109.5 + SUB.indexOf(n) * 27.5, 151, 25];
const settings = (active, body) => shell("Settings", "Settings") + rect(279, 84, 1138, 785, { r: 6, fill: C.white }) + line(478.5, 84, 478.5, 869, { stroke: LINE }) +
  SUB.map((n) => (n === active ? rect(...subBox(n), { r: 4, fill: "#f3f5f7" }) : "") + t(312, subBox(n)[1] + 12.5, n, 13, { weight: 500, fill: n === active ? SVC.title : SVC.off })).join("") + body;
const kv = (x, y, k, v) => t(x, y, k, 12, { fill: SVC.sub }) + t(x, y + 28, v, 14);
const bisnis = t(511, 129, "Bisnis Saya", 17, { weight: 700 }) + t(609, 130, "Edit", 12, { fill: SVC.blue, underline: true }) +
  t(511, 169, "Business ID", 12, { fill: SVC.sub }) + bar(511, 192, 140, 10, "#dfe4ea") + kv(511, 240, "Nama Bisnis", "Rina WO") + kv(511, 311, "Email Bisnis", "rina.wo@gmail.com") +
  kv(511, 383, "Subdomain", "tokomu") + t(511, 455, "Tipe Bisnis", 12, { fill: SVC.sub }) + t(588, 455, "Edit", 12, { fill: SVC.blue, underline: true }) + t(511, 483, "Perseorangan", 14) +
  t(980, 169, "Logo Bisnis", 12, { fill: SVC.sub }) + rect(980, 187, 78, 78, { r: 4, fill: "#e8f6fb" }) + t(1019, 226, "R", 26, { fill: SVC.text, anchor: "middle" }) +
  line(479, 518.5, 1417, 518.5, { stroke: LINE }) + t(511, 555, "Informasi Kontak", 17, { weight: 700 }) + t(658, 556, "Edit", 12, { fill: SVC.blue, underline: true }) +
  kv(511, 591, "Email Kontak", "rina.wo@gmail.com") + kv(511, 663, "Telepon Kontak", "+6281234567890") +
  t(511, 734, "Email dan telepon kontak ini dapat dilihat oleh bisnis lain untuk keperluan kerja sama, pertanyaan, atau hal lainnya.", 12, { fill: SVC.sub, italic: true }) +
  line(479, 768.5, 1417, 768.5, { stroke: LINE }) + t(511, 801, "Pengaturan Perhitungan PPN", 17, { weight: 700 });
// The three verification rows; done: how many steps are finished (the done look is inferred).
const VROW = [[322, 74, "Verifikasi identitas", "Verifikasi KTP dan wajah pemilik bisnis melalui Verihubs."],
  [407, 93, "Verifikasi identitas pajak", "Pencocokan otomatis NIK/NPWP dengan registri wajib pajak."],
  [513, 93, "Profil bisnis", "Informasi bisnis dan pernyataan kepatuhan diperiksa berdasarkan Ketentuan Layanan Scalev."]];
const MULAI = (i) => [1289, VROW[i][0] + VROW[i][1] / 2 - 20, 80, 40];
const vrows = (done) => VROW.map(([y, h, title, sub], i) => {
  const open = i <= done, fin = i < done, c = y + (i ? 25 : 25), fg = open ? SVC.title : "#b3b7bd", sg = open ? SVC.sub : "#c3c7cc";
  return rect(511, y, 873, h, { r: 6, fill: open ? "#f7f9fb" : "#fbfcfd" }) + (fin ? greenCheck(543, y + h / 2, 11) : t(543, y + h / 2, String(i + 1), 14, { weight: 500, fill: open ? SVC.sub : "#c3c7cc", anchor: "middle" })) +
    t(571, c, title, 14, { weight: 600, fill: fg }) + (fin ? "" : rect(571 + textWidth(title, 14, 600) + 10, c - 9, 78, 18, { r: 4, fill: "#f0f2f4" }) +
      t(571 + textWidth(title, 14, 600) + 49, c, "Belum selesai", 10, { weight: 500, fill: open ? SVC.sub : "#c3c7cc", anchor: "middle" })) +
    t(571, c + 23, sub, 12, { fill: sg }) + (open ? "" : t(571, c + 45, "Selesaikan langkah sebelumnya terlebih dahulu.", 12, { weight: 600, fill: sg })) +
    (open && !fin ? ghost(MULAI(i), "Mulai", { stroke: "#3b8fd0", fg: "#2b7fbf" }) : "");
}).join("");
const verif = (done) => t(511, 129, "Verifikasi Bisnis", 17, { weight: 700 }) + t(511, 153, "Lengkapi tiga langkah verifikasi untuk mengonfirmasi identitas pemilik dan profil bisnis.", 12, { fill: SVC.sub }) +
  rect(511, 186, 873, 112, { r: 6, fill: "#e9f5f7" }) + info(538, 215) + t(567, 214, "Kenapa bisnis perlu diverifikasi?", 14, { weight: 600 }) +
  t(567, 238, "Verifikasi membuka pembayaran online untuk pembeli dan pencairan dana ke rekening Anda.", 14, { fill: SVC.dark }) + t(567, 270, "Pelajari alasannya", 14, { weight: 500, fill: SVC.blue }) + vrows(done);
const ROWS_BOX = [511, 322, 873, 284];

// ---- Product detail (17, 28) and Order Bump Settings (18, 18-aktif, 27; picker 06) -----------------------------------
const PD_NAME = "Undangan Digital Rina WO";
const pdPage = shell("Products", PD_NAME) + rect(256, 59, 1184, 151, { fill: "#e9f5f9" }) + info(284, 91) + t(313, 89, "Produkmu sudah aktif", 14, { weight: 600 }) +
  t(313, 113, "Verifikasi identitas dan profil bisnis agar kamu bisa mencairkan dana dan mengaktifkan pembayaran online.", 14, { fill: SVC.dark }) + btn([313, 138, 126, 38], "Mulai verifikasi", { size: 13 }) +
  band(210, 270) + t(280, 240, "Products", 12, { weight: 500, fill: SVC.blue }) + t(280 + textWidth("Products", 12, 500) + 4, 240, `/ ${PD_NAME}`, 12, { fill: SVC.sub }) +
  rect(505.5, 226.5, 131, 30, { r: 4, fill: C.white, stroke: "#3b8fd0" }) + t(531, 241.5, "View analytics", 14, { weight: 500, fill: "#2b7fbf" }) + rect(514, 236, 3, 10, { fill: "#2b7fbf" }) + rect(519, 232, 3, 14, { fill: "#2b7fbf" }) +
  rect(1356, 226, 60, 30, { r: 4, fill: "#f0f1f3" }) + t(1386, 241, "Simpan", 12, { weight: 500, fill: SVC.grey, anchor: "middle" }) +
  clipped(256, 270, 822, 630, rect(279, 294, 774, 557, { r: 6, fill: C.white }) + label(L, 327, "Name", true) + field(L, 348, FW, 38) + t(L + 12, 367, PD_NAME) +
    label(L, 420, "Public Name (for Product Page)", true) + field(L, 439, FW, 40) + t(L + 12, 459, "Undangan Digital") + label(L, 512, "Description") + info(L + 78, 512, SVC.sub) +
    field(L, 531, FW, 162) + toolbar(L, 531, FW) + DESC.slice(0, 2).map((s, k) => t(317, 620 + k * 22, s, 14)).join("") +
    label(L, 725, "Short Description") + info(L + 110, 725, SVC.sub) + field(L, 745, FW, 82) + t(317, 766, SHORT, 14) + rect(279, 875, 774, 200, { r: 6, fill: C.white }));
const OB_DY = 402; // right column scroll that brings Order Bump into view (28)
const OPEN = (y) => [1393 - textWidth("Open", 14, 500), y - 10, textWidth("Open", 14, 500), 20];
const sideCard = (y, title, lines, link) => t(1102, y, title, 17, { weight: 700 }) + (link ? t(1393, y, link, 14, { weight: 500, fill: SVC.blue, anchor: "end" }) : "") +
  lines.map((s, k) => t(1102, y + 27 + k * 16.5, s, 12, { fill: SVC.sub })).join("");
const rightCol = clipCss("side", 1078, 270, 339, 630) + rect(1078, 294, 339, 1100, { r: 6, fill: C.white }) +
  t(1102, 332, "Product Detail Page", 17, { weight: 700 }) + label(1102, 370, "Slug URL", true) + field(1102, 391, 291, 42, { fill: C.white }) + line(1349.5, 392, 1349.5, 432, { stroke: LINE }) +
  t(1114, 412, "undangan-digital-rina-wo", 14) + iconX("check", 1371, 412, 14, SVC.sub) + t(1102, 459, "Stores selling this product", 12, { weight: 500, fill: SVC.dark }) +
  t(1102, 489, "Each store with a custom domain has its own public", 12, { fill: SVC.sub }) + t(1102, 506, "link, all sharing the slug above.", 12, { fill: SVC.sub }) +
  iconX("store", 1110, 539, 15, SVC.title) + t(1130, 539, "Rina WO's Store", 14, { weight: 600 }) + icon("external-link", 1130 + textWidth("Rina WO's Store", 14, 600) + 12, 539, 12, SVC.blue) +
  icon("link", 1137, 565, 12, SVC.blue) + t(1149, 565, clamp("tokomu.myscalev.com/p/undangan-digital-rina-wo", 222, 1, 12)[0], 12, { fill: SVC.blue }) + icon("copy", 1386, 565, 13, SVC.sub) +
  ghost([1102, 591, 291, 41], "Edit konten halaman detail", { stroke: "#3b8fd0", fg: "#2b7fbf" }) + line(1078, 658.5, 1417, 658.5, { stroke: LINE }) +
  sideCard(695, "Mailev Email Series", ["Kamu bisa memasukkan pembeli dari produk ini ke", "dalam suatu email series berdasarkan perubahan", "status pesanan yang terdapat produk ini di dalamnya."], "Integrate") +
  icon("lock", 1102 + textWidth("Mailev Email Series", 17, 700) + 12, 695, 13, "#e0a23a") + t(1102, 781, "Klik untuk lihat detail →", 12, { weight: 500, fill: SVC.blue }) + line(1078, 812.5, 1417, 812.5, { stroke: LINE }) +
  sideCard(851, "Related Product", ["Pilih produk lain yang direkomendasikan di keranjang", "saat pembeli menambahkan produk ini, agar peluang", "pembelian tambahan makin besar."], "Open") + line(1078, 945.5, 1417, 945.5, { stroke: LINE }) +
  sideCard(984, "Order Bump", ["Tawarkan hingga 3 produk/bundle tambahan di", "halaman produk ini, yang ikut masuk ke keranjang", "saat pembeli mencentangnya."], "Open") + line(1078, 1078.5, 1417, 1078.5, { stroke: LINE }) +
  sideCard(1115, "Collaboration", ["Atur bagaimana marketer dapat mempromosikan dan", "menjual produk Anda melalui program affiliate,", "affiliate pro, atau dropfiliate."], "Open") + line(1078, 1209.5, 1417, 1209.5, { stroke: LINE }) +
  sideCard(1248, "Follow Up Text", ["Kamu bisa mengirimkan chat otomatis kepada", "pembeli berdasarkan template yang kamu buat."], "Open");
const OB_OPEN = OPEN(984 - OB_DY), OB_CARD = [1078, 945 - OB_DY, 339, 133];
// Dialog frame: 18 closed (switch off), else the tall dialog (18-aktif, 27) with its body clipped between title and footer.
const OBX = 420, OBW = 600, IX = 437, IW = 567, FX = 454, FWW = 533;
const obHead = (y) => t(IX, y, "Order Bump Settings", 16, { weight: 600 }) + iconX("x", 998, y - 2, 14, "#d42a2a", 3);
const cartTile = (y) => rect(449, y, 32, 32, { r: 6, fill: "#f3d36b" }) + iconX("shopping-cart", 465, y + 16, 16, "#3d3d3d");
const obTop = (y, on) => t(IX, y, "Tawarkan produk/bundle tambahan di halaman produk ini. Pembeli bisa mencentangnya, lalu ikut masuk", 12, { fill: SVC.sub }) +
  t(IX, y + 15, `ke keranjang bersama ${PD_NAME}.`, 12, { fill: SVC.sub }) +
  rect(IX, y + 41, IW, 66, { r: 4, fill: "#fff8e8" }) + t(449, y + 55, `Pilih produk/bundle dari toko yang sama dengan ${PD_NAME}`, 12, { weight: 700 }) +
  t(449, y + 73, "Produk/bundle dari toko lain tidak akan tampil sebagai order bump.", 12, { fill: SVC.dark }) + t(449, y + 91, "Produk kolaborasi dan bundel dari bisnis lain tidak bisa dijadikan order bump.", 12, { fill: SVC.dark }) +
  rect(IX + 0.5, y + 124.5, IW - 1, 58, { r: 6, fill: C.white, stroke: LINE }) + cartTile(y + 138) + t(491, y + 146, "Order Bump", 13, { weight: 600 }) +
  t(491, y + 162, "Tawarkan hingga 3 produk tambahan di Checkout Page.", 12, { fill: SVC.sub }) + toggle(959, y + 154, on) +
  rect(IX, y + 201, IW, on ? 76 : 96, { r: 6, fill: "#e9f5f9" }) + info(463, y + 228) +
  t(492, y + 228, "Order Bump ditawarkan sebelum form dikirim dan masuk ke tagihan checkout", 14, { fill: SVC.dark }) +
  (on ? t(492, y + 248, "yang sama.", 14, { fill: SVC.dark }) : t(492, y + 249, "yang sama. Aktifkan untuk menawarkan satu produk tambahan di dalam form", 14, { fill: SVC.dark }) + t(492, y + 270, "checkout.", 14, { fill: SVC.dark }));
const OB_OFF = [OBX, 220, OBW, 459], OB_SWITCH = [955, 431, 39, 24];
const obOff = shadow(...OB_OFF, 6, 2) + rect(...OB_OFF, { r: 6, fill: C.white }) + obHead(246) + obTop(289, false) +
  ghost([830, 616, 77, 41], "Close") + btn([924, 616, 80, 41], "Save");
const OB_ON = [OBX, 16, OBW, 868], OB_SAVE = [924, 828, 80, 40], BODY = [421, 61, 598, 755];
const obFrame = shadow(...OB_ON, 6, 2) + rect(...OB_ON, { r: 6, fill: C.white }) + obHead(42) + line(OBX, 60.5, OBX + OBW, 60.5, { stroke: LINE }) +
  line(OBX, 816.5, OBX + OBW, 816.5, { stroke: LINE }) + ghost([830, 828, 77, 40], "Close") + btn(OB_SAVE, "Save");
const badge = (x, cy, n) => rect(x, cy - 9, 18, 18, { r: 4, fill: "#f3d36b" }) + t(x + 9, cy, String(n), 11, { weight: 700, fill: "#3d3d3d", anchor: "middle" });
const obHeader = (y, n, title, open) => rect(IX + 0.5, y + 0.5, IW - 1, 36, { r: 6, fill: "#f3f5f7", stroke: open ? "#3b8fd0" : LINE }) + badge(455, y + 18, n) +
  t(481, y + 18, title, 13, { weight: 600 }) + icon(open ? "chevron-up" : "chevron-down", 986, y + 18, 14, SVC.sub);
const select = (y, v, ph) => field(FX, y, FWW, 40, { fill: FIELD }) + t(FX + 12, y + 20, v, 14, { fill: ph ? SVC.ph : SVC.title }) + icon("chevron-down", FX + FWW - 16, y + 20, 12, SVC.mute);
const editor = (y, h) => field(FX, y, FWW, h, { fill: C.white }) + rect(FX + 1, y + 1, FWW - 2, 86, { fill: "#f7f8fa" }) + toggle(642, y + 20, false) +
  t(662, y + 20, "Background Editor Gelap", 13, { fill: SVC.title }) + ["B", "I", "A", "A", "U", "S"].map((s, k) => t(FX + 18 + k * 24, y + 51, s, 13, { weight: 700, fill: "#3d3d3d", anchor: "middle" })).join("") +
  t(FX + 246, y + 51, "Normal", 13, { fill: "#3d3d3d" }) + t(FX + 327, y + 51, "16px", 13, { fill: "#3d3d3d" }) + t(FX + 14, y + 74, "Page Font", 13, { fill: "#3d3d3d" }) + t(FX + 124, y + 74, "1.0", 13, { fill: "#3d3d3d" }) +
  t(FX + 14, y + 112, "Insert text here ...", 15, { fill: SVC.sub, italic: true });
// Order Bump 1 open (18-aktif), in body coordinates of the tall dialog at scroll 0; then the inferred lower part.
const JUDUL = [FX, 647, FWW, 40], PILIH = [FX, 547, FWW, 40], AUTO_SW = [935, 1054, 39, 24], TAMBAH_OB = [IX, 1124, IW, 40];
const OFFER = "Tambah Live streaming & video Rp35.000";
const obBody = (o) => rect(OBX, 0, OBW, 1300, { fill: C.white }) + obTop(85, true) +
  rect(IX + 0.5, 380.5, IW - 1, 727, { r: 6, fill: C.white, stroke: LINE }) + obHeader(380, 1, "Order Bump 1", true) +
  label(FX, 444, "Produk atau Bundel") + select(463, "Produk") + label(FX, 526, "Pilih Produk", true) +
  select(547, o.picked ? "Tambahan: Live streaming & video" : "Pilih Produk", !o.picked) +
  label(FX, 626, "Judul Penawaran") + field(...JUDUL, { fill: FIELD }) + (o.offer ? t(FX + 12, 667, OFFER) : t(FX + 12, 667, "Cth: Produk Kekinian Hanya Rp200.000", 14, { fill: SVC.ph })) +
  label(FX, 710, "Deskripsi") + editor(730, 190) +
  label(FX, 946, "Tambah Gambar") + rect(FX + 0.5, 964.5, 120, 56, { r: 4, fill: FIELD, stroke: "#c9ced6", dash: "4 3" }) + icon("plus", FX + 60, 992, 18, SVC.sub) +
  rect(FX + 0.5, 1036.5, FWW - 1, 51, { r: 4, fill: FIELD, stroke: LINE }) + t(FX + 16, 1062, "Auto Centang Order Bump", 14, { weight: 500 }) + toggle(939, 1062, false) +
  ghost(TAMBAH_OB, "+ Tambah Order Bump (1/3)", { stroke: "#3b8fd0", fg: "#2b7fbf" });
const obBodyAt = (id, dy0, o) => clipCss(id, ...BODY) + group({ transform: `translate(0 ${-dy0})` }, obBody(o));
const OB_SCROLL = 380, up = (b, dy = OB_SCROLL) => [b[0], b[1] - dy, b[2], b[3]];
// After + Tambah Order Bump twice (27): the first two collapse under their Judul Penawaran, the third is open.
const obThree = clipped(...BODY, rect(OBX, 61, OBW, 760, { fill: C.white }) + obHeader(80, 1, OFFER, false) + obHeader(135, 2, "Tambah acara Ngunduh mantu Rp35.000", false) +
  rect(IX + 0.5, 191.5, IW - 1, 700, { r: 6, fill: C.white, stroke: "#3b8fd0" }) + obHeader(191, 3, "Dibantu sampai jadi dalam 1x24 jam Rp75.000", true) +
  label(FX, 255, "Produk atau Bundel") + select(275, "Produk") + label(FX, 338, "Pilih Produk", true) + select(358, "Tambahan: Dibantu sampai jadi (1x24 jam)") +
  label(FX, 420, "Judul Penawaran") + field(FX, 440, FWW, 40, { fill: C.white, stroke: "#3b8fd0", sw: 1.5 }) + t(FX + 12, 460, "Dibantu sampai jadi dalam 1x24 jam Rp75.000") +
  label(FX, 503, "Deskripsi") + editor(524, 290));
// Pilih Produk Varian (06), over the dialog.
const PICK = [504, 150, 431, 599], PICK_ROWS = ["Tambahan: Live streaming & video", "Tambahan: Ngunduh mantu", "Tambahan: Warna, font & bingkai Story IG", "Tambahan: QR check-in & layar sapa", "Tambahan: Dibantu sampai jadi (1x24 jam)"];
const pickRow = (i) => [521, 283 + i * 54, 398, 46], PICK_TICK = [886, 298, 16, 16], PICK_SIMPAN = [840, 692, 79, 42];
const box = (x, y, on) => (on ? rect(x, y, 16, 16, { r: 3, fill: "#2b7fbf" }) + iconX("check", x + 8, y + 8, 12, C.white, 3) : rect(x + 0.75, y + 0.75, 14.5, 14.5, { r: 2, fill: C.white, stroke: SVC.sub, sw: 1.5 }));
const picker = shadow(...PICK, 6, 2) + rect(...PICK, { r: 6, fill: C.white }) + t(521, 177, "Pilih Produk Varian", 16, { weight: 600 }) + t(919, 177, "0 Dipilih", 12, { fill: SVC.sub, anchor: "end" }) +
  field(521, 212, 398, 46, { fill: C.white }) + iconX("search", 544, 235, 18, SVC.title) + t(566, 235, "Pencarian Produk", 15, { fill: SVC.ph }) +
  PICK_ROWS.map((n, i) => { const [x, y, w, h] = pickRow(i); return rect(x, y, w, h, { r: 4, fill: FIELD }) + t(x + 17, y + h / 2, n, 14, { weight: 500 }) + box(886, y + h / 2 - 8, false); }).join("") +
  ghost([743, 692, 80, 42], "Cancel") + btn(PICK_SIMPAN, "Simpan");
const pickTicked = box(...PICK_TICK.slice(0, 2), true) + rect(860, 168, 60, 18, { fill: C.white }) + t(919, 177, "1 Dipilih", 12, { fill: SVC.sub, anchor: "end" });

// ---- scenes -------------------------------------------------------------------------------------------------------------
const LIST1 = [[PD_NAME, 3]], LIST2 = [["Tambahan: Live streaming & video", 1], [PD_NAME, 3]];
const LIST_OB = [["Tambahan: Dibantu sampai jadi (1x24 jam)", 1], ["Tambahan: Ngunduh mantu", 1], ["Tambahan: Live streaming & video", 1], [PD_NAME, 3]];
const PRODUCTS_ROW = svMenuBox("Products", HOME), SETTINGS_ROW = svMenuBox("Settings", HOME);
const LIST_AREA = [256, 60, 1184, 420], FORM = [256, 122, 822, 778], SIDE = [1078, 145, 339, 117];
// Paket: scroll offsets of the column per step, and the screen boxes at each.
const D1 = 587, D2 = 962, D3 = 1460;
const P1 = { tidak: at(D1)([L, 1006, HALF, 48]), digital: at(D1)([L, 819, HALF, 46]), beberapa: at(D1)([R, 1195, HALF, 47]), size: at(D1)([L, 1295, FW, 40]),
  smallX: at(D1)([316 + 66 + textWidth("Small", 14) - 8, 1354.5, 16, 16]) };
const P2 = { values: at(D2)([L, 1343, FW, 39]), count: at(D2)([835, VAR.head - 12, 104, 24]) };
const priceBox = (i) => at(D3)([L, VAR.row + i * VAR.pitch + 158, HALF, 40]);
// Opsi Produk values row after the i-th Enter: chips 0..i, then the placeholder (covers the row before it).
const valueChip = (i) => rect(CHIP_X(i) - 4, 1344 - D2, L + FW - 1 - CHIP_X(i) + 4, 37, { fill: FIELD }) + chip(CHIP_X(i), 1362.5 - D2, VARIANTS[i][0]) +
  t(CHIP_X(i + 1) + 2, 1362.5 - D2, "Tulis variasi opsi produk ...", 14, { fill: SVC.ph });
// Placeholders cleared when a field is clicked (the typed value is drawn over).
const clearNames = rect(L + 2, 198, FW - 4, 36, { fill: FIELD }) + rect(L + 2, 290, FW - 4, 36, { fill: FIELD });
const clearDesc = rect(L + 2, 446, FW - 4, 94, { fill: FIELD }) + rect(L + 2, 597, FW - 4, 77, { fill: FIELD });
const DESC_W = Math.max(...DESC.map((s) => textWidth(s, 14))) + 2;
const DUR = { 3: 4.2, 4: 4.2, 7: 3.8, 8: 4.6 };
const typedPrice = (i) => ({ id: `price${i}`, n: 7, box: [L + HALF - 12 - textWidth("129.000", 14), priceBox(i)[1] + 9, textWidth("129.000", 14) + 2, 22] });

export const scenes = {
  "scalev-verifikasi-bisnis": {
    title: "Membuka Verifikasi Bisnis di Settings Scalev",
    base: [homeScreen],
    els: {
      bisnis: { svg: settings("Bisnis", bisnis), skel: true, enter: "fade" },
      verif: { svg: settings("Verifikasi", verif(0)), skel: true, enter: "fade" },
      mulai: { svg: ghost(MULAI(0), "Mulai", { stroke: "#3b8fd0", fg: "#2b7fbf" }), enter: "fade" },
      done1: { svg: rect(...ROWS_BOX, { fill: C.white }) + vrows(1), enter: "fade" },
      done3: { svg: rect(...ROWS_BOX, { fill: C.white }) + vrows(3), enter: "fade" }
    },
    steps: [
      { caption: "Di menu kiri dasbor Scalev, klik Settings. Tab Bisnis terbuka.", focus: [[279, 84, 1138, 440], SETTINGS_ROW], at: svMenuAt("Settings", HOME), click: true, show: ["bisnis"], dur: 3.4,
        mark: { box: SETTINGS_ROW, r: 6 }, lens: { src: [0, 750, 256, 130] } },
      { caption: "Klik Verifikasi. Ada tiga langkah, semuanya Belum selesai.", focus: [[279, 84, 200, 560], [479, 84, 938, 540]], at: mid(subBox("Verifikasi")), click: true, show: ["verif", "mulai"], dur: 3.6,
        mark: subBox("Verifikasi"), lens: { src: [505, 316, 420, 296], zoom: 1.2 } },
      { caption: "Klik Mulai di Verifikasi identitas. Siapkan KTP dan HP berkamera.", focus: [479, 84, 938, 540], at: mid(MULAI(0)), click: true, press: "mulai", dur: 3.6,
        mark: MULAI(0), lens: { src: [511, 322, 873, 74], zoom: 1.1, at: [300, 440] } },
      { caption: "Langkah 1 selesai? Lanjutkan Verifikasi identitas pajak, lalu Profil bisnis.", show: ["done1"], at: mid(MULAI(1)), dur: 3.8,
        mark: [[511, 407, 873, 93], [511, 513, 873, 93]], lens: { src: [505, 316, 420, 296], zoom: 1.2 } },
      { caption: "Semua langkah selesai: Scalev mengaktifkan E-Payment untuk bisnismu.", show: ["done3"], dur: 3.6,
        mark: { box: ROWS_BOX, r: 6 }, note: "Tiga langkah selesai" }
    ]
  },

  "scalev-produk-paket": {
    title: "Membuat produk paket dengan tiga varian di Scalev",
    base: [homeScreen],
    els: {
      list: { svg: prodList([]), skel: true, enter: "fade" },
      create: btn(CREATE, "+ Create Product"),
      fA: { svg: createFrame() + formAt(0, {}), skel: true, enter: "fade" },
      clr3: { svg: clearNames, enter: "fade" },
      name: t(L + 12, 216, PD_NAME), pub: t(L + 12, 308, "Undangan Digital"),
      clr4: { svg: clearDesc, enter: "fade" },
      desc: descLines(470), short: t(317, 616, SHORT),
      fB: { svg: formScroll("fB", 0, { name: PD_NAME, pub: "Undangan Digital", desc: 1, short: 1 }), skel: true, enter: "fade", delay: tail(DUR[4]) },
      fC: { svg: formAt(D1, { multi: 1, opsi: "size" }), skel: true, enter: "fade" },
      fD: { svg: formAt(D1, { multi: 1, opsi: "empty" }), skel: true, enter: "fade" },
      paket: t(L + 12, 1315 - D1, "Paket", 14),
      fE: { svg: formScroll("fE", D1, { multi: 1, opsi: "paket" }), skel: true, enter: "fade", delay: tail(DUR[7]) },
      chip0: { svg: valueChip(0), enter: "fade", delay: 0.1 },
      chip1: { svg: valueChip(1), enter: "fade", delay: 0.7 },
      chip2: { svg: valueChip(2), enter: "fade", delay: 1.3 },
      rows: { svg: clipped(256, 122, 822, 778, group({ transform: `translate(0 ${-D2})` }, varCount(3) + varRow(0))), enter: "fade", delay: 1.6 },
      fF: { svg: formScroll("fF", D2, { multi: 1, opsi: "chips", chips: 3 }), skel: true, enter: "fade", delay: tail(DUR[8]) },
      price0: t(L + HALF - 12, priceBox(0)[1] + 20, "129.000", 14, { anchor: "end" }),
      price1: t(L + HALF - 12, priceBox(1)[1] + 20, "229.000", 14, { anchor: "end" }),
      price2: t(L + HALF - 12, priceBox(2)[1] + 20, "379.000", 14, { anchor: "end" }),
      save: { svg: saveOn, enter: "fade", delay: 1.2 },
      live: { svg: liveDlg(PD_NAME), enter: "fade" }
    },
    steps: [
      { caption: "Di menu kiri, klik Products. Daftar produk terbuka.", focus: [[0, 118, 256, 420], LIST_AREA], at: svMenuAt("Products", HOME), click: true, show: ["list"], dur: 3.4,
        mark: { box: PRODUCTS_ROW, r: 6 }, lens: { src: [0, PRODUCTS_ROW[1] - 10, 256, 130] } },
      { caption: "Klik + Create Product. Halaman Create Product terbuka.", focus: [[256, 60, 822, 300], SIDE], at: mid(CREATE), click: true, press: "create", show: ["fA"], dur: 3.4,
        mark: CREATE, lens: { src: [270, 66, 240, 50] } },
      { caption: "Isi Name: Undangan Digital Rina WO. Public Name: Undangan Digital.", focus: [279, 145, 774, 200], at: [600, 216], click: true, show: ["clr3"], dur: DUR[3],
        type: [{ id: "name", n: 24, box: [L + 12, 206, textWidth(PD_NAME, 14) + 2, 22] }, { id: "pub", n: 16, box: [L + 12, 298, textWidth("Undangan Digital", 14) + 2, 22] }],
        mark: [[L, 196, FW, 40], [L, 288, FW, 40]], lens: { src: [295, 160, 480, 178], zoom: 1.4, at: [250, 250] } },
      { caption: "Tulis isi tiap paket di Description dan satu kalimat di Short Description.", focus: [279, 350, 774, 351], at: [600, 500], click: true, show: ["clr4", "fB"], dur: DUR[4],
        type: [{ id: "desc", n: 30, box: [317, 456, DESC_W, 70] }, { id: "short", n: 30, box: [317, 606, textWidth(SHORT, 14) + 2, 22] }],
        mark: [[L, 445, FW, 97], [L, 595, FW, 81]], lens: { src: [295, 440, 640, 245], zoom: 1.2 } },
      { caption: "Di Pilih Jenis Produk pilih Digital, di Pencatatan Inventori Tidak Dicatat.", focus: FORM, scroll: { id: "fB", dy: D1 }, at: mid(P1.tidak), click: true, dur: 3.6,
        mark: [P1.digital, P1.tidak], lens: { src: [295, 200, 740, 280], zoom: 1 } },
      { caption: "Di Jumlah Varian, pilih Beberapa Varian. Muncul Opsi Produk: Size, Small.", focus: FORM, at: mid(P1.beberapa), click: true, show: ["fC"], dur: 3.6,
        mark: [P1.beberapa, [L, 1295 - D1, FW, 88]], lens: { src: [295, 596, 740, 196], zoom: 1 } },
      { caption: "Hapus Small dengan tanda silang, lalu ganti Size menjadi Paket.", focus: FORM, at: mid(P1.smallX), click: true, show: ["fD", "fE"], dur: DUR[7],
        type: [{ id: "paket", n: 5, box: [L + 12, 1305 - D1, 40, 22] }], mark: [P1.smallX, P1.size], lens: { src: [295, 680, 600, 125], zoom: 1.2 } },
      { caption: "Ketik Paket Inti, Enter. Ulangi untuk Paket Lengkap dan Paket Istimewa.", focus: FORM, scroll: { id: "fE", dy: D2 - D1 }, at: [900, P2.values[1] + 19], click: true,
        show: ["chip0", "chip1", "chip2", "rows", "fF"], dur: DUR[8], mark: [P2.values, P2.count], lens: { src: [295, 365, 740, 290], zoom: 1 } },
      { caption: "Di tiap varian, biarkan Harga Tetap. Isi Harga: 129000, 229000, 379000.", focus: FORM, scroll: { id: "fF", dy: D3 - D2 }, at: mid(priceBox(0)), click: true, show: ["save"], dur: 4.4,
        type: [typedPrice(0), typedPrice(1), typedPrice(2)], mark: [0, 1, 2].map(priceBox), lens: { src: [295, 296, 380, 590], zoom: 0.85 } },
      { caption: "Pastikan toko bisnismu tercentang, lalu klik Save di kanan atas.", focus: [[1078, 60, 362, 202]], at: mid(SAVE), click: true, show: ["live"], dur: 3.6,
        mark: [SAVE, STORE_CHIP], lens: { src: [1090, 66, 340, 180], zoom: 1.2, at: [16, 300] } },
      { caption: "Klik Copy URL dan simpan alamat halaman produk. Lalu klik Finish.", focus: LIVE, at: mid(COPY), click: true, dur: 4,
        mark: [COPY, FINISH], lens: { src: [462, 370, 520, 70], zoom: 1.5 } }
    ]
  },

  "scalev-produk-addon": {
    title: "Membuat satu produk add-on dengan Satu Varian",
    base: [prodList(LIST1)],
    els: {
      create: btn(CREATE, "+ Create Product"),
      fA: { svg: createFrame() + formAt(0, {}), skel: true, enter: "fade" },
      clr: { svg: clearNames, enter: "fade" },
      name: t(L + 12, 216, "Tambahan: Live streaming & video"), pub: t(L + 12, 308, "Tambahan: Live streaming & video"),
      fB: { svg: formScroll("fB", 0, { name: "Tambahan: Live streaming & video", pub: "Tambahan: Live streaming & video" }), skel: true, enter: "fade", delay: tail(4) },
      price: t(L + HALF - 12, 1628 - 846, "35.000", 14, { anchor: "end" }),
      save: { svg: saveOn, enter: "fade", delay: 1.2 },
      live: { svg: liveDlg("Tambahan: Live streaming & video"), enter: "fade" },
      list2: { svg: prodList(LIST2), skel: true, enter: "fade" }
    },
    steps: [
      { caption: "Di Products, klik + Create Product.", focus: [[256, 60, 822, 300], SIDE], at: mid(CREATE), click: true, press: "create", show: ["fA"], dur: 3.4, mark: CREATE, lens: { src: [270, 66, 240, 50] } },
      { caption: "Isi Name dan Public Name: Tambahan: Live streaming & video.", focus: [279, 145, 774, 200], at: [600, 216], click: true, show: ["clr", "fB"], dur: 4,
        type: [{ id: "name", n: 32, box: [L + 12, 206, textWidth("Tambahan: Live streaming & video", 14) + 2, 22] }, { id: "pub", n: 32, box: [L + 12, 298, textWidth("Tambahan: Live streaming & video", 14) + 2, 22] }],
        mark: [[L, 196, FW, 40], [L, 288, FW, 40]], lens: { src: [295, 160, 480, 178], zoom: 1.4, at: [250, 250] } },
      { caption: "Digital, Tidak Dicatat di Inventori, Satu Varian. Isi Harga: 35000.", focus: FORM, scroll: { id: "fB", dy: 846 }, at: mid([L, 1608 - 846, HALF, 40]), click: true, dur: 4.2,
        type: [{ id: "price", n: 6, box: [L + HALF - 14 - textWidth("35.000", 14), 1617 - 846, textWidth("35.000", 14) + 2, 22] }],
        mark: [at(846)([L, 1006, HALF, 48]), at(846)([L, 1195, HALF, 47]), at(846)([L, 1608, HALF, 40])], lens: { src: [295, 136, 380, 700], zoom: 0.75 } },
      { caption: "Klik Save. Jendela Your Product is live muncul.", focus: [[1078, 60, 362, 202]], at: mid(SAVE), click: true, show: ["save", "live"], dur: 3.6,
        mark: [SAVE, FINISH], lens: { src: [1280, 66, 150, 50], zoom: 2 } },
      { caption: "Klik Finish. Ulangi untuk setiap add-on lain di tabel Gambaran.", focus: [279, 140, 1138, 220], at: mid(FINISH), click: true, show: ["list2"], hide: ["live"], dur: 4,
        mark: FINISH, lens: { src: [279, 170, 600, 196], zoom: 1.2 } }
    ]
  },

  "scalev-order-bump": {
    title: "Memasang tiga add-on sebagai Order Bump",
    base: [prodList(LIST_OB)],
    els: {
      pd: { svg: pdPage, skel: true, enter: "fade" },
      side: { svg: rightCol, skel: true, enter: "fade" },
      shade: { svg: dim(0, 0, 1440, 900), enter: "fade" },
      obOff: { svg: obOff, enter: "fade" },
      obOn: { svg: obFrame + clipped(...BODY, obBody({})), enter: "fade" },
      picker: { svg: picker, enter: "fade" },
      ticked: { svg: pickTicked, enter: "fade", delay: 1.0 },
      picked: { svg: obFrame + clipped(...BODY, obBody({ picked: 1 })), enter: "fade", delay: 2.0 },
      clrJudul: { svg: rect(FX + 2, 649, FWW - 4, 36, { fill: FIELD }), enter: "fade" },
      offer: t(FX + 12, 667, OFFER),
      scrollB: { svg: obBodyAt("scrollB", 0, { picked: 1, offer: 1 }), enter: "fade" },
      three: { svg: obThree, enter: "fade" }
    },
    steps: [
      { caption: "Di Products, klik Undangan Digital Rina WO.", focus: [279, 140, 1138, 420], at: mid(nameBox(3, PD_NAME)), click: true, show: ["pd", "side"], dur: 3.4,
        mark: nameBox(3, PD_NAME) },
      { caption: "Gulir kolom kanan ke kotak Order Bump, lalu klik Open.", focus: [1078, 270, 339, 630], scroll: { id: "side", dy: OB_DY }, at: mid(OB_OPEN), click: true, show: ["shade", "obOff"], dur: 4,
        mark: OB_OPEN, lens: { src: OB_CARD, zoom: 1.4 } },
      { caption: "Nyalakan sakelar Order Bump. Kotak Order Bump 1 muncul.", focus: OB_OFF, at: mid(OB_SWITCH), click: true, show: ["obOn"], hide: ["obOff"], dur: 3.6,
        mark: [OB_SWITCH, [IX, 380, IW, 36]], lens: { src: [IX, 360, IW, 140], zoom: 1 } },
      { caption: "Klik Pilih Produk, centang Tambahan: Live streaming & video, lalu Simpan.", focus: OB_ON, at: mid(PILIH), click: true, show: ["picker", "ticked", "picked"], dur: 4.6,
        mark: PILIH, lens: { src: pickRow(0), zoom: 1.5, at: [16, 430] } },
      { caption: "Isi Judul Penawaran: Tambah Live streaming & video Rp35.000.", at: mid(JUDUL), click: true, show: ["clrJudul"], hide: ["picker", "ticked"], dur: 4,
        type: [{ id: "offer", n: 38, box: [FX + 12, 657, textWidth(OFFER, 14) + 2, 22] }], mark: JUDUL, lens: { src: [IX, 510, IW, 190], zoom: 0.9 } },
      { caption: "Biarkan Auto Centang Order Bump mati.", show: ["scrollB"], scroll: { id: "scrollB", dy: OB_SCROLL }, at: mid(up(AUTO_SW)), dur: 3.6,
        mark: up([FX, 1036, FWW, 52]), lens: { src: up([IX, 1020, IW, 160]), zoom: 1 } },
      { caption: "Klik + Tambah Order Bump (1/3). Ulangi untuk add-on kedua dan ketiga.", at: mid(up(TAMBAH_OB)), click: true, show: ["three"], dur: 4.2,
        mark: [up(TAMBAH_OB), [IX, 80, IW, 92]], lens: { src: [IX, 70, IW, 175], zoom: 0.9 } },
      { caption: "Klik Save di jendela Order Bump Settings.", at: mid(OB_SAVE), click: true, hide: ["shade", "obOn", "picked", "clrJudul", "offer", "scrollB", "three"], focus: [256, 0, 1184, 900], dur: 3.4,
        mark: OB_SAVE }
    ]
  }
};
