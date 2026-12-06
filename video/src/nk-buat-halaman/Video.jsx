// Video panduan "NikahKit: Buat halaman undangan di Scalev", lanskap 1920x1080 (NkBuatHalaman; dirender 4K dengan
// --scale=2). Gaya video Kreator (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh
// di tengah, garis langkah dan judul di atas, teks narasi di bawah. Dasbor dan editor Scalev = replika HTML dengan data
// contoh (bisnis Rina WO, tokomu.myscalev.com); tab NikahKit di editor = NikahKit asli (rekam-layar.mjs, layar.json).
// Keterangan menu terkunci = tooltip browser (atribut title), digambar ulang di sini. Waktu dijangkarkan ke kata narasi
// (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-buat-halaman` lalu render ulang; kata jangkar
// yang hilang langsung jadi galat.
// ponytail: t/kotak/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-buat-halaman/Video.jsx; pindahkan ke ui/ saat
// seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BookOpen, CircleCheck, Code, EyeOff, Globe, KeyRound, MessageCircleHeart, UserCheck } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-buat-halaman";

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
// Kotak elemen dari layar.json, px CSS jendela Chrome (y 0 = atas bilah tab).
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const MENU_KLIK = t("menu", "Pages"), CREATE_KLIK = t("create", "Page") + 0.1, HTML_KLIK = t("html", "Page") + 0.15;
const NK_KLIK = t("kunci", "diklik") + 0.1, SETTINGS_KLIK = t("settings", "Settings") + 0.1, SLUG_KLIK = t("slug", "isi");
const SIMPAN_KLIK = t("simpan", "Simpan") + 0.1, NK2_KLIK = t("nikahkit", "NikahKit") + 0.1;
// Slug diketik huruf demi huruf dari "misalnya" sampai kalimatnya selesai.
const KETIK = [t("slug", "misalnya"), t("slug", null, true) - 0.1], HURUF_SLUG = 10;
const ketikan = (i) => KETIK[0] + ((KETIK[1] - KETIK[0]) * i) / HURUF_SLUG;
// Omnibox: dari ikon cari sampai sesudah alamat.
const URL_K = kotak("bilah-simpan", "url"), OMNI = [URL_K[0] - 34, URL_K[1] + URL_K[3] / 2 - 17, URL_K[2] + 52, 34];
// Menu yang terkunci (Gaya sampai Konten) dan keterangannya: tooltip browser dari atribut title (App.jsx Rail).
const GAYA = kotak("ed-nk-kunci", "gaya"), KONTEN = kotak("ed-nk-kunci", "konten"), KUNCI = [0, GAYA[1], 71, KONTEN[1] + KONTEN[3] - GAYA[1]];
const TIP = { dari: t("kunci", "keterangan") - 0.2, sampai: t("settings") - 0.2, x: GAYA[0] + 44, y: GAYA[1] + 40 };

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "sv-home", "dasbor"],
  [MENU_KLIK + 0.3, "sv-lp", "lp", "pudar"],
  [CREATE_KLIK + 0.12, "sv-lp-menu", "lp"],
  [HTML_KLIK + 0.3, "ed-kode-baru", "baru", "tab"],
  [NK_KLIK + 0.15, "ed-nk-kunci", "baru"],
  [SETTINGS_KLIK + 0.15, "ed-settings", "baru"],
  [SLUG_KLIK + 0.1, "ed-slug-0", "baru"],
  ...Array.from({ length: HURUF_SLUG }, (_, i) => [ketikan(i + 1), "ed-slug-" + (i + 1), "baru"]),
  [SIMPAN_KLIK + 0.3, "ed-simpan", "simpan", "pudar"],
  [NK2_KLIK + 0.15, "ed-nk-template", "simpan"],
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
// Tooltip browser macOS (kotak abu muda, huruf sistem 12 px) di bawah penunjuk.
function Tooltip() {
  const f = useCurrentFrame();
  if (f < fr(TIP.dari) || f > fr(TIP.sampai) + 4) return null;
  const o = antara(f, fr(TIP.dari), fr(TIP.dari) + 4, 0, 1) * (1 - antara(f, fr(TIP.sampai), fr(TIP.sampai) + 4, 0, 1));
  return (
    <div style={{ position: "absolute", left: TIP.x, top: TIP.y, zIndex: 8, opacity: o, padding: "3px 7px", background: "#f6f6f6", border: "1px solid #c8c8c8", borderRadius: 4,
      boxShadow: "0 2px 6px rgba(0,0,0,.18)", font: `12px -apple-system, "SF Pro Text", system-ui, sans-serif`, color: "#1d1d1f", whiteSpace: "nowrap" }}>Simpan halaman di Scalev dulu.</div>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] ----
const SOROT = [
  [kotak("sv-home", "biz"), "Bisnis Scalev-mu", t("buka", "bisnismu") - 0.3, t("sebelum") - 0.3, { radius: 10, pad: 4 }],
  [kotak("sv-home", "landing"), "Landing Pages", t("menu", "klik") - 0.1, MENU_KLIK + 0.2, { radius: 8 }],
  [kotak("sv-lp", "daftar"), "Halaman bisnismu", t("menu", "Daftar") - 0.05, t("create") - 0.2, { radius: 6 }],
  [kotak("sv-lp", "buat"), "+ Create Landing Page", t("create") - 0.05, CREATE_KLIK + 0.1, { radius: 8 }],
  [kotak("sv-lp-menu", "menu"), "Empat pilihan", t("create", "Muncul") - 0.1, t("html") - 0.15, { radius: 8, pad: 4 }],
  [kotak("sv-lp-menu", "html"), "HTML Sales Page", t("html") - 0.05, HTML_KLIK + 0.2, { radius: 4, pad: 4 }],
  [kotak("ed-kode-baru", "tabs"), "Code, Media, Security, Settings", t("editor", "tab") - 0.1, t("tab") - 0.15, { radius: 6, pad: 2 }],
  [kotak("ed-kode-baru", "nikahkit"), "Tab NikahKit", t("tab", "NikahKit") - 0.1, NK_KLIK + 0.2, { radius: 6, pad: 4 }],
  [KUNCI, "Masih terkunci", t("kunci", "terkunci") - 0.1, t("kunci", "keterangan") - 0.25, { radius: 8, pad: 4 }],
  [kotak("ed-nk-kunci", "settings"), "Tab Settings", t("settings", "Klik") - 0.1, SETTINGS_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("ed-settings", "domain"), "DOMAIN / URL", t("settings", "lihat") - 0.1, t("nama") - 0.2, { radius: 10, pad: 4 }],
  [kotak("ed-settings", "nama"), "Nama Halaman", t("nama") - 0.05, t("slug") - 0.2, { radius: 6 }],
  [kotak("ed-settings", "slug"), "Slug URL", t("slug") - 0.05, KETIK[1] + 0.3, { radius: 6 }],
  [kotak("ed-slug-10", "slug"), "Ujung alamat undangan", t("alamat") - 0.05, t("alamat", "Pilih") - 0.1, { radius: 6 }],
  [kotak("ed-slug-10", "slug"), "Singkat dan mudah diketik", t("alamat", "Pilih"), t("simpan") - 0.2, { radius: 6 }],
  [kotak("ed-slug-10", "simpan"), "Simpan", t("simpan") - 0.05, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [OMNI, "Angka 365671 = ID undangan", t("id", "alamat") - 0.1, t("guna") - 0.25, { radius: 22, pad: 5 }],
  [kotak("ed-simpan", "nikahkit"), "Tab NikahKit", t("nikahkit", "klik") - 0.1, NK2_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("ed-nk-template", "template"), "Template sudah bisa dipakai", t("nikahkit", "Menu") - 0.1, t("nikahkit", "lainnya") - 0.1, { radius: 8, pad: 4 }],
  [kotak("ed-nk-template", "rail"), "Terbuka setelah template dipilih", t("nikahkit", "lainnya"), t("draft") - 0.25, { radius: 8, pad: 4 }],
  [kotak("ed-nk-template", "terbit"), "Terbitkan nanti, setelah undangan jadi", t("draft", "Kamu") - 0.1, t("lanjut") - 0.25, { radius: 6 }],
  [kotak("ed-nk-template", "panel"), "Berikutnya: pilih template", t("lanjut", "pilih") - 0.1, t("tutup") - 0.25, { radius: 6, pad: 2 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("menu", "klik") + 0.1, 760, 520],
  [MENU_KLIK, ...tengah(kotak("sv-home", "landing")), true],
  [CREATE_KLIK, ...tengah(kotak("sv-lp", "buat")), true],
  [HTML_KLIK, ...tengah(kotak("sv-lp-menu", "html")), true],
  [t("tab", "NikahKit"), ...tengah(kotak("ed-kode-baru", "nikahkit"))],
  [NK_KLIK, ...tengah(kotak("ed-kode-baru", "nikahkit")), true],
  [TIP.dari, GAYA[0] + 36, GAYA[1] + 24],
  [SETTINGS_KLIK, ...tengah(kotak("ed-nk-kunci", "settings")), true],
  [SLUG_KLIK, ...tengah(kotak("ed-settings", "slug")), true],
  [SIMPAN_KLIK, ...tengah(kotak("ed-simpan", "simpan")), true],
  [t("id", "alamat"), OMNI[0] + OMNI[2] + 16, OMNI[1] + OMNI[3] / 2 + 8],
  [NK2_KLIK, ...tengah(kotak("ed-simpan", "nikahkit")), true],
  [t("nikahkit", "Menu"), ...tengah(kotak("ed-nk-template", "template"))],
  [t("draft", "Kamu"), ...tengah(kotak("ed-nk-template", "terbit"))],
  [t("lanjut", "pilih"), 236, 470],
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
      <div style={{ position: "absolute", left: pusat.x - 470, top: pusat.y - 230, width: 940, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks, Ikon = CircleCheck, warna = WARNA.hijau, sub }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} />
      <div><div style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</div>{sub ? <div style={{ font: `700 26px/1.3 ${HURUF}`, color: WARNA.abu }}>{sub}</div> : null}</div>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Halaman") + 0.9);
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
const SEBELUM = [t("sebelum") - 0.1, t("menu") - 0.3], GUNA = [t("guna") - 0.1, t("nikahkit") - 0.3];
const Sisipan = () => (
  <>
    <Kartu dari={SEBELUM[0]} sampai={SEBELUM[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Sebelum mulai, pastikan:</div>
      <Butir dari={t("sebelum", "bisnis")} teks="Bisnis Scalev-mu sudah siap" />
      <Butir dari={t("sebelum", "terpasang")} teks="NikahKit terpasang di Chrome" />
      <Butir dari={t("sebelum", "masuk")} teks="Sudah masuk ke NikahKit" />
    </Kartu>
    <Pil Ikon={Code} teks="NikahKit hanya bekerja di halaman HTML" dari={t("html", "Ini") - 0.1} sampai={t("editor") - 0.25} y={PIL_Y} />
    <Pil Ikon={Globe} teks="tokomu.myscalev.com/rani-dimas" dari={t("alamat", "Tamu") - 0.1} sampai={t("alamat", "Pilih") - 0.2} y={PIL_Y} />
    <Kartu dari={GUNA[0]} sampai={GUNA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>ID undangan dipakai untuk:</div>
      <Butir dari={t("guna", "ucapan")} Ikon={MessageCircleHeart} warna={WARNA.oranyeTua} teks="Ucapan tamu" />
      <Butir dari={t("guna", "konfirmasi")} Ikon={UserCheck} warna={WARNA.oranyeTua} teks="Konfirmasi hadir" />
      <Butir dari={t("guna", "PIN")} Ikon={KeyRound} warna={WARNA.oranyeTua} teks="PIN dashboard pengantin" />
      <Butir dari={t("guna", "buku")} Ikon={BookOpen} warna={WARNA.oranyeTua} teks="Buku tamu" />
    </Kartu>
    <Pil Ikon={EyeOff} teks="Belum terbit: tamu belum bisa membuka" dari={t("draft") - 0.1} sampai={t("draft", "Kamu") - 0.25} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan video Kreator ----
export const LANGKAH = ["Landing Pages", "HTML Sales Page", "Isi slug", "Simpan"];
export const JUDUL = [
  [0, 0, "Buat halaman undangan"],
  [t("sebelum"), 0, "Sebelum mulai"],
  [t("menu"), 1, "Buka Landing Pages"],
  [t("create"), 2, "Create Landing Page"],
  [t("html"), 2, "Pilih HTML Sales Page"],
  [t("editor"), 2, "Editor halaman"],
  [t("tab"), 2, "Tab NikahKit"],
  [t("kunci"), 2, "Menu masih terkunci"],
  [t("settings"), 3, "Tab Settings"],
  [t("slug"), 3, "Isi slug"],
  [t("simpan"), 4, "Simpan"],
  [t("id"), 4, "ID undangan"],
  [t("nikahkit"), 4, "Kembali ke NikahKit"],
  [t("draft"), 4, "Belum terbit, itu wajar"],
  [t("lanjut"), 5, "Berikutnya: pilih template"],
  [t("tutup"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, ketik: 0.3, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...Array.from({ length: HURUF_SLUG }, (_, i) => [ketikan(i + 1) - 0.02, "ketik"]),
  [CREATE_KLIK + 0.12, "menu"], [SEBELUM[0], "muncul"], [GUNA[0], "muncul"], [t("alamat", "Tamu") - 0.1, "muncul"],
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

export const NkBuatHalaman = () => {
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
              <Tooltip />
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
