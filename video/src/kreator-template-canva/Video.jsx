// Video panduan "Kreator Nikahin: Ajukan template dari Canva", lanskap 1920x1080 (KreatorTemplateCanva; dirender 4K dengan
// --scale=2). Gaya sama dengan Minta kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome
// 1280 x 800 penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Prosesnya di Canva dan WhatsApp, jadi
// semua layar = replika HTML dengan data contoh (replika.mjs, rekam-layar.mjs, layar.json); aturan program (20 bagian,
// laptop 60/40, 7 hari, bonus 10%) = kartu infografik. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js).
// ponytail: t/kotak/gabung/Bingkai/Layar/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx;
// pindahkan ke ui/ saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Gift, Landmark, Lock, Palette, Timer, TriangleAlert, Wand2 } from "lucide-react";
import { antara, FPS, halus, HURUF, JUDUL as HURUF_JUDUL, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-template-canva";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan, kemunculan pertama) mulai diucapkan di kalimat `id`; `akhir` = saat kata itu selesai.
function t(id, kata, akhir) {
  const k = K[id];
  if (!k) throw new Error(`kalimat "${id}" tidak ada di waktu.json`);
  if (!kata) return akhir ? k.selesai : k.mulai;
  const w = k.kata.find(([x]) => norm(x).startsWith(norm(kata)));
  if (!w) throw new Error(`kata "${kata}" tidak ada di kalimat "${id}"`);
  return akhir ? w[2] : w[1];
}
const fr = (s) => Math.round(s * FPS);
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

// ---- Tata letak: sama dengan Minta kursi ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const SITUS_KLIK = t("canva", "Situs") + 0.1, LAPTOP_KLIK = t("laptop", "halaman");
const BAGI_KLIK = t("bagikan", "Bagikan") + 0.1, AKSES_KLIK = t("bagikan", "akses"), SEMUA_KLIK = t("bagikan", "siapa") + 0.2, SALIN_KLIK = t("bagikan", "salin") + 0.1;
const KIRIM_KLIK = t("kirim", null, true) + 0.15;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "canva-beranda", "beranda"],
  [SITUS_KLIK + 0.3, "canva-editor", "desain", "tab"],
  [t("bagian") - 0.2, "canva-bagian", "desain", "pudar"],
  [t("data") - 0.25, "canva-editor", "desain", "pudar"],
  [LAPTOP_KLIK + 0.25, "canva-laptop", "desain", "pudar"],
  [t("font") - 0.25, "canva-font", "desain", "pudar"],
  [t("elemen") - 0.25, "canva-elemen", "desain", "pudar"],
  [t("bagikan") - 0.2, "canva-editor", "desain", "pudar"],
  [BAGI_KLIK + 0.12, "canva-bagikan", "desain"],
  [AKSES_KLIK + 0.12, "canva-akses", "desain"],
  [SEMUA_KLIK + 0.12, "canva-edit", "desain"],
  [SALIN_KLIK + 0.12, "canva-disalin", "desain"],
  [t("kirim") - 0.2, "wa-tulis", "wa", "tab"],
  [KIRIM_KLIK + 0.15, "wa-terkirim", "wa", "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW, overflow: "hidden", background: "#fff" }}>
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
const G = (n) => kotak("canva-bagian", "g" + n);
const CONTOH = [["Sampul", 1], ["Salam", 2], ["Profil", 4], ["Galeri", 8], ["Rangkaian", 10], ["RSVP", 13], ["Amplop", 16]];
const BAGIAN = ["Sampul", "Salam Pembuka", "Ayat / Kutipan", "Profil Mempelai", "Kisah Cinta", "Simpan Tanggal", "Hitung Mundur", "Galeri Foto", "Video", "Rangkaian Acara",
  "Dress Code", "Susunan Acara", "RSVP & Ucapan", "Siaran Langsung", "Bingkai Story", "Amplop Digital", "Aturan Tamu", "Turut Mengundang", "Salam Penutup", "Kaki Halaman"];
const PESAN = (nama, k) => kotak(nama, k);
const SOROT = [
  [kotak("canva-beranda", "situs"), "Situs Web", t("canva", "Buat") - 0.1, SITUS_KLIK + 0.2, { radius: 12 }],
  [gabung(G(1), G(20)), "20 bagian standar, berurutan", t("bagian", "dua") - 0.1, t("bagian", "dari") - 0.1, { radius: 8 }],
  [G(1), "1. Sampul", t("bagian", "Sampul") - 0.05, t("bagian", "Kaki") - 0.1, { radius: 6 }],
  [G(20), "20. Kaki Halaman", t("bagian", "Kaki") - 0.05, t("contoh") - 0.15, { radius: 6 }],
  ...CONTOH.map(([kata, n], i) => [G(n), `${n}. ${BAGIAN[n - 1]}`, t("contoh", kata) - 0.05,
    (i + 1 < CONTOH.length ? t("contoh", CONTOH[i + 1][0]) : t("contoh", null, true)) - 0.15, { radius: 6, redup: true }]),
  [gabung(G(1), G(20)), "Urutan sama di semua template", t("urut") - 0.05, t("urut", "Kalau") - 0.15, { radius: 8 }],
  [kotak("canva-editor", "nama"), "Data contoh: Rani & Dimas", t("data", "Pakai") + 0.2, t("laptop") - 0.15, { radius: 8 }],
  [kotak("canva-laptop", "th"), "Halaman terakhir", t("laptop", "tambahkan") - 0.05, LAPTOP_KLIK + 0.2, { radius: 6 }],
  [kotak("canva-laptop", "laptop"), "Tampilan laptop", LAPTOP_KLIK + 0.5, t("bagi", "kiri") - 0.15, { radius: 4 }],
  [kotak("canva-laptop", "kiri"), "Kiri ±60%: foto sampul dan nama", t("bagi", "kiri") - 0.05, t("bagi", "kanan") - 0.15, { radius: 4 }],
  [kotak("canva-laptop", "kanan"), "Kanan ±40%: kolom bagian, bisa digulir", t("bagi", "kanan") - 0.05, t("font") - 0.3, { radius: 4 }],
  [gabung(kotak("canva-font", "f1"), kotak("canva-font", "f2")), "Paling banyak 2 font Google Fonts", t("font") + 0.1, t("font", "satu") - 0.1, { radius: 8 }],
  [kotak("canva-font", "f1"), "Judul: Playfair Display", t("font", "satu") - 0.05, t("font", "isi") - 0.4, { radius: 8 }],
  [kotak("canva-font", "f2"), "Isi: Nunito", t("font", "isi") - 0.35, t("lisensi") - 0.15, { radius: 8 }],
  [kotak("canva-font", "kanva"), "Font khusus Canva: belum bisa", t("lisensi") - 0.05, t("elemen") - 0.3, { radius: 8 }],
  [kotak("canva-elemen", "grafis"), "Elemen Canva, termasuk Pro", t("elemen") + 0.1, t("elemen", "Foto") - 0.15, { radius: 10 }],
  [kotak("canva-elemen", "foto"), "Foto dari mana saja", t("elemen", "Foto") - 0.05, t("bagikan") - 0.3, { radius: 10 }],
  [kotak("canva-editor", "bagikan"), "Bagikan", t("bagikan", "Klik") - 0.1, BAGI_KLIK + 0.2, { radius: 8 }],
  [kotak("canva-bagikan", "akses"), "Akses tautan", t("bagikan", "ubah") - 0.4, AKSES_KLIK + 0.2, { radius: 10 }],
  [kotak("canva-akses", "semua"), "Siapa pun yang memiliki tautan", t("bagikan", "supaya") - 0.05, SEMUA_KLIK + 0.2, { radius: 8 }],
  [kotak("canva-edit", "peran"), "Dapat mengedit", t("bagikan", "bisa") - 0.05, t("bagikan", "lalu") - 0.1, { radius: 8 }],
  [kotak("canva-edit", "salin"), "Salin tautan", t("bagikan", "lalu"), SALIN_KLIK + 0.2, { radius: 10 }],
  [gabung(kotak("canva-disalin", "akses"), kotak("canva-disalin", "peran")), "Akses edit untuk tim Nikahin", t("akses") - 0.05, t("kirim") - 0.35, { radius: 10 }],
  [PESAN("wa-tulis", "link"), "Tautan desain", t("kirim", "Kirim") + 0.4, t("kirim", "Sertakan") - 0.1, { radius: 6 }],
  [PESAN("wa-tulis", "nama"), "Nama template", t("kirim", "nama") - 0.05, t("kirim", "kedua") - 0.35, { radius: 6 }],
  [PESAN("wa-tulis", "font"), "Nama kedua font", t("kirim", "kedua") - 0.3, t("kirim", "email") - 0.15, { radius: 6 }],
  [PESAN("wa-tulis", "email"), "Email Google untuk NikahKit", t("kirim", "email") - 0.05, KIRIM_KLIK - 0.3, { radius: 6 }],
  [kotak("wa-tulis", "kirim"), null, KIRIM_KLIK - 0.25, KIRIM_KLIK + 0.2, { radius: 24 }],
  [PESAN("wa-terkirim", "email"), "Template dan bonus dicatat atas email ini", t("email") - 0.05, t("tunggu") - 0.35, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik].
const KURSOR = [
  [0, 760, 560],
  [SITUS_KLIK, ...tengah(kotak("canva-beranda", "situs")), true],
  [t("bagian") + 0.4, 1060, 640],
  [LAPTOP_KLIK, ...tengah(kotak("canva-laptop", "th")), true],
  [t("font", "satu"), ...tengah(kotak("canva-font", "f1"))],
  [t("font", "isi") - 0.3, ...tengah(kotak("canva-font", "f2"))],
  [t("elemen", "Canva"), ...tengah(kotak("canva-elemen", "pro"))],
  [BAGI_KLIK, ...tengah(kotak("canva-editor", "bagikan")), true],
  [AKSES_KLIK, ...tengah(kotak("canva-bagikan", "akses")), true],
  [SEMUA_KLIK, ...tengah(kotak("canva-akses", "semua")), true],
  [SALIN_KLIK, ...tengah(kotak("canva-edit", "salin")), true],
  [t("kirim", "Sertakan"), 1000, 470],
  [KIRIM_KLIK, ...tengah(kotak("wa-tulis", "kirim")), true],
  [t("tunggu") + 0.4, 1000, 470],
];
const KLIK = KURSOR.filter((k) => k[3]);
const PANAH = 1.35;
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

// ---- Kartu infografik di atas jendela ----
const muncul = (f, dari, sampai) => antara(f, fr(dari), fr(dari) + 9, 0, 1, lepas) * (1 - antara(f, fr(sampai), fr(sampai) + 7, 0, 1));
const Pil = ({ Ikon, teks, dari, sampai, y }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <div style={{ position: "absolute", left: pusat.x, top: y, display: "flex", alignItems: "center", gap: 14, padding: "18px 26px 18px 20px", borderRadius: 999, background: WARNA.kertas,
      border: `1.5px solid ${WARNA.garis}`, color: WARNA.coklat, font: `800 28px ${HURUF}`, opacity: o, transform: `translateX(-50%) translateY(${(1 - o) * 18}px) scale(${0.94 + 0.06 * o})`,
      boxShadow: "0 14px 32px rgba(43,26,7,.16)", whiteSpace: "nowrap", zIndex: 10 }}>
      <Ikon size={34} color={WARNA.oranyeTua} strokeWidth={2.2} />{teks}
    </div>
  );
};
// Latar krem yang menyamarkan jendela selama kartu tampil (satu untuk kartu yang bersambung, jadi tidak berkedip).
const Latar = ({ dari, sampai }) => {
  const f = useCurrentFrame();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  return <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.82 * muncul(f, dari, sampai)})` }} />;
};
const Kartu = ({ dari, sampai, lebar = 860, atas = -230, children }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <div style={{ position: "absolute", left: pusat.x - lebar / 2, top: pusat.y + atas, width: lebar, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
      borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
  );
};
const Kepala = ({ Ikon, teks }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 14 }}>
    <div style={{ width: 72, height: 72, borderRadius: 20, background: WARNA.krem, display: "grid", placeItems: "center", flex: "none" }}><Ikon size={40} color={WARNA.oranyeTua} strokeWidth={2.2} /></div>
    <div style={{ font: `700 42px/1.15 ${HURUF_JUDUL}`, color: WARNA.coklat }}>{teks}</div>
  </div>
);
const Butir = ({ dari, teks, Ikon = CircleCheck, warna = WARNA.hijau }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
const Baris = ({ dari, kiri, kanan, besar }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "14px 0", borderTop: besar ? `2px solid ${WARNA.garis}` : "none", opacity: o,
      transform: `translateY(${(1 - o) * 10}px)` }}>
      <span style={{ font: `800 ${besar ? 36 : 32}px ${HURUF}`, color: WARNA.coklat }}>{kiri}</span>
      <span style={{ font: `900 ${besar ? 48 : 34}px ${HURUF}`, color: besar ? WARNA.oranyeTua : WARNA.coklat }}>{kanan}</span>
    </div>
  );
};
// Kartu template contoh di menu Template: sampul, nama, lencana Eksklusif.
const KartuTemplate = ({ dari }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 10, 0, 1, lepas);
  return (
    <div style={{ width: 230, flex: "none", borderRadius: 18, overflow: "hidden", border: `1.5px solid ${WARNA.garis}`, opacity: o, transform: `scale(${0.9 + 0.1 * o})`, background: "#fff" }}>
      <div style={{ height: 250, background: "radial-gradient(circle at 50% 40%,#f4e2d0,#e5c9b0 70%,#d7b497)", display: "grid", placeItems: "center", position: "relative" }}>
        <div style={{ font: `700 34px ${HURUF_JUDUL}`, color: "#5a3b28" }}>Rani & Dimas</div>
        <div style={{ position: "absolute", left: 12, top: 12, padding: "6px 12px", borderRadius: 999, background: WARNA.oranyeTua, color: "#fff", font: `800 17px ${HURUF}` }}>Eksklusif</div>
      </div>
      <div style={{ padding: "14px 16px", font: `800 22px ${HURUF}`, color: WARNA.coklat }}>Melati Senja</div>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Templatemu") + 1.2);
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
// Rentang kartu: [dari, sampai].
const R = {
  apa: [t("apa") - 0.1, t("untung") - 0.3], untung: [t("untung") - 0.1, t("canva") - 0.35],
  tunggu: [t("tunggu") - 0.1, t("siap") - 0.3], siap: [t("siap") - 0.1, t("bonus") - 0.3], bonus: [t("bonus") - 0.1, t("transfer") - 0.3],
  transfer: [t("transfer") - 0.1, t("milik") - 0.3], milik: [t("milik") - 0.1, t("tutup") - 0.3],
};
const Sisipan = () => (
  <>
    <Latar dari={R.apa[0]} sampai={R.untung[1]} />
    <Kartu dari={R.apa[0]} sampai={R.apa[1]}>
      <Kepala Ikon={Lock} teks="Template khusus untukmu" />
      <Butir dari={t("apa", "dimasukkan")} teks="Dimasukkan ke NikahKit oleh tim Nikahin" />
      <Butir dari={t("apa", "hanya")} teks="Hanya kamu yang bisa memakainya" />
      <Butir dari={t("apa", "Kreator")} teks="Kreator lain tidak bisa melihatnya" />
    </Kartu>
    <Kartu dari={R.untung[0]} sampai={R.untung[1]}>
      <Kepala Ikon={Gift} teks="Bonus untukmu" />
      <Butir dari={t("untung", "klien")} teks="Klien memilih templatemu di Landing-mu" />
      <Butir dari={t("untung", "memberimu")} teks="Kamu dapat bonus, di luar komisi" />
    </Kartu>
    <Pil Ikon={Wand2} teks="Bagian terlewat? Tim Nikahin melengkapinya" dari={t("urut", "Kalau") - 0.1} sampai={t("data") - 0.35} y={PIL_Y} />
    <Latar dari={R.tunggu[0]} sampai={R.milik[1]} />
    <Kartu dari={R.tunggu[0]} sampai={R.tunggu[1]}>
      <Kepala Ikon={Timer} teks="Paling lama 7 hari" />
      <Butir dari={t("tunggu", "memeriksa")} teks="Tim Nikahin memeriksa dan memasukkannya" />
      <Butir dari={t("tunggu", "Selama")} Ikon={TriangleAlert} warna={WARNA.oranyeTua} teks="Jangan ubah atau hapus desain Canva-mu" />
    </Kartu>
    <Kartu dari={R.siap[0]} sampai={R.siap[1]} lebar={1000}>
      <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
        <KartuTemplate dari={t("siap", "templatemu")} />
        <div>
          <div style={{ font: `700 42px/1.15 ${HURUF_JUDUL}`, color: WARNA.coklat, marginBottom: 10 }}>Template siap dipakai</div>
          <Butir dari={t("siap", "menu")} teks="Menu Template NikahKit di akunmu" />
          <Butir dari={t("siap", "paling")} teks="Paling depan di Landing-mu" />
        </div>
      </div>
    </Kartu>
    <Kartu dari={R.bonus[0]} sampai={R.bonus[1]} atas={-260}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ font: `900 120px/1 ${HURUF}`, color: WARNA.oranyeTua }}>10%</div>
        <div style={{ font: `800 32px/1.3 ${HURUF}`, color: WARNA.coklat }}>dari harga paket setelah diskon, per pesanan lunas dari Landing-mu yang memilih templatemu</div>
      </div>
      <div style={{ marginTop: 22, padding: "8px 28px", borderRadius: 20, background: WARNA.krem, opacity: antara(useCurrentFrame(), fr(t("hitung") - 0.1), fr(t("hitung") - 0.1) + 8, 0, 1) }}>
        <div style={{ font: `800 22px ${HURUF}`, color: WARNA.oranyeTua, paddingTop: 12 }}>Contoh</div>
        <Baris dari={t("hitung", "Paket")} kiri="Paket Lengkap, tanpa diskon" kanan="Rp229.000" />
        <Baris dari={t("hitung", "Bonusmu")} kiri="Bonusmu, 10%" kanan="Rp22.900" besar />
      </div>
    </Kartu>
    <Kartu dari={R.transfer[0]} sampai={R.transfer[1]}>
      <Kepala Ikon={Landmark} teks="Ditransfer bersama komisi" />
      <Butir dari={t("transfer", "komisi")} teks="Dengan komisi pesanan yang sama" />
      <Butir dari={t("transfer", "dua")} teks="2 hari kerja setelah klien membayar" />
    </Kartu>
    <Kartu dari={R.milik[0]} sampai={R.milik[1]}>
      <Kepala Ikon={Palette} teks="Desain tetap milikmu" />
      <Butir dari={t("milik", "boleh")} teks="Boleh dipakai atau dijual di luar Nikahin" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara ----
export const LANGKAH = ["Desain", "Bagikan", "Kirim", "Tunggu", "Bonus"];
export const JUDUL = [
  [0, 0, "Template dari Canva"],
  [t("apa"), 0, "Template khusus untukmu"],
  [t("untung"), 0, "Ada bonusnya"],
  [t("canva"), 1, "Buat desain Situs Web"],
  [t("bagian"), 1, "Susun 20 bagian"],
  [t("data"), 1, "Pakai data contoh"],
  [t("laptop"), 1, "Tampilan laptop 60/40"],
  [t("font"), 1, "Paling banyak 2 font"],
  [t("elemen"), 1, "Elemen dan foto"],
  [t("bagikan"), 2, "Bagikan tautan edit"],
  [t("kirim"), 3, "Kirim lewat WhatsApp"],
  [t("tunggu"), 4, "Tunggu pemeriksaan"],
  [t("siap"), 4, "Template siap dipakai"],
  [t("bonus"), 5, "Bonus 10%"],
  [t("milik"), 5, "Desain tetap milikmu"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [BAGI_KLIK + 0.12, "menu"], [AKSES_KLIK + 0.12, "menu"], [KIRIM_KLIK + 0.15, "notifikasi"],
  ...[R.apa, R.untung, R.tunggu, R.siap, R.bonus, R.transfer, R.milik].map(([s]) => [s, "muncul"]), [t("urut", "Kalau") - 0.1, "muncul"],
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

export const KreatorTemplateCanva = () => {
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
