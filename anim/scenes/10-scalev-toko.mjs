// Toko Scalev untuk member yang berjualan di bisnisnya sendiri (scalev/produk-dan-harga, bagian 6 sampai 9): bundel paket
// hemat, Products Offered dan ALL E-Payment di toko, isi halaman produk di Product Detail Page Studio, lalu mencoba beli
// dari HP. Every scene is one 1440x900 screen (lib v4): the Scalev dashboard and the studio at 0,0, the buyer's pages as
// a phone page (phoneDesk).
// Drawn here from the screens captured on 1 Des 2026 (app.scalev.com at 1892x952, business "Ngundang" standing in for
// Rina WO; y in real px under the onboarding banner, the main column laid out like ui/scalev.mjs's store page): the
// sidebar with Products open, Bundles (empty) and Tambah Bundel with Pilih Produk Varian, Isi Bundel and Opsi Harga
// Bundel; the store page (Products Offered, Payment Methods, the right settings column); the product page's Product
// Detail Page card; the studio's Contents Product tab with Akses / Yang Didapat; the product page, cart drawer
// (Order Bump strips, Related Products on Cart) and checkout, re-flowed from desktop to the 390 px phone.
// Not observed, so inferred: the picker's variant rows, the Opsi Harga row's store checkbox (Tambahkan Harga Bundel Ini ke
// Toko), the enabled Save buttons, the ALL E-Payment chip after Save, the order of the studio's Product sections.
// The Add Payment Method dialog comes from ui/scalev.mjs (measured 14 Okt 2026).
import { C, PHONE, icon, iconX, rect, text, para, line, circle, group, clipped, shadow, textWidth, wrap, clamp, mid } from "../lib.mjs";
import { scalevApp, svMenuAt, svMenuBox, dim, phoneDesk } from "../ui/kit.mjs";
import { SVC, tx, box2, tick, head, genericBody, payDialog, PAY_DLG, PAY_DLG_OPEN, ALLPAY_TICK, PAY_SAVE } from "../ui/scalev.mjs";

// ---- shared pieces ----------------------------------------------------------------------------------------------------
// Sidebar of the 1 Des 2026 dashboard: Products is a folder (Products, Bundles, Inventory), no Developers row.
const MENU = [["Home", "home", ["Home", "Insights", "Web Analytics"]], ["E-Payment", "banknote"], ["Products", "package", ["Products", "Bundles", "Inventory"]],
  ["Landing Pages", "file-text"], ["Buku Tamu", "book-open"], ["Checkout Flows", "route"], ["Orders", "receipt", 1], ["Subscriptions", "refresh-ccw"],
  ["Ads & WhatsApp", "megaphone", 1], ["Stores", "store"], ["Customers", "users"], ["Mailev", "mailev", 0, "ext"], ["Waylev", "waylev", 0, "ext"]];
const menuBox = (n, active) => svMenuBox(n, { active, menu: MENU });
const menuAt = (n, active) => svMenuAt(n, { active, menu: MENU });
const dash = (active, title) => scalevApp(0, 0, { active, menu: MENU }) + head(title);
const PAGE = "#f3f5f9", BLUE = "#4497ca";
// White tool band under the topbar (y 60..121) with its soft shadow.
const band = rect(256, 60, 1184, 61, { fill: C.white }) + [0.07, 0.04, 0.02].map((a, k) => rect(256, 121 + 2 * k, 1184, 2, { fill: `rgba(16,24,40,${a})` })).join("");
const crumb = (a, b) => tx(280, 84, a, 12, { weight: 500, fill: SVC.blue }) + tx(286 + textWidth(a, 12, 500), 84, "/  " + b, 12, { weight: 500, fill: SVC.sub });
const lab = (x, top, s, req) => tx(x, top, s, 12, { weight: 500, fill: SVC.sub }) + (req ? tx(x + textWidth(s, 12, 500) + 4, top, "*", 12, { fill: SVC.red }) : "");
const field = (b, v, o = {}) => box2(...b, { fill: o.fill ?? SVC.fieldBg }) + (v ? tx(b[0] + 13, b[1] + (b[3] - 14) / 2 - 1, v, 14, { fill: o.ph ? SVC.ph : SVC.title }) : "");
const card = (x, y, w, h) => rect(x, y, w, h, { r: 4, fill: C.white });
const btnBlue = (b, label, size = 14) => rect(...b, { r: 6, fill: BLUE }) + tx(b[0] + b[2] / 2, b[1] + (b[3] - size) / 2 - 1, label, size, { weight: 500, fill: C.white, anchor: "middle" });
const btnLine = (b, label, fg = SVC.dark) => box2(...b, { stroke: SVC.line }) + tx(b[0] + b[2] / 2, b[1] + (b[3] - 14) / 2 - 1, label, 14, { weight: 500, fill: fg, anchor: "middle" });
const btnOff = (b, label) => rect(...b, { r: 4, fill: SVC.fieldBg }) + tx(b[0] + b[2] / 2, b[1] + (b[3] - 14) / 2 - 1, label, 14, { weight: 500, fill: SVC.grey, anchor: "middle" });
const typedBox = (x, top, s, size = 14, w = 400) => [x, top - 2, textWidth(s, size, w), size + 8];
// Clip for a scrolling element: on the element's class, so the clip stays put while its inner group scrolls.
const clipCss = (id, x, y, w, h) => `<style>.e-${id}{clip-path:url(#cl-${id})}</style><defs><clipPath id="cl-${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>`;
const up = (svg, dy) => group({ transform: `translate(0 ${-dy})` }, svg);
const M = (b, r = 4) => ({ box: b, r });

// ---- 6. Bundles -------------------------------------------------------------------------------------------------------
const BUNDLE = "Paket Hemat Lengkap + Live";
const CREATE_B = [280, 76, 121, 30];
const bundlesPage = dash("Bundles", "Bundles") + band + btnBlue(CREATE_B, "+ Create Bundle") + iconX("search", 1228, 91, 16, SVC.sub) +
  tx(1246, 84, "Cari bundel...", 12, { fill: SVC.ph }) + rect(280.5, 145.5, 1135, 730, { r: 6, stroke: SVC.field, dash: "6 4" }) +
  circle(848, 440, 26, { fill: "#eaf4fa" }) + circle(848, 440, 9, { stroke: SVC.blue, sw: 1.5 }) + tx(848, 433, "i", 11, { weight: 700, fill: SVC.blue, anchor: "middle" }) +
  tx(848, 482, "Hmm.. It seems you don't have any bundel yet", 16, { weight: 700, fill: SVC.ink, anchor: "middle" }) +
  tx(848, 511, "Let's create your first bundel", 13, { fill: SVC.sub, anchor: "middle" }) + btnBlue([800, 540, 96, 38], "+ Buat Bundel");
// Tambah Bundel (05-bundle-add.png): left card with Name, Public Name, Identifier Code, Description, Foto Bundel; a card with
// + Pilih Produk; right card Pengaturan Bundel. names: the typed name in both name fields.
const NAME_IN = [296, 189, 718, 40], PUB_IN = [296, 270, 718, 40], SAVE_B = [1368, 76, 48, 32], PILIH = [314, 828, 104, 26];
const editorTools = (x, y, w) => rect(x, y, w, 40, { r: 4, fill: "#eef1f5" }) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => rect(x + 14 + k * 24, y + 13, 14, 14, { r: 2, fill: "#5b6675", opacity: 0.55 })).join("") +
  tx(x + 270, y + 12, "Normal", 14, { fill: SVC.dark }) + tx(x + 360, y + 12, "16px", 14, { fill: SVC.dark }) + tx(x + 430, y + 12, "Page Font", 14, { fill: SVC.dark });
const bundleLeft = (names) => card(280, 145, 750, 630) + lab(296, 162, "Name", true) + field(NAME_IN, names ? BUNDLE : "Enter name...", { ph: !names }) +
  lab(296, 243, "Public Name (for Form and Bundle Page)", true) + field(PUB_IN, names ? BUNDLE : "Enter public name...", { ph: !names }) +
  lab(296, 324, "Identifier Code") + field([296, 351, 718, 40], "Enter identifier code...", { ph: true }) + lab(296, 418, "Description") +
  box2(296, 444, 718, 162, { fill: SVC.fieldBg }) + editorTools(298, 446, 714) + tx(312, 502, "Insert text here ...", 15, { fill: SVC.ph, italic: true }) +
  lab(296, 619, "Foto Bundel (maks. 10 foto)") + box2(296, 647, 140, 111, { stroke: SVC.line }) + rect(308, 659, 116, 87, { r: 4, stroke: SVC.line, dash: "3 3" }) + icon("image", 366, 702, 22, SVC.blue);
const bundleRight = card(1054, 145, 325, 730) + tx(1078, 170, "Pengaturan Bundel", 18, { weight: 700, fill: SVC.title }) + lab(1078, 216, "Weight Bump (gram)") +
  field([1078, 236, 277, 40], "0") + tx(1078, 315, "Tags", 12, { weight: 500, fill: SVC.sub }) + icon("link", 1084, 347, 12, SVC.blue) + tx(1096, 340, "Add Tag", 12, { weight: 600, fill: SVC.blue });
const formA = dash("Bundles", "Tambah Bundel") + band + crumb("Daftar Bundel", "Tambah Bundel") + btnLine([1302, 76, 58, 32], "Cancel") + btnOff(SAVE_B, "Save") +
  bundleLeft(false) + card(280, 799, 750, 71) + tx(320, 832, "+ Pilih Produk", 14, { weight: 500, fill: SVC.blue }) + bundleRight;
const saveOn = rect(...SAVE_B, { r: 4, fill: BLUE }) + tx(1392, 84, "Save", 14, { weight: 500, fill: C.white, anchor: "middle" });
// Pilih Produk Varian (06-bundle-pilih.png): search, then one row per product; a product with variants opens to its
// variant rows (inferred), each with its checkbox on the right.
const DLG = [504, 118, 431, 600], SIMPAN_P = [839, 659, 80, 40];
const VARIANTS = [["Paket Inti", "Rp 129.000"], ["Paket Lengkap", "Rp 229.000"], ["Paket Istimewa", "Rp 379.000"]];
const ADDONS = [["Tambahan: Live streaming & video", "Rp 35.000"], ["Tambahan: Ngunduh mantu", "Rp 35.000"], ["Tambahan: Dibantu sampai jadi (1x24 jam)", "Rp 75.000"]];
const pickRow = (y, name, price) => rect(521, y, 398, 46, { r: 4, fill: SVC.fieldBg }) + tx(538, y + 15, name, 14, { weight: 600, fill: SVC.title }) +
  (price ? tx(880, y + 16, price, 13, { fill: SVC.sub, anchor: "end" }) : icon("chevron-up", 872, y + 23, 14, SVC.mute)) + tick(894, y + 15, false);
const picker = shadow(...DLG, 6, 2) + rect(...DLG, { r: 6, fill: C.white }) + tx(521, 137, "Pilih Produk Varian", 16, { weight: 700, fill: SVC.title }) +
  tx(919, 141, "0 Dipilih", 12, { fill: SVC.sub, anchor: "end" }) + box2(521, 172, 398, 46, { fill: SVC.fieldBg }) + iconX("search", 545, 195, 18, SVC.sub) +
  tx(565, 186, "Pencarian Produk", 15, { fill: SVC.ph }) + pickRow(234, "Undangan Digital Rina WO") +
  VARIANTS.map(([n, p], k) => { const y = 284 + k * 44; return rect(537, y, 382, 40, { r: 4, fill: C.white, stroke: SVC.line }) + tx(553, y + 12, n, 14, { fill: SVC.dark }) + tx(880, y + 13, p, 13, { fill: SVC.sub, anchor: "end" }) + tick(894, y + 12, false); }).join("") +
  ADDONS.map(([n, p], k) => pickRow(420 + k * 54, n, p)).join("") + btnLine([753, 659, 78, 40], "Cancel") + btnBlue(SIMPAN_P, "Simpan");
const count = (n) => rect(860, 136, 60, 20, { fill: C.white }) + tx(919, 141, `${n} Dipilih`, 12, { fill: SVC.sub, anchor: "end" });
// After Simpan (07/08-bundle-*.png): Isi Bundel rows with Jumlah and Subtotal, + Pilih Produk and Total; then Opsi Harga
// Bundel. The column scrolls under the band; the right card stays.
const T = 799, OPSI_Y = 1074, BDY = 470;
const itemRow = (y, name, price) => tx(304, y - 9, name, 14, { weight: 600, fill: SVC.title }) + box2(826, y - 20, 80, 40, { fill: "#eef1f5" }) +
  tx(840, y - 9, "1", 14, { fill: SVC.title }) + tx(985, y - 9, price, 14, { weight: 600, fill: SVC.title, anchor: "end" }) + icon("trash", 1006, y, 16, SVC.red);
const isiBundel = card(280, T, 750, 250) + tx(304, T + 24, "Isi Bundel", 12, { weight: 500, fill: SVC.sub }) + tx(866, T + 24, "Jumlah", 12, { weight: 500, fill: SVC.sub, anchor: "middle" }) +
  tx(960, T + 24, "Subtotal", 12, { weight: 500, fill: SVC.sub, anchor: "middle" }) + line(304, T + 54.5, 1014, T + 54.5, { stroke: SVC.line }) +
  itemRow(T + 86, "Undangan Digital Rina WO - Paket Lengkap", "Rp 229.000") + itemRow(T + 146, "Tambahan: Live streaming & video", "Rp 35.000") +
  line(304, T + 180.5, 1014, T + 180.5, { stroke: SVC.line }) + tx(320, T + 207, "+ Pilih Produk", 14, { weight: 500, fill: SVC.blue }) +
  tx(890, T + 202, "Total", 20, { weight: 700, fill: SVC.off, anchor: "end" }) + tx(1014, T + 201, "Rp 264.000", 20, { weight: 700, fill: SVC.ink, anchor: "end" });
const opsiHead = (y) => card(280, y, 750, 100) + tx(304, y + 23, "Opsi Harga Bundel", 18, { weight: 700, fill: SVC.title }) + tx(304, y + 62, "+ Tambah Opsi Harga Bundel", 14, { weight: 500, fill: SVC.blue });
const formB = clipCss("formB", 256, 122, 786, 778) + up(rect(256, 122, 786, 1400, { fill: PAGE }) + bundleLeft(true) + isiBundel + opsiHead(OPSI_Y), 0);
const TAMBAH_OPSI = [298, OPSI_Y + 58 - BDY, 192, 24];
// After + Tambah Opsi Harga Bundel (08-bundle-opsi-harga.png: Nama, Harga, trash; the store checkbox below is inferred).
const OY = OPSI_Y - BDY, OP_NAMA = [304, OY + 80, 556, 40], OP_HARGA = [872, OY + 80, 120, 40], STORE_TICK = [304, OY + 222, 16, 16];
const opsiRow = rect(256, OY, 786, 900 - OY, { fill: PAGE }) + card(280, OY, 750, 250) + tx(304, OY + 23, "Opsi Harga Bundel", 18, { weight: 700, fill: SVC.title }) +
  lab(304, OY + 60, "Nama") + lab(872, OY + 60, "Harga") + field(OP_NAMA, "") + field(OP_HARGA, "") + icon("trash", 1012, OY + 100, 16, SVC.red) +
  tx(304, OY + 138, "+ Tambah Opsi Harga Bundel", 14, { weight: 500, fill: SVC.blue }) + line(304, OY + 176.5, 1014, OY + 176.5, { stroke: SVC.line }) +
  tx(304, OY + 192, "Tambahkan Harga Bundel Ini ke Toko", 14, { weight: 600, fill: SVC.title }) + tick(304, OY + 222, false) + tx(330, OY + 220, "Rina WO's Store", 14, { fill: SVC.dark });
const opNama = tx(317, OY + 90, "Harga hemat", 14, { fill: SVC.title }), opHarga = tx(980, OY + 90, "249.000", 14, { fill: SVC.title, anchor: "end" });

// ---- 7. Store page (09-store.png) ------------------------------------------------------------------------------------
const STORE = "Rina WO's Store";
const PRODUCTS = [["Undangan Digital Rina WO", 3], ["Tambahan: Live streaming & video", 1], ["Tambahan: Ngunduh mantu", 1], ["Tambahan: Dibantu sampai jadi (1x24 jam)", 1]];
const PM_Y = 823, SDY = 678; // Payment Methods block top in the unscrolled column; the scroll that brings it under the band
const chip = (x, y, label, w, color) => box2(x, y, w, 44, { stroke: SVC.line }) + rect(x + 10, y + 14, 24, 16, { r: 3, fill: color }) + tx(x + 42, y + 14, label, 14, { weight: 500, fill: SVC.title }) +
  iconX("x", x + w - 22, y + 22, 12, "#d42a2a", 3);
const STORE_SAVE = [910, 197, 72, 40];
function storeCol(o = {}) {
  const pm = o.allepay ? 60 : 0, end = PM_Y + 200 + pm;
  return card(280, 145, 750, end + 380 - 145) + rect(304, 169, 702, 96, { r: 4, fill: SVC.fieldBg }) + rect(328, 193, 48, 48, { r: 4, fill: C.white }) + icon("image", 352, 217, 16, SVC.mute) +
    box2(400, 197, 494, 40) + tx(414, 209, STORE, 14, { fill: SVC.title }) + tx(946, 209, "Save", 14, { weight: 500, fill: SVC.grey, anchor: "middle" }) +
    rect(304, 289, 702, 503, { r: 4, fill: SVC.fieldBg }) + tx(328, 312, "Products Offered", 18, { weight: 700, fill: SVC.title }) + card(328, 345, 654, 365) +
    tx(355, 370, "Product Name", 12, { weight: 500, fill: SVC.mute }) + tx(825, 362, "# of", 12, { weight: 500, fill: SVC.mute, anchor: "middle" }) +
    tx(825, 378, "variants", 12, { weight: 500, fill: SVC.mute, anchor: "middle" }) + tx(865, 370, "Visibility", 12, { weight: 500, fill: SVC.mute }) +
    PRODUCTS.map(([n, v], i) => {
      const y = 410 + i * 63;
      return rect(355, y + 18, 26, 26, { r: 4, fill: "#e5e7eb" }) + icon("image", 368, y + 31, 14, "#b8c0ca") + tx(395, y + 12, n, 14, { fill: SVC.title }) + tx(395, y + 34, "Digital", 12, { fill: SVC.sub }) +
        tx(825, y + 22, String(v), 14, { fill: SVC.title, anchor: "middle" }) + rect(880, y + 23, 32, 16, { r: 8, fill: SVC.blue }) + circle(903, y + 31, 6, { fill: C.white }) + iconX("x", 949, y + 31, 12, "#d42a2a", 3);
    }).join("") +
    tx(339, 680, "+ Add Products", 12, { weight: 500, fill: SVC.blue }) + card(328, 726, 654, 42) + tx(339, 740, "+ Add Bundles", 12, { weight: 500, fill: SVC.blue }) +
    rect(304, PM_Y, 702, 200 + pm, { r: 4, fill: SVC.fieldBg }) + tx(328, PM_Y + 24, "Payment Methods", 18, { weight: 700, fill: SVC.title }) +
    (o.allepay ? tx(328, PM_Y + 62, "Selected Payment Methods:", 12, { weight: 500, fill: SVC.sub }) + chip(328, PM_Y + 86, "ALL E-Payment", 177, "#2bb3a3") : "") +
    box2(328, PM_Y + 66 + pm, 654, 74, { stroke: SVC.line }) + rect(346, PM_Y + 85 + pm, 36, 36, { r: 4, fill: SVC.fieldBg }) + icon("link", 364, PM_Y + 103 + pm, 18, SVC.sub) +
    tx(394, PM_Y + 82 + pm, "Pengaturan PayLink", 14, { weight: 500, fill: SVC.title }) + circle(399, PM_Y + 111 + pm, 4, { fill: SVC.blue }) +
    tx(410, PM_Y + 104 + pm, "Bahasa Indonesia · Pemilih bahasa nonaktif", 12, { fill: SVC.sub }) + tx(909, PM_Y + 96 + pm, "Kelola", 12, { weight: 500, fill: SVC.blue }) +
    iconX("arrow-right", 957, PM_Y + 103 + pm, 14, SVC.blue, 2.5) + tx(328, PM_Y + 160 + pm, "+ Add Payment Method", 12, { weight: 500, fill: SVC.blue }) +
    rect(304, end + 24, 702, 300, { r: 4, fill: SVC.fieldBg }) + tx(328, end + 48, "Extra Charges", 18, { weight: 700, fill: SVC.title }) +
    tx(328, end + 76, "Kelola biaya tambahan yang ditagihkan kepada customer berdasarkan metode pembayaran tertentu.", 12, { fill: SVC.grey });
}
const RIGHT = [["Storefront Settings", 168, ["Atur tampilan storefront, aset tracking, dan interaksi", "yang mengirim event."], 330],
  ["LMS Settings", 352, ["Atur banner di halaman LMS untuk menyapa", "member, membagikan info kelas terbaru, atau promo", "khusus member."], 538],
  ["Notification Settings", 560, ["Configure WhatsApp and email notification settings", "to automatically notify customers."], 645],
  ["Unique Code", 667, ["This feature will add unique code as a discount to", "orders with bank transfer payment method. This code", "can be used to identify the order when the customer", "makes a payment."], 787],
  ["Public Order Page", 809, ["Settings related to order page which can be", "accessed by your customers publicly."], 0]];
const urlBox = (y, url) => box2(1078, y, 291, 42, { fill: SVC.fieldBg }) + clipped(1080, y + 2, 230, 38, tx(1092, y + 13, url, 14, { fill: SVC.ink })) + tx(1355, y + 14, "Copy", 12, { weight: 500, fill: SVC.blue, anchor: "end" });
const storeRight = card(1054, 145, 339, 755) + RIGHT.map(([t, y, d, end]) => tx(1078, y, t, 18, { weight: 700, fill: SVC.title }) + tx(1369, y + 4, "Open", 12, { weight: 500, fill: SVC.blue, anchor: "end" }) +
  d.map((l, k) => tx(1078, y + 30 + k * 16, l, 12, { fill: SVC.sub })).join("") + (end ? line(1054, end + 0.5, 1393, end + 0.5, { stroke: SVC.line, sw: 2 }) : "")).join("") +
  tx(1078, 236, "Dapat diakses publik", 14, { weight: 500, fill: SVC.text }) + icon("circle-check", 1222, 244, 14, "#15c15d") + urlBox(262, "https://tokomu.myscalev.com") +
  tx(1078, 436, "LMS Access Link", 12, { weight: 500, fill: SVC.sub }) + urlBox(456, "https://tokomu.myscalev.com/m...");
const storeFrame = scalevApp(0, 0, { active: "Stores", menu: MENU }) + rect(256, 0, 1184, 900, { fill: PAGE }) + storeRight + head(STORE).replace(/^<rect[^>]*\/>/, "") + band + crumb("Stores", STORE);
const homeScreen = dash("Home", "Halo, Rina") + genericBody();
const storeBody = clipCss("storeBody", 256, 122, 786, 778) + storeCol();
const afterCol = clipCss("afterCol", 256, 122, 786, 778) + up(storeCol({ allepay: true }), SDY);
const ADD_PM = [322, PM_Y + 156 - SDY, 134, 24], PM_BLOCK = [304, PM_Y - SDY, 702, 260], CHIP = [328, PM_Y + 86 - SDY, 177, 44];
const dlgOpenTicked = tick(...ALLPAY_TICK.slice(0, 2), true) + rect(820, 155, 90, 20, { fill: C.white }) + tx(904, 163, "1 selected", 12, { fill: SVC.sub, anchor: "end" });
const storeSaveOn = rect(...STORE_SAVE, { r: 4, fill: BLUE }) + tx(946, 209, "Save", 14, { weight: 500, fill: C.white, anchor: "middle" });

// ---- 8. Product page and Product Detail Page Studio (17-product-detail.png, 32-edit-konten.png) ----------------------------
const PRODUCT = "Undangan Digital Rina WO", SLUG = "undangan-digital-rina-wo";
const EDIT = [1078, 441, 291, 41];
const productPage = dash("Products", PRODUCT) + band + crumb("Products", PRODUCT) + box2(470, 75, 112, 32, { stroke: SVC.blue }) + icon("monitor", 488, 91, 13, SVC.blue) +
  tx(500, 83, "View analytics", 13, { weight: 500, fill: SVC.blue }) + btnOff([1352, 76, 64, 32], "Simpan") +
  card(280, 145, 750, 755) + lab(304, 169, "Name", true) + field([304, 189, 702, 40], PRODUCT) + lab(304, 250, "Public Name (for Product Page)", true) + field([304, 270, 702, 40], "Undangan Digital") +
  lab(304, 331, "Description") + box2(304, 351, 702, 160, { fill: SVC.fieldBg }) + editorTools(306, 353, 698) +
  para(318, 418, ["Semua paket: RSVP dan ucapan, amplop digital, galeri foto, aktif 6 bulan, revisi 2x.", "Paket Lengkap: semua di atas, ditambah live streaming dan video, ...",
    "Paket Istimewa: semua isi Paket Lengkap, ditambah QR check-in dan layar sapa, ..."], { size: 13, fill: SVC.title, lh: 22 }) +
  lab(304, 533, "Short Description") + box2(304, 553, 702, 82, { fill: SVC.fieldBg }) + tx(318, 567, "Undangan digital siap dibagikan ke tamu lewat WhatsApp.", 14, { fill: SVC.title }) +
  card(1054, 145, 339, 755) + tx(1078, 170, "Product Detail Page", 18, { weight: 700, fill: SVC.title }) + lab(1078, 213, "Slug URL", true) +
  box2(1078, 240, 291, 43, { fill: SVC.fieldBg }) + tx(1092, 252, SLUG, 14, { fill: SVC.title }) + line(1326.5, 242, 1326.5, 281, { stroke: SVC.field }) + iconX("check", 1348, 261, 14, SVC.sub) +
  tx(1078, 301, "Stores selling this product", 12, { weight: 500, fill: SVC.sub }) + tx(1078, 330, "Each store with a custom domain has its own public", 12, { fill: SVC.sub }) +
  tx(1078, 348, "link, all sharing the slug above.", 12, { fill: SVC.sub }) + iconX("store", 1086, 390, 16, SVC.dark) + tx(1102, 382, STORE, 14, { weight: 600, fill: SVC.title }) +
  icon("external-link", 1222, 390, 12, SVC.blue) + icon("link", 1110, 414, 11, SVC.blue) + tx(1122, 407, "tokomu.myscalev.com/p/" + SLUG, 12, { fill: SVC.blue }) +
  icon("copy", 1362, 414, 13, SVC.sub) + box2(...EDIT, { stroke: SVC.blue }) + tx(EDIT[0] + EDIT[2] / 2, EDIT[1] + 13, "Edit konten halaman detail", 14, { weight: 500, fill: SVC.blue, anchor: "middle" }) +
  line(1054, 506.5, 1393, 506.5, { stroke: SVC.line, sw: 2 }) + tx(1078, 528, "Mailev Email Series", 18, { weight: 700, fill: SVC.title }) + icon("lock", 1262, 538, 13, "#f5a524") +
  tx(1369, 530, "Integrate", 14, { weight: 500, fill: SVC.blue, anchor: "end" }) +
  ["Kamu bisa memasukkan pembeli dari produk ini ke", "dalam suatu email series berdasarkan perubahan", "status pesanan yang terdapat produk ini di dalamnya."].map((l, k) => tx(1078, 562 + k * 16, l, 12, { fill: SVC.sub })).join("") +
  tx(1078, 618, "Klik untuk lihat detail →", 12, { weight: 500, fill: SVC.blue }) + line(1054, 650.5, 1393, 650.5, { stroke: SVC.line, sw: 2 }) +
  tx(1078, 672, "Related Product", 18, { weight: 700, fill: SVC.title }) + tx(1369, 676, "Open", 14, { weight: 500, fill: SVC.blue, anchor: "end" }) +
  tx(1078, 706, "Pilih produk lain yang direkomendasikan di keranjang", 12, { fill: SVC.sub }) + line(1054, 750.5, 1393, 750.5, { stroke: SVC.line, sw: 2 }) +
  tx(1078, 772, "Order Bump", 18, { weight: 700, fill: SVC.title }) + tx(1369, 776, "Open", 14, { weight: 500, fill: SVC.blue, anchor: "end" }) +
  tx(1078, 806, "Tawarkan hingga 3 produk/bundle tambahan di halaman", 12, { fill: SVC.sub }) + tx(1078, 822, "produk ini", 12, { fill: SVC.sub });
// Studio: purple top bar, Contents Store / Contents Product / Design / Settings, Simpan & Terbitkan, the phone preview.
const PURPLE = "#7c3aed", PUB = [1276, 52, 158, 32];
const pvChip = (x, y, w, label, on) => rect(x + 0.5, y + 0.5, w - 1, 35, { r: 6, fill: on ? "#eef6fb" : C.white, stroke: on ? BLUE : "#d1d5db", sw: on ? 1.5 : 1 }) +
  text(x + w / 2, y + 23, label, { size: 13, weight: 600, fill: on ? "#1f6fa3" : "#111827", anchor: "middle" });
const preview = rect(399, 92, 1041, 808, { fill: PAGE }) + rect(727, 106, 390, 794, { fill: C.white, stroke: "#c9d4e0", dash: "3 3" }) +
  circle(755, 130, 15, { stroke: "#111827", sw: 2 }) + text(755, 136, "R", { size: 16, weight: 700, fill: "#111827", anchor: "middle" }) + iconX("shopping-cart", 1090, 130, 20, "#4b5563") +
  rect(727, 160, 390, 390, { fill: "#cfd6dc" }) + icon("image", 922, 355, 40, "#9aa5b1") + text(757, 598, "Undangan Digital", { size: 26, weight: 700, fill: "#111827" }) +
  rect(757, 616, 330, 300, { r: 12, fill: "#f3f4f6" }) + text(769, 662, "Rp 129.000", { size: 30, weight: 700, fill: "#111827" }) +
  rect(769, 686, 306, 136, { r: 8, fill: C.white }) + text(781, 712, "Paket", { size: 13, weight: 600, fill: "#111827" }) + text(1063, 712, "Paket Inti", { size: 13, fill: "#6b7280", anchor: "end" }) +
  pvChip(781, 726, 90, "Paket Inti", true) + pvChip(879, 726, 118, "Paket Lengkap") + pvChip(781, 770, 122, "Paket Istimewa") +
  rect(769, 830, 306, 52, { r: 8, fill: C.white }) + text(781, 861, "Jumlah", { size: 13, weight: 600, fill: "#111827" });
const STUDIO_TABS = [["Contents", "Store", 40], ["Contents", "Product", 105]];
const studioTop = rect(0, 0, 1440, 44, { fill: PURPLE }) + iconX("x", 26, 22, 18, C.white) + circle(61, 22, 12, { fill: C.white }) + text(61, 27, "S", { size: 13, weight: 700, fill: PURPLE, anchor: "middle" }) +
  text(83, 26, "Product Detail Page Studio", { size: 12, fill: C.white }) + circle(242, 22, 1.6, { fill: C.white }) + text(252, 26, STORE, { size: 12, fill: C.white }) +
  rect(1157.5, 9.5, 133, 26, { r: 5, stroke: "rgba(255,255,255,.7)" }) + rect(1161, 13, 52, 19, { r: 4, fill: C.white }) + text(1187, 27, "Builder", { size: 11, weight: 600, fill: PURPLE, anchor: "middle" }) +
  text(1251, 27, "HTML Mode", { size: 11, weight: 600, fill: C.white, anchor: "middle" }) + text(1340, 27, "Rina", { size: 12, fill: C.white, anchor: "end" }) +
  circle(1362, 22, 12, { fill: C.white }) + text(1362, 26, "R", { size: 11, weight: 500, fill: PURPLE, anchor: "middle" }) +
  rect(0, 44, 1440, 48, { fill: C.white }) + line(0, 92.5, 1440, 92.5, { stroke: SVC.field }) + line(399.5, 44, 399.5, 900, { stroke: SVC.field }) +
  STUDIO_TABS.map(([a, b, x], i) => text(x, 64, a, { size: 12, weight: i ? 700 : 500, fill: i ? "#0f161e" : SVC.sub, anchor: "middle" }) + text(x, 78, b, { size: 10, fill: i ? "#0f161e" : SVC.sub, anchor: "middle" })).join("") +
  rect(91, 87, 28, 5, { r: 2, fill: "#4fb8e8" }) + text(163, 70, "Design", { size: 12, weight: 500, fill: SVC.sub, anchor: "middle" }) + text(220, 70, "Settings", { size: 12, weight: 500, fill: SVC.sub, anchor: "middle" }) +
  iconX("panel-left", 428, 67, 20, SVC.sub) + rect(873.5, 52.5, 92, 30, { r: 5, fill: "#f6f9fc", stroke: SVC.field }) +
  ["monitor", "tablet", "smartphone"].map((ic, k) => (k === 2 ? rect(935, 55, 26, 25, { r: 4, fill: C.white }) : "") + icon(ic, 889 + k * 30, 67, 13, SVC.sub)).join("") +
  rect(...PUB, { r: 5, fill: BLUE }) + text(1404, 73, "Simpan & Terbitkan", { size: 13, weight: 600, fill: C.white, anchor: "end" }) + iconX("file-text", 1419, 68, 14, C.white);
const pubBtn = rect(...PUB, { r: 5, fill: BLUE }) + text(1404, 73, "Simpan & Terbitkan", { size: 13, weight: 600, fill: C.white, anchor: "end" }) + iconX("file-text", 1419, 68, 14, C.white);
const NOTE = wrap("Konten ini digunakan KHUSUS untuk produk terpilih, menimpa konten dari widget semua toko. Kosongkan sebuah bagian untuk memakai kembali konten dari widget setiap toko.", 360, 12);
const SECTIONS = ["Akses / Yang Didapat", "Outcome List", "Audience Fit", "Product FAQ", "Testimonials"];
const accHead = (y, title, open) => rect(16, y, 366, 46, { r: 4, fill: SVC.fieldBg }) + tx(33, y + 15, title, 14, { weight: 600, fill: SVC.title }) +
  icon(open ? "chevron-up" : "chevron-down", 360, y + 23, 14, SVC.sub);
const accBox = (y, h) => rect(16.75, y + 0.75, 364.5, h - 1.5, { r: 4, fill: C.white, stroke: BLUE, sw: 1.5 });
const panelTop = rect(0, 93, 399, 2000, { fill: C.white }) + box2(16, 105, 278, 40) + tx(30, 117, "Undangan Digital", 14, { fill: SVC.title }) + icon("chevron-down", 276, 125, 12, SVC.sub) +
  btnOff([304, 105, 80, 40], "Simpan") + line(0, 157.5, 399, 157.5, { stroke: SVC.line }) + NOTE.map((l, k) => tx(16, 174 + k * 18, l, 12, { fill: SVC.mute })).join("") +
  box2(16, 241, 366, 73, { fill: SVC.fieldBg, stroke: SVC.line }) + rect(30, 255, 46, 46, { r: 4, fill: C.white }) + icon("image", 53, 278, 18, SVC.off) +
  tx(89, 260, "Undangan Digital", 13, { weight: 600, fill: SVC.title }) + tx(89, 281, "Rp 129.000 - Rp 379.000", 12, { fill: SVC.sub });
const switchSv = (x, y, on) => rect(x, y, 30, 16, { r: 8, fill: on ? BLUE : "#d1d5db" }) + circle(on ? x + 22 : x + 8, y + 8, 6, { fill: C.white });
const hideRow = (y, on) => rect(30, y, 338, 35, { r: 4, fill: SVC.fieldBg }) + tx(44, y + 11, "Sembunyikan widget ini di halaman detail", 12, { weight: 500, fill: SVC.dark }) + switchSv(326, y + 10, on);
const studioPanel = panelTop + SECTIONS.map((s, i) => accHead(329 + i * 56, s)).join("");
const AKSES_HEAD = [16, 329, 366, 46], TITLE_IN = [47, 619, 304, 40], DESC_IN = [47, 693, 304, 71];
const D1 = wrap("Link undangan dan dashboard tamu dikirim lewat WhatsApp.", 276, 13);
// Akses / Yang Didapat open (32-edit-konten.png): hide switch, Product Access items, Akses 1 open (Icon / emoji, Title,
// Description; emptied here before typing), Akses 2 and 3 closed, + Add Akses. filled: the typed Akses 1.
const akses = (filled) => accBox(329, 607) + accHead(330, SECTIONS[0], true) + hideRow(389, false) + tx(30, 440, "Product Access items", 12, { weight: 500, fill: SVC.sub }) +
  rect(33.75, 463.75, 330.5, 314.5, { r: 4, fill: C.white, stroke: BLUE, sw: 1.5 }) + rect(35, 465, 328, 36, { fill: "#f6f8fb" }) + rect(40, 472, 40, 22, { r: 4, fill: "#d9dee5" }) +
  tx(94, 474, "Akses 1", 13, { weight: 700, fill: SVC.title }) + icon("trash", 324, 483, 14, SVC.sub) + icon("chevron-up", 349, 483, 12, SVC.sub) +
  tx(47, 515, "Icon / emoji", 12, { fill: SVC.sub }) + field([47, 542, 304, 38], "") + iconX("package", 66, 561, 16, "#a0703c") +
  tx(47, 594, "Title", 12, { fill: SVC.sub }) + field(TITLE_IN, filled ? "Undangan siap dibagikan" : "") + tx(47, 668, "Description", 12, { fill: SVC.sub }) + field(DESC_IN, "") +
  (filled ? D1.map((l, k) => tx(57, 704 + k * 18, l, 13, { fill: SVC.title })).join("") : "") +
  [["Akses 2", 788], ["Akses 3", 834]].map(([t, y]) => box2(33, y, 332, 36, { stroke: SVC.line }) + rect(40, y + 7, 40, 22, { r: 4, fill: "#d9dee5" }) + tx(94, y + 10, t, 13, { weight: 700, fill: SVC.title }) +
    icon("trash", 324, y + 18, 14, SVC.sub) + icon("chevron-down", 349, y + 18, 12, SVC.sub)).join("") +
  box2(33, 880, 332, 41, { stroke: SVC.line }) + tx(199, 893, "+ Add Akses", 14, { weight: 500, fill: SVC.blue, anchor: "middle" });
const t1 = tx(60, 631, "Undangan siap dibagikan", 14, { fill: SVC.title });
const d1 = D1.map((l, k) => tx(57, 704 + k * 18, l, 13, { fill: SVC.title })).join("");
// The panel with Akses filled and the other sections closed below it, scrolled to Testimonials (step 3).
const PDY = 600, TESTI_Y = 946 + 3 * 56 - PDY;
const panel2 = clipCss("panel2", 0, 93, 399, 807) + panelTop + akses(true) + SECTIONS.slice(1).map((s, i) => accHead(946 + i * 56, s)).join("");
const TESTI_HEAD = [16, TESTI_Y, 366, 46], HIDE_SW = [322, TESTI_Y + 66, 38, 24];
const testiOpen = rect(0, TESTI_Y, 399, 900 - TESTI_Y, { fill: C.white }) + accBox(TESTI_Y, 112) + accHead(TESTI_Y + 1, "Testimonials", true) + hideRow(TESTI_Y + 60, false);
const hideOn = switchSv(326, TESTI_Y + 70, true);

// ---- 9. Buying as a client, on the phone (29-halaman-produk-baru.png, 30-keranjang.png, 31-checkout.png) -----------------
const PX = PHONE.x, PY = PHONE.y, PH = PHONE.h, P0 = PY + 63;
const URL = "tokomu.myscalev.com/p/" + SLUG;
const PHONE_R = [PX, PY, 390, PH];
const OMNI = [PX + 14, PY + 14, 330, 36];
const bar = (url, ph) => rect(PX, PY, 390, 63, { fill: C.white }) + rect(...OMNI, { r: 18, fill: C.crOmni }) + (ph ? iconX("search", PX + 34, PY + 32, 14, C.crIcon) : icon("lock", PX + 34, PY + 32, 13, C.crIcon)) +
  (url ? text(PX + 48, PY + 37, url, { size: 13, fill: ph ? C.crSub : C.crText }) : "") + iconX("more-vertical", PX + 366, PY + 32, 18, C.crIcon) + line(PX, PY + 62.5, PX + 390, PY + 62.5, { stroke: "#e3e3e3" });
const newTab = rect(PX, PY, 390, PH, { fill: C.white }) + bar("Telusuri atau ketik URL", true) + rect(PX + 125, PY + 200, 140, 40, { r: 8, fill: "#e8eaed" }) +
  rect(PX + 24, PY + 270, 342, 48, { r: 24, fill: C.white, stroke: "#dadce0" }) + [0, 1, 2, 3].map((k) => circle(PX + 75 + k * 80, PY + 380, 22, { fill: "#f1f3f4" }) + rect(PX + 55 + k * 80, PY + 412, 40, 8, { r: 4, fill: "#e8eaed" })).join("");
const urlTyped = rect(PX + 46, PY + 20, 290, 26, { fill: C.crOmni }) + clipped(PX + 46, PY + 16, 290, 32, text(PX + 48, PY + 37, URL, { size: 13, fill: C.crText }));
const chipP = (x, y, w, label, on) => rect(x + 0.5, y + 0.5, w - 1, 35, { r: 6, fill: on ? "#eef6fb" : C.white, stroke: on ? BLUE : "#d1d5db", sw: on ? 1.5 : 1 }) +
  text(x + w / 2, y + 23, label, { size: 13, weight: 600, fill: on ? "#1f6fa3" : "#111827", anchor: "middle" });
const CHIP_L = [PX + 146, P0 + 220, 118, 36], PRICE = [PX + 36, P0 + 128, 180, 40], BUY = [PX + 24, P0 + 622, 342, 48];
const AKSES = [["Undangan siap dibagikan", "Link undangan dan dashboard tamu dikirim lewat WhatsApp."], ["Dikerjakan oleh Rina WO", "Kami mengisi undangan dari data yang kamu kirim."],
  ["Revisi 2x", "Perubahan sampai kamu puas."]];
const productPh = rect(PX, PY, 390, PH, { fill: PAGE }) + rect(PX, P0, 390, 686, { fill: C.white }) + bar(clamp(URL, 280, 1, 13)[0]) +
  circle(PX + 34, P0 + 28, 15, { stroke: "#374151", sw: 2 }) + text(PX + 34, P0 + 34, "R", { size: 16, weight: 700, fill: "#374151", anchor: "middle" }) +
  iconX("shopping-cart", PX + 356, P0 + 28, 20, "#4b5563") + line(PX, P0 + 56.5, PX + 390, P0 + 56.5, { stroke: "#eef0f3" }) +
  text(PX + 24, P0 + 98, "Undangan Digital", { size: 24, weight: 700, fill: "#111827" }) + rect(PX + 24, P0 + 118, 342, 488, { r: 12, fill: "#f3f4f6" }) +
  text(PX + 36, P0 + 160, "Rp 129.000", { size: 28, weight: 700, fill: "#111827" }) + rect(PX + 36, P0 + 180, 318, 136, { r: 8, fill: C.white }) +
  text(PX + 48, P0 + 206, "Paket", { size: 13, weight: 600, fill: "#111827" }) + text(PX + 342, P0 + 206, "Paket Inti", { size: 13, fill: "#6b7280", anchor: "end" }) +
  chipP(PX + 48, P0 + 220, 90, "Paket Inti", true) + chipP(...CHIP_L.slice(0, 3), "Paket Lengkap") + chipP(PX + 48, P0 + 264, 122, "Paket Istimewa") +
  rect(PX + 36, P0 + 324, 318, 52, { r: 8, fill: C.white }) + text(PX + 48, P0 + 355, "Jumlah", { size: 13, weight: 600, fill: "#111827" }) +
  rect(PX + 244.5, P0 + 334.5, 98, 31, { r: 6, fill: C.white, stroke: "#d1d5db" }) + text(PX + 262, P0 + 355, "−", { size: 14, fill: "#c4c9d0", anchor: "middle" }) +
  text(PX + 293, P0 + 355, "1", { size: 13, weight: 600, fill: "#111827", anchor: "middle" }) + text(PX + 325, P0 + 355, "+", { size: 15, weight: 600, fill: "#111827", anchor: "middle" }) +
  AKSES.map(([t, d], i) => { const y = P0 + 384 + i * 70; return rect(PX + 36, y, 318, 62, { r: 8, fill: C.white }) + rect(PX + 46, y + 12, 26, 26, { r: 6, fill: "#f3f4f6" }) + iconX("package", PX + 59, y + 25, 14, "#a0703c") +
    text(PX + 84, y + 26, t, { size: 14, weight: 600, fill: "#111827" }) + text(PX + 84, y + 46, clamp(d, 260, 1, 11)[0], { size: 11, fill: "#6b7280" }); }).join("") +
  rect(...BUY, { r: 8, fill: BLUE }) + iconX("shopping-cart", PX + 116, P0 + 646, 17, C.white) + text(PX + 211, P0 + 651, "Masukan Keranjang", { size: 15, weight: 600, fill: C.white, anchor: "middle" }) +
  rect(PX + 24.5, P0 + 700.5, 341, 120, { r: 8, fill: "#f8fbfd", stroke: "#dbe3ea" }) + text(PX + 38, P0 + 726, "SETELAH MEMBELI, KAMU BISA", { size: 11, weight: 700, fill: "#2f6f8f" });
const selLengkap = rect(PX + 36, P0 + 128, 200, 42, { fill: "#f3f4f6" }) + text(PX + 36, P0 + 160, "Rp 229.000", { size: 28, weight: 700, fill: "#111827" }) +
  rect(PX + 230, P0 + 190, 118, 22, { fill: C.white }) + text(PX + 342, P0 + 206, "Paket Lengkap", { size: 13, fill: "#6b7280", anchor: "end" }) +
  chipP(PX + 48, P0 + 220, 90, "Paket Inti") + chipP(...CHIP_L.slice(0, 3), "Paket Lengkap", true);
// Cart drawer, full phone width (the desktop drawer is 392 px wide): the item with its three Order Bump strips, Related
// Products on Cart, Checkout with the total.
const BUMPS = ["Tambah Live streaming & video Rp35.000", "Tambah Ngunduh mantu Rp35.000", "Tambah Dibantu sampai jadi Rp75.000"];
const RELATED = [["Tambahan: Dibantu sampai jadi (1x24 jam)", "Rp 75.000"], ["Tambahan: Ngunduh mantu", "Rp 35.000"], ["Tambahan: Live streaming & video", "Rp 35.000"]];
const BUMP_TICK = [PX + 53, P0 + 203, 17, 17], CHECKOUT = [PX + 16, P0 + 717, 358, 48], BUMPS_BOX = [PX + 13, P0 + 194, 364, 204];
const checkoutBtn = (total) => rect(...CHECKOUT, { r: 8, fill: BLUE }) + text(PX + 195, P0 + 746, `Checkout  •  ${total}`, { size: 15, weight: 700, fill: C.white, anchor: "middle" });
const drawer = rect(PX, P0, 390, PH - 63, { fill: C.white }) + text(PX + 16, P0 + 34, "KERANJANG", { size: 15, weight: 700, fill: "#111827" }).replace("<text", '<text letter-spacing="0.6"') +
  rect(PX + 344, P0 + 12, 32, 32, { r: 6, fill: "#f3f4f6" }) + iconX("x", PX + 360, P0 + 28, 14, "#4b5563") + line(PX, P0 + 55.5, PX + 390, P0 + 55.5, { stroke: "#eef0f3" }) +
  rect(PX + 12.5, P0 + 69.5, 365, 328, { r: 8, fill: C.white, stroke: "#e5e7eb" }) + rect(PX + 26, P0 + 81, 56, 56, { r: 6, fill: "#f3f4f6" }) +
  para(PX + 96, P0 + 95, ["Undangan Digital Rina", "WO - Paket Lengkap"], { size: 13, weight: 600, fill: "#111827", lh: 18 }) + text(PX + 364, P0 + 95, "Rp 229.000", { size: 13, weight: 600, fill: "#111827", anchor: "end" }) +
  text(PX + 96, P0 + 134, "Undangan Digital Rina WO", { size: 11, fill: "#9ca3af" }) + rect(PX + 96.5, P0 + 148.5, 89, 29, { r: 6, fill: C.white, stroke: "#e5e7eb" }) +
  text(PX + 112, P0 + 168, "−", { size: 13, fill: "#c4c9d0", anchor: "middle" }) + text(PX + 141, P0 + 168, "1", { size: 13, weight: 600, fill: "#111827", anchor: "middle" }) +
  text(PX + 170, P0 + 168, "+", { size: 14, weight: 600, fill: "#111827", anchor: "middle" }) + text(PX + 200, P0 + 168, "Hapus", { size: 12, fill: "#9ca3af" }) +
  BUMPS.map((b, i) => { const y = P0 + 194 + i * 69; return rect(PX + 13, y, 364, 35, { fill: "#f8de87" }) + line(PX + 13, y + 0.5, PX + 377, y + 0.5, { stroke: "#e4572e", sw: 1 }).replace("<line", '<line stroke-dasharray="3 2"') +
    rect(PX + 13, y + 35, 364, 33, { fill: "#fffbea" }) + iconX("arrow-right", PX + 34, y + 17, 16, "#e4572e", 2.5) + rect(PX + 53.5, y + 9.5, 16, 16, { r: 3, fill: C.white, stroke: "#6b7280" }) +
    text(PX + 80, y + 22, clamp(b, 252, 1, 13, 600)[0], { size: 13, weight: 600, fill: "#111827" }) + icon("chevron-up", PX + 360, y + 17, 14, "#111827"); }).join("") +
  text(PX + 16, P0 + 448, "Related Products on Cart", { size: 14, weight: 600, fill: "#111827" }) + text(PX + 16, P0 + 468, "Produk pilihan yang sering dibeli bersamaan", { size: 11, fill: "#6b7280" }) +
  RELATED.map(([n, p], k) => { const y = P0 + 483 + k * 72; return rect(PX + 16.5, y + 0.5, 357, 63, { r: 8, fill: C.white, stroke: "#e5e7eb" }) + rect(PX + 26, y + 9, 46, 46, { r: 4, fill: "#e5e7eb" }) +
    icon("image", PX + 49, y + 32, 20, C.white) + text(PX + 84, y + 27, clamp(n, 228, 1, 12, 600)[0], { size: 12, weight: 600, fill: "#111827" }) + text(PX + 84, y + 46, p, { size: 12, weight: 700, fill: "#111827" }) +
    rect(PX + 326.5, y + 15.5, 33, 33, { r: 6, fill: C.white, stroke: BLUE }) + iconX("shopping-cart", PX + 343, y + 32, 15, BLUE); }).join("") +
  line(PX, P0 + 704.5, PX + 390, P0 + 704.5, { stroke: "#eef0f3" }) + checkoutBtn("Rp 229.000");
const bumpOn = rect(PX + 53, P0 + 203, 17, 17, { r: 3, fill: BLUE }) + iconX("check", PX + 61.5, P0 + 211.5, 12, C.white, 3) + checkoutBtn("Rp 264.000");
// Checkout page re-flowed to 390 px: Pilih Paket (package, Order Bump add-on), Lengkapi Data, Metode Pembayaran, the total.
const NAMA_IN = [PX + 24, P0 + 456, 342, 44], EMAIL_IN = [PX + 24, P0 + 530, 342, 44], METODE = [PX + 24, P0 + 592, 342, 50], SUMMARY = [PX + 24, P0 + 658, 342, 116], TOTAL = [PX + 30, P0 + 742, 330, 26];
const ckItem = (y, h, title, sub, price, bump) => rect(PX + 24.5, y + 0.5, 341, h - 1, { r: 4, fill: "#f9fafb", stroke: "#d1d5db" }) + icon("image", PX + 52, y + h / 2, 26, "#c4c9d0") +
  text(PX + 84, y + 26, title, { size: 14, fill: "#111827" }) + (bump ? rect(PX + 84, y + 36, 66, 16, { r: 3, fill: "#f8d34a" }) + text(PX + 117, y + 48, "Order Bump", { size: 10, weight: 600, fill: "#3f3f00", anchor: "middle" }) : "") +
  para(PX + 84, y + (bump ? 68 : 46), sub, { size: 11, fill: "#6b7280", lh: 14 }) + text(PX + 84, y + h - 32, price, { size: 13, fill: "#111827" }) + text(PX + 84, y + h - 14, "Lihat Detail", { size: 11, fill: SVC.blue });
const heading = (y, s) => text(PX + 24, y, s, { size: 16, weight: 700, fill: "#111827" }) + line(PX + 30 + textWidth(s, 16, 700), y - 5.5, PX + 366, y - 5.5, { stroke: "#d1d5db" });
const ckField = (b, label, ph) => text(PX + 24, b[1] - 8, label, { size: 12, fill: "#374151" }) + text(PX + 28 + textWidth(label, 12), b[1] - 8, "*", { size: 12, fill: SVC.red }) +
  rect(b[0] + 0.5, b[1] + 0.5, b[2] - 1, b[3] - 1, { r: 4, fill: "#f9fafb", stroke: "#d1d5db" }) + text(b[0] + 12, b[1] + 27, ph, { size: 13, fill: "#9ca3af" });
const checkoutPh = rect(PX, PY, 390, PH, { fill: PAGE }) + bar("tokomu.myscalev.com") + text(PX + 195, P0 + 48, "Checkout", { size: 24, weight: 700, fill: "#111827", anchor: "middle" }) +
  rect(PX + 8, P0 + 64, 374, 760, { fill: C.white }) + rect(PX + 8, P0 + 64, 374, 42, { fill: "#f3f4f6" }) +
  [["Mudah", 110], ["Cepat", 195], ["Aman", 278]].map(([t, x]) => text(PX + x, P0 + 90, t, { size: 14, weight: 500, fill: "#4b5563", anchor: "middle" })).join("") +
  heading(P0 + 136, "Pilih Paket:") + ckItem(P0 + 150, 106, PRODUCT, ["Undangan Digital Rina WO - Paket", "Lengkap"], "Rp 229.000") +
  rect(PX + 286.5, P0 + 186.5, 70, 27, { r: 4, fill: C.white, stroke: "#d1d5db" }) + text(PX + 300, P0 + 205, "−", { size: 13, fill: "#c4c9d0", anchor: "middle" }) +
  text(PX + 321, P0 + 205, "1", { size: 13, weight: 600, fill: "#111827", anchor: "middle" }) + text(PX + 343, P0 + 205, "+", { size: 14, fill: "#111827", anchor: "middle" }) +
  ckItem(P0 + 264, 120, "Tambahan: Live streaming & video", ["Tambahan: Live streaming & video"], "Rp 35.000", true) + text(PX + 352, P0 + 328, "x1", { size: 13, fill: "#111827", anchor: "end" }) +
  heading(P0 + 414, "Lengkapi Data:") + ckField(NAMA_IN, "Nama Lengkap", "Contoh: Krisdayanti") + ckField(EMAIL_IN, "Email", "Contoh: krisdayanti@gmail.com") +
  rect(METODE[0] + 0.5, METODE[1] + 0.5, METODE[2] - 1, METODE[3] - 1, { r: 4, fill: "#f9fafb", stroke: "#d1d5db" }) + text(PX + 186, P0 + 622, "Metode Pembayaran", { size: 14, fill: "#374151", anchor: "middle" }) +
  icon("chevron-down", PX + 268, P0 + 617, 14, "#374151") + rect(SUMMARY[0] + 0.75, SUMMARY[1] + 0.75, SUMMARY[2] - 1.5, SUMMARY[3] - 1.5, { r: 4, fill: C.white, stroke: "#2b8fd6", sw: 1.5 }) +
  para(PX + 38, P0 + 682, ["Undangan Digital Rina WO -", "Paket Lengkap"], { size: 12, fill: "#111827", lh: 16 }) + text(PX + 352, P0 + 682, "Rp 229.000", { size: 12, fill: "#111827", anchor: "end" }) +
  text(PX + 38, P0 + 722, "Tambahan: Live streaming & video", { size: 12, fill: "#111827" }) + text(PX + 352, P0 + 722, "Rp 35.000", { size: 12, fill: "#111827", anchor: "end" }) +
  line(PX + 38, P0 + 734.5, PX + 352, P0 + 734.5, { stroke: "#e5e7eb" }) + text(PX + 38, P0 + 758, "Total", { size: 12, weight: 700, fill: "#111827" }) +
  text(PX + 352, P0 + 758, "Rp 264.000", { size: 12, weight: 700, fill: "#111827", anchor: "end" });

export const scenes = {
  "scalev-bundel": {
    title: "Membuat bundel paket hemat di Scalev",
    base: [bundlesPage],
    els: {
      formA: { svg: formA, skel: true, enter: "fade" },
      clr: rect(298, 191, 714, 36, { fill: SVC.fieldBg }) + rect(298, 272, 714, 36, { fill: SVC.fieldBg }),
      nm: tx(309, 199, BUNDLE, 14, { fill: SVC.title }),
      pn: tx(309, 280, BUNDLE, 14, { fill: SVC.title }),
      saveOn: { svg: saveOn, enter: "fade", delay: 1.6 },
      shade: { svg: dim(0, 0, 1440, 900), enter: "fade", delay: -1.6 },
      dlg: { svg: picker, enter: "pop", origin: [720, 418], delay: -1.6 },
      tickL: { svg: tick(894, 340, true) + count(1), enter: "pop", delay: -1.0 },
      tickT: { svg: tick(894, 435, true) + count(2), enter: "pop", delay: -0.5 },
      formB: { svg: formB, skel: true, enter: "fade" },
      opsi: { svg: opsiRow, enter: "fade" },
      opNama: opNama,
      opHarga: opHarga,
      storeTick: { svg: tick(...STORE_TICK.slice(0, 2), true), enter: "pop", delay: 1.7 }
    },
    steps: [
      { caption: "Di menu kiri, di bawah Products, buka Bundles. Klik + Create Bundle.", focus: [[0, 190, 256, 170], [256, 60, 400, 61]], at: mid(CREATE_B), click: true, show: ["formA"], dur: 3.8,
        mark: [M(CREATE_B, 6), M(menuBox("Bundles", "Bundles"), 6)], lens: { src: [0, 190, 256, 160], at: [430, 200] } },
      { caption: "Isi Name dan Public Name, misalnya Paket Hemat Lengkap + Live.", focus: [280, 145, 750, 180], at: [600, 209], click: true, show: ["clr", "nm", "pn", "saveOn"], dur: 4,
        type: [{ id: "nm", n: 26, box: typedBox(309, 199, BUNDLE) }, { id: "pn", n: 26, box: typedBox(309, 280, BUNDLE) }],
        mark: [NAME_IN, PUB_IN], lens: { src: [288, 156, 420, 162], zoom: 1.5, at: [300, 250] } },
      { caption: "+ Pilih Produk: centang Paket Lengkap dan Live streaming & video, lalu Simpan.", focus: [DLG, [280, 320, 750, 270]], at: mid(SIMPAN_P), click: true,
        show: ["shade", "dlg", "tickL", "tickT", "formB"], hide: ["shade", "dlg", "tickL", "tickT", "clr", "nm", "pn"], scroll: { id: "formB", dy: BDY }, dur: 4.8,
        mark: M(SIMPAN_P, 6), lens: { src: [296, T + 60 - BDY, 720, 166], zoom: 1.2, at: [60, 12] } },
      { caption: "Klik + Tambah Opsi Harga Bundel. Isi Nama dan Harga, centang tokomu.", focus: [280, OY, 750, 260], at: mid(TAMBAH_OPSI), click: true, show: ["opsi", "opNama", "opHarga", "storeTick"],
        type: [{ id: "opNama", n: 11, box: typedBox(317, OY + 90, "Harga hemat") }, { id: "opHarga", n: 7 }], dur: 4.6,
        mark: [TAMBAH_OPSI, OP_NAMA, OP_HARGA, STORE_TICK], lens: { src: [296, OY + 56, 720, 186], zoom: 1.2, at: [100, 60] } },
      { caption: "Klik Save di kanan atas.", focus: [1280, 60, 160, 61], at: mid(SAVE_B), click: true, press: "saveOn", dur: 3.2, mark: SAVE_B, lens: { src: [1290, 66, 140, 52], at: [600, 160] } }
    ]
  },

  "scalev-toko-pembayaran": {
    title: "Mengecek Products Offered dan menyalakan ALL E-Payment di toko",
    base: [homeScreen],
    els: {
      storeFrame: { svg: storeFrame, skel: true, enter: "fade" },
      storeBody: { svg: storeBody, skel: true, enter: "fade" },
      shade: { svg: dim(0, 0, 1440, 900), enter: "fade" },
      dlg: { svg: payDialog(false, 0), enter: "pop", origin: [712, 450] },
      dlgOpen: { svg: payDialog(true, 0), enter: "fade", delay: -1.4 },
      ticked: { svg: dlgOpenTicked, enter: "pop", delay: -0.7 },
      afterFrame: { svg: storeFrame, skel: true, enter: "fade" },
      afterCol: { svg: afterCol, skel: true, enter: "fade" },
      saveOn: { svg: storeSaveOn, enter: "fade", delay: -0.3 }
    },
    steps: [
      { caption: "Di menu kiri, klik Stores. Halaman tokomu langsung terbuka.", focus: [[0, 470, 256, 120], [256, 0, 1184, 300]], at: menuAt("Stores", "Home"), click: true, show: ["storeFrame", "storeBody"], dur: 3.6,
        mark: M(menuBox("Stores", "Home"), 6), lens: { src: [0, 450, 256, 56], at: [300, 300] } },
      { caption: "Di Products Offered, pastikan produk paket dan semua add-on ada.", focus: [304, 289, 702, 503], dur: 3.8,
        mark: [[341, 402, 300, 252]], lens: { src: [340, 396, 520, 264], zoom: 1.2 } },
      { caption: "Gulir ke Payment Methods, klik + Add Payment Method.", focus: [PAY_DLG, PM_BLOCK], scroll: { id: "storeBody", dy: SDY }, at: mid(ADD_PM), click: true, show: ["shade", "dlg"], dur: 4,
        mark: ADD_PM, lens: { src: [314, ADD_PM[1] - 8, 152, 40], at: [16, 300] } },
      { caption: "Buka ALL E-Payment, centang ALL E-Payment, lalu klik Save di dialog.", focus: [PAY_DLG_OPEN, PM_BLOCK], at: mid(PAY_SAVE), click: true,
        show: ["dlgOpen", "ticked", "afterFrame", "afterCol"], hide: ["shade", "dlg", "dlgOpen", "ticked"], dur: 4.6,
        mark: [M(PAY_SAVE), M(CHIP)], lens: { src: [320, CHIP[1] - 30, 480, 100], zoom: 1.2, at: [440, 330] } },
      { caption: "Klik Save di kanan atas halaman toko.", focus: [304, 145, 702, 140], scroll: { id: "afterCol", dy: -SDY }, at: mid(STORE_SAVE), click: true,
        show: ["saveOn"], press: "saveOn", dur: 4.6, mark: STORE_SAVE, lens: { src: [886, 185, 120, 64], at: [620, 300] } }
    ]
  },

  "scalev-konten-produk": {
    title: "Mengganti teks bawaan halaman produk di Product Detail Page Studio",
    base: [productPage],
    els: {
      studio: { svg: studioTop + preview + studioPanel, skel: true, enter: "fade" },
      aksesOpen: { svg: rect(0, 320, 399, 580, { fill: C.white }) + akses(false), enter: "fade" },
      t1: t1,
      d1: d1,
      panel2: { svg: panel2, enter: "fade", delay: -1.5 },
      testi: { svg: testiOpen, enter: "fade" },
      hideOn: { svg: hideOn, enter: "pop", delay: 1.0 },
      pub: pubBtn
    },
    steps: [
      { caption: "Buka produk paket. Di kolom kanan, klik Edit konten halaman detail.", focus: [[1054, 145, 339, 360], [0, 44, 399, 140]], at: mid(EDIT), click: true, show: ["studio"], dur: 3.8,
        mark: EDIT, lens: { src: [0, 44, 330, 110], zoom: 1.5, at: [300, 220] } },
      { caption: "Buka Akses / Yang Didapat. Isi Akses 1, misalnya Undangan siap dibagikan.", focus: [0, 92, 399, 808], at: mid(AKSES_HEAD), click: true, show: ["aksesOpen", "t1", "d1"], dur: 4.8,
        type: [{ id: "t1", n: 23, box: typedBox(60, 631, "Undangan siap dibagikan") }, { id: "d1", n: 30 }],
        mark: [AKSES_HEAD, TITLE_IN, DESC_IN], lens: { src: [33, 586, 332, 184], zoom: 1.5, at: [440, 260] } },
      { caption: "Isi bagian lain. Di Testimonials, nyalakan Sembunyikan widget ini.", show: ["panel2", "testi", "hideOn"], hide: ["aksesOpen", "t1", "d1"], scroll: { id: "panel2", dy: PDY },
        at: mid(TESTI_HEAD), click: true, dur: 4.8, mark: [TESTI_HEAD, HIDE_SW], lens: { src: [24, TESTI_Y + 54, 352, 48], zoom: 1.5, at: [440, 360] } },
      { caption: "Klik Simpan & Terbitkan di kanan atas.", focus: [1180, 44, 260, 48], at: mid(PUB), click: true, press: "pub", dur: 3.4, mark: PUB, lens: { src: [1250, 44, 190, 48], at: [500, 160] } }
    ]
  },

  "scalev-coba-beli": {
    title: "Mencoba membeli dari halaman produk di HP",
    base: [phoneDesk(newTab)],
    els: {
      url: urlTyped,
      page: { svg: clipped(PX, PY, 390, PH, productPh), skel: true, enter: "fade", delay: 2.3 },
      sel: { svg: selLengkap, enter: "fade" },
      drawer: { svg: clipped(PX, PY, 390, PH, drawer), enter: "slide" },
      bump: { svg: bumpOn, enter: "pop" },
      checkout: { svg: clipped(PX, PY, 390, PH, checkoutPh), enter: "fade" }
    },
    steps: [
      { caption: "Di HP, buka tokomu.myscalev.com/p/undangan-digital-rina-wo.", focus: PHONE_R, at: mid(OMNI), click: true, show: ["url", "page"], dur: 4.8,
        type: [{ id: "url", n: URL.length, box: [PX + 48, PY + 22, Math.min(286, textWidth(URL, 13)), 21] }], mark: M(OMNI, 18), lens: { src: [PX + 8, PY + 8, 342, 50], zoom: 1.5, at: [24, 120] } },
      { caption: "Di bagian Paket, pilih Paket Lengkap. Harga berubah jadi Rp229.000.", at: mid(CHIP_L), click: true, show: ["sel"], dur: 3.8,
        mark: [M(CHIP_L, 6), M(PRICE)], lens: { src: [PX + 30, P0 + 120, 330, 200], zoom: 1.2, at: [630, 120] } },
      { caption: "Klik Masukan Keranjang. Keranjang terbuka dengan tiga Order Bump.", at: mid(BUY), click: true, show: ["drawer"], dur: 4,
        mark: [M(BUY, 8), M(BUMPS_BOX)], lens: { src: [PX + 8, P0 + 188, 374, 214], zoom: 1.2, at: [16, 140] } },
      { caption: "Centang Tambah Live streaming & video Rp35.000. Checkout jadi Rp264.000.", at: mid(BUMP_TICK), click: true, show: ["bump"], dur: 4,
        mark: [M(BUMP_TICK, 3), M(CHECKOUT, 8)], lens: { src: [PX + 12, P0 + 190, 366, 40], zoom: 1.5, at: [16, 140] } },
      { caption: "Klik Checkout. Cek Nama Lengkap, Email, Metode Pembayaran, dan Total.", at: [PX + 195, P0 + 728], click: true, show: ["checkout"], hide: ["drawer", "bump"], dur: 4.6,
        mark: [M(CHECKOUT, 8), M(NAMA_IN), M(EMAIL_IN), M(METODE), M(TOTAL)], lens: { src: [PX + 20, P0 + 652, 350, 128], zoom: 1.2, at: [640, 330] } }
    ]
  }
};
