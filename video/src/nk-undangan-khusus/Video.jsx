// Video panduan "NikahKit: Undangan khusus", lanskap 1920x1080 (NkUndanganKhusus; dirender 4K dengan --scale=2). Gaya seri
// member 30 Nov: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah dan judul
// di atas, teks narasi di bawah. Panel NikahKit asli (Bagikan > Undangan khusus, Konten > RSVP & Ucapan), halaman tamu yang
// ditulis panel itu (gerbang pribadi, undangan dengan nama tamu, Kode masuk, perangkat penuh), dan Dashboard pasangan asli
// (Kirim, Tamu, Pengaturan) = tangkapan layar (rekam-layar.mjs, layar.json); bingkai editor Scalev dan menu pilihan macOS =
// replika dengan data contoh. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-undangan-khusus` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/Bingkai/Layar/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-produk-harga/Video.jsx;
// pindahkan ke ui/ saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, EyeOff, KeyRound, Link, Lock, MapPin, QrCode, Users, Wallet } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-undangan-khusus";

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

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 460, x1: 1460, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const BAGIKAN_KLIK = t("bagikan", "Bagikan") + 0.1, GULIR = t("bagikan", "Gulir") + 0.3, SAKELAR_KLIK = t("nyalakan", "sakelar");
const KEAMANAN_KLIK = t("mode", "Keamanan") + 0.1, DEVICE_KLIK = t("mode2", "berarti") - 0.1, MENU_PIN = t("mode3") + 0.05, PIN_KLIK = t("mode3", "berarti") - 0.1;
const PERANGKAT_KLIK = t("perangkat", "dari") + 0.1, DUA_KLIK = t("perangkat", "Misalnya", true) + 0.05;
const KONTEN_KLIK = t("qr", "Konten"), RSVP_KLIK = t("qr", "RSVP") - 0.1, QR_KLIK = t("qr", "Tampilkan") + 0.2;
const SIMPAN_KLIK = t("simpan", "Simpan") + 0.05;
const BAGIKAN2_KLIK = t("kirim", "buat") + 0.1, KIRIM_KLIK = t("kirim", "Kirim") + 0.1, MASUK_KLIK = t("kirim", "dashboard", true) + 0.1;
const TAMBAH_KLIK = t("kirim2", "tambahkan") + 0.1, DAFTAR_KLIK = t("kirim2", "Setiap") - 0.1;
const MENU_KLIK = t("kunci", "lewat") + 0.05, BUKA_KUNCI_KLIK = t("kunci", "Buka") + 0.25;
const AKUN_KLIK = t("semua", "menu"), PENGATURAN_KLIK = t("semua", "Pengaturan") + 0.1, SEMUA_KLIK = t("semua", "Buka") + 0.2;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "editor", "studio"],
  [t("kenapa", "Orang") - 0.1, "pribadi", "pribadi", "tab"],
  [t("syarat") - 0.1, "editor", "studio", "tab"],
  [BAGIKAN_KLIK + 0.3, "bagikan", "studio", "pudar"],
  [GULIR, "khusus-mati", "studio", "pudar"],
  [SAKELAR_KLIK + 0.2, "khusus-nyala", "studio", "pudar"],
  [KEAMANAN_KLIK + 0.15, "menu-link", "studio"],
  [t("mode2") - 0.05, "menu-device", "studio"],
  [DEVICE_KLIK + 0.15, "mode-device", "studio", "pudar"],
  [MENU_PIN + 0.15, "menu-pin", "studio"],
  [PIN_KLIK + 0.15, "mode-pin", "studio", "pudar"],
  [PERANGKAT_KLIK + 0.15, "menu-perangkat", "studio"],
  [DUA_KLIK + 0.15, "perangkat-2", "studio", "pudar"],
  [KONTEN_KLIK + 0.2, "konten", "studio", "pudar"],
  [RSVP_KLIK + 0.2, "rsvp", "studio", "pudar"],
  [t("qr", "lalu"), "qr-mati", "studio", "pudar"],
  [QR_KLIK + 0.15, "qr-nyala", "studio"],
  [t("qr2") - 0.1, "kode-masuk", "kode-masuk", "tab"],
  [t("simpan") - 0.2, "qr-nyala", "studio", "tab"],
  [SIMPAN_KLIK + 0.15, "simpan-proses", "studio"],
  [SIMPAN_KLIK + 1.2, "simpan-selesai", "studio"],
  [BAGIKAN2_KLIK + 0.3, "bagikan", "studio", "pudar"],
  [t("kirim", "Untuk") - 0.2, "pengantin", "studio", "pudar"],
  [KIRIM_KLIK + 0.4, "gerbang", "kirim", "tab"],
  [t("kirim", "PIN") - 0.1, "gerbang-pin", "kirim"],
  [MASUK_KLIK + 0.4, "kirim-kosong", "kirim", "pudar"],
  [TAMBAH_KLIK + 0.3, "tambah-isi", "kirim", "pudar"],
  [DAFTAR_KLIK + 0.4, "kirim-tautan", "kirim", "pudar"],
  [t("token") - 0.1, "token-atas", "studio-kelola", "tab"],
  [t("token", "tidak") - 0.1, "token-catatan", "studio-kelola", "pudar"],
  [t("uji", "Buka") + 0.1, "pribadi", "pribadi", "tab"],
  [t("tamu") - 0.1, "tamu", "tamu", "tab"],
  [t("kunci") - 0.1, "terkunci", "terkunci", "tab"],
  [t("kunci", "pengantin") - 0.1, "tamu-budi", "tamu2", "tab"],
  [MENU_KLIK + 0.15, "tamu-menu", "tamu2"],
  [BUKA_KUNCI_KLIK + 0.3, "tamu-dibuka", "tamu2"],
  [AKUN_KLIK + 0.15, "akun-menu", "tamu2"],
  [PENGATURAN_KLIK + 0.3, "pengaturan", "akun", "pudar"],
  [SEMUA_KLIK + 0.3, "semua-aktif", "akun"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
    </div>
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
const SOROT = [
  [gabung(kotak("pribadi", "judul"), kotak("pribadi", "teks")), "Tanpa tautan pribadi", t("kenapa", "Undangan") - 0.1, t("syarat") - 0.3, { radius: 10, pad: 14 }],
  [kotak("editor", "bagikan"), "Bagikan", t("bagikan", "klik") - 0.1, BAGIKAN_KLIK + 0.3, { radius: 8, pad: 4 }],
  [gabung(kotak("khusus-mati", "khusus"), kotak("khusus-mati", "sakelar")), "Undangan khusus", t("bagikan", "Undangan") - 0.1, SAKELAR_KLIK + 0.3, { radius: 8, pad: 6 }],
  [kotak("khusus-nyala", "keamanan"), "Keamanan", t("nyalakan", "Keamanan") - 0.1, t("nyalakan", "pengingat") - 0.1, { radius: 6, pad: 4 }],
  [kotak("khusus-nyala", "token"), "Tautan di atas tanpa token", t("nyalakan", "pengingat"), t("mode") - 0.1, { radius: 6, pad: 4 }],
  [kotak("menu-link", "sorot"), "Tautan pribadi", t("mode", "Tautan") - 0.1, t("mode2") - 0.15, { radius: 4, pad: 4, sisi: "bawah" }],
  [kotak("menu-device", "sorot"), "+ Kunci perangkat", t("mode2") - 0.05, DEVICE_KLIK + 0.1, { radius: 4, pad: 4, sisi: "bawah" }],
  [kotak("mode-device", "hintmode"), "Tautan yang diteruskan tidak terbuka", DEVICE_KLIK + 0.4, t("mode3") - 0.1, { radius: 4, pad: 4 }],
  [kotak("menu-pin", "sorot"), "+ PIN untuk HP baru", MENU_PIN + 0.15, PIN_KLIK + 0.1, { radius: 4, pad: 4, sisi: "bawah" }],
  [kotak("mode-pin", "hintmode"), "PIN tamu dari dashboard", PIN_KLIK + 0.4, t("perangkat") - 0.1, { radius: 4, pad: 4 }],
  [kotak("mode-pin", "perangkat"), "Perangkat per tamu", t("perangkat", "atur") - 0.1, PERANGKAT_KLIK, { radius: 6, pad: 4 }],
  [kotak("perangkat-2", "perangkat"), "2 perangkat pertama", DUA_KLIK + 0.4, t("qr") - 0.1, { radius: 6, pad: 4 }],
  [kotak("editor", "konten"), "Konten", t("qr", "Klik") - 0.1, KONTEN_KLIK + 0.3, { radius: 8, pad: 4 }],
  [kotak("konten", "rsvp"), "RSVP & Ucapan", t("qr", "buka") - 0.15, RSVP_KLIK + 0.3, { radius: 6, pad: 4 }],
  [gabung(kotak("qr-mati", "qr"), kotak("qr-mati", "qrhint")), "Tampilkan QR masuk", t("qr", "lalu") + 0.1, t("qr2") - 0.2, { radius: 6, pad: 6 }],
  [kotak("kode-masuk", "kartu"), "Kode masuk", t("qr2", "Kode") - 0.1, t("simpan") - 0.3, { radius: 12, pad: 6 }],
  [kotak("editor", "terbitkan"), "Simpan & Terbitkan", t("simpan") - 0.05, SIMPAN_KLIK + 0.3, { radius: 6 }],
  [gabung(kotak("pengantin", "pengantin"), kotak("pengantin", "masuk")), "Untuk pengantin", t("kirim", "Untuk"), KIRIM_KLIK - 0.15, { radius: 8, pad: 6 }],
  [kotak("pengantin", "kirim"), "Kirim undangan", KIRIM_KLIK - 0.1, KIRIM_KLIK + 0.3, { radius: 6 }],
  [kotak("gerbang", "pin"), "PIN dashboard", t("kirim", "masuk") - 0.1, MASUK_KLIK - 0.15, { radius: 8, pad: 4 }],
  [kotak("kirim-kosong", "tambah"), "Tambah tamu", t("kirim2", "Kirim") - 0.1, TAMBAH_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("tambah-isi", "kolom"), "Satu nama per baris", TAMBAH_KLIK + 0.5, DAFTAR_KLIK - 0.15, { radius: 6, pad: 4 }],
  [kotak("kirim-tautan", "link"), "Tautan pribadi Budi Santoso", t("kirim2", "tautan") - 0.1, t("token") - 0.2, { radius: 6, pad: 4 }],
  [gabung(kotak("token-atas", "nama"), kotak("token-atas", "url")), "Tanpa token", t("token", "kolom") - 0.1, t("token", "tidak") - 0.2, { radius: 6, pad: 6 }],
  [kotak("token-catatan", "token"), "Tautan di atas tanpa token", t("token", "tidak"), t("uji") - 0.2, { radius: 6, pad: 4 }],
  [kotak("pribadi", "judul"), "Undangan ini bersifat pribadi", t("uji", "Undangan") - 0.1, t("tamu") - 0.25, { radius: 8, pad: 10 }],
  [kotak("tamu", "tamu"), "Nama tamu di sampul", t("tamu", "namanya") - 0.2, t("kunci") - 0.25, { radius: 12, pad: 6 }],
  [kotak("terkunci", "judul"), "Sudah dibuka di perangkat lain", t("kunci", "Sudah") - 0.1, t("kunci", "pengantin") - 0.25, { radius: 8, pad: 10 }],
  [kotak("tamu-budi", "status"), "Perangkat penuh", t("kunci", "pengantin") + 0.3, MENU_KLIK - 0.15, { radius: 8, pad: 4 }],
  [kotak("tamu-budi", "perangkat"), "2 dari 2 perangkat terpakai", t("kunci", "pengantin") + 0.3, MENU_KLIK - 0.15, { radius: 8, pad: 4, sisi: "bawah" }],
  [kotak("tamu-menu", "buka"), "Buka kunci perangkat", MENU_KLIK + 0.3, BUKA_KUNCI_KLIK + 0.2, { radius: 8, pad: 4, sisi: "bawah" }],
  [kotak("tamu-dibuka", "perangkat"), "Kunci perangkat dibuka: 0/2", BUKA_KUNCI_KLIK + 0.5, t("semua") - 0.2, { radius: 8, pad: 4 }],
  [kotak("akun-menu", "pengaturan"), "Pengaturan undangan", t("semua", "pilih") - 0.1, PENGATURAN_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("pengaturan", "semua"), "Buka untuk semua", t("semua", "nyalakan") - 0.1, t("tutup") - 0.2, { radius: 10, pad: 4 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 820, 420],
  [BAGIKAN_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [SAKELAR_KLIK, ...tengah(kotak("khusus-mati", "sakelar")), true],
  [KEAMANAN_KLIK, ...tengah(kotak("khusus-nyala", "pilihkeamanan")), true],
  [t("mode", "Tautan") + 0.3, ...tengah(kotak("menu-link", "sorot"))],
  [DEVICE_KLIK, ...tengah(kotak("menu-device", "sorot")), true],
  [MENU_PIN, ...tengah(kotak("mode-device", "pilihkeamanan")), true],
  [PIN_KLIK, ...tengah(kotak("menu-pin", "sorot")), true],
  [PERANGKAT_KLIK, ...tengah(kotak("mode-pin", "pilihperangkat")), true],
  [DUA_KLIK, ...tengah(kotak("menu-perangkat", "sorot")), true],
  [KONTEN_KLIK, ...tengah(kotak("editor", "konten")), true],
  [RSVP_KLIK, ...tengah(kotak("konten", "rsvp")), true],
  [QR_KLIK, ...tengah(kotak("qr-mati", "qrsakelar")), true],
  [SIMPAN_KLIK, ...tengah(kotak("editor", "terbitkan")), true],
  [BAGIKAN2_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [KIRIM_KLIK, ...tengah(kotak("pengantin", "kirim")), true],
  [MASUK_KLIK, ...tengah(kotak("gerbang", "masuk")), true],
  [TAMBAH_KLIK, ...tengah(kotak("kirim-kosong", "tambah")), true],
  [DAFTAR_KLIK, ...tengah(kotak("tambah-isi", "simpan")), true],
  [t("kirim2", "tautan") + 0.4, ...tengah(kotak("kirim-tautan", "link"))],
  [t("token", "kolom") + 0.3, ...tengah(kotak("token-atas", "url"))],
  [t("token", "tidak") + 0.4, ...tengah(kotak("token-catatan", "token"))],
  [MENU_KLIK, ...tengah(kotak("tamu-budi", "menu")), true],
  [BUKA_KUNCI_KLIK, ...tengah(kotak("tamu-menu", "buka")), true],
  [AKUN_KLIK, ...tengah(kotak("tamu-dibuka", "akun")), true],
  [PENGATURAN_KLIK, ...tengah(kotak("akun-menu", "pengaturan")), true],
  [SEMUA_KLIK, ...tengah(kotak("pengaturan", "semua")), true],
];
const KLIK = KURSOR.filter((k) => k[3]);
const PANAH = 1.35; // px kanvas per satuan gambar penunjuk (16 x 24)
// Penunjuk disembunyikan selama layar tamu (bukan tangan member): [dari, sampai].
const SEMBUNYI = [[t("kenapa", "Orang") - 0.1, t("syarat") - 0.1], [t("qr2") - 0.1, t("simpan") - 0.2], [t("uji", "Buka") + 0.1, t("kunci", "pengantin") - 0.1]];
function Kursor() {
  const f = useCurrentFrame(), u = 1 / S;
  if (SEMBUNYI.some(([a, b]) => f >= fr(a) && f < fr(b))) return null;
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
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "diundang", true) + 0.6);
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
const KARTU = { kenapa: [t("kenapa") - 0.05, t("kenapa", "Orang") - 0.25], syarat: [t("syarat") + 0.2, t("bagikan") - 0.25] };
const PIL = [
  [Lock, "Isinya terbuka hanya untuk tamu dengan tautan pribadi", t("buka", "supaya") - 0.1, t("buka", null, true) + 0.2],
  [KeyRound, "PIN tamu: Dashboard, menu Pelacakan", t("mode3", "PIN", false, 2) - 0.1, t("mode3", null, true) + 0.2],
  [QrCode, "Hanya untuk tamu dengan tautan pribadi", t("qr2", "lewat") - 0.1, t("qr2", null, true) + 0.2],
  [Link, "Satu tautan per tamu, kodenya beda-beda", t("kirim2", "Setiap") - 0.1, t("kirim2", null, true) + 0.2],
  [EyeOff, "Jendela penyamaran: Ctrl+Shift+N (Mac: Cmd+Shift+N)", t("uji", "jendela") - 0.1, t("uji", "Kamu") + 0.5],
];
const Sisipan = () => (
  <>
    <Kartu dari={KARTU.kenapa[0]} sampai={KARTU.kenapa[1]}>
      <KepalaKartu>Yang tidak dilihat orang luar</KepalaKartu>
      <Butir dari={t("kenapa", "nama")} teks="Nama keluarga" Ikon={Users} warna={WARNA.oranyeTua} />
      <Butir dari={t("kenapa", "alamat")} teks="Alamat" Ikon={MapPin} warna={WARNA.oranyeTua} />
      <Butir dari={t("kenapa", "rekeningnya")} teks="Rekening" Ikon={Wallet} warna={WARNA.oranyeTua} />
    </Kartu>
    <Kartu dari={KARTU.syarat[0]} sampai={KARTU.syarat[1]}>
      <KepalaKartu>Sebelum mulai</KepalaKartu>
      <Butir dari={t("syarat", "paket")} teks="Paket Tahunan atau Sekali Bayar" />
      <Butir dari={t("syarat", "undangan")} teks="Undangan sudah disimpan" />
      <Butir dari={t("syarat", "Dashboard")} teks="Dashboard pasangan sudah dipasang" />
      <Butir dari={t("syarat", "PIN")} teks="PIN dashboard sudah dibuat" />
    </Kartu>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Produk & harga ----
export const LANGKAH = ["Nyalakan", "Keamanan", "QR masuk", "Terbitkan", "Tautan tamu", "Uji", "Dashboard"];
export const JUDUL = [
  [0, 0, "Undangan khusus"],
  [t("kenapa"), 0, "Untuk siapa?"],
  [t("syarat"), 0, "Syaratnya"],
  [t("bagikan"), 1, "Buka Bagikan"],
  [t("nyalakan"), 1, "Nyalakan Undangan khusus"],
  [t("mode"), 2, "Tautan pribadi"],
  [t("mode2"), 2, "+ Kunci perangkat"],
  [t("mode3"), 2, "+ PIN untuk HP baru"],
  [t("perangkat"), 2, "Perangkat per tamu"],
  [t("qr"), 3, "QR masuk untuk check-in"],
  [t("qr2"), 3, "Yang dilihat tamu"],
  [t("simpan"), 4, "Simpan & Terbitkan"],
  [t("kirim"), 5, "Buka Kirim undangan"],
  [t("kirim2"), 5, "Tautan tiap tamu"],
  [t("token"), 5, "Tautan Bagikan tanpa token"],
  [t("uji"), 6, "Uji tanpa tautan"],
  [t("tamu"), 6, "Uji dengan tautan tamu"],
  [t("kunci"), 7, "Buka kunci perangkat"],
  [t("semua"), 7, "Buka untuk semua"],
  [t("tutup"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [BUKA_KUNCI_KLIK + 0.3, "notifikasi"], [SEMUA_KLIK + 0.3, "notifikasi"],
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

export const NkUndanganKhusus = () => {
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
