// Video panduan "NikahKit: Daftar akun dan bisnis Scalev", lanskap 1920x1080 (NkAkunScalev; dirender 4K dengan --scale=2).
// Gaya seri member 30 Nov: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah
// dan judul di atas, teks narasi di bawah. Semua layar = replika HTML dengan data contoh (replika.mjs, rekam-layar.mjs,
// layar.json): Register, Buat Bisnis Baru, Home, Billing > Upgrade, Settings > Profil (Edit Account, verifikasi WhatsApp,
// Setup Multi-Factor Authentication) dan WhatsApp Web. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi
// baru cukup `node alat/waktu.mjs nk-akun-scalev` lalu render ulang; kata jangkar yang hilang langsung jadi galat. Kalimat
// berangka (lite, basic) dijangkarkan ke kata bukan angka, karena whisper menulis angka sebagai digit.
// ponytail: t/kotak/gabung/muncul/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-produk-harga/Video.jsx; pindahkan ke ui/
// saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, CircleCheck, CircleMinus, FileText, Laptop, Link, Mail, MessageCircle, Smartphone, TriangleAlert, TrendingUp } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-akun-scalev";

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
const REG_KLIK = t("daftar", "Register"), NAMA_KLIK = t("isi", "Full"), EMAIL_KLIK = t("isi", "Email"), PASS_KLIK = t("isi", "Password"), CENTANG_KLIK = t("isi", "Centang"),
  DAFTAR_KLIK = t("isi", "Register");
const BIZ_KLIK = t("bisnis", "Klik"), ADD_KLIK = t("bisnis", "Add"), BBNAMA_KLIK = t("nama", "Nama"), SUB_KLIK = t("subdomain", "Misalnya");
const BBEMAIL_KLIK = t("kontak", "Email"), TELP_KLIK = t("kontak", "Nomor"), ALAMAT_KLIK = t("kontak", "Alamat"), KEC_KLIK = t("kontak", "Kecamatan"), BUAT_KLIK = t("kontak", "Buat");
const BILLING_KLIK = t("paket", "Billing"), UPGRADE_KLIK = t("paket", "Upgrade"), TUTUPUP_KLIK = t("saran", null, true) + 0.15;
const SETTINGS_KLIK = t("wa", "Settings"), PROFIL_KLIK = t("wa", "Profil"), EDIT_KLIK = t("wa", "Edit");
const EATELP_KLIK = t("wa2", "Nomor"), SAVE_KLIK = t("wa2", "Save"), VERIF_KLIK = t("wa2", "Verifikasi"), KIRIM_KLIK = t("wa3", "Kirim"), CEK_KLIK = t("wa4", "Cek");
const SETUP_KLIK = t("mfa2", "Setup"), KODE_KLIK = t("mfa2", "masukkan"), VERIFY_KLIK = t("mfa2", "itu", true) - 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "login", "login"],
  [REG_KLIK + 0.25, "reg", "register", "pudar"],
  [t("isi") - 0.2, "reg-kosong", "register", "pudar"],
  [NAMA_KLIK + 0.25, "reg-nama", "register"],
  [EMAIL_KLIK + 0.3, "reg-email", "register"],
  [PASS_KLIK + 0.35, "reg-pass", "register"],
  [CENTANG_KLIK + 0.1, "reg-siap", "register"],
  [DAFTAR_KLIK + 0.3, "home-baru", "home", "pudar"],
  [BIZ_KLIK + 0.15, "home-panel", "home", "pudar"],
  [ADD_KLIK + 0.25, "bb-0", "home", "pudar"],
  [t("nama", "Rina") - 0.1, "bb-1", "home"],
  [t("subdomain", "tokomu") + 0.1, "bb-2", "home"],
  [BBEMAIL_KLIK + 0.35, "bb-3", "home"],
  [TELP_KLIK + 0.35, "bb-4", "home"],
  [ALAMAT_KLIK + 0.4, "bb-5", "home"],
  [t("kontak", "Kelurahan"), "bb-6", "home", "pudar"],
  [BUAT_KLIK + 0.3, "home", "home", "pudar"],
  [t("email", "Scalev") + 0.3, "home-email", "home", "pudar"],
  [BILLING_KLIK + 0.25, "billing", "billing", "pudar"],
  [UPGRADE_KLIK + 0.25, "upgrade", "billing", "pudar"],
  [TUTUPUP_KLIK + 0.2, "billing", "billing", "pudar"],
  [SETTINGS_KLIK + 0.25, "set-bisnis", "set-bisnis", "pudar"],
  [PROFIL_KLIK + 0.25, "profil", "profil", "pudar"],
  [EDIT_KLIK + 0.25, "ea", "profil", "pudar"],
  [EATELP_KLIK + 0.15, "ea-fokus", "profil"],
  [t("wa2", "nomor", false, 2) + 0.2, "ea-isi", "profil"],
  [SAVE_KLIK + 0.25, "kf", "profil", "pudar"],
  [VERIF_KLIK + 0.35, "wa-draf", "wa", "tab"],
  [KIRIM_KLIK + 0.15, "wa-kirim", "wa"],
  [t("wa4") - 0.1, "kf-cek", "profil-wa", "tab"],
  [CEK_KLIK + 0.3, "profil-ok", "profil-wa", "pudar"],
  [t("mfa", "Di") - 0.3, "profil-sec", "profil-wa", "pudar"],
  [SETUP_KLIK + 0.25, "mfa", "profil-wa", "pudar"],
  [KODE_KLIK + 0.15, "mfa-fokus", "profil-wa"],
  [t("mfa2", "kode") + 0.2, "mfa-isi", "profil-wa"],
  [t("tutup") - 0.2, "home-email", "home-wa", "pudar"],
];
const WA_DARI = VERIF_KLIK + 0.35, WA_SAMPAI = t("wa4") - 0.1;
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
const SUBMENU = gabung(kotak("profil", "sub-bisnis"), kotak("profil", "sub-profil"));
const SOROT = [
  [omni("login"), "app.scalev.com", t("daftar", "app") - 0.1, REG_KLIK - 0.6, { radius: 22, pad: 5 }],
  [kotak("login", "reg-link"), "Register", REG_KLIK - 0.5, REG_KLIK + 0.3, { radius: 6 }],
  [gabung(kotak("reg-kosong", "reg-nama"), kotak("reg-kosong", "reg-pass")), "Full Name, Email, Password", NAMA_KLIK - 0.2, CENTANG_KLIK - 0.3, { radius: 8 }],
  [kotak("reg-siap", "reg-cek-baris"), "Centang persetujuan", CENTANG_KLIK + 0.1, DAFTAR_KLIK - 0.5, { radius: 6 }],
  [kotak("reg-siap", "reg-btn"), "Register", DAFTAR_KLIK - 0.4, DAFTAR_KLIK + 0.3, { radius: 6 }],
  [kotak("home-baru", "biz"), "Nama bisnis, kiri atas", BIZ_KLIK - 0.6, BIZ_KLIK + 0.2, { radius: 6 }],
  [kotak("home-panel", "cb-add"), "+ Add New Business", ADD_KLIK - 0.6, ADD_KLIK + 0.3, { radius: 6 }],
  [kotak("bb-0", "bb-dlg"), "Form Buat Bisnis Baru", t("bisnis", "Kalau") - 0.1, BBNAMA_KLIK - 0.4, { radius: 8, pad: 4 }],
  [kotak("bb-1", "bb-nama"), "Nama Bisnis: nama merekmu", t("nama", "Rina") + 0.2, t("subdomain") - 0.1, { radius: 6 }],
  [kotak("bb-1", "bb-sub"), "Subdomain: alamat bawaan undangan", t("subdomain") + 0.1, SUB_KLIK - 0.3, { radius: 6 }],
  [kotak("bb-2", "bb-sub"), "tokomu.myscalev.com", t("subdomain", "tokomu") + 0.3, t("kontak") - 0.2, { radius: 6 }],
  [gabung(kotak("bb-6", "bb-email"), kotak("bb-6", "bb-kec")), "Kontak dan alamat bisnis", BBEMAIL_KLIK - 0.2, BUAT_KLIK - 0.5, { radius: 8 }],
  [kotak("bb-6", "bb-buat"), "Buat Bisnis", BUAT_KLIK - 0.4, BUAT_KLIK + 0.3, { radius: 6 }],
  [kotak("home", "lp"), "Lengkapi persiapan tokomu", t("home", "Lengkapi") - 0.1, t("home", "verifikasi") - 0.15, { radius: 8 }],
  [kotak("home", "lp-1"), "1. Verifikasi email bisnis", t("home", "verifikasi") - 0.1, t("home", "buat") - 0.15, { radius: 6 }],
  [kotak("home", "lp-2"), "2. Buat produk pertama", t("home", "buat") - 0.1, t("home", "verifikasi", false, 2) - 0.15, { radius: 6 }],
  [kotak("home", "lp-3"), "3. Verifikasi bisnis", t("home", "verifikasi", false, 2) - 0.1, t("email") - 0.2, { radius: 6 }],
  [kotak("home", "lp-1"), "Buka email dari Scalev", t("email") - 0.05, t("email", "Scalev") + 0.2, { radius: 6 }],
  [kotak("home-email", "lp-1"), "Email bisnis terverifikasi", t("email", "Scalev") + 0.5, t("email", "Dua") - 0.15, { radius: 6 }],
  [gabung(kotak("home-email", "lp-2"), kotak("home-email", "lp-3")), "Di video Produk dan harga", t("email", "Dua") - 0.1, t("paket") - 0.2, { radius: 8 }],
  [kotak("home-email", "m-billing"), "Billing", BILLING_KLIK - 0.6, BILLING_KLIK + 0.2, { radius: 6 }],
  [kotak("billing", "bl-upgrade"), "Upgrade", UPGRADE_KLIK - 0.45, UPGRADE_KLIK + 0.3, { radius: 6 }],
  [kotak("upgrade", "up-kol"), "Semua paket berdampingan", t("paket", "Semua") - 0.1, t("free") - 0.15, { radius: 8 }],
  [kotak("upgrade", "up-free"), "Free: gratis, untuk mencoba", t("free") - 0.05, t("free", "tanpa") - 0.15, { radius: 8 }],
  [kotak("upgrade", "up-dom-free"), "Tanpa domain sendiri", t("free", "tanpa") - 0.05, t("lite") - 0.15, { radius: 4 }],
  [kotak("upgrade", "up-harga-lite"), "Lite: per bulan, sebelum pajak", t("lite") - 0.05, t("lite", "Halaman") - 0.15, { radius: 6 }],
  [kotak("upgrade", "up-lite"), "Sampai 5.000 halaman aktif", t("lite", "Halaman") - 0.05, t("lite", "memakai") - 0.15, { radius: 8 }],
  [kotak("upgrade", "up-dom-lite"), "1 domain sendiri", t("lite", "memakai") - 0.05, t("basic") - 0.15, { radius: 4 }],
  [kotak("upgrade", "up-harga-basic"), "Basic: per bulan", t("basic") - 0.05, t("basic", "Kalau") - 0.15, { radius: 6 }],
  [kotak("upgrade", "up-fee-basic"), "Scalev Fee 5% jadi 1% (domain sendiri)", t("basic", "Kalau") - 0.05, t("saran") - 0.2, { radius: 4 }],
  [kotak("billing", "m-settings"), "Settings", SETTINGS_KLIK - 0.6, SETTINGS_KLIK + 0.2, { radius: 6 }],
  [kotak("set-bisnis", "sub-profil"), "Profil", PROFIL_KLIK - 0.6, PROFIL_KLIK + 0.2, { radius: 6 }],
  [SUBMENU, "Daftar menu pengaturan", t("wa", "daftar") - 0.1, t("wa", "lalu", false, 2) - 0.1, { radius: 8 }],
  [kotak("profil", "pf-edit"), "Edit", EDIT_KLIK - 0.7, EDIT_KLIK + 0.2, { radius: 6, pad: 6 }],
  [kotak("ea-isi", "ea-telp"), "Nomor WhatsApp aktif", EATELP_KLIK + 0.2, SAVE_KLIK - 0.6, { radius: 6 }],
  [kotak("ea-isi", "ea-save"), "Save", SAVE_KLIK - 0.5, SAVE_KLIK + 0.3, { radius: 6 }],
  [kotak("kf", "kf-nomor"), "Cek nomormu", t("wa2", "Jendela") + 0.1, VERIF_KLIK - 0.5, { radius: 6 }],
  [kotak("kf", "kf-verif"), "Verifikasi", VERIF_KLIK - 0.45, VERIF_KLIK + 0.3, { radius: 6 }],
  [kotak("wa-draf", "wa-kolom"), "Pesan berisi kode OTP", t("wa3", "pesan") - 0.1, t("wa3", "nomor") - 0.15, { radius: 22 }],
  [kotak("wa-draf", "wa-kepala"), "Nomor resmi Scalev", t("wa3", "nomor") - 0.05, KIRIM_KLIK - 0.3, { radius: 6 }],
  [kotak("wa-draf", "wa-kirim"), "Kirim", KIRIM_KLIK - 0.25, KIRIM_KLIK + 0.3, { radius: 22, pad: 6 }],
  [kotak("kf-cek", "kf-cek"), "Cek Verifikasi", CEK_KLIK - 0.6, CEK_KLIK + 0.3, { radius: 6 }],
  [kotak("profil-ok", "pf-telp"), "Nomor terverifikasi", t("wa4", "Nomormu") - 0.1, t("mfa") - 0.2, { radius: 6 }],
  [kotak("profil-sec", "pf-mfa"), "MFA selalu aktif", t("mfa", "MFA") - 0.1, t("mfa", "dan") - 0.15, { radius: 8 }],
  [kotak("profil-sec", "pf-metode"), "Bawaan: kode lewat email", t("mfa", "dan") - 0.05, t("mfa", "MFA", false, 2) - 0.15, { radius: 6 }],
  [kotak("profil-sec", "pf-mfa"), "Masuk, tarik saldo, ganti pemilik bisnis", t("mfa", "MFA", false, 2) - 0.05, t("mfa2") - 0.2, { radius: 8 }],
  [kotak("profil-sec", "pf-setup"), "Setup Authenticator", SETUP_KLIK - 0.7, SETUP_KLIK + 0.3, { radius: 6 }],
  [kotak("mfa", "mfa-qr"), "Pindai dengan aplikasi Authenticator", t("mfa2", "Hubungkan") - 0.1, KODE_KLIK - 0.3, { radius: 8 }],
  [kotak("mfa-isi", "mfa-kode"), "Kode dari aplikasi", KODE_KLIK - 0.1, VERIFY_KLIK - 0.45, { radius: 6 }],
  [kotak("mfa-isi", "mfa-verif"), "Verify & Enable", VERIFY_KLIK - 0.4, VERIFY_KLIK + 0.3, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 560],
  [t("daftar", "app") + 0.3, 760, 300],
  [REG_KLIK, ...di("login", "reg-link"), true],
  [NAMA_KLIK, ...di("reg-kosong", "reg-nama"), true],
  [EMAIL_KLIK, ...di("reg-kosong", "reg-email"), true],
  [PASS_KLIK, ...di("reg-kosong", "reg-pass"), true],
  [CENTANG_KLIK, ...di("reg-kosong", "reg-cek"), true],
  [DAFTAR_KLIK, ...di("reg-siap", "reg-btn"), true],
  [BIZ_KLIK, ...di("home-baru", "biz"), true],
  [ADD_KLIK, ...di("home-panel", "cb-add"), true],
  [BBNAMA_KLIK, ...di("bb-0", "bb-nama"), true],
  [SUB_KLIK, ...di("bb-0", "bb-sub-isi"), true],
  [BBEMAIL_KLIK, ...di("bb-0", "bb-email"), true],
  [TELP_KLIK, ...di("bb-0", "bb-telp"), true],
  [ALAMAT_KLIK, ...di("bb-0", "bb-alamat"), true],
  [KEC_KLIK, ...di("bb-0", "bb-kec"), true],
  [BUAT_KLIK, ...di("bb-6", "bb-buat"), true],
  [t("home", "Lengkapi") + 0.3, ...di("home", "lp-hitung")],
  [t("email") + 0.3, ...di("home", "lp-1")],
  [BILLING_KLIK, ...di("home-email", "m-billing"), true],
  [UPGRADE_KLIK, ...di("billing", "bl-upgrade"), true],
  [t("free") + 0.3, ...di("upgrade", "up-harga-free")],
  [t("lite") + 0.3, ...di("upgrade", "up-harga-lite")],
  [t("basic") + 0.3, ...di("upgrade", "up-harga-basic")],
  [t("basic", "Kalau") + 0.3, ...di("upgrade", "up-fee-basic")],
  [TUTUPUP_KLIK, ...di("upgrade", "up-x"), true],
  [SETTINGS_KLIK, ...di("billing", "m-settings"), true],
  [PROFIL_KLIK, ...di("set-bisnis", "sub-profil"), true],
  [EDIT_KLIK, ...di("profil", "pf-edit"), true],
  [EATELP_KLIK, ...di("ea", "ea-telp"), true],
  [SAVE_KLIK, ...di("ea-isi", "ea-save"), true],
  [VERIF_KLIK, ...di("kf", "kf-verif"), true],
  [t("wa3", "kode") + 0.2, ...di("wa-draf", "wa-kolom")],
  [KIRIM_KLIK, ...di("wa-draf", "wa-kirim"), true],
  [CEK_KLIK, ...di("kf-cek", "kf-cek"), true],
  [t("mfa", "Security") + 0.2, ...di("profil-sec", "pf-mfa")],
  [SETUP_KLIK, ...di("profil-sec", "pf-setup"), true],
  [KODE_KLIK, ...di("mfa", "mfa-kode"), true],
  [VERIFY_KLIK, ...di("mfa-isi", "mfa-verif"), true],
  [t("tutup") + 0.8, 1000, 520],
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
const Catatan = ({ dari, children }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return <div style={{ font: `700 26px/1.35 ${HURUF}`, color: WARNA.abu, marginTop: 14, opacity: o }}>{children}</div>;
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "siap") + 0.9);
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
const KARTU = { kenapa: [t("kenapa") - 0.1, t("siapkan") - 0.3], siapkan: [t("siapkan") - 0.05, t("daftar") - 0.2], saran: [t("saran") - 0.1, t("saran", null, true)] };
const PIL = [
  [Link, "tokomu.myscalev.com/rani-dimas", t("subdomain", "diikuti") - 0.1, t("kontak") - 0.2],
  [FileText, "Free: maksimal 12 halaman aktif", t("free", "Batasnya") - 0.1, t("lite") - 0.2],
  [TriangleAlert, "Kirim apa adanya, jangan ubah isinya", t("wa3", "Kirim") + 0.4, t("wa4") - 0.2],
  [Smartphone, "Misalnya Google Authenticator di HP", t("mfa2", "misalnya") - 0.1, KODE_KLIK - 0.2],
  [ArrowRight, "Berikutnya: Unduh, ekstrak, dan pasang lewat Load unpacked", t("tutup", "Lanjut") - 0.1, t("tutup", null, true) + 1],
];
const Sisipan = () => (
  <>
    <Kartu dari={KARTU.kenapa[0]} sampai={KARTU.kenapa[1]}>
      <KepalaKartu>Undanganmu tayang di Scalev</KepalaKartu>
      <Butir dari={t("kenapa", "hosting")} teks="NikahKit tidak punya hosting sendiri" Ikon={CircleMinus} warna={WARNA.oranyeTua} />
      <Butir dari={t("kenapa", "Setiap")} teks="1 undangan = 1 halaman di bisnismu" Ikon={FileText} />
      <Butir dari={t("kenapa", "jadi")} teks="Buat akun Scalev dulu, baru hubungkan" />
      <Catatan dari={t("kenapa", "sebelum")}>Contoh halaman: tokomu.myscalev.com/rani-dimas</Catatan>
    </Kartu>
    <Kartu dari={KARTU.siapkan[0]} sampai={KARTU.siapkan[1]}>
      <KepalaKartu>Siapkan dulu</KepalaKartu>
      <Butir dari={t("siapkan", "email")} teks="Email aktif" Ikon={Mail} />
      <Butir dari={t("siapkan", "nomor")} teks="Nomor WhatsApp milikmu sendiri" Ikon={MessageCircle} />
      <Butir dari={t("siapkan", "Chrome")} teks="Chrome di komputer" Ikon={Laptop} />
    </Kartu>
    <Kartu dari={KARTU.saran[0]} sampai={KARTU.saran[1]}>
      <KepalaKartu>Mulai dari mana?</KepalaKartu>
      <Butir dari={t("saran", "Mulailah")} teks="Mulai dengan Free" />
      <Butir dari={t("saran", "Naik")} teks="Naik ke Lite saat klien mulai banyak" Ikon={TrendingUp} />
      <Catatan dari={t("saran", "karena")}>Undangan lama tetap aktif dan butuh tempat.</Catatan>
    </Kartu>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Daftar", "Bisnis", "Paket", "WhatsApp", "MFA"];
export const JUDUL = [
  [0, 0, "Daftar akun dan bisnis Scalev"],
  [t("kenapa"), 0, "Kenapa perlu Scalev?"],
  [t("siapkan"), 0, "Siapkan dulu"],
  [t("daftar"), 1, "Daftar akun"],
  [t("isi"), 1, "Isi data akun"],
  [t("bisnis"), 2, "Buat bisnis"],
  [t("subdomain"), 2, "Pilih subdomain"],
  [t("kontak"), 2, "Kontak bisnis"],
  [t("home"), 2, "Lengkapi persiapan tokomu"],
  [t("paket"), 3, "Pilih paket Scalev"],
  [t("saran"), 3, "Mulai dari mana?"],
  [t("wa"), 4, "Verifikasi WhatsApp"],
  [t("wa3"), 4, "Kirim kode OTP"],
  [t("wa4"), 4, "Cek Verifikasi"],
  [t("mfa"), 5, "Amankan akun dengan MFA"],
  [t("mfa2"), 5, "Setup Authenticator"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, kirim: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [BUAT_KLIK + 0.35, "notifikasi"], [KIRIM_KLIK + 0.1, "kirim"], [CEK_KLIK + 0.35, "notifikasi"],
  ...Object.values(KARTU).map(([s]) => [s, "muncul"]), ...PIL.map(([, , s]) => [s, "muncul"]),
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

export const NkAkunScalev = () => {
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
        <Judul daftar={JUDUL} langkah={LANGKAH} wa={f >= fr(WA_DARI) && f < fr(WA_SAMPAI)} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
