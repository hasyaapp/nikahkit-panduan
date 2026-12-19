// Video panduan "Kreator Nikahin: Minta kursi", lanskap 1920x1080 (KreatorMintaKursi; dirender 4K dengan --scale=2). Revisi
// founder 30 Nov: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah dan judul
// di atas, teks narasi di bawah, narasi awam yang menjelaskan alasan tiap langkah. Papan Kursi Kreator = tangkapan layar asli
// (rekam-layar.mjs, layar.json); Google, Gmail, dan Scalev = replika HTML dengan data contoh (replika.mjs). Waktu dijangkarkan
// ke kata narasi (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs kreator-minta-kursi` lalu render ulang;
// kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kirim-undangan/Video.jsx; pindahkan ke ui/ saat
// seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Globe, Timer } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-minta-kursi";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan, kemunculan pertama) mulai diucapkan di kalimat `id`; `akhir` = saat kata itu selesai.
// Tanpa kata: awal (atau akhir) kalimat.
function t(id, kata, akhir) {
  const k = K[id];
  if (!k) throw new Error(`kalimat "${id}" tidak ada di waktu.json`);
  if (!kata) return akhir ? k.selesai : k.mulai;
  const w = k.kata.find(([x]) => norm(x).startsWith(norm(kata)));
  if (!w) throw new Error(`kata "${kata}" tidak ada di kalimat "${id}"`);
  return akhir ? w[2] : w[1];
}
const fr = (s) => Math.round(s * FPS);
// Kotak elemen dari layar.json, px CSS jendela Chrome (y 0 = atas bilah tab); `gulir` = halaman digulir sejauh itu.
function kotak(nama, kunci, gulir = 0) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return [b[0], b[1] - gulir, b[2], b[3]];
}
const gabung = (...bs) => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const MINTA_KLIK = t("minta", "Google") + 0.1, AKUN_KLIK = t("akun", "didaftarkan");
const WA_KLIK = t("wa", "WhatsApp", true), KIRIM_KLIK = t("wa", "kirim", true);
const GMAIL_KLIK = t("gmail", "Gmail") + 0.1, EMAIL_KLIK = t("gmail", "Scalev"), TERIMA_KLIK = t("gmail", "Undangan", true) - 0.1;
const LOGIN_KLIK = t("scalev", "sama"), BIZ_KLIK = t("scalev", "atas"), NIKAHIN_KLIK = t("scalev", "Nikahin"), GABUNG_KLIK = t("scalev", null, true) - 0.1;
const LANDING_KLIK = t("landing", "Pages"), KELUAR_KLIK = t("keluar", "bisnis"), OKE_KLIK = t("keluar", "Oke") + 0.15, MINTA_LAGI = t("lagi", "lagi");
const DIUNDANG = t("undangan", "Papan") - 0.3;
// Gulir papan: tabel pemegang kursi 40 px di bawah bilah Chrome (dan angka kursi tetap terlihat di atasnya).
const G_PAPAN = kotak("papan", "stats")[1] - BILAH - 30, G_MILIKMU = kotak("milikmu", "pemegang")[1] - BILAH - 40;
// Omnibox: dari ikon cari sampai sesudah alamat.
const URL_K = kotak("bilah-kursi", "url"), OMNI = [URL_K[0] - 34, URL_K[1] + URL_K[3] / 2 - 17, URL_K[2] + 52, 34];
// Kotak konfirmasi Chrome (confirm() halaman; teks Chrome bahasa Indonesia: "<situs> menyatakan", Batal, Oke).
const CF = { x: (JW - 450) / 2, y: BILAH + 8, w: 450, h: 212 };
const OKE = [CF.x + CF.w - 24 - 76, CF.y + CF.h - 56, 76, 36], BATAL = [OKE[0] - 84, OKE[1], 76, 36];
const PESAN_KELUAR = "Keluar dari bisnis Nikahin? Undangan Scalev dibatalkan atau kamu dikeluarkan dari tim, dan kursimu kosong untuk antrean berikutnya. Undangan pernikahan yang sudah kamu buat tetap tayang.";

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk, gulir (px)] ----
const N_DIUNDANG = Object.keys(layar.layar).filter((k) => k.startsWith("diundang-")).length;
const LAYAR = [
  [0, "papan", "kursi"],
  [t("terbatas") - 0.2, "papan", "kursi", "gulir", G_PAPAN],
  [t("papan") - 0.3, "papan", "kursi", "gulir", 0],
  [MINTA_KLIK + 0.3, "google", "google", "pudar"],
  [AKUN_KLIK + 0.3, "antre", "kursi", "pudar"],
  // Kabari tim Nikahin di WhatsApp: tab WhatsApp dengan pesan permintaan di kolom tulis, lalu terkirim.
  [WA_KLIK + 0.3, "wa-tulis", "whatsapp", "tab"],
  [KIRIM_KLIK + 0.2, "wa-terkirim", "whatsapp"],
  // Kembali ke papan, Undangan terkirim; hitung mundur satu gambar per detik (4:52, 4:51, ...), gambar terakhir bertahan.
  ...Array.from({ length: N_DIUNDANG }, (_, i) => [DIUNDANG + i, "diundang-" + (i + 1), "kursi-wa", i ? null : "tab"]),
  [GMAIL_KLIK + 0.25, "gmail-daftar", "gmail", "tab"],
  [EMAIL_KLIK + 0.3, "gmail-email", "gmail", "pudar"],
  [TERIMA_KLIK + 0.3, "scalev-login", "scalev-login", "tab"],
  [LOGIN_KLIK + 0.3, "scalev-home", "scalev-home", "pudar"],
  [BIZ_KLIK + 0.12, "scalev-pilih", "scalev-home"],
  [NIKAHIN_KLIK + 0.2, "scalev-tawaran", "scalev-home", "pudar"],
  [t("milikmu") - 0.3, "milikmu", "kursi-2", "tab"],
  [LANDING_KLIK + 0.3, "scalev-lp", "scalev-lp", "tab"],
  [t("lainnya") - 0.35, "milikmu", "kursi-3", "tab"],
  [t("diam") - 0.2, "milikmu", "kursi-3", "gulir", G_MILIKMU],
  [t("keluar") - 0.3, "milikmu", "kursi-3", "gulir", 0],
  [OKE_KLIK + 0.2, "lepas", "kursi-3", "pudar"],
];
const LAMA = { pudar: 8, tab: 6, gulir: 24 };
const Jendela = ({ gambar, bilah, gulir = 0 }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: -gulir, width: JW, height: layar.layar[gambar].tinggi ?? VIEW }} />
    </div>
    <Img src={staticFile(`${ASET}/layar/bilah-${bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
function Layar() {
  const f = useCurrentFrame();
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f));
  const [s, gambar, bilah, efek, gulir = 0] = LAYAR[i];
  const p = LAMA[efek] ? antara(f, fr(s), fr(s) + LAMA[efek], 0, 1, halus) : 1;
  // Gulir: halaman yang sama bergerak; selain itu jendela baru memudar di atas yang lama.
  if (efek === "gulir") { const g0 = LAYAR[i - 1][4] ?? 0; return <Jendela gambar={gambar} bilah={bilah} gulir={g0 + (gulir - g0) * p} />; }
  const lama = i > 0 && p < 1 ? LAYAR[i - 1] : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} bilah={lama[2]} gulir={lama[4]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={gambar} bilah={bilah} gulir={gulir} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] ----
const SOROT = [
  [kotak("papan", "intro"), "Tanpa bisnis Scalev sendiri", t("apa", "Selama") - 0.1, t("terbatas") - 0.25, { radius: 8 }],
  [kotak("papan", "stats", G_PAPAN), "4 kursi", t("terbatas") + 0.6, t("terbatas", "jadi") - 0.1, { radius: 18 }],
  [kotak("papan", "tabel", G_PAPAN), "Dipakai bergantian", t("terbatas", "jadi"), t("papan") - 0.35, { radius: 10 }],
  [OMNI, "nikahin.id/kreator-nikahin", t("papan", "buka") - 0.1, t("minta") - 0.25, { radius: 22, pad: 5 }],
  [kotak("papan", "minta"), "Minta kursi dengan Google", t("minta") - 0.05, MINTA_KLIK + 0.2, { radius: 20 }],
  [kotak("google", "akun"), "Akun yang didaftarkan tim Nikahin", t("akun") - 0.1, AKUN_KLIK + 0.2, { radius: 10 }],
  [kotak("antre", "nomor"), "Nomor antrean", t("antre", "Nomor") - 0.05, t("antre", "Kalau") - 0.15, { radius: 8 }],
  [kotak("antre", "terpakai"), "Kursi penuh", t("antre", "Kalau"), t("antre", "menulis") - 0.1, { radius: 18 }],
  [kotak("antre", "teks"), "Menunggu kursi kosong", t("antre", "menulis"), t("wa") - 0.2, { radius: 8 }],
  [kotak("antre", "wa"), "Kabari tim Nikahin di WhatsApp", t("wa", "klik") - 0.05, WA_KLIK + 0.2, { radius: 20 }],
  [kotak("wa-tulis", "pesan"), "Nama, email, dan nomor antreanmu", t("wa", "pesan") - 0.05, t("wa", "Tinggal") - 0.1, { radius: 12 }],
  [kotak("wa-tulis", "kirim"), "Kirim", t("wa", "Tinggal"), KIRIM_KLIK + 0.2, { radius: 21 }],
  [kotak("wa-terkirim", "terkirim"), "Terkirim ke tim Nikahin", KIRIM_KLIK + 0.45, DIUNDANG - 0.1, { radius: 8 }],
  [kotak("diundang-1", "terkirim"), "Undangan terkirim", t("undangan", "Papan") - 0.1, t("sisa") - 0.1, { radius: 8 }],
  [kotak("diundang-1", "sisa"), "Sisa waktu 5 menit", t("sisa") - 0.05, t("gmail") - 0.15, { radius: 8 }],
  [kotak("diundang-1", "gmail"), "Buka Gmail", t("gmail") - 0.05, GMAIL_KLIK + 0.2, { radius: 20 }],
  [kotak("gmail-daftar", "email"), "Email dari Scalev", t("gmail", "Buka", true) + 0.2, EMAIL_KLIK + 0.2, { radius: 4 }],
  [kotak("gmail-email", "terima"), "Terima Undangan", t("gmail", "lalu"), TERIMA_KLIK + 0.2, { radius: 8 }],
  [kotak("scalev-login", "google"), "Login dengan Google", t("scalev", "Masuk") - 0.1, LOGIN_KLIK + 0.2, { radius: 6 }],
  [kotak("scalev-home", "biz"), "Kotak bisnis", t("scalev", "klik") - 0.1, BIZ_KLIK + 0.2, { radius: 10 }],
  [kotak("scalev-pilih", "nikahin"), "Nikahin", t("scalev", "pilih") - 0.1, NIKAHIN_KLIK + 0.2, { radius: 8 }],
  [kotak("scalev-tawaran", "gabung"), "Bergabung ke Bisnis", t("scalev", "lalu", true), GABUNG_KLIK + 0.2, { radius: 6 }],
  [kotak("milikmu", "milikmu"), "Kursi milikmu", t("milikmu", "Sekarang"), t("landing") - 0.2, { radius: 8 }],
  [kotak("milikmu", "landing"), "Buka Landing Pages", t("landing") - 0.05, LANDING_KLIK + 0.2, { radius: 20 }],
  [kotak("scalev-lp", "buat"), "Mulai buat undangan di sini", t("landing", "mulai") + 0.2, t("lainnya") - 0.45, { radius: 8 }],
  [kotak("milikmu", "kelola"), "Kelola undangan", t("lainnya", "Kelola") - 0.1, t("lainnya", "Pasang") - 0.1, { radius: 10 }],
  [kotak("milikmu", "pasang"), "Pasang NikahKit", t("lainnya", "Pasang") - 0.05, t("diam") - 0.25, { radius: 10 }],
  [kotak("milikmu", "baris", G_MILIKMU), "Kursimu: diam 30 menit + ada antrean = pindah", t("diam", "Kalau") - 0.1, t("kapan") - 0.25, { radius: 6 }],
  [kotak("milikmu", "keluar"), "Keluar dari bisnis", t("keluar", "klik") - 0.1, KELUAR_KLIK + 0.2, { radius: 10 }],
  [OKE, "Oke", t("keluar", "lalu"), OKE_KLIK + 0.2, { radius: 20 }],
  [kotak("lepas", "belum"), "Belum memegang kursi", t("lagi") - 0.05, t("lagi", "Klik") - 0.1, { radius: 8 }],
  [kotak("lepas", "minta"), "Minta kursi lagi", t("lagi", "Klik"), t("lanjut") - 0.2, { radius: 20 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 1040, 640],
  [MINTA_KLIK, ...tengah(kotak("papan", "minta")), true],
  [AKUN_KLIK, ...tengah(kotak("google", "akun")), true],
  [WA_KLIK, ...tengah(kotak("antre", "wa")), true],
  [KIRIM_KLIK, ...tengah(kotak("wa-tulis", "kirim")), true],
  [GMAIL_KLIK, ...tengah(kotak("diundang-1", "gmail")), true],
  [EMAIL_KLIK, ...tengah(kotak("gmail-daftar", "email")), true],
  [TERIMA_KLIK, ...tengah(kotak("gmail-email", "terima")), true],
  [LOGIN_KLIK, ...tengah(kotak("scalev-login", "google")), true],
  [BIZ_KLIK, ...tengah(kotak("scalev-home", "biz")), true],
  [NIKAHIN_KLIK, ...tengah(kotak("scalev-pilih", "nikahin")), true],
  [GABUNG_KLIK, ...tengah(kotak("scalev-tawaran", "gabung")), true],
  [LANDING_KLIK, ...tengah(kotak("milikmu", "landing")), true],
  [t("lainnya", "Kelola"), ...tengah(kotak("milikmu", "kelola"))],
  [t("lainnya", "Pasang"), ...tengah(kotak("milikmu", "pasang"))],
  [t("diam") + 0.5, 1080, 600],
  [KELUAR_KLIK, ...tengah(kotak("milikmu", "keluar")), true],
  [OKE_KLIK, ...tengah(OKE), true],
  [MINTA_LAGI, ...tengah(kotak("lepas", "minta"))],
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
const Tombol = ({ box, teks, utama }) => (
  <div style={{ position: "absolute", left: box[0] - CF.x, top: box[1] - CF.y, width: box[2], height: box[3], borderRadius: box[3] / 2, display: "grid", placeItems: "center",
    background: utama ? "#0b57d0" : "#fff", boxShadow: utama ? "none" : "inset 0 0 0 1px #c4c7c5", color: utama ? "#fff" : "#0b57d0", font: `500 14px ${IOS}` }}>{teks}</div>
);
function Konfirmasi() {
  const f = useCurrentFrame(), a = fr(KELUAR_KLIK + 0.12), b = fr(OKE_KLIK + 0.1);
  if (f < a || f > b + 4) return null;
  const o = antara(f, a, a + 7, 0, 1, lepas) * (1 - antara(f, b, b + 4, 0, 1));
  return (
    <div style={{ position: "absolute", left: CF.x, top: CF.y, width: CF.w, height: CF.h, borderRadius: 12, background: "#fff", opacity: o, transform: `scale(${0.96 + 0.04 * o})`,
      transformOrigin: "50% 0", boxShadow: "0 2px 6px rgba(0,0,0,.15), 0 12px 32px rgba(0,0,0,.2)", color: "#1f1f1f" }}>
      <div style={{ position: "absolute", left: 24, top: 22, font: `500 15px/20px ${IOS}` }}>nikahin.id menyatakan</div>
      <div style={{ position: "absolute", left: 24, right: 24, top: 54, font: `400 14px/20px ${IOS}` }}>{PESAN_KELUAR}</div>
      <Tombol box={BATAL} teks="Batal" />
      <Tombol box={OKE} teks="Oke" utama />
    </div>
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 220, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <CircleCheck size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("lanjut") - 0.05), b = fr(t("lanjut", null, true) + 0.4);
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
const KAPAN = [t("kapan", "Setelah") - 0.1, t("keluar") - 0.35];
const Sisipan = () => (
  <>
    <Pil Ikon={Timer} teks="Undangan tidak diterima 5 menit? Pindah ke antrean" dari={t("sisa", "Kalau") - 0.1} sampai={t("gmail") - 0.2} y={PIL_Y} />
    <Kartu dari={KAPAN[0]} sampai={KAPAN[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Lepas kursi kalau semua ini sudah:</div>
      <Butir dari={t("kapan", "dibuat")} teks="Undangan sudah dibuat" />
      <Butir dari={t("kapan", "disimpan")} teks="Sudah disimpan" />
      <Butir dari={t("kapan", "diterbitkan")} teks="Sudah diterbitkan" />
      <Butir dari={t("kapan", "linknya")} teks="Link sudah dikirim ke klien" />
    </Kartu>
    <Pil Ikon={Globe} teks="Undangan tetap tayang dan bisa dikelola" dari={t("aman") - 0.1} sampai={t("lagi") - 0.25} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Minta", "Antre", "Terima", "Pakai", "Lepas"];
export const JUDUL = [
  [0, 0, "Kursi Kreator"],
  [t("apa"), 0, "Apa itu kursi Kreator?"],
  [t("papan"), 1, "Buka papan Kursi Kreator"],
  [t("minta"), 1, "Minta kursi"],
  [t("antre"), 2, "Masuk antrean"],
  [t("wa"), 2, "Kabari tim Nikahin"],
  [DIUNDANG, 3, "Undangan terkirim"],
  [t("gmail"), 3, "Terima di Gmail"],
  [t("scalev"), 3, "Bergabung ke bisnis Nikahin"],
  [t("milikmu"), 4, "Kursi milikmu"],
  [t("landing"), 4, "Buat undangan"],
  [t("diam"), 4, "Jangan biarkan kursi diam"],
  [t("kapan"), 5, "Kapan melepas kursi?"],
  [t("keluar"), 5, "Keluar dari bisnis"],
  [t("lagi"), 5, "Kursi dilepas"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab" || e === "gulir").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [DIUNDANG, "notifikasi"], [KELUAR_KLIK + 0.12, "menu"], [t("sisa", "Kalau") - 0.1, "muncul"], [KAPAN[0], "muncul"], [t("aman") - 0.1, "muncul"],
  [t("lanjut") - 0.05, "selesai"],
];
const Bunyi = () => BUNYI.map(([s, jenis], i) => (
  <Sequence key={i} from={Math.max(0, fr(s))} durationInFrames={fr(2)} layout="none">
    <Audio src={staticFile("sounds/" + SFX[jenis])} volume={VOLUME[jenis]} />
  </Sequence>
));

// ---- Komposisi ----
const POTONGAN = potong(waktu.kalimat);
export const DURASI = Math.ceil((waktu.durasi + 1.2) * FPS);

export const KreatorMintaKursi = () => {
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
              <Konfirmasi />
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
