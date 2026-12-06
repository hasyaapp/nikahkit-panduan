// Video panduan "NikahKit: Update ekstensi ke versi baru", lanskap 1920x1080 (NkUpdateEkstensi; dirender 4K dengan --scale=2).
// Gaya seri member 30 Nov: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah
// dan judul di atas, teks narasi di bawah. Panel NikahKit = NikahKit asli (banner update, petunjuk, Bantuan, Cek update,
// "Khusus member aktif.") di editor Scalev replika; Finder, File Explorer, New Tab dan Extensions Chrome = replika dengan data
// contoh (rekam-layar.mjs, layar.json). Nomor versi tidak pernah terbaca. Waktu dijangkarkan ke kata narasi (waktu.json dari
// naskah.js): narasi baru cukup `node alat/waktu.mjs nk-update-ekstensi` lalu render ulang; kata jangkar yang hilang langsung
// jadi galat.
// ponytail: t/kotak/gabung/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-produk-harga dan nk-pasang-ekstensi Video.jsx;
// pindahkan ke ui/ saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, CircleX, CreditCard, FolderOpen, Keyboard, RotateCw, Sparkles, Wrench } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-update-ekstensi";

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
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
const di = (nama, kunci) => tengah(kotak(nama, kunci));

// ---- Tata letak: garis langkah dan judul di atas, jendela di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 420, x1: 1500, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);
const OMNI_KETIK = [124, 46, JW - 256, 34];

// ---- Klik ----
const TAB_KLIK = t("banner", "klik") + 0.15;
const BANTUAN_KLIK = t("cek", "Bantuan") + 0.15, CEK_KLIK = t("cek", "Cek") + 0.1;
const UPDATE_KLIK = t("update", "Update") + 0.05;
const IKON_KLIK = t("ekstrak", "Buka") + 0.05, FOLDER_KLIK = t("ekstrak", "Unduhan") + 0.45;
const KANAN_KLIK = t("ekstrak", "kanan"), EXTRACT_ALL = t("ekstrak", "Extract"), EXTRACT_KLIK = t("ekstrak", "Extract", false, 2) + 0.1, DUA_KLIK = t("ekstrak", "dua");
const ISI_KLIK = t("salin", "NikahKit"), SEMUA_A = t("salin", "Ctrl"), SALIN = t("salin", "salin");
const DOK_KLIK = t("tempel", "lama") + 0.1, LAMA_KLIK = t("tempel", "Dokumen") + 0.3, TEMPEL = t("tempel", "Tempel") + 0.05;
const CENTANG_KLIK = t("tempel", "ganti"), GANTI_KLIK = t("tempel", "file") + 0.05;
const BARU_KLIK = t("ext", "Sekarang") + 0.1, OMNI_KLIK = t("ext", "ketik"), KETIK_A = t("ext", "chrome"), ENTER = t("ext", "Enter") + 0.1;
const KETIK_N = 19, KETIK_B = Math.min(ENTER - 0.3, KETIK_A + KETIK_N * 0.08);
const MUAT_KLIK = t("muat", "melingkar") + 0.1;
const TAB1_KLIK = t("reload", "tab") + 0.1, RELOAD_KLIK = t("reload", "muat") + 0.05, TAB2_KLIK = t("reload", "klik") + 0.1;
const BANTUAN2_KLIK = t("pastikan", "Bantuan") + 0.1, CEK2_KLIK = t("pastikan", "Cek") + 0.05;
const UPDATE2_KLIK = t("habis", "Update") + 0.05;

// ---- Urutan layar: [detik, gambar, bilah Chrome (null = jendela aplikasi lain), efek masuk] ----
const LAYAR = [
  [0, "ed-kode", "studio"],
  [TAB_KLIK + 0.15, "nk-banner", "studio"],
  [t("cek", "Klik") - 0.45, "nk-gulir", "studio", "pudar"],
  [BANTUAN_KLIK + 0.25, "nk-bantuan", "studio"],
  [CEK_KLIK + 0.1, "nk-bantuan-cek", "studio"],
  [CEK_KLIK + 0.7, "nk-bantuan", "studio"],
  [t("update") - 0.45, "nk-banner", "studio", "pudar"],
  [UPDATE_KLIK + 0.3, "nk-mulai-unduh", "studio-unduh"],
  [t("petunjuk") - 0.2, "nk-mulai", "studio-unduh", "pudar"],
  [IKON_KLIK + 0.12, "nk-mulai-unduh", "studio-unduh"],
  [FOLDER_KLIK + 0.3, "win-zip", null, "pudar"],
  [KANAN_KLIK + 0.12, "win-menu", null],
  [EXTRACT_ALL + 0.2, "win-ekstrak", null],
  [EXTRACT_KLIK + 0.3, "win-hasil", null, "pudar"],
  [t("ekstrak", "Mac") - 0.15, "finder-zip", null, "pudar"],
  [DUA_KLIK + 0.35, "finder-folder", null],
  [ISI_KLIK + 0.35, "finder-isi", null],
  [SEMUA_A + 0.15, "finder-semua", null],
  [DOK_KLIK + 0.2, "finder-dokumen", null],
  [LAMA_KLIK + 0.35, "finder-lama", null],
  [TEMPEL + 0.3, "finder-ganti", null],
  [CENTANG_KLIK + 0.1, "finder-ganti-cek", null],
  [GANTI_KLIK + 0.3, "finder-lama-baru", null, "pudar"],
  [BARU_KLIK + 0.15, "tab-baru", "baru", "tab"],
  [OMNI_KLIK + 0.1, "tab-baru", "ketik-0"],
  ...Array.from({ length: KETIK_N }, (_, i) => [KETIK_A + ((KETIK_B - KETIK_A) * (i + 1)) / KETIK_N, "tab-baru", "ketik-" + (i + 1)]),
  [ENTER + 0.2, "ext-lama", "ext", "pudar"],
  [MUAT_KLIK + 0.3, "ext-baru", "ext"],
  [TAB1_KLIK + 0.15, "nk-mulai", "studio-2", "tab"],
  [RELOAD_KLIK + 0.3, "ed-kode-baru", "studio-2", "pudar"],
  [TAB2_KLIK + 0.15, "nk-baru", "studio-2"],
  [t("pastikan", "Buka") - 0.45, "nk-baru-gulir", "studio-2", "pudar"],
  [BANTUAN2_KLIK + 0.25, "nk-baru-bantuan", "studio-2"],
  [CEK2_KLIK + 0.1, "nk-baru-cek", "studio-2"],
  [CEK2_KLIK + 0.7, "nk-baru-bantuan", "studio-2"],
  [t("habis") - 0.3, "nk-banner-2", "studio-2", "pudar"],
  [UPDATE2_KLIK + 0.25, "nk-member", "studio-2"],
  [t("habis", "sudah") - 0.15, "nk-habis", "studio-2", "pudar"],
  [t("habis", "lalu") - 0.25, "nk-banner-2", "studio-2", "pudar"],
  [t("tutup") - 0.3, "nk-baru", "studio-2", "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => layar.layar[gambar].penuh
  ? <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: JH }} />
  : (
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
const HEAD = kotak("nk-baru", "head"), BEKAS_BANNER = [HEAD[0] + 12, HEAD[1] + HEAD[3] + 8, HEAD[2] - 24, 120];
const SOROT = [
  [kotak("ed-kode", "tab"), "Panel NikahKit", t("kapan", "panel") - 0.1, t("kapan", null, true) + 0.2, { radius: 6, pad: 4 }],
  [kotak("ed-kode", "tab"), "Tab NikahKit", t("banner", "lalu") - 0.1, TAB_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-banner", "banner"), "Banner kuning: versi baru tersedia", t("banner", "muncul") - 0.1, t("banner", "beserta") - 0.1, { radius: 8, pad: 4 }],
  [kotak("nk-banner", "versi"), "Versi yang kamu pakai", t("banner", "beserta"), t("cek") - 0.3, { radius: 6, pad: 6 }],
  [kotak("nk-gulir", "bantuan"), "Bantuan (gulir ke bawah menu kiri)", t("cek", "Klik") - 0.1, BANTUAN_KLIK + 0.2, { radius: 8, pad: 2 }],
  [kotak("nk-bantuan", "cek"), "Cek update", t("cek", "lalu") - 0.1, CEK_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("nk-bantuan", "kotak"), "Versi baru tersedia", CEK_KLIK + 0.75, t("update") - 0.5, { radius: 8, pad: 4 }],
  [kotak("nk-banner", "update"), "Update", t("update") - 0.1, UPDATE_KLIK + 0.25, { radius: 8, pad: 4 }],
  [kotak("nk-mulai-unduh", "gelembung"), "nikahkit.zip di folder Unduhan", t("update", "Chrome") - 0.1, t("petunjuk") - 0.3, { radius: 12, pad: 4 }],
  [kotak("nk-mulai", "hint"), "Petunjuk singkat", t("petunjuk", "petunjuk") - 0.1, t("petunjuk", "ekstrak") - 0.15, { radius: 6, pad: 6 }],
  [kotak("bilah-studio-unduh", "unduh"), "Ikon unduhan", t("ekstrak") - 0.05, IKON_KLIK + 0.2, { radius: 17, pad: 3 }],
  [kotak("nk-mulai-unduh", "folder"), "Buka folder", IKON_KLIK + 0.3, FOLDER_KLIK + 0.2, { radius: 16, pad: 3 }],
  [kotak("win-zip", "zip"), "Windows: klik kanan", t("ekstrak", "Windows") - 0.1, KANAN_KLIK + 0.12, { radius: 6 }],
  [kotak("win-menu", "extractAll"), "Extract All... (Ekstrak Semua...)", t("ekstrak", "pilih") - 0.1, EXTRACT_ALL + 0.2, { radius: 6 }],
  [kotak("win-ekstrak", "extract"), "Extract", t("ekstrak", "lalu") - 0.1, EXTRACT_KLIK + 0.2, { radius: 4, pad: 4 }],
  [kotak("finder-zip", "nama"), "Mac: klik dua kali", t("ekstrak", "cukup") - 0.1, DUA_KLIK + 0.3, { radius: 8 }],
  [kotak("finder-folder", "folder"), "Folder NikahKit yang baru", DUA_KLIK + 0.45, ISI_KLIK + 0.3, { radius: 8 }],
  [kotak("finder-semua", "isi"), "Semua isi terpilih", SEMUA_A + 0.3, t("tempel") - 0.2, { radius: 8, pad: -6 }],
  [kotak("finder-semua", "dokumen"), "Dokumen", t("tempel") - 0.05, DOK_KLIK + 0.2, { radius: 6 }],
  [kotak("finder-dokumen", "nk"), "Folder NikahKit lama", DOK_KLIK + 0.3, LAMA_KLIK + 0.3, { radius: 8 }],
  [kotak("finder-ganti", "dialog"), "File sudah ada", TEMPEL + 0.4, t("tempel", "pilih") - 0.1, { radius: 12, pad: 4 }],
  [kotak("finder-ganti", "semua"), "Terapkan ke semua", t("tempel", "pilih") - 0.05, CENTANG_KLIK + 0.2, { radius: 6, pad: 5 }],
  [kotak("finder-ganti", "ganti"), "Ganti (Windows: Replace the files in the destination)", CENTANG_KLIK + 0.25, GANTI_KLIK + 0.2, { radius: 7, pad: 4 }],
  [kotak("bilah-baru", "tabBaru"), "Tab baru", t("ext") - 0.1, BARU_KLIK + 0.2, { radius: 14, pad: 2 }],
  [OMNI_KETIK, "chrome://extensions", OMNI_KLIK - 0.1, ENTER + 0.2, { radius: 17, pad: 4 }],
  [kotak("ext-lama", "kartu"), "Kartu NikahKit", t("muat") - 0.05, t("muat", "klik") - 0.05, { radius: 12, pad: 4 }],
  [kotak("ext-lama", "muatUlang"), "Muat ulang (panah melingkar)", t("muat", "klik"), MUAT_KLIK + 0.25, { radius: 14, pad: 8 }],
  [kotak("ext-baru", "versi"), "Versi baru", t("muat", "Nomor") - 0.1, t("reload") - 0.25, { radius: 6, pad: 6 }],
  [kotak("bilah-studio-2", "tab1"), "Tab editor Scalev", t("reload") - 0.05, TAB1_KLIK + 0.2, { radius: 10, pad: 0 }],
  [kotak("bilah-studio-2", "muat"), "Muat ulang halaman", t("reload", "muat") - 0.3, RELOAD_KLIK + 0.25, { radius: 16, pad: 2 }],
  [kotak("ed-kode-baru", "tab"), "Tab NikahKit", t("reload", "lalu") - 0.1, TAB2_KLIK + 0.2, { radius: 6, pad: 4 }],
  [BEKAS_BANNER, "Banner versi baru sudah hilang", t("reload", "Banner") - 0.1, t("pastikan") - 0.3, { radius: 8 }],
  [kotak("nk-baru-gulir", "bantuan"), "Bantuan", t("pastikan", "Buka") - 0.05, BANTUAN2_KLIK + 0.2, { radius: 8, pad: 2 }],
  [kotak("nk-baru-bantuan", "cek"), "Cek update", t("pastikan", "dan") - 0.1, CEK2_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("nk-baru-bantuan", "hint"), "Sudah versi terbaru.", t("pastikan", "Tertulis") - 0.1, t("habis") - 0.35, { radius: 6, pad: 6 }],
  [kotak("nk-banner-2", "update"), "Update", t("habis", "klik") - 0.1, UPDATE2_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("nk-member", "hint"), "Khusus member aktif", t("habis", "Khusus") - 0.1, t("habis", "sudah") - 0.25, { radius: 6, pad: 6 }],
  [kotak("nk-habis", "note"), "Langganan habis", t("habis", "sudah") + 0.2, t("habis", "Perpanjang") - 0.1, { radius: 6, pad: 4 }],
  [kotak("nk-habis", "pilih"), "Perpanjang lewat Pilih paket", t("habis", "Perpanjang") - 0.05, t("habis", "lalu") - 0.3, { radius: 8, pad: 4 }],
  [kotak("nk-banner-2", "update"), "Lalu klik Update lagi", t("habis", "lalu") - 0.05, t("tutup") - 0.4, { radius: 8, pad: 4 }],
];
// Penunjuk: [detik tiba, x, y, klik (true) atau klik dua kali ("dua")]; bergerak 0,6 detik ke titik berikutnya.
const KURSOR = [
  [0, 760, 520],
  [TAB_KLIK, ...di("ed-kode", "tab"), true],
  [BANTUAN_KLIK, ...di("nk-gulir", "bantuan"), true],
  [CEK_KLIK, ...di("nk-bantuan", "cek"), true],
  [UPDATE_KLIK, ...di("nk-banner", "update"), true],
  [IKON_KLIK, ...di("bilah-studio-unduh", "unduh"), true],
  [FOLDER_KLIK, ...di("nk-mulai-unduh", "folder"), true],
  [KANAN_KLIK, ...di("win-zip", "zip"), true],
  [EXTRACT_ALL, ...di("win-menu", "extractAll"), true],
  [EXTRACT_KLIK, ...di("win-ekstrak", "extract"), true],
  [DUA_KLIK, ...di("finder-zip", "zip"), "dua"],
  [ISI_KLIK, ...di("finder-folder", "folder"), "dua"],
  [DOK_KLIK, ...di("finder-semua", "dokumen"), true],
  [LAMA_KLIK, ...di("finder-dokumen", "nk"), "dua"],
  [CENTANG_KLIK, kotak("finder-ganti", "semua")[0] + 7, di("finder-ganti", "semua")[1], true],
  [GANTI_KLIK, ...di("finder-ganti", "ganti"), true],
  [BARU_KLIK, ...di("bilah-baru", "tabBaru"), true],
  [OMNI_KLIK, 300, 63, true],
  [MUAT_KLIK, ...di("ext-lama", "muatUlang"), true],
  [TAB1_KLIK, ...di("bilah-studio-2", "tab1"), true],
  [RELOAD_KLIK, ...di("bilah-studio-2", "muat"), true],
  [TAB2_KLIK, ...di("ed-kode-baru", "tab"), true],
  [BANTUAN2_KLIK, ...di("nk-baru-gulir", "bantuan"), true],
  [CEK2_KLIK, ...di("nk-baru-bantuan", "cek"), true],
  [UPDATE2_KLIK, ...di("nk-banner-2", "update"), true],
  [t("habis", "Perpanjang") + 0.3, ...di("nk-habis", "pilih")],
  [t("habis", "lalu") + 0.3, ...di("nk-banner-2", "update")],
  [t("tutup"), 760, 520],
];
const KLIK = KURSOR.filter((k) => k[3]).flatMap(([s, x, y, k]) => (k === "dua" ? [[s - 0.12, x, y], [s, x, y]] : [[s, x, y]]));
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 200, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", null, true) + 0.8);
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
const KARTU = { petunjuk: [t("petunjuk", "ekstrak") - 0.1, t("ekstrak") - 0.3], jangan: [t("jangan") - 0.05, t("ext") - 0.3] };
const PIL = [
  [RotateCw, "Untuk NikahKit yang dipasang lewat Load unpacked", t("buka", "Di") - 0.1, t("kapan") - 0.25],
  [Sparkles, "Versi baru: perbaikan dan fitur baru", t("kapan") - 0.05, t("kapan", "panel") - 0.2],
  [Keyboard, "Pilih semua: Ctrl + A (Mac: Command + A)", SEMUA_A - 0.05, SALIN - 0.15],
  [Keyboard, "Salin: Ctrl + C (Mac: Command + C)", SALIN - 0.05, t("tempel") - 0.2],
  [Keyboard, "Tempel: Ctrl + V (Mac: Command + V)", TEMPEL - 0.05, CENTANG_KLIK - 0.2],
  [CreditCard, "Perpanjang paket dulu, lalu klik Update lagi", t("habis", "Perpanjang") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Kartu dari={KARTU.petunjuk[0]} sampai={KARTU.petunjuk[1]}>
      <KepalaKartu>Petunjuk update</KepalaKartu>
      <Butir dari={t("petunjuk", "ekstrak")} Ikon={FolderOpen} warna={WARNA.oranyeTua} teks="1. Ekstrak ZIP" />
      <Butir dari={t("petunjuk", "timpa")} Ikon={Wrench} warna={WARNA.oranyeTua} teks="2. Timpa isi folder NikahKit" />
      <Butir dari={t("petunjuk", "lalu")} Ikon={RotateCw} warna={WARNA.oranyeTua} teks="3. Klik ↻ di chrome://extensions" />
    </Kartu>
    <Kartu dari={KARTU.jangan[0]} sampai={KARTU.jangan[1]}>
      <KepalaKartu>Login dan undangan tetap aman</KepalaKartu>
      <Butir dari={t("jangan", "hapus")} Ikon={CircleX} warna="#c0392b" teks="Hapus (Remove), lalu pasang di folder lain" />
      <Butir dari={t("jangan", "Cukup")} teks="Timpa isi folder NikahKit yang lama" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara ----
export const LANGKAH = ["Cek versi", "Unduh", "Ekstrak", "Timpa", "Muat ulang", "Cek"];
export const JUDUL = [
  [0, 0, "Update NikahKit"],
  [t("kapan"), 0, "Kapan perlu update?"],
  [t("banner"), 1, "Banner versi baru"],
  [t("cek"), 1, "Cek sendiri lewat Bantuan"],
  [t("update"), 2, "Klik Update"],
  [t("petunjuk"), 2, "Petunjuk singkat"],
  [t("ekstrak"), 3, "Buka folder Unduhan"],
  [t("ekstrak", "Windows"), 3, "Windows: Extract All"],
  [t("ekstrak", "Mac"), 3, "Mac: klik dua kali"],
  [t("salin"), 4, "Salin isi folder baru"],
  [t("tempel"), 4, "Tempel di folder lama"],
  [t("jangan"), 4, "Cukup timpa, jangan pindah folder"],
  [t("ext"), 5, "Buka chrome://extensions"],
  [t("muat"), 5, "Muat ulang NikahKit"],
  [t("reload"), 6, "Cek di editor Scalev"],
  [t("pastikan"), 6, "Sudah versi terbaru"],
  [t("habis"), 6, "Khusus member aktif?"],
  [t("tutup"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, ketik: 0.25, tempel: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...LAYAR.filter(([, , b]) => b && b.startsWith("ketik-") && b !== "ketik-0").filter((_, i) => i % 2 === 0).map(([s]) => [s, "ketik"]),
  [UPDATE_KLIK + 0.35, "notifikasi"], [TEMPEL, "tempel"], [SALIN, "tempel"],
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

export const NkUpdateEkstensi = () => {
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
