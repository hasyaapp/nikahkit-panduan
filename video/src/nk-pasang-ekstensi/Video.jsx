// Video panduan "NikahKit: Unduh, ekstrak, dan pasang lewat Load unpacked", lanskap 1920x1080 (NkPasangEkstensi; dirender 4K
// dengan --scale=2). Gaya Kreator (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Halaman Cara pasang NikahKit = halaman asli; panel NikahKit =
// NikahKit asli di editor Scalev replika; Google, Finder, File Explorer, Extensions Chrome, pemilih folder, dan dasbor Scalev
// = replika dengan data contoh (rekam-layar.mjs, layar.json). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js):
// narasi baru cukup `node alat/waktu.mjs nk-pasang-ekstensi` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Kursor/Pil/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat seri lain
// dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { FilePlus, FolderLock, Laptop, PackageOpen, RotateCw } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-pasang-ekstensi";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan; "kata#2" = kemunculan kedua) mulai diucapkan di kalimat `id`; `akhir` = saat kata itu selesai.
// Tanpa kata: awal (atau akhir) kalimat.
function t(id, kata, akhir) {
  const k = K[id];
  if (!k) throw new Error(`kalimat "${id}" tidak ada di waktu.json`);
  if (!kata) return akhir ? k.selesai : k.mulai;
  const [w0, ke = 1] = kata.split("#");
  const w = k.kata.filter(([x]) => norm(x).startsWith(norm(w0)))[ke - 1];
  if (!w) throw new Error(`kata "${kata}" tidak ada di kalimat "${id}"`);
  return akhir ? w[2] : w[1];
}
const fr = (s) => Math.round(s * FPS);
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);
// Omnibox: dari ikon cari sampai sesudah alamat.
const omni = (bilah) => { const u = kotak("bilah-" + bilah, "url"); return [u[0] - 34, u[1] + u[3] / 2 - 17, Math.min(u[2] + 52, JW - 290), 34]; };
const OMNI_KETIK = [124, 46, JW - 256, 34], IKON_UNDUH = kotak("bilah-pasang-unduh", "unduh");

// ---- Klik ----
const UNDUH_KLIK = t("unduh", "Unduh") + 0.1, AKUN_KLIK = t("google", "akun") + 0.15;
const IKON_KLIK = t("folder", "unduhan") + 0.1, FOLDER_KLIK = t("folder", "folder") + 0.1;
const DUA_KLIK = t("mac", "dua"), KANAN_KLIK = t("windows", "kanan"), EXTRACT_ALL = t("windows", "Extract"), EXTRACT_KLIK = t("windows", "Extract#2") + 0.1;
const ISI_KLIK = t("isi", "NikahKit"), SERET_A = t("pindah", "seret"), SERET_B = t("pindah", "Dokumen") + 0.2;
const OMNI_KLIK = t("alamat", "kolom"), KETIK_A = t("alamat", "ketik", true) + 0.1, ENTER = t("alamat", "Enter") + 0.1;
const DEV_KLIK = t("dev", "Developer") + 0.1, LOAD_KLIK = t("load", "Load") + 0.1, DOK_KLIK = t("pilih", "Dokumen"), NK_KLIK = t("pilih", "sekali") + 0.15;
const SELECT_KLIK = t("select", "Select") + 0.1, LP_KLIK = t("lp", "Landing") + 0.1, HAL_KLIK = t("tab") - 0.45, TAB_KLIK = t("tab", "Klik") + 0.1;
const KETIK_N = 19, KETIK_B = Math.min(ENTER - 0.2, KETIK_A + KETIK_N * 0.07);

// ---- Urutan layar: [detik, gambar, bilah Chrome (null = jendela aplikasi lain), efek masuk] ----
const LAYAR = [
  [0, "pasang", "pasang"],
  [UNDUH_KLIK + 0.3, "google", "google", "pudar"],
  [AKUN_KLIK + 0.3, "pasang-mulai", "pasang-unduh", "pudar"],
  [IKON_KLIK + 0.1, "pasang-gelembung", "pasang-unduh"],
  [FOLDER_KLIK + 0.3, "finder-zip", null, "pudar"],
  [DUA_KLIK + 0.35, "finder-folder", null],
  [t("windows") - 0.25, "win-zip", null, "pudar"],
  [KANAN_KLIK + 0.12, "win-menu", null],
  [EXTRACT_ALL + 0.2, "win-ekstrak", null],
  [EXTRACT_KLIK + 0.3, "win-hasil", null, "pudar"],
  [t("isi") - 0.25, "finder-folder", null, "pudar"],
  [ISI_KLIK + 0.35, "finder-isi", null],
  [t("pindah") - 0.2, "finder-folder", null, "pudar"],
  [SERET_B - 0.15, "finder-seret", null],
  [SERET_B + 0.35, "finder-dokumen", null, "pudar"],
  [t("alamat") - 0.25, "pasang-mulai", "pasang-unduh", "pudar"],
  [OMNI_KLIK + 0.1, "pasang-mulai", "ketik-0"],
  ...Array.from({ length: KETIK_N }, (_, i) => [KETIK_A + ((KETIK_B - KETIK_A) * (i + 1)) / KETIK_N, "pasang-mulai", "ketik-" + (i + 1)]),
  [ENTER + 0.2, "ext", "ext", "pudar"],
  [DEV_KLIK + 0.12, "ext-dev", "ext"],
  [LOAD_KLIK + 0.25, "ext-pemilih", "ext", "pudar"],
  [NK_KLIK + 0.1, "ext-pilih", "ext"],
  [SELECT_KLIK + 0.3, "ext-nk", "ext", "pudar"],
  [t("scalev", "Buka") - 0.1, "sv-home", "sv-home", "tab"],
  [LP_KLIK + 0.3, "sv-lp", "sv-lp", "pudar"],
  [HAL_KLIK + 0.3, "ed-kode", "sv-editor", "pudar"],
  [TAB_KLIK + 0.15, "nk-gerbang", "sv-editor"],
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
const SOROT = [
  [kotak("pasang", "judul"), "Cara pasang NikahKit", t("halaman") - 0.1, t("halaman", "Tautannya") - 0.1, { radius: 8 }],
  [omni("pasang"), "Tautan ada di panduan NikahKit", t("halaman", "Tautannya"), t("unduh") - 0.2, { radius: 22, pad: 5 }],
  [kotak("pasang", "unduh"), "Unduh NikahKit", t("unduh") - 0.05, UNDUH_KLIK + 0.2, { radius: 18 }],
  [kotak("google", "akun"), "Akun Google-mu", t("google", "Klik") - 0.1, AKUN_KLIK + 0.2, { radius: 10 }],
  [kotak("pasang-mulai", "meta"), "Unduhan NikahKit dimulai", t("mulai", "unduhan") - 0.1, t("folder") - 0.2, { radius: 6, pad: 6 }],
  [IKON_UNDUH, "Ikon unduhan", t("folder") - 0.05, IKON_KLIK + 0.2, { radius: 17, pad: 3 }],
  [kotak("pasang-gelembung", "folder"), "Buka folder", t("folder", "lalu"), FOLDER_KLIK + 0.2, { radius: 16, pad: 3 }],
  [kotak("finder-zip", "nama"), "File ZIP NikahKit", t("bungkus") - 0.05, t("mac") - 0.2, { radius: 8 }],
  [kotak("finder-zip", "nama"), "Mac: klik dua kali", t("mac", "cukup") - 0.1, DUA_KLIK + 0.3, { radius: 8 }],
  [kotak("finder-folder", "folder"), "Folder NikahKit", t("mac", "Folder"), t("windows") - 0.3, { radius: 8 }],
  [kotak("win-zip", "zip"), "Windows: klik kanan", t("windows", "klik") - 0.1, KANAN_KLIK + 0.12, { radius: 6 }],
  [kotak("win-menu", "extractAll"), "Extract All... (Ekstrak Semua...)", t("windows", "pilih") - 0.1, EXTRACT_ALL + 0.2, { radius: 6 }],
  [kotak("win-ekstrak", "extract"), "Extract", t("windows", "lalu"), EXTRACT_KLIK + 0.2, { radius: 4, pad: 4 }],
  [kotak("win-hasil", "folder"), "Folder NikahKit di dalamnya", t("windows", "Buka"), t("isi") - 0.3, { radius: 6 }],
  [kotak("finder-folder", "folder"), "Buka folder NikahKit", t("isi") - 0.05, ISI_KLIK + 0.3, { radius: 8 }],
  [kotak("finder-isi", "nama"), "manifest.json", t("isi", "harus") - 0.1, t("pindah") - 0.25, { radius: 8 }],
  [kotak("finder-folder", "folder"), "Seret folder ini", t("pindah") - 0.05, SERET_A + 0.1, { radius: 8 }],
  [kotak("finder-dokumen", "nama"), "Simpan di Dokumen", SERET_B + 0.5, t("kenapa") + 0.3, { radius: 8 }],
  [OMNI_KETIK, "chrome://extensions", OMNI_KLIK - 0.1, ENTER + 0.2, { radius: 17, pad: 4 }],
  [kotak("ext", "dev"), "Developer mode", t("dev", "kanan") - 0.1, DEV_KLIK + 0.2, { radius: 14, pad: 6 }],
  [kotak("ext-dev", "alat"), "Tombol baru muncul", DEV_KLIK + 0.5, t("load") - 0.2, { radius: 6 }],
  [kotak("ext-dev", "load"), "Load unpacked (Muat yang belum dibuka)", t("load") - 0.05, LOAD_KLIK + 0.3, { radius: 18 }],
  [kotak("ext-pemilih", "dokumen"), "Dokumen", t("pilih", "Masuk") - 0.1, DOK_KLIK + 0.3, { radius: 6 }],
  [kotak("ext-pilih", "nk"), "Klik sekali folder NikahKit", t("pilih", "lalu"), t("select") - 0.15, { radius: 4 }],
  [kotak("ext-pilih", "select"), "Select", t("select") - 0.05, SELECT_KLIK + 0.25, { radius: 7, pad: 4 }],
  [kotak("ext-nk", "kartu"), "NikahKit terpasang", t("kartu") + 0.1, t("kartu", "Artinya") - 0.1, { radius: 12, pad: 4 }],
  [kotak("ext-nk", "kartuTog"), "Sakelar biru menyala", t("kartu", "Artinya"), t("scalev") - 0.2, { radius: 12, pad: 6 }],
  [omni("sv-home"), "app.scalev.com", t("scalev", "Buka"), t("scalev", "Kalau") - 0.1, { radius: 22, pad: 5 }],
  [kotak("sv-home", "landing"), "Landing Pages", t("lp") - 0.05, LP_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-lp", "baris"), "Halaman undangan HTML Mode", t("lp", "lalu"), HAL_KLIK + 0.3, { radius: 4 }],
  [kotak("ed-kode", "nikahkit"), "Tab NikahKit", t("tab", "sekarang") - 0.1, TAB_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-gerbang", "note"), "Masuk ke NikahKit", t("gerbang") - 0.05, t("gerbang", "dengan") - 0.1, { radius: 6 }],
  [kotak("nk-gerbang", "google"), "Masuk dengan Google", t("gerbang", "dengan"), t("lanjut") - 0.25, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik (true) atau klik dua kali ("dua")]; bergerak 0,6 detik ke titik berikutnya.
const KURSOR = [
  [0, 900, 520],
  [UNDUH_KLIK, ...tengah(kotak("pasang", "unduh")), true],
  [AKUN_KLIK, ...tengah(kotak("google", "akun")), true],
  [IKON_KLIK, ...tengah(IKON_UNDUH), true],
  [FOLDER_KLIK, ...tengah(kotak("pasang-gelembung", "folder")), true],
  [DUA_KLIK, ...tengah(kotak("finder-zip", "zip")), "dua"],
  [KANAN_KLIK, ...tengah(kotak("win-zip", "zip")), true],
  [EXTRACT_ALL, ...tengah(kotak("win-menu", "extractAll")), true],
  [EXTRACT_KLIK, ...tengah(kotak("win-ekstrak", "extract")), true],
  [ISI_KLIK, ...tengah(kotak("finder-folder", "folder")), "dua"],
  [SERET_A, ...tengah(kotak("finder-folder", "folder"))],
  [SERET_B, ...tengah(kotak("finder-seret", "dokumen"))],
  [OMNI_KLIK, 300, 63, true],
  [DEV_KLIK, ...tengah(kotak("ext", "tog")), true],
  [LOAD_KLIK, ...tengah(kotak("ext-dev", "load")), true],
  [DOK_KLIK, ...tengah(kotak("ext-pemilih", "dokumen")), true],
  [NK_KLIK, ...tengah(kotak("ext-pemilih", "nk")), true],
  [SELECT_KLIK, ...tengah(kotak("ext-pilih", "select")), true],
  [t("kartu", "sakelar"), ...tengah(kotak("ext-nk", "kartuTog"))],
  [LP_KLIK, ...tengah(kotak("sv-home", "landing")), true],
  [HAL_KLIK, ...tengah(kotak("sv-lp", "nama")), true],
  [TAB_KLIK, ...tengah(kotak("ed-kode", "nikahkit")), true],
  [t("gerbang", "dengan"), ...tengah(kotak("nk-gerbang", "google"))],
];
const KLIK = KURSOR.filter((k) => k[3]).flatMap(([s, x, y, k]) => (k === "dua" ? [[s - 0.12, x, y], [s, x, y]] : [[s, x, y]]));
const PANAH = 1.35;
function Kursor() {
  const f = useCurrentFrame(), u = 1 / S;
  const i = Math.max(0, KURSOR.findLastIndex(([s]) => fr(s) <= f)), a = KURSOR[i], b = KURSOR[i + 1];
  let [x, y] = [a[1], a[2]];
  if (b) { const p = antara(f, Math.max(fr(a[0]), fr(b[0] - 0.6)), fr(b[0]), 0, 1, halus); x += (b[1] - x) * p; y += (b[2] - y) * p; }
  const k = PANAH * u, seret = f >= fr(SERET_A) && f <= fr(SERET_B);
  return (
    <>
      {seret ? <svg viewBox="0 0 80 64" style={{ position: "absolute", left: x - 30, top: y - 20, width: 64, height: 51, opacity: 0.75, zIndex: 8 }}>
        <path d="M4 10a6 6 0 0 1 6-6h18l6 6h36a6 6 0 0 1 6 6v4H4z" fill="#3d8ee0" /><rect x="4" y="16" width="72" height="44" rx="6" fill="#5fa8f0" /></svg> : null}
      <svg viewBox="0 0 16 24" style={{ position: "absolute", left: x - 1.5 * k, top: y - 1.5 * k, width: 16 * k, height: 24 * k, zIndex: 9, overflow: "visible",
        filter: `drop-shadow(0 ${u}px ${2 * u}px rgba(0,0,0,.35))` }}>
        <path d="M1.5 1.5V19.2l4.2-3.9 2.9 6.6 2.9-1.3-2.8-6.3h5.5z" fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </>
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
const Sisipan = () => (
  <>
    <Pil Ikon={Laptop} teks="Chrome di laptop atau komputer, bukan HP" dari={t("perlu") - 0.1} sampai={t("halaman") - 0.25} y={PIL_Y} />
    <Pil Ikon={PackageOpen} teks="Unduh cukup dengan akun Google, paket belum perlu" dari={t("google", "Untuk") - 0.1} sampai={t("mulai") - 0.25} y={PIL_Y} />
    <Pil Ikon={FolderLock} teks="Jangan hapus atau pindahkan folder NikahKit lagi" dari={t("kenapa") - 0.1} sampai={t("alamat") - 0.3} y={PIL_Y} />
    <Pil Ikon={RotateCw} teks="Editor sudah terbuka? Muat ulang (F5 atau Cmd+R)" dari={t("scalev", "Kalau") - 0.1} sampai={t("lp") - 0.2} y={PIL_Y} />
    <Pil Ikon={FilePlus} teks="Belum punya? Video Buat halaman undangan di Scalev" dari={t("belum") - 0.1} sampai={t("tab") - 0.6} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara ----
export const LANGKAH = ["Unduh", "Ekstrak", "Pindahkan", "Pasang", "Cek"];
export const JUDUL = [
  [0, 0, "Pasang NikahKit"],
  [t("apa"), 0, "Apa itu NikahKit?"],
  [t("halaman"), 1, "Buka halaman Cara pasang NikahKit"],
  [t("unduh"), 1, "Unduh NikahKit"],
  [t("folder"), 1, "Buka folder Unduhan"],
  [t("bungkus"), 2, "Ekstrak ZIP"],
  [t("mac"), 2, "Mac: klik dua kali"],
  [t("windows"), 2, "Windows: Extract All"],
  [t("isi"), 2, "Cek isi folder NikahKit"],
  [t("pindah"), 3, "Pindahkan ke Dokumen"],
  [t("alamat"), 4, "Buka chrome://extensions"],
  [t("dev"), 4, "Nyalakan Developer mode"],
  [t("load"), 4, "Load unpacked"],
  [t("pilih"), 4, "Pilih folder NikahKit"],
  [t("kartu"), 4, "NikahKit terpasang"],
  [t("scalev"), 5, "Cek di editor Scalev"],
  [t("tab"), 5, "Tab NikahKit"],
  [t("hasil"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, ketik: 0.25, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...LAYAR.filter(([, , b]) => b && b.startsWith("ketik-") && b !== "ketik-0").filter((_, i) => i % 2 === 0).map(([s]) => [s, "ketik"]),
  [AKUN_KLIK + 0.4, "notifikasi"], [t("perlu") - 0.1, "muncul"], [t("google", "Untuk") - 0.1, "muncul"], [t("kenapa") - 0.1, "muncul"], [t("scalev", "Kalau") - 0.1, "muncul"], [t("belum") - 0.1, "muncul"],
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

export const NkPasangEkstensi = () => {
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
