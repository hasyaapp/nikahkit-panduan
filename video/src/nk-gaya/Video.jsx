// Video panduan "NikahKit: Atur warna, huruf, dan bentuk", lanskap 1920x1080 (NkGaya; dirender 4K dengan --scale=2). Gaya
// video Minta kursi: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah dan judul
// di atas, teks narasi di bawah. Editor = panel NikahKit asli di editor Scalev tiruan milik member (bisnis Tokomu), template
// Kencana berisi Rani & Dimas, menu Gaya asli (rekam-layar.mjs, layar.json); pemilih warna Chrome, menu pilihan macOS, dan
// Google Fonts = replika dengan data contoh (studio.mjs). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js):
// narasi baru cukup `node alat/waktu.mjs nk-gaya` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ClipboardPaste, Copy, PenLine, Save, Sun } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-gaya";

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
const L = { ...TATA.lanskap, langkah: { x0: 480, x1: 1440, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const GAYA_KLIK = t("gaya", "Gaya") + 0.1, TERAKOTA_KLIK = t("terakota", "Terakota"), AKSEN_KLIK = t("klik", "Aksen");
const GESER = t("pilih", "Geser") + 0.2, TUTUP_KLIK = t("pilih", "tutup") + 0.1, KEMBALI_KLIK = t("kembali", "Kembali") + 0.1;
const HURUF_KLIK = t("huruf", "Huruf"), BESAR_KLIK = t("besar", "Besar"), ROMANTIS_KLIK = t("pasangan", "Romantis");
const PILIH_KLIK = t("tebal", "teks"), TEBAL_KLIK = t("tebal", "Tebal") + 0.1;
const GF_KLIK = t("gf", "Buka") + 0.1, PLAYFAIR_KLIK = t("salin", "Playfair"), URL_KLIK = t("salin", "salin") + 0.1;
const TAB_KLIK = t("tempel", "Kembali") + 0.1, TEMPEL_KLIK = t("tempel", "tempel") + 0.1;
const BENTUK_KLIK = t("bentuk", "Bentuk"), LEMBUT_KLIK = t("lembut", "Lembut"), HIDUP_KLIK = t("gerak", "Hidup"), SIMPAN_KLIK = t("simpan", "Simpan") + 0.1;
// Titik warna baru (#E8C468) di kotak saturasi pemilih warna: saturasi ke kanan, kecerahan ke atas.
const SV = kotak("pemilih-1", "sv"), TITIK = [SV[0] + 0.552 * SV[2], SV[1] + (1 - 232 / 255) * SV[3]];
const SV0 = kotak("pemilih-0", "sv"), TITIK0 = [SV0[0] + 0.719 * SV0[2], SV0[1] + (1 - 160 / 255) * SV0[3]]; // #A0522D Terakota
// Omnibox (kit.mjs chrome(): x 124, y 46, lebar jendela - 256, tinggi 34) dan alamat di dalamnya; tab Landing Page Studio.
const URL_K = kotak("bilah-gf", "url"), OMNI = [124, 46, JW - 256, 34];
// Tab digambar kit.mjs chrome(): lebar 240, dari y 6 sampai 41, tulisan judul mulai 32 px dari kiri tab.
const TAB_STUDIO = kotak("bilah-gf", "studio"), TAB_K = [TAB_STUDIO[0] - 32, 6, 240, 35];

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "awal", "studio"],
  [GAYA_KLIK + 0.25, "warna", "studio", "pudar"],
  [t("gulir") + 0.3, "palet", "studio", "pudar"],
  [TERAKOTA_KLIK + 0.3, "terakota", "studio", "pudar"],
  [t("custom", "Pakai") - 0.2, "custom", "studio", "pudar"],
  [AKSEN_KLIK + 0.15, "pemilih-0", "studio", "pop"],
  [GESER + 0.6, "pemilih-1", "studio", "pudar"],
  [TUTUP_KLIK + 0.2, "dipakai", "studio", "pudar"],
  [KEMBALI_KLIK + 0.3, "kembali", "studio", "pudar"],
  [HURUF_KLIK + 0.25, "huruf", "studio", "pudar"],
  [BESAR_KLIK + 0.3, "besar", "studio", "pudar"],
  [t("pasangan", "Pasangan") + 0.2, "pasangan", "studio", "pudar"],
  [ROMANTIS_KLIK + 0.3, "romantis", "studio", "pudar"],
  [t("tebal") + 0.1, "ketebalan", "studio", "pudar"],
  [PILIH_KLIK + 0.15, "menu", "studio", "pop"],
  [TEBAL_KLIK + 0.2, "tebal", "studio", "pudar"],
  [t("gf") + 0.1, "gf-tombol", "studio", "pudar"],
  [GF_KLIK + 0.3, "gf-daftar", "gf-daftar", "tab"],
  [PLAYFAIR_KLIK + 0.3, "gf", "gf", "pudar"],
  [URL_KLIK + 0.1, "gf", "gf-pilih"],
  [TAB_KLIK + 0.2, "gf-tombol", "studio-2", "tab"],
  [TEMPEL_KLIK + 0.5, "gf-tempel", "studio-2", "pudar"],
  [t("periksa", "hilang", true) + 0.1, "gf-selesai", "studio-2", "pudar"],
  [t("bentuk") - 0.1, "gf-atas", "studio-2", "pudar"],
  [BENTUK_KLIK + 0.25, "bentuk", "studio-2", "pudar"],
  [LEMBUT_KLIK + 0.3, "lembut", "studio-2", "pudar"],
  [HIDUP_KLIK + 0.3, "hidup", "studio-2", "pudar"],
];
const LAMA = { pudar: 8, tab: 6, pop: 4 };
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
  [kotak("awal", "pv"), "Kencana untuk Rani dan Dimas", t("syarat", "Template") - 0.1, t("gaya") - 0.2, { radius: 4 }],
  [kotak("awal", "rel-gaya"), "Gaya", t("gaya") - 0.05, GAYA_KLIK + 0.2, { radius: 8 }],
  [kotak("warna", "subtabs"), "Warna, Huruf, Bentuk", t("gaya", "Ada") - 0.1, t("palet") - 0.2, { radius: 6 }],
  [kotak("palet", "bawaan"), "Bawaan Kencana", t("gulir", "Paling") - 0.1, t("terakota") - 0.2, { radius: 6 }],
  [kotak("palet", "terakota"), "Terakota", t("terakota") - 0.05, TERAKOTA_KLIK + 0.2, { radius: 6 }],
  [kotak("terakota", "pv"), "Langsung berganti warna", t("terakota", "Pratinjau") - 0.1, t("custom") - 0.2, { radius: 4 }],
  [gabung(kotak("custom", "custom"), kotak("custom", "aksen")), "Custom: lima warna dasar", t("custom", "Pakai") + 0.2, t("klik") - 0.2, { radius: 6, sisi: "kanan" }],
  [kotak("custom", "kotakAksen"), "Kotak warna Aksen", t("klik") - 0.05, AKSEN_KLIK + 0.2, { radius: 4 }],
  [kotak("pemilih-0", "cp"), "Pemilih warna Chrome", t("klik", "Pemilih") - 0.05, t("pilih") - 0.1, { radius: 8, sisi: "kanan" }],
  [kotak("dipakai", "kode"), "Kode warna baru", t("dipakai") - 0.05, t("dipakai", "Custom") - 0.1, { radius: 4 }],
  [gabung(kotak("dipakai", "custom"), kotak("dipakai", "dipakai")), "Custom dipakai", t("dipakai", "Custom"), t("kontras") - 0.2, { radius: 4 }],
  [kotak("dipakai", "warn"), "Kurang kontras", t("kontras") - 0.05, t("hp") - 0.1, { radius: 6 }],
  [kotak("dipakai", "kembali"), "Kembali ke palet bawaan", t("kembali") - 0.05, KEMBALI_KLIK + 0.2, { radius: 6 }],
  [kotak("kembali", "huruf"), "Huruf", t("huruf", "klik") - 0.1, HURUF_KLIK + 0.2, { radius: 6 }],
  [kotak("huruf", "besar"), "Besar", t("besar") - 0.05, BESAR_KLIK + 0.2, { radius: 6 }],
  [kotak("besar", "pv"), "Tulisan lebih besar", BESAR_KLIK + 0.4, t("pasangan") - 0.2, { radius: 4 }],
  [kotak("pasangan", "romantis"), "Romantis", t("pasangan", "klik") - 0.1, ROMANTIS_KLIK + 0.2, { radius: 6 }],
  [kotak("romantis", "pv"), "Nama ikut berganti", t("romantis") - 0.05, t("tebal") - 0.2, { radius: 4 }],
  [kotak("ketebalan", "pilih"), "Ketebalan teks", t("tebal") + 0.1, PILIH_KLIK + 0.2, { radius: 6 }],
  [kotak("menu", "tebal"), "Tebal (700)", PILIH_KLIK + 0.4, TEBAL_KLIK + 0.2, { radius: 4 }],
  [kotak("gf-tombol", "buka"), "Buka Google Fonts", t("gf", "Klik") - 0.1, GF_KLIK + 0.2, { radius: 6 }],
  [kotak("gf-daftar", "playfair"), "Playfair Display", t("salin") - 0.05, PLAYFAIR_KLIK + 0.2, { radius: 12 }],
  [OMNI, "Salin alamat ini", t("salin", "lalu") - 0.1, TAB_KLIK - 0.3, { radius: 17, pad: 5 }],
  [TAB_K, "Kembali ke tab Scalev", t("tempel") - 0.05, TAB_KLIK + 0.2, { radius: 8 }],
  [kotak("gf-tombol", "input"), "Font judul dan nama", t("tempel", "tempel") - 0.3, TEMPEL_KLIK + 0.4, { radius: 4 }],
  [kotak("gf-tempel", "judul"), "Nama font tampil di label", t("periksa") - 0.05, t("periksa", "Tunggu") - 0.1, { radius: 4 }],
  [kotak("gf-tempel", "periksa"), "Memeriksa ketebalan…", t("periksa", "Tunggu"), t("periksa", "hilang", true), { radius: 4 }],
  [kotak("gf-selesai", "pv"), "Font baru dipakai", t("jadi") - 0.05, t("jadi", "Berubah") - 0.1, { radius: 4 }],
  [kotak("gf-selesai", "kembali"), "Kembali ke pasangan bawaan", t("jadi", "Klik") - 0.1, t("bentuk") - 0.2, { radius: 6 }],
  [kotak("gf-atas", "bentuk"), "Bentuk", t("bentuk") + 0.1, BENTUK_KLIK + 0.2, { radius: 6 }],
  [kotak("bentuk", "lengkung"), "Kencana memakai Lengkung", t("lembut") - 0.05, t("lembut", "Klik") - 0.1, { radius: 6 }],
  [kotak("bentuk", "lembut"), "Lembut", t("lembut", "Klik"), LEMBUT_KLIK + 0.2, { radius: 6 }],
  [kotak("lembut", "pv"), "Sudut jadi membulat", LEMBUT_KLIK + 0.4, t("gerak") - 0.2, { radius: 4 }],
  [kotak("lembut", "hidup"), "Hidup", t("gerak", "Hidup") - 0.4, HIDUP_KLIK + 0.3, { radius: 6 }],
  [kotak("hidup", "subtabs"), "Titik kecil = sudah diubah", t("titik") - 0.05, t("titik", "Klik") - 0.1, { radius: 6 }],
  [kotak("hidup", "reset"), "Kembalikan", t("titik", "Klik"), t("simpan") - 0.2, { radius: 6 }],
  [kotak("hidup", "simpan"), "Simpan di Scalev", t("simpan", "klik") - 0.1, t("tutup") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 880, 520],
  [GAYA_KLIK, ...tengah(kotak("awal", "rel-gaya")), true],
  [t("gulir") + 0.4, 300, 470],
  [TERAKOTA_KLIK, ...tengah(kotak("palet", "terakota")), true],
  [AKSEN_KLIK, ...tengah(kotak("custom", "kotakAksen")), true],
  [GESER - 0.1, ...TITIK0],
  [GESER + 0.6, ...TITIK],
  [TUTUP_KLIK, 640, 400, true],
  [KEMBALI_KLIK, ...tengah(kotak("dipakai", "kembali")), true],
  [HURUF_KLIK, ...tengah(kotak("kembali", "huruf")), true],
  [BESAR_KLIK, ...tengah(kotak("huruf", "besar")), true],
  [ROMANTIS_KLIK, ...tengah(kotak("pasangan", "romantis")), true],
  [PILIH_KLIK, ...tengah(kotak("ketebalan", "pilih")), true],
  [TEBAL_KLIK, ...tengah(kotak("menu", "tebal")), true],
  [GF_KLIK, ...tengah(kotak("gf-tombol", "buka")), true],
  [PLAYFAIR_KLIK, ...tengah(kotak("gf-daftar", "playfair")), true],
  [URL_KLIK, URL_K[0] + URL_K[2] / 2, URL_K[1] + URL_K[3] / 2, true],
  [TAB_KLIK, ...tengah(TAB_K), true],
  [TEMPEL_KLIK, ...tengah(kotak("gf-tombol", "input")), true],
  [t("periksa") + 0.4, ...tengah(kotak("gf-tempel", "judul"))],
  [t("jadi", "Klik"), ...tengah(kotak("gf-selesai", "kembali"))],
  [BENTUK_KLIK, ...tengah(kotak("gf-atas", "bentuk")), true],
  [LEMBUT_KLIK, ...tengah(kotak("bentuk", "lembut")), true],
  [HIDUP_KLIK, ...tengah(kotak("lembut", "hidup")), true],
  [t("titik", "Klik") + 0.3, ...tengah(kotak("hidup", "reset"))],
  [SIMPAN_KLIK, ...tengah(kotak("hidup", "simpan")), true],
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
      boxShadow: "0 14px 32px rgba(43,26,7,.16)", whiteSpace: "nowrap", zIndex: 10 }}>
      <Ikon size={34} color={WARNA.oranyeTua} strokeWidth={2.2} />{teks}
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Undanganmu") + 1.2);
  if (f < a || f > b + 8) return null;
  const o = antara(f, a, a + 10, 0, 1, lepas) * (1 - antara(f, b, b + 8, 0, 1));
  return (
    <div style={{ position: "absolute", left: pusat.x - 130, top: pusat.y - 130, width: 260, height: 260, borderRadius: "50%", background: WARNA.hijau, display: "grid", placeItems: "center",
      opacity: o, transform: `scale(${0.6 + 0.4 * o})`, boxShadow: "0 26px 60px rgba(31,122,63,.35)", zIndex: 10 }}>
      <svg width="150" height="150" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22" strokeDashoffset={22 * (1 - antara(f, a + 4, a + 16, 0, 1))} /></svg>
    </div>
  );
}
const PIL_Y = L.panggung.y1 - 110;
const PIL = [
  [PenLine, "Hanya tampilan yang berubah, isi tetap", t("aman") - 0.05, t("syarat") - 0.2],
  [Sun, "Tamu membaca di HP, kadang di bawah matahari", t("hp") - 0.05, t("kembali") - 0.2],
  [Copy, "Ctrl+C (Mac: Cmd+C)", URL_KLIK + 0.3, t("tempel") - 0.2],
  [ClipboardPaste, "Ctrl+V (Mac: Cmd+V)", TEMPEL_KLIK + 0.1, t("periksa") - 0.2],
  [Save, "Tanpa Simpan, perubahan belum tersimpan di Scalev", t("simpan", "perubahan") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Palet", "Warna Custom", "Huruf", "Google Fonts", "Bentuk"];
export const JUDUL = [
  [0, 0, "Atur warna, huruf, dan bentuk"],
  [t("syarat"), 0, "Siapkan dulu"],
  [t("gaya"), 1, "Buka menu Gaya"],
  [t("palet"), 1, "Palet siap pakai"],
  [t("terakota"), 1, "Pilih palet"],
  [t("custom"), 2, "Warna sendiri di Custom"],
  [t("kontras"), 2, "Awas Kurang kontras"],
  [t("kembali"), 2, "Kembali ke palet bawaan"],
  [t("huruf"), 3, "Ukuran teks"],
  [t("pasangan"), 3, "Pasangan font"],
  [t("tebal"), 3, "Ketebalan"],
  [t("gf"), 4, "Font dari Google Fonts"],
  [t("tempel"), 4, "Tempel linknya"],
  [t("bentuk"), 5, "Bentuk sudut"],
  [t("gerak"), 5, "Gerak saat digulir"],
  [t("titik"), 5, "Kembalikan gaya asli"],
  [t("simpan"), 5, "Simpan di Scalev"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [AKSEN_KLIK + 0.15, "menu"], [PILIH_KLIK + 0.15, "menu"],
  ...PIL.map(([, , dari]) => [dari, "muncul"]),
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

export const NkGaya = () => {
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
