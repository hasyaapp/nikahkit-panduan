// Video panduan "NikahKit: Siapkan produk, paket, dan harga di Scalev", lanskap 1920x1080 (NkProdukHarga; dirender 4K dengan
// --scale=2). Gaya seri member 30 Nov: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Semua layar = replika HTML dengan data contoh (replika.mjs,
// rekam-layar.mjs, layar.json); hitungan harga, kerangka toko, dan alur klien tampil sebagai Kartu. Waktu dijangkarkan ke
// kata narasi (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-produk-harga` lalu render ulang; kata
// jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-domain-sendiri/Video.jsx; pindahkan ke ui/
// saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, CircleMinus, CirclePlay, IdCard, Landmark, Package, ShieldCheck, ShoppingCart, TriangleAlert, Users } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-produk-harga";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan, kemunculan ke-`ke`) mulai diucapkan di kalimat `id`; `akhir` = saat kata itu selesai.
// Tanpa kata: awal (atau akhir) kalimat.
function t(id, kata, akhir, ke = 1) {
  const k = K[id];
  if (!k) throw new Error(`kalimat "${id}" tidak ada di waktu.json`);
  if (!kata) return akhir ? k.selesai : k.mulai;
  const w = k.kata.filter(([x]) => norm(x).startsWith(norm(kata)))[ke - 1];
  if (!w) throw new Error(`kata "${kata}" (ke-${ke}) tidak ada di kalimat "${id}"`);
  return akhir ? w[2] : w[1];
}
const fr = (s) => Math.round(s * FPS);
// Kotak elemen dari layar.json, px CSS jendela Chrome (y 0 = atas bilah tab).
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const gabung = (...bs) => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
const di = (nama, kunci) => tengah(kotak(nama, kunci));

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 300, x1: 1620, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);
// Omnibox: dari ikon cari sampai sesudah alamat.
const omni = (bilah) => { const u = kotak("bilah-" + bilah, "url"); return [u[0] - 34, u[1] + u[3] / 2 - 17, u[2] + 52, 34]; };

// ---- Klik ----
const SETTINGS_KLIK = t("settings", "Settings"), VERIF_KLIK = t("settings", "Verifikasi"), MULAI_KLIK = t("mulai", "Mulai");
const PRODUCTS_KLIK = t("produk", "Products"), CREATE_KLIK = t("produk", "Create");
const DIGITAL_KLIK = t("digital", "Digital"), TIDAK_KLIK = t("digital", "Tidak"), BEBERAPA_KLIK = t("varian", "Beberapa"), OPSI_KLIK = t("varian", "Ganti"), SMALL_KLIK = t("varian", "Small");
const NILAI_KLIK = t("paket", "Ketik"), HARGA_KLIK = [t("isi", "seratus"), t("isi", "ratus"), t("isi", "tiga")], SAVE_KLIK = t("save", "Save"), COPY_KLIK = t("url", "Copy");
const CREATE2_KLIK = t("addon2", "Create"), SAVE2_KLIK = t("addon2", "Save");
const DETAIL_KLIK = t("bukaob", "Buka") + 0.2, OPEN_KLIK = t("bukaob", "Open"), SW_KLIK = t("bukaob", "Nyalakan") + 0.2;
const PILIH_KLIK = t("pilihob", "Pilih"), CENTANG_KLIK = t("pilihob", "centang"), SIMPAN_KLIK = t("pilihob", "Simpan"), JUDUL_KLIK = t("pilihob", "Tulis");
const TAMBAH_KLIK = t("tiga", "Tambah"), OBSAVE_KLIK = t("tiga", "Save");
const BUNDLES_KLIK = t("bundel", "Bundles"), CBUNDLE_KLIK = t("bundel", "Create"), BPILIH_KLIK = t("bundel2", "Pilih"), BLENGKAP_KLIK = t("bundel2", "Lengkap", false, 2);
const BLIVE_KLIK = t("bundel2", "Live", false, 2), BSIMPAN_KLIK = t("bundel2", "Simpan"), TOPSI_KLIK = t("bundel3", "Tambah"), ONAMA_KLIK = t("bundel3", "Isi");
const OHARGA_KLIK = t("bundel3", "harga", false, 3), OTOKO_KLIK = t("bundel3", "centang"), BSAVE_KLIK = t("bundel3", "Save");
const STORES_KLIK = t("toko", "Stores"), ADDPM_KLIK = t("bayar", "Add"), ALLE_KLIK = t("bayar", "centang"), APSAVE_KLIK = t("bayar", "Save");
const EDIT_KLIK = t("edit", "Edit"), AKSES_KLIK = t("edit", "Isi"), HIDE_KLIK = t("testi", "nyalakan") + 0.2, TERBIT_KLIK = t("testi", "Simpan");
const LENGKAP_KLIK = t("keranjang", "Lengkap"), BELI_KLIK = t("keranjang", "Masukan"), BUMP_KLIK = t("keranjang", "centang"), CHECKOUT_KLIK = t("checkout", "Checkout");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "pdp", "toko"],
  [t("verif") - 0.3, "sv-pm", "sv-pm", "tab"],
  [SETTINGS_KLIK + 0.25, "sv-bisnis", "sv-bisnis", "pudar"],
  [VERIF_KLIK + 0.25, "sv-verif", "sv-verif", "pudar"],
  [t("mulai", "sampai") + 0.2, "sv-verif-selesai", "sv-verif", "pudar"],
  [PRODUCTS_KLIK + 0.25, "sv-products-kosong", "sv-prod", "pudar"],
  [CREATE_KLIK + 0.25, "sv-create", "sv-baru", "pudar"],
  [t("nama", "Undangan") - 0.1, "sv-create-nama", "sv-baru"],
  [t("nama", "Undangan", false, 2) - 0.1, "sv-create-publik", "sv-baru"],
  [t("digital") - 0.25, "sv-create-jenis", "sv-baru", "pudar"],
  [BEBERAPA_KLIK + 0.15, "sv-create-beberapa", "sv-baru", "pudar"],
  [t("varian", "Paket") + 0.1, "sv-create-opsi", "sv-baru"],
  [SMALL_KLIK + 0.15, "sv-create-opsi-kosong", "sv-baru"],
  [t("paket", "Enter") + 0.1, "sv-create-var1", "sv-baru"],
  [t("paket", "Lengkap") + 0.4, "sv-create-var2", "sv-baru"],
  [t("paket", "Istimewa") + 0.4, "sv-create-var3", "sv-baru", "pudar"],
  [t("isi") - 0.25, "sv-harga0", "sv-baru", "pudar"],
  [HARGA_KLIK[0] + 0.35, "sv-harga1", "sv-baru"],
  [HARGA_KLIK[1] + 0.35, "sv-harga2", "sv-baru"],
  [HARGA_KLIK[2] + 0.35, "sv-harga3", "sv-baru"],
  [SAVE_KLIK + 0.25, "sv-live", "sv-baru", "pudar"],
  [t("addon") - 0.2, "sv-products-paket", "sv-prod", "pudar"],
  [CREATE2_KLIK + 0.25, "sv-create", "sv-baru", "pudar"],
  [t("addon2", "Tambahan") - 0.1, "sv-addon-nama", "sv-baru"],
  [t("addon2", "harganya") - 0.25, "sv-addon-harga", "sv-baru", "pudar"],
  [SAVE2_KLIK + 0.25, "sv-products-addon", "sv-prod", "pudar"],
  [t("ulang", "Toko") - 0.4, "sv-products-semua", "sv-prod", "pudar"],
  [DETAIL_KLIK + 0.25, "sv-detail-ob", "sv-det", "pudar"],
  [OPEN_KLIK + 0.2, "sv-ob-off", "sv-det", "pudar"],
  [SW_KLIK + 0.15, "sv-ob-on", "sv-det", "pudar"],
  [PILIH_KLIK + 0.2, "sv-ob-picker", "sv-det", "pudar"],
  [CENTANG_KLIK + 0.1, "sv-ob-picker-cek", "sv-det"],
  [SIMPAN_KLIK + 0.2, "sv-ob-pilih", "sv-det", "pudar"],
  [JUDUL_KLIK + 0.3, "sv-ob-judul", "sv-det"],
  [t("auto") - 0.25, "sv-ob-auto", "sv-det", "pudar"],
  [TAMBAH_KLIK + 0.25, "sv-ob-tiga", "sv-det", "pudar"],
  [OBSAVE_KLIK + 0.25, "sv-detail-ob", "sv-det", "pudar"],
  [t("lain") - 0.3, "cart", "toko", "tab"],
  [t("bundel") - 0.3, "sv-detail-ob", "sv-det", "tab"],
  [BUNDLES_KLIK + 0.25, "sv-bundles", "sv-bundel", "pudar"],
  [CBUNDLE_KLIK + 0.25, "sv-bundel", "sv-bundel-baru", "pudar"],
  [t("bundel2", "Paket") - 0.1, "sv-bundel-nama", "sv-bundel-baru"],
  [t("bundel2", "Klik") - 0.25, "sv-bundel-pilih", "sv-bundel-baru", "pudar"],
  [BPILIH_KLIK + 0.2, "sv-bundel-pk0", "sv-bundel-baru", "pudar"],
  [BLENGKAP_KLIK + 0.1, "sv-bundel-pk1", "sv-bundel-baru"],
  [BLIVE_KLIK + 0.1, "sv-bundel-pk2", "sv-bundel-baru"],
  [BSIMPAN_KLIK + 0.2, "sv-bundel-isi", "sv-bundel-baru", "pudar"],
  [TOPSI_KLIK + 0.2, "sv-bundel-opsi1", "sv-bundel-baru", "pudar"],
  [t("bundel3", "Harga", false, 2) + 0.2, "sv-bundel-opsi2", "sv-bundel-baru"],
  [t("bundel3", "dua") + 0.2, "sv-bundel-opsi3", "sv-bundel-baru"],
  [OTOKO_KLIK + 0.1, "sv-bundel-opsi4", "sv-bundel-baru"],
  [t("toko", "Klik") - 0.5, "sv-bundel-gulir", "sv-bundel-baru"],
  [STORES_KLIK + 0.25, "sv-store", "sv-toko", "pudar"],
  [t("bayar") - 0.1, "sv-store-pm", "sv-toko", "pudar"],
  [ADDPM_KLIK + 0.2, "sv-pay", "sv-toko", "pudar"],
  [ALLE_KLIK + 0.15, "sv-pay-buka", "sv-toko", "pudar"],
  [APSAVE_KLIK + 0.25, "sv-store-allepay", "sv-toko", "pudar"],
  [t("halaman") - 0.3, "pdp-bawaan", "toko", "tab"],
  [t("halaman", "testimoni") - 0.5, "pdp-bawaan-testi", "toko", "pudar"],
  [t("edit") - 0.3, "sv-detail-edit", "sv-det", "tab"],
  [EDIT_KLIK + 0.3, "studio", "sv-studio", "pudar"],
  [AKSES_KLIK + 0.2, "studio-akses", "sv-studio", "pudar"],
  [t("edit", "dengan"), "studio-akses-isi", "sv-studio"],
  [t("edit", "Isi", false, 2) - 0.2, "studio-bagian", "sv-studio", "pudar"],
  [t("testi", "Buka") - 0.1, "studio-testi", "sv-studio", "pudar"],
  [HIDE_KLIK + 0.15, "studio-testi-on", "sv-studio"],
  [t("coba") - 0.3, "pdp", "toko", "tab"],
  [LENGKAP_KLIK + 0.15, "pdp-lengkap", "toko"],
  [BELI_KLIK + 0.25, "cart", "toko", "pudar"],
  [BUMP_KLIK + 0.1, "cart-on", "toko"],
  [CHECKOUT_KLIK + 0.3, "checkout-bawah", "toko-co", "pudar"],
  [t("tutup") - 0.3, "pdp", "toko", "tab"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => (
  <>
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH }} />
    <Img src={staticFile(`${ASET}/layar/bilah-${bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
function Layar() {
  const f = useCurrentFrame();
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f));
  const [s, gambar, bilah, efek] = LAYAR[i];
  const p = LAMA[efek] ? antara(f, fr(s), fr(s) + LAMA[efek], 0, 1, halus) : 1;
  const lama = i > 0 && p < 1 ? LAYAR[i - 1] : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} bilah={lama[2]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={gambar} bilah={bilah} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] ----
const OB3 = gabung(kotak("sv-ob-tiga", "obk-1"), kotak("sv-ob-tiga", "obk-2"), kotak("sv-ob-tiga", "obkp-3"));
const SOROT = [
  [kotak("sv-pm", "pm-daftar"), "Semua metode: Unavailable", t("verif", "Unavailable") - 0.1, SETTINGS_KLIK - 0.7, { radius: 8 }],
  [kotak("sv-pm", "m-settings"), "Settings", SETTINGS_KLIK - 0.5, SETTINGS_KLIK + 0.3, { radius: 8 }],
  [kotak("sv-bisnis", "sub-verifikasi"), "Verifikasi", VERIF_KLIK - 0.5, VERIF_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-verif", "langkah"), "3 langkah, berurutan", t("settings", "tiga") - 0.1, MULAI_KLIK - 0.6, { radius: 8 }],
  [kotak("sv-verif", "mulai"), "Mulai", MULAI_KLIK - 0.5, MULAI_KLIK + 0.4, { radius: 6 }],
  [kotak("sv-verif-selesai", "langkah"), "Ketiga langkah selesai", t("mulai", "sampai") + 0.5, t("npwp") - 0.25, { radius: 8 }],
  [kotak("sv-verif-selesai", "m-products"), "Products", PRODUCTS_KLIK - 0.5, PRODUCTS_KLIK + 0.3, { radius: 8 }],
  [kotak("sv-products-kosong", "create"), "+ Create Product", CREATE_KLIK - 0.5, CREATE_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-create-nama", "f-name"), "Name: nama produk", t("nama", "Undangan") + 0.1, t("nama", "Nama") - 0.1, { radius: 6 }],
  [kotak("sv-create-publik", "f-public"), "Public Name: judul halaman produk", t("nama", "Undangan", false, 2) + 0.1, t("digital") - 0.35, { radius: 6 }],
  [kotak("sv-create-jenis", "digital"), "Digital", DIGITAL_KLIK - 0.3, TIDAK_KLIK - 0.15, { radius: 6 }],
  [kotak("sv-create-jenis", "tidak-dicatat"), "Tidak Dicatat di Inventori", TIDAK_KLIK - 0.1, t("varian") - 0.3, { radius: 6 }],
  [kotak("sv-create-jenis", "beberapa"), "Beberapa Varian", BEBERAPA_KLIK - 0.6, BEBERAPA_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-create-opsi", "f-opsi"), "Size diganti Paket", OPSI_KLIK - 0.1, SMALL_KLIK - 0.5, { radius: 6 }],
  [kotak("sv-create-opsi", "small-x"), "Hapus Small", SMALL_KLIK - 0.4, SMALL_KLIK + 0.3, { radius: 6, pad: 6 }],
  [kotak("sv-create-var1", "f-nilai"), "Ketik nama paket, lalu Enter", NILAI_KLIK + 0.1, t("paket", "Sekarang") - 0.2, { radius: 6 }],
  [kotak("sv-create-var3", "jumlah-varian"), "3 Varian Produk", t("paket", "Sekarang") - 0.05, t("isi") - 0.35, { radius: 6 }],
  ...HARGA_KLIK.map((s, k) => [kotak("sv-harga3", "harga-" + k), ["Paket Inti", "Paket Lengkap", "Paket Istimewa"][k] + ": angka saja", s - 0.3, (HARGA_KLIK[k + 1] ?? t("save")) - 0.35, { radius: 6 }]),
  [kotak("sv-harga3", "toko-pilih"), "Tokomu tercentang", t("save", "tercentang") - 0.2, SAVE_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-harga3", "save"), "Save", SAVE_KLIK - 0.3, SAVE_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-live", "url"), "Alamat halaman produk", t("url") + 0.3, COPY_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-live", "copy"), "Copy URL", COPY_KLIK - 0.3, COPY_KLIK + 0.5, { radius: 6 }],
  [kotak("sv-live", "url"), "Link ini yang dikirim ke klien", t("url", "link") - 0.1, t("addon") - 0.35, { radius: 6 }],
  [kotak("sv-products-paket", "create"), "+ Create Product", CREATE2_KLIK - 0.5, CREATE2_KLIK + 0.3, { radius: 6 }],
  [gabung(kotak("sv-addon-nama", "f-name"), kotak("sv-addon-nama", "f-public")), "Awalan Tambahan:", t("addon2", "Tambahan") + 0.1, t("addon2", "harganya") - 0.4, { radius: 6 }],
  [kotak("sv-addon-harga", "f-harga"), "Harga add-on", t("addon2", "harganya") + 0.1, SAVE2_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-addon-harga", "save"), "Save", SAVE2_KLIK - 0.3, SAVE2_KLIK + 0.3, { radius: 6 }],
  [gabung(kotak("sv-products-semua", "baris-0"), kotak("sv-products-semua", "baris-7")), "8 add-on, satu produk per add-on", t("ulang", "delapan") - 0.2, t("ulang", "harganya") - 0.3, { radius: 8 }],
  [kotak("sv-products-semua", "nama-8"), "Produk paket", DETAIL_KLIK - 0.5, DETAIL_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-detail-ob", "kk-orderbump"), "Order Bump", t("bukaob", "Order") - 0.1, OPEN_KLIK - 0.15, { radius: 6 }],
  [kotak("sv-detail-ob", "ob-open"), "Open", OPEN_KLIK - 0.15, OPEN_KLIK + 0.3, { radius: 6, pad: 6 }],
  [kotak("sv-ob-off", "ob-sakelar"), "Nyalakan sakelar", SW_KLIK - 0.5, SW_KLIK + 0.05, { radius: 8 }],
  [kotak("sv-ob-on", "ob-sakelar"), "Order Bump menyala", SW_KLIK + 0.35, PILIH_KLIK - 0.6, { radius: 8 }],
  [kotak("sv-ob-on", "ob-pilih-1"), "Pilih Produk", PILIH_KLIK - 0.5, PILIH_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-ob-picker", "pk-0"), "Add-on pertama", CENTANG_KLIK - 0.5, SIMPAN_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-ob-picker", "pk-simpan"), "Simpan", SIMPAN_KLIK - 0.3, SIMPAN_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-ob-judul", "ob-judul-1"), "Judul Penawaran, lengkap dengan harga", JUDUL_KLIK + 0.4, t("auto") - 0.35, { radius: 6 }],
  [kotak("sv-ob-auto", "ob-auto"), "Auto Centang: biarkan mati", t("auto") + 0.1, TAMBAH_KLIK - 0.5, { radius: 6 }],
  [kotak("sv-ob-auto", "tambah-ob"), "+ Tambah Order Bump", TAMBAH_KLIK - 0.4, TAMBAH_KLIK + 0.3, { radius: 6 }],
  [OB3, "Paling banyak 3 add-on", t("tiga", "Paling") - 0.1, OBSAVE_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-ob-tiga", "ob-save"), "Save", OBSAVE_KLIK - 0.3, OBSAVE_KLIK + 0.3, { radius: 6 }],
  [kotak("cart", "related"), "Related Products on Cart", t("lain", "keranjang") - 0.1, t("bundel") - 0.35, { radius: 8 }],
  [kotak("sv-detail-ob", "m-anak-bundles"), "Bundles", BUNDLES_KLIK - 0.6, BUNDLES_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-bundles", "create-bundle"), "+ Create Bundle", CBUNDLE_KLIK - 0.5, CBUNDLE_KLIK + 0.3, { radius: 6 }],
  [gabung(kotak("sv-bundel-nama", "f-name"), kotak("sv-bundel-nama", "f-public")), "Name dan Public Name", t("bundel2", "Paket") + 0.1, t("bundel2", "Klik") - 0.4, { radius: 6 }],
  [kotak("sv-bundel-pilih", "pilih-produk"), "+ Pilih Produk", BPILIH_KLIK - 0.4, BPILIH_KLIK + 0.3, { radius: 6, pad: 6 }],
  [kotak("sv-bundel-pk1", "pkb-v1"), "Paket Lengkap", BLENGKAP_KLIK - 0.3, BLIVE_KLIK - 0.5, { radius: 6 }],
  [kotak("sv-bundel-pk2", "pkb-a0"), "Tambahan: Live streaming & video", BLIVE_KLIK - 0.3, BSIMPAN_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-bundel-pk2", "pkb-simpan"), "Simpan", BSIMPAN_KLIK - 0.3, BSIMPAN_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-bundel-isi", "isi-total"), "Harga normal Rp264.000", t("bundel2", "Harga") - 0.1, TOPSI_KLIK - 0.5, { radius: 6, pad: 6 }],
  [kotak("sv-bundel-isi", "tambah-opsi"), "+ Tambah Opsi Harga Bundel", TOPSI_KLIK - 0.4, TOPSI_KLIK + 0.3, { radius: 6, pad: 6 }],
  [kotak("sv-bundel-opsi2", "opsi-nama"), "Nama: Harga hemat", t("bundel3", "Harga", false, 2) + 0.3, OHARGA_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-bundel-opsi3", "opsi-harga"), "Harga: 249.000", t("bundel3", "dua") + 0.3, OTOKO_KLIK - 0.5, { radius: 6 }],
  [kotak("sv-bundel-opsi4", "opsi-toko"), "Tambahkan ke tokomu", OTOKO_KLIK + 0.2, BSAVE_KLIK - 0.4, { radius: 6, pad: 7 }],
  [kotak("sv-bundel-opsi4", "save"), "Save", BSAVE_KLIK - 0.3, BSAVE_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-bundel-gulir", "m-stores"), "Stores", STORES_KLIK - 0.5, STORES_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-store", "po"), "Paket dan semua add-on", t("toko", "Products") - 0.1, t("toko", "bundel") - 0.15, { radius: 8 }],
  [kotak("sv-store", "po-bundel"), "Bundel paket hemat", t("toko", "bundel") - 0.1, t("toko", "Add", false, 2) - 0.3, { radius: 8 }],
  [kotak("sv-store", "add-products"), "+ Add Products", t("toko", "Add", false, 2) - 0.2, t("toko", "Add", false, 3) - 0.2, { radius: 6, pad: 6 }],
  [kotak("sv-store", "add-bundles"), "+ Add Bundles", t("toko", "Add", false, 3) - 0.1, t("bayar") - 0.3, { radius: 6, pad: 6 }],
  [kotak("sv-store-pm", "add-pm"), "+ Add Payment Method", ADDPM_KLIK - 0.5, ADDPM_KLIK + 0.3, { radius: 6, pad: 6 }],
  [kotak("sv-pay-buka", "ap-cek-baris"), "ALL E-Payment", ALLE_KLIK + 0.2, APSAVE_KLIK - 0.4, { radius: 6 }],
  [kotak("sv-pay-buka", "ap-save"), "Save", APSAVE_KLIK - 0.3, APSAVE_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-store-allepay", "chip-allepay"), "QRIS, virtual account, e-wallet", t("bayar", "Klien") - 0.1, t("halaman") - 0.35, { radius: 6 }],
  [kotak("pdp-bawaan", "akses"), "Teks bawaan Scalev", t("halaman", "teks") - 0.1, t("halaman", "testimoni") - 0.55, { radius: 10 }],
  [kotak("pdp-bawaan-testi", "testi"), "Testimoni contoh", t("halaman", "testimoni") - 0.1, t("edit") - 0.35, { radius: 10 }],
  [kotak("sv-detail-edit", "edit-konten"), "Edit konten halaman detail", EDIT_KLIK - 0.5, EDIT_KLIK + 0.3, { radius: 6 }],
  [kotak("studio", "acc-h-0"), "Akses / Yang Didapat", AKSES_KLIK - 0.4, AKSES_KLIK + 0.3, { radius: 6 }],
  [kotak("studio-akses-isi", "akses-1"), "Isi dengan yang klien dapat", t("edit", "dengan") + 0.2, t("edit", "Isi", false, 2) - 0.35, { radius: 6 }],
  ...[["Outcome", "Audience"], ["Audience", "Product"], ["Product", "kalimatmu"]].map(([a, b], k) =>
    [kotak("studio-bagian", "acc-h-" + (k + 1)), ["Outcome List", "Audience Fit", "Product FAQ"][k], t("edit", a) - 0.15, t("edit", b) - 0.2, { radius: 6 }]),
  [gabung(kotak("studio-bagian", "acc-1"), kotak("studio-bagian", "acc-3")), "Isi dengan kalimatmu sendiri", t("edit", "kalimatmu") - 0.1, t("testi") - 0.3, { radius: 6 }],
  [kotak("studio-testi", "acc-4"), "Testimonials", t("testi", "Buka") + 0.1, HIDE_KLIK - 0.5, { radius: 6 }],
  [kotak("studio-testi-on", "hide-baris"), "Sembunyikan widget ini", HIDE_KLIK - 0.3, TERBIT_KLIK - 0.4, { radius: 6 }],
  [kotak("studio-testi-on", "terbitkan"), "Simpan & Terbitkan", TERBIT_KLIK - 0.3, t("coba") - 0.35, { radius: 6 }],
  [omni("toko"), "Link halaman produk", t("coba", "Buka") - 0.1, LENGKAP_KLIK - 0.6, { radius: 22, pad: 5 }],
  [kotak("pdp", "pkt-1"), "Paket Lengkap", LENGKAP_KLIK - 0.5, LENGKAP_KLIK + 0.3, { radius: 8 }],
  [kotak("pdp-lengkap", "beli"), "Masukan Keranjang", BELI_KLIK - 0.5, BELI_KLIK + 0.3, { radius: 10 }],
  [kotak("cart", "bump"), "Order Bump: add-on bisa dicentang", t("keranjang", "Di") - 0.1, BUMP_KLIK - 0.2, { radius: 4 }],
  [kotak("cart-on", "bump-0"), "Live streaming dicentang", BUMP_KLIK + 0.2, t("keranjang", "Totalnya") - 0.3, { radius: 4 }],
  [kotak("cart-on", "checkout"), "Total Rp264.000", t("keranjang", "Totalnya") - 0.1, CHECKOUT_KLIK - 0.5, { radius: 8 }],
  [kotak("checkout-bawah", "co-sum"), "Nama paket, add-on, dan harga", Math.max(CHECKOUT_KLIK + 0.5, t("checkout", "nama")), t("checkout", "metode") - 0.2, { radius: 6 }],
  [kotak("checkout-bawah", "co-metode"), "Metode pembayaran", t("checkout", "metode") - 0.1, t("checkout", "Tidak") - 0.2, { radius: 6 }],
  [kotak("checkout-bawah", "co-kirim"), "Tidak perlu dikirim", t("checkout", "Tidak") - 0.1, t("samakan") - 0.35, { radius: 4 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 560],
  [t("verif", "Unavailable") + 0.3, 900, 400],
  [SETTINGS_KLIK, ...di("sv-pm", "m-settings"), true],
  [VERIF_KLIK, ...di("sv-bisnis", "sub-verifikasi"), true],
  [MULAI_KLIK, ...di("sv-verif", "mulai"), true],
  [PRODUCTS_KLIK, ...di("sv-verif-selesai", "m-products"), true],
  [CREATE_KLIK, ...di("sv-products-kosong", "create"), true],
  [t("nama", "Undangan") - 0.15, ...di("sv-create", "f-name"), true],
  [t("nama", "Public") + 0.2, ...di("sv-create", "f-public"), true],
  [DIGITAL_KLIK, ...di("sv-create-jenis", "digital"), true],
  [TIDAK_KLIK, ...di("sv-create-jenis", "tidak-dicatat"), true],
  [BEBERAPA_KLIK, ...di("sv-create-jenis", "beberapa"), true],
  [OPSI_KLIK, ...di("sv-create-beberapa", "f-opsi"), true],
  [SMALL_KLIK, ...di("sv-create-opsi", "small-x"), true],
  [NILAI_KLIK, ...di("sv-create-opsi-kosong", "f-nilai"), true],
  ...HARGA_KLIK.map((s, k) => [s, ...di("sv-harga0", "harga-" + k), true]),
  [t("save", "tercentang"), ...di("sv-harga3", "toko-pilih")],
  [SAVE_KLIK, ...di("sv-harga3", "save"), true],
  [COPY_KLIK, ...di("sv-live", "copy"), true],
  [CREATE2_KLIK, ...di("sv-products-paket", "create"), true],
  [t("addon2", "Tambahan") - 0.15, ...di("sv-create", "f-name"), true],
  [t("addon2", "harganya"), ...di("sv-addon-harga", "f-harga"), true],
  [SAVE2_KLIK, ...di("sv-addon-harga", "save"), true],
  [DETAIL_KLIK, ...di("sv-products-semua", "nama-8"), true],
  [OPEN_KLIK, ...di("sv-detail-ob", "ob-open"), true],
  [SW_KLIK, ...di("sv-ob-off", "ob-sw"), true],
  [PILIH_KLIK, ...di("sv-ob-on", "ob-pilih-1"), true],
  [CENTANG_KLIK, ...di("sv-ob-picker", "pk-cek-0"), true],
  [SIMPAN_KLIK, ...di("sv-ob-picker", "pk-simpan"), true],
  [JUDUL_KLIK, ...di("sv-ob-pilih", "ob-judul-1"), true],
  [t("auto") + 0.3, ...di("sv-ob-auto", "ob-auto-sw")],
  [TAMBAH_KLIK, ...di("sv-ob-auto", "tambah-ob"), true],
  [OBSAVE_KLIK, ...di("sv-ob-tiga", "ob-save"), true],
  [t("lain") + 0.6, 640, 430],
  [t("bundel") + 0.8, 900, 420],
  [BUNDLES_KLIK, ...di("sv-detail-ob", "m-anak-bundles"), true],
  [CBUNDLE_KLIK, ...di("sv-bundles", "create-bundle"), true],
  [t("bundel2", "Isi") + 0.1, ...di("sv-bundel", "f-name"), true],
  [BPILIH_KLIK, ...di("sv-bundel-pilih", "pilih-produk"), true],
  [BLENGKAP_KLIK, ...di("sv-bundel-pk0", "pkb-cek-v1"), true],
  [BLIVE_KLIK, ...di("sv-bundel-pk1", "pkb-cek-a0"), true],
  [BSIMPAN_KLIK, ...di("sv-bundel-pk2", "pkb-simpan"), true],
  [TOPSI_KLIK, ...di("sv-bundel-isi", "tambah-opsi"), true],
  [ONAMA_KLIK, ...di("sv-bundel-opsi1", "opsi-nama"), true],
  [OHARGA_KLIK, ...di("sv-bundel-opsi2", "opsi-harga"), true],
  [OTOKO_KLIK, ...di("sv-bundel-opsi3", "opsi-cek"), true],
  [BSAVE_KLIK, ...di("sv-bundel-opsi4", "save"), true],
  [STORES_KLIK, ...di("sv-bundel-gulir", "m-stores"), true],
  [t("toko", "Add", false, 2) + 0.1, ...di("sv-store", "add-products")],
  [t("toko", "Add", false, 3) + 0.1, ...di("sv-store", "add-bundles")],
  [ADDPM_KLIK, ...di("sv-store-pm", "add-pm"), true],
  [ALLE_KLIK, ...di("sv-pay", "ap-all-e-payment"), true],
  [APSAVE_KLIK, ...di("sv-pay-buka", "ap-save"), true],
  [t("halaman") + 0.6, 1000, 520],
  [EDIT_KLIK, ...di("sv-detail-edit", "edit-konten"), true],
  [AKSES_KLIK, ...di("studio", "acc-h-0"), true],
  [t("edit", "dengan") - 0.1, ...di("studio-akses", "akses-title"), true],
  ...["Outcome", "Audience", "Product"].map((w, k) => [t("edit", w) + 0.1, ...di("studio-bagian", "acc-h-" + (k + 1))]),
  [HIDE_KLIK, ...di("studio-testi", "hide-sw"), true],
  [TERBIT_KLIK, ...di("studio-testi-on", "terbitkan"), true],
  [LENGKAP_KLIK, ...di("pdp", "pkt-1"), true],
  [BELI_KLIK, ...di("pdp-lengkap", "beli"), true],
  [BUMP_KLIK, ...di("cart", "bump-cek-0"), true],
  [CHECKOUT_KLIK, ...di("cart-on", "checkout"), true],
  [t("checkout", "Tidak") + 0.6, 1060, 640],
];
const KLIK = KURSOR.filter((k) => k[3]);
const PANAH = 1.35; // px kanvas per satuan gambar penunjuk (16 x 24)
function Kursor() {
  const f = useCurrentFrame(), u = 1 / S;
  const i = Math.max(0, KURSOR.findLastIndex(([s]) => fr(s) <= f)), a = KURSOR[i], b = KURSOR[i + 1];
  let [x, y] = [a[1], a[2]];
  if (b) { const p = antara(f, Math.max(fr(a[0]), fr(b[0] - 0.6)), fr(b[0]), 0, 1, halus); x += (b[1] - x) * p; y += (b[2] - y) * p; }
  const k = PANAH * u;
  return (
    <svg viewBox="0 0 16 24" style={{ position: "absolute", left: x - 1.5 * k, top: y - 1.5 * k, width: 16 * k, height: 24 * k, zIndex: 9, overflow: "visible",
      filter: `drop-shadow(0 ${u}px ${2 * u}px rgba(0,0,0,.35))` }}>
      <path d="M1.5 1.5V19.2l4.2-3.9 2.9 6.6 2.9-1.3-2.8-6.3h5.5z" fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// ---- Sisipan di kanvas ----
const muncul = (f, dari, sampai) => antara(f, fr(dari), fr(dari) + 9, 0, 1, lepas) * (1 - antara(f, fr(sampai), fr(sampai) + 7, 0, 1));
// Pil keterangan (ikon Lucide) di bawah jendela.
const Pil = ({ Ikon, teks, dari, sampai, y }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <div style={{ position: "absolute", left: pusat.x, top: y, display: "flex", alignItems: "center", gap: 14, padding: "18px 26px 18px 20px", borderRadius: 999, background: WARNA.kertas,
      border: `1.5px solid ${WARNA.garis}`, color: WARNA.coklat, font: `800 28px ${HURUF}`, opacity: o, transform: `translateX(-50%) translateY(${(1 - o) * 18}px) scale(${0.94 + 0.06 * o})`,
      boxShadow: "0 14px 32px rgba(43,26,7,.16)", whiteSpace: "nowrap" }}>
      <Ikon size={34} color={WARNA.oranyeTua} strokeWidth={2.2} />{teks}
    </div>
  );
};
// Kartu di atas jendela; jendela di belakangnya disamarkan supaya isi kartu yang dibaca.
const Kartu = ({ dari, sampai, children }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.8 * o})` }} />
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 240, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const KepalaKartu = ({ children }) => <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>{children}</div>;
const Butir = ({ dari, teks, Ikon = CircleCheck, warna = WARNA.hijau }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
// Baris rincian (label kiri, angka kanan) untuk hitungan harga dan daftar paket.
const Baris = ({ dari, kiri, kanan, warna = WARNA.coklat, total }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24, padding: "14px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)`,
      borderTop: total ? `2px solid ${WARNA.coklat}` : `1.5px solid ${WARNA.garis}`, marginTop: total ? 8 : 0 }}>
      <span style={{ font: `${total ? 800 : 700} 32px/1.3 ${HURUF}`, color: WARNA.coklat }}>{kiri}</span>
      <span style={{ font: `800 34px/1.3 ${HURUF}`, color: total ? WARNA.hijau : warna, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{kanan}</span>
    </div>
  );
};
const Catatan = ({ dari, children }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return <div style={{ font: `700 26px/1.35 ${HURUF}`, color: WARNA.abu, marginTop: 14, opacity: o }}>{children}</div>;
};
// Badge di dalam Kartu (mis. tambahan potongan).
const Lencana = ({ dari, Ikon, teks }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginTop: 16, padding: "12px 22px 12px 16px", borderRadius: 999, background: "#fdeee4", color: WARNA.oranyeTua,
      font: `800 30px/1.2 ${HURUF}`, opacity: o, transform: `scale(${0.92 + 0.08 * o})`, transformOrigin: "left center" }}>
      <Ikon size={32} color={WARNA.oranyeTua} strokeWidth={2.3} />{teks}
    </div>
  );
};
// Tabel contoh hitungan (panduan, langkah 2): kolom kondisi, Scalev Fee, yang diterima; baris yang sedang dibahas menyala.
const KOLOM = { display: "grid", gridTemplateColumns: "1fr 226px 168px", alignItems: "center", gap: 14 };
const KepalaTabel = ({ dari }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ ...KOLOM, padding: "16px 0 6px", font: `800 22px/1.2 ${HURUF}`, color: WARNA.abu, opacity: o }}>
      <span>Kondisi bisnismu</span><span>Scalev Fee</span><span style={{ textAlign: "right" }}>Kamu terima</span>
    </div>
  );
};
const BarisContoh = ({ dari, kiri, fee, terima, nyala }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  const n = antara(f, fr(nyala[0]), fr(nyala[0]) + 8, 0, 1) * (1 - antara(f, fr(nyala[1]), fr(nyala[1]) + 8, 0, 1));
  const angka = { whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" };
  return (
    <div style={{ ...KOLOM, padding: "12px 16px", margin: "4px -16px 0", borderRadius: 16, background: `rgba(255,111,30,${0.12 * n})`, boxShadow: `inset 0 0 0 ${2.5 * n}px rgba(184,70,13,${0.55 * n})`,
      opacity: o * (0.38 + 0.62 * n), transform: `translateX(${(1 - o) * 16}px)` }}>
      <span style={{ font: `800 27px/1.25 ${HURUF}`, color: WARNA.coklat }}>{kiri}</span>
      <span style={{ font: `800 27px/1.25 ${HURUF}`, color: WARNA.oranyeTua, ...angka }}>{fee}</span>
      <span style={{ font: `800 30px/1.25 ${HURUF}`, color: WARNA.hijau, textAlign: "right", ...angka }}>{terima}</span>
    </div>
  );
};
// Baris rapat untuk daftar panjang; `tanda` = saat harganya ikut disebut narasi.
const BarisRapat = ({ dari, kiri, kanan, tanda }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas), s = tanda ? antara(f, fr(tanda), fr(tanda) + 6, 0, 1) : 0;
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24, padding: "7px 14px", margin: "0 -14px", borderTop: `1.5px solid ${WARNA.garis}`,
      borderRadius: 12, background: `rgba(255,111,30,${0.12 * s})`, opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <span style={{ font: `700 27px/1.25 ${HURUF}`, color: WARNA.coklat }}>{kiri}</span>
      <span style={{ font: `800 28px/1.25 ${HURUF}`, color: s > 0.5 ? WARNA.oranyeTua : WARNA.coklat, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{kanan}</span>
    </div>
  );
};
const Rumus = ({ dari, children }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return <div style={{ margin: "4px 0 10px", padding: "16px 22px", borderRadius: 18, background: WARNA.krem, font: `800 32px/1.3 ${HURUF}`, color: WARNA.coklat, textAlign: "center", opacity: o }}>{children}</div>;
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "pembayaran") + 0.9);
  if (f < a || f > b + 8) return null;
  const o = antara(f, a, a + 10, 0, 1, lepas) * (1 - antara(f, b, b + 8, 0, 1));
  return (
    <div style={{ position: "absolute", left: pusat.x - 130, top: pusat.y - 130, width: 260, height: 260, borderRadius: "50%", background: WARNA.hijau, display: "grid", placeItems: "center",
      opacity: o, transform: `scale(${0.6 + 0.4 * o})`, boxShadow: "0 26px 60px rgba(31,122,63,.35)" }}>
      <svg width="150" height="150" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22" strokeDashoffset={22 * (1 - antara(f, a + 4, a + 16, 0, 1))} /></svg>
    </div>
  );
}
const PIL_Y = L.panggung.y1 - 110;
const KARTU = {
  kerangka: [t("kerangka") - 0.1, t("verif") - 0.35], harga: [t("harga", "Dari") - 0.1, t("fee") - 0.2], fee: [t("fee") - 0.05, t("gateway") - 0.2],
  gateway: [t("gateway") - 0.05, t("contoh") - 0.2], contoh: [t("contoh") - 0.05, t("biaya") - 0.25], biaya: [t("biaya") - 0.1, t("rumus") - 0.2],
  rumus: [t("rumus") - 0.05, t("manual") - 0.2], manual: [t("manual") - 0.05, t("produk") - 0.3], addon: [t("ulang", "harganya") - 0.1, t("bump") - 0.3],
  samakan: [t("samakan") - 0.1, t("alur") - 0.25], alur: [t("alur") - 0.1, t("tutup") - 0.3], lanjut: [t("tutup", "Lanjut") - 0.1, t("tutup", null, true) + 1],
};
// Tabel add-on di panduan (Gambaran): [nama tanpa awalan Tambahan:, harga]; Kado (termurah) dan Dibantu (termahal) ditandai saat disebut.
const ADDON8 = [["Live streaming & video", "Rp35.000"], ["Ngunduh mantu", "Rp35.000"], ["Warna, font & bingkai Story IG", "Rp35.000"], ["QR check-in & layar sapa", "Rp50.000"],
  ["Undangan khusus", "Rp35.000"], ["Kado & rekening tambahan", "Rp25.000", t("ulang", "dua")], ["Masa tayang lebih lama", "Rp50.000"], ["Dibantu sampai jadi (1x24 jam)", "Rp75.000", t("ulang", "tujuh")]];
const PIL = [
  [Users, "Kreator Nikahin: harga sudah diatur Nikahin pusat", t("untuk", "Kreator") - 0.1, KARTU.kerangka[0] - 0.2],
  [IdCard, "Siapkan KTP asli dan HP berkamera", t("mulai", "Siapkan") - 0.1, t("mulai", "sampai") + 0.2],
  [TriangleAlert, "Tanpa NPWP: potongan +5%, tarik saldo maks. Rp5 juta/bulan", t("npwp") - 0.1, t("sambil") - 0.2],
  [Package, "Sambil menunggu, lanjut buat produk", t("sambil") - 0.05, KARTU.harga[0] - 0.2],
  [ShoppingCart, "Name juga tampil di keranjang dan checkout klien", t("nama", "Nama") - 0.1, t("nama", "Lalu") - 0.2],
  [Package, "Undangan tidak punya stok", t("digital", "karena") - 0.1, t("varian") - 0.3],
  [Package, "1 add-on = 1 produk dengan 1 varian", t("addon", "Setiap") - 0.1, t("addon2") - 0.3],
  [ShieldCheck, "Setelah bisnis terverifikasi", t("bayar") - 0.1, ADDPM_KLIK - 0.3],
];
const Sisipan = () => (
  <>
    <Kartu dari={KARTU.kerangka[0]} sampai={KARTU.kerangka[1]}>
      <KepalaKartu>Kerangka toko seperti Nikahin</KepalaKartu>
      <Butir dari={t("kerangka", "satu")} teks="1 produk berisi 3 paket" />
      <Butir dari={t("kerangka", "beberapa")} teks="Beberapa add-on" />
      <Butir dari={t("kerangka", "metode")} teks="Metode pembayaran" />
      <Catatan dari={t("kerangka", "Kamu")}>Tinggal ganti nama paket dan harganya.</Catatan>
    </Kartu>
    <Kartu dari={KARTU.harga[0]} sampai={KARTU.harga[1]}>
      <KepalaKartu>Potongan tiap pembayaran online</KepalaKartu>
      <Butir dari={t("harga", "biaya")} teks="Biaya payment gateway" Ikon={CircleMinus} warna={WARNA.oranyeTua} />
      <Butir dari={t("harga", "Scalev")} teks="Scalev Fee" Ikon={CircleMinus} warna={WARNA.oranyeTua} />
    </Kartu>
    <Kartu dari={KARTU.fee[0]} sampai={KARTU.fee[1]}>
      <KepalaKartu>Scalev Fee, tergantung paket Scalev</KepalaKartu>
      <Baris dari={t("fee", "Free")} kiri="Free" kanan="5%" warna={WARNA.oranyeTua} />
      <Baris dari={t("fee", "Lite")} kiri="Lite" kanan="5%" warna={WARNA.oranyeTua} />
      <Baris dari={t("fee", "Basic")} kiri="Basic / Pro / Ultimate" kanan="5%" warna={WARNA.oranyeTua} />
      <Baris dari={t("fee", "satu")} kiri="Basic ke atas + domain sendiri di checkout" kanan="1%" warna={WARNA.hijau} />
      <Catatan dari={t("fee", "sendiri") + 0.2}>Setelah pajak: 5% = 5,55% dan 1% = 1,11%.</Catatan>
      <Lencana dari={t("fee", "Belum")} Ikon={TriangleAlert} teks="Tanpa NPWP: +5%" />
    </Kartu>
    <Kartu dari={KARTU.gateway[0]} sampai={KARTU.gateway[1]}>
      <KepalaKartu>Biaya payment gateway</KepalaKartu>
      <Baris dari={t("gateway", "QRIS")} kiri="QRIS" kanan="sekitar 0,7%" warna={WARNA.oranyeTua} />
      <Baris dari={t("gateway", "virtual")} kiri="Virtual Account" kanan="sekitar Rp3.000/transaksi" warna={WARNA.oranyeTua} />
      <Catatan dari={t("gateway", "tergantung")}>Tergantung cara bayar klien.</Catatan>
    </Kartu>
    <Kartu dari={KARTU.contoh[0]} sampai={KARTU.contoh[1]}>
      <KepalaKartu>Paket Lengkap Rp229.000 lewat QRIS</KepalaKartu>
      <Baris dari={t("contoh", "QRIS")} kiri="Biaya QRIS (0,7%)" kanan="−Rp1.603" warna={WARNA.oranyeTua} />
      <KepalaTabel dari={t("contoh", "Dengan")} />
      <BarisContoh dari={t("contoh", "Dengan")} kiri="Basic + domain sendiri + NPWP" fee="1% = Rp2.290" terima="Rp225.107" nyala={[t("contoh2", "Basic") - 0.1, t("contoh2", "Tanpa") - 0.15]} />
      <BarisContoh dari={t("contoh", "Dengan") + 0.12} kiri="Free atau Lite, ada NPWP" fee="5% = Rp11.450" terima="Rp215.947" nyala={[t("contoh", "Free") - 0.1, t("contoh2", "Basic") - 0.15]} />
      <BarisContoh dari={t("contoh", "Dengan") + 0.24} kiri="Free atau Lite, tanpa NPWP" fee="10% = Rp22.900" terima="Rp204.497" nyala={[t("contoh2", "Tanpa") - 0.1, KARTU.contoh[1] + 1]} />
    </Kartu>
    <Kartu dari={KARTU.biaya[0]} sampai={KARTU.biaya[1]}>
      <KepalaKartu>Biaya membership per undangan</KepalaKartu>
      <Baris dari={t("biaya", "Tahunan")} kiri="Membership NikahKit Tahunan" kanan="Rp349.000" />
      <Baris dari={t("biaya", "dua")} kiri="Undangan dalam setahun" kanan="20" />
      <Baris dari={t("biaya", "berarti")} kiri="Per undangan, sekitar" kanan="Rp17.450" total />
    </Kartu>
    <Kartu dari={KARTU.rumus[0]} sampai={KARTU.rumus[1]}>
      <KepalaKartu>Rumus cepat harga jual</KepalaKartu>
      <Rumus dari={t("rumus", "jumlahkan")}>(biaya + untung) ÷ (1 − potongan)</Rumus>
      <Baris dari={t("rumus", "untung")} kiri="Biaya Rp17.450 + untung Rp190.000" kanan="Rp207.450" />
      <Baris dari={t("rumus", "bagi")} kiri="Potongan sekitar 5,7%" kanan="÷ 0,943" />
      <Baris dari={t("rumus", "potongan")} kiri="Hasilnya" kanan="≈ Rp220.000" />
      <Baris dari={t("rumus", "Bulatkan")} kiri="Dibulatkan" kanan="Rp229.000" total />
    </Kartu>
    <Kartu dari={KARTU.manual[0]} sampai={KARTU.manual[1]}>
      <KepalaKartu>Transfer bank langsung ke rekeningmu</KepalaKartu>
      <Butir dari={t("manual", "tidak")} teks="Tanpa potongan" />
      <Butir dari={t("manual", "mengecek")} teks="Cek pembayaran klien satu per satu" Ikon={TriangleAlert} warna={WARNA.oranyeTua} />
      <Lencana dari={t("manual", "bank")} Ikon={Landmark} teks="Paket Basic ke atas" />
    </Kartu>
    <Kartu dari={KARTU.addon[0]} sampai={KARTU.addon[1]}>
      <KepalaKartu>8 add-on toko Nikahin</KepalaKartu>
      {ADDON8.map(([n, h, s], k) => <BarisRapat key={k} dari={KARTU.addon[0] + 0.08 * k} kiri={n} kanan={h} tanda={s} />)}
    </Kartu>
    <Kartu dari={KARTU.samakan[0]} sampai={KARTU.samakan[1]}>
      <KepalaKartu>Samakan di Profil merek NikahKit</KepalaKartu>
      <Baris dari={t("samakan", "nama")} kiri="Paket Inti" kanan="Rp129.000" />
      <Baris dari={t("samakan", "nama") + 0.25} kiri="Paket Lengkap" kanan="Rp229.000" />
      <Baris dari={t("samakan", "nama") + 0.5} kiri="Paket Istimewa" kanan="Rp379.000" />
      <Catatan dari={t("samakan", "Landing")}>Landing page dan Scalev menulis harga yang sama.</Catatan>
    </Kartu>
    <Kartu dari={KARTU.alur[0]} sampai={KARTU.alur[1]}>
      <KepalaKartu>Alur dengan klien</KepalaKartu>
      <Butir dari={t("alur", "klien")} teks="1. Klien memesan di Landing page" />
      <Butir dari={t("alur", "konfirmasi")} teks="2. Kamu konfirmasi lewat WhatsApp" />
      <Butir dari={t("alur", "kirim")} teks="3. Kirim link halaman produk untuk dibayar" />
    </Kartu>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
    <Kartu dari={KARTU.lanjut[0]} sampai={KARTU.lanjut[1]}>
      <KepalaKartu>Video berikutnya</KepalaKartu>
      <Butir dari={t("tutup", "Bagikan")} teks="Bagikan form data klien" Ikon={CirclePlay} warna={WARNA.oranyeTua} />
    </Kartu>
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Verifikasi", "Harga", "Produk", "Add-on", "Order Bump", "Paket hemat", "Toko", "Halaman", "Coba beli"];
export const JUDUL = [
  [0, 0, "Siapkan produk, paket, dan harga"],
  [t("untuk"), 0, "Untuk member dengan bisnis sendiri"],
  [t("kerangka"), 0, "Kerangka toko"],
  [t("verif"), 1, "Verifikasi bisnis"],
  [t("npwp"), 1, "Belum punya NPWP?"],
  [t("harga"), 2, "Tentukan harga jual"],
  [t("fee"), 2, "Scalev Fee"],
  [t("gateway"), 2, "Biaya payment gateway"],
  [t("contoh"), 2, "Contoh hitungan"],
  [t("biaya"), 2, "Biaya per undangan"],
  [t("rumus"), 2, "Rumus cepat harga jual"],
  [t("manual"), 2, "Transfer bank langsung"],
  [t("produk"), 3, "Buat produk paket"],
  [t("varian"), 3, "Tiga paket, tiga varian"],
  [t("isi"), 3, "Harga tiap paket"],
  [t("url"), 3, "Simpan link halaman produk"],
  [t("addon"), 4, "Buat add-on"],
  [t("ulang"), 4, "Satu produk per add-on"],
  [t("bump"), 5, "Tawarkan lewat Order Bump"],
  [t("lain"), 5, "Add-on lain di keranjang"],
  [t("bundel"), 6, "Paket hemat (opsional)"],
  [t("bundel3"), 6, "Harga bundel"],
  [t("toko"), 7, "Cek toko"],
  [t("bayar"), 7, "Nyalakan pembayaran"],
  [t("halaman"), 8, "Rapikan halaman produk"],
  [t("coba"), 9, "Coba beli sebagai klien"],
  [t("checkout"), 9, "Cek halaman checkout"],
  [t("samakan"), 9, "Samakan dengan Profil merek"],
  [t("alur"), 10, "Alur dengan klien"],
  [t("tutup"), 10, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [SAVE_KLIK + 0.3, "notifikasi"], ...Object.values(KARTU).map(([s]) => [s, "muncul"]), ...PIL.map(([, , s]) => [s, "muncul"]),
  [t("tutup") - 0.05, "selesai"],
];
const Bunyi = () => BUNYI.map(([s, jenis], i) => (
  <Sequence key={i} from={Math.max(0, fr(s))} durationInFrames={fr(2)} layout="none">
    <Audio src={staticFile("sounds/" + SFX[jenis])} volume={VOLUME[jenis]} />
  </Sequence>
));

// ---- Komposisi ----
const POTONGAN = potong(waktu.kalimat);
export const DURASI = Math.ceil((waktu.durasi + 1.2) * FPS);

export const NkProdukHarga = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas);
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(`${ASET}/narasi.mp3`)} />
        <Bunyi />
        <div style={{ position: "absolute", inset: 0, opacity: awal, transform: `translateY(${(1 - awal) * 40}px)` }}>
          <Kamera.Provider value={{ s: S, lihat: [0, 0, JW, JH], ukuran: [JW, JH] }}>
            <Bingkai>
              <Layar />
              {SOROT.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
              {KLIK.map(([s, x, y], i) => <Ketuk key={i} x={x} y={y} pada={fr(s)} />)}
              <Kursor />
            </Bingkai>
          </Kamera.Provider>
        </div>
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
