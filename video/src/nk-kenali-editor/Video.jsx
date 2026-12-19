// Video panduan "NikahKit: Kenali editor", lanskap 1920x1080 (NkKenaliEditor; dirender 4K dengan --scale=2). Gaya video
// Kreator (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis
// langkah dan judul di atas, teks narasi di bawah. Editor = panel NikahKit asli di editor Scalev tiruan, katalog template,
// pratinjau Kenang Krisan, dan Konten asli (rekam-layar.mjs, layar.json); daftar Landing Pages dan bingkai editor = replika
// dengan data contoh (studio.mjs). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-kenali-editor` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Eye, ListChecks, Puzzle, Save, TriangleAlert, Video as IkonVideo } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-kenali-editor";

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
const L = { ...TATA.lanskap, langkah: { x0: 560, x1: 1360, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const NAMA_KLIK = t("halaman", "Rani"), TAB_KLIK = t("tab", "NikahKit") + 0.1, KARTU_KLIK = t("pilih", "Krisan");
const KONTEN_KLIK = t("konten", "Konten") + 0.1, MEMPELAI_KLIK = t("ketik", "Mempelai") + 0.1, SIMPAN_KLIK = t("simpan", "Simpan");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "lp", "lp"],
  [NAMA_KLIK + 0.3, "kode", "studio", "tab"],
  [TAB_KLIK + 0.2, "cek", "studio", "pudar"],
  [t("muncul") - 0.1, "tpl", "studio", "pudar"],
  [KARTU_KLIK + 0.3, "kenang", "studio", "pudar"],
  [t("alat") - 0.1, "alat", "studio", "pudar"],
  [t("kepala") - 0.3, "kenang", "studio", "pudar"],
  [KONTEN_KLIK + 0.25, "konten", "studio", "pudar"],
  [MEMPELAI_KLIK + 0.25, "mempelai", "studio", "pudar"],
  [t("ketik", "Rani"), "menulis", "studio"],
  [t("pratinjau") - 0.3, "tersimpan", "studio", "pudar"],
  [t("status", "Menulis"), "menulis-2", "studio"],
  [t("status", "tertulis"), "tersimpan-2", "studio", "pudar"],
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
const MENU6 = (n) => gabung(kotak(n, "rel-template"), kotak(n, "rel-konten"));
const SOROT = [
  [kotak("lp", "nama"), "Undangan Rani & Dimas", t("halaman", "klik") - 0.1, NAMA_KLIK + 0.2, { radius: 6 }],
  [kotak("kode", "mode"), "Editor halaman Scalev, HTML Mode", t("editor") + 0.1, t("editor", "Di") - 0.1, { radius: 6 }],
  [gabung(kotak("kode", "tabCode"), kotak("kode", "tabSettings")), "Tab bawaan Scalev", t("editor", "Di"), t("editor", "ditambah") - 0.1, { radius: 8 }],
  [kotak("kode", "tabNk"), "Tab dari ekstensi", t("editor", "ditambah"), TAB_KLIK + 0.2, { radius: 8 }],
  [kotak("cek", "cek"), "Memeriksa akses...", t("tab", "Sebentar") - 0.1, t("muncul") - 0.2, { radius: 6 }],
  [gabung(kotak("tpl", "menu"), kotak("tpl", "panel")), "Menu dan panel", t("muncul") + 0.1, t("menu") - 0.2, { radius: 4, pad: 2 }],
  [MENU6("tpl"), "Enam menu", t("menu", "enam") - 0.1, t("abu") - 0.2, { radius: 6 }],
  [kotak("tpl", "rel-template"), "Bisa diklik", t("abu", "Template") - 0.1, t("abu", "Media") - 0.05, { radius: 6 }],
  [kotak("tpl", "rel-media"), "Bisa diklik", t("abu", "Media"), t("abu", "Menu") - 0.1, { radius: 6 }],
  [gabung(kotak("tpl", "rel-gaya"), kotak("tpl", "rel-konten")), "Masih abu-abu", t("abu", "Menu"), t("pilih") - 0.2, { radius: 6 }],
  [kotak("tpl", "kartu"), "Kenang Krisan", t("pilih", "klik") - 0.1, KARTU_KLIK + 0.2, { radius: 8 }],
  [MENU6("kenang"), "Semua menu terbuka", t("terbuka") + 0.1, t("terbuka", "pratinjau") - 0.1, { radius: 6 }],
  [kotak("kenang", "pv"), "Pratinjau", t("terbuka", "pratinjau"), t("alat") - 0.25, { radius: 4 }],
  [kotak("alat", "bagikan"), "Bagikan", t("alat", "Bagikan") - 0.1, t("alat", "Urungkan") - 0.1, { radius: 6 }],
  [kotak("alat", "urung"), "Urungkan dan Ulangi", t("alat", "Urungkan"), t("alat", "ukuran") - 0.1, { radius: 6 }],
  [kotak("alat", "ukuran"), "Ukuran pratinjau", t("alat", "ukuran"), t("alat", "Klik") - 0.1, { radius: 6 }],
  [kotak("alat", "klik"), "Klik aktif", t("alat", "Klik"), t("alat", "Kosongkan") - 0.1, { radius: 6 }],
  [kotak("alat", "kosongkan"), "Kosongkan", t("alat", "Kosongkan"), t("alat", "Bantuan") - 0.1, { radius: 6 }],
  [kotak("alat", "bantuan"), "Bantuan", t("alat", "Bantuan"), t("kepala") - 0.4, { radius: 6 }],
  [kotak("kenang", "inbox"), "Pesanan masuk", t("kepala", "Pesanan") - 0.1, t("kepala", "dan") - 0.05, { radius: 8 }],
  [kotak("kenang", "akun"), "Paketmu", t("kepala", "dan"), t("konten") - 0.2, { radius: 18 }],
  [kotak("kenang", "rel-konten"), "Konten", t("konten", "klik") - 0.1, KONTEN_KLIK + 0.2, { radius: 6 }],
  [kotak("konten", "body"), "Bagian undangan", t("konten", "Daftar"), t("konten", "masing") - 0.1, { radius: 4, pad: 2 }],
  [kotak("konten", "terisi"), "Terisi atau Belum diisi", t("konten", "masing"), t("ketik") - 0.2, { radius: 10 }],
  [kotak("konten", "mempelai"), "Mempelai", t("ketik") - 0.05, MEMPELAI_KLIK + 0.2, { radius: 6 }],
  [kotak("mempelai", "nama"), "Nama lengkap mempelai wanita", t("ketik", "lalu"), t("pratinjau") - 0.35, { radius: 6 }],
  [kotak("tersimpan", "pvNama"), "Langsung tampil", t("pratinjau") + 0.1, t("status") - 0.2, { radius: 6 }],
  [kotak("tersimpan", "foot"), "Status simpan", t("status", "tulisan") - 0.1, t("status", "Menulis") - 0.2, { radius: 4 }],
  [kotak("menulis-2", "foot"), "Menulis...", t("status", "Menulis") - 0.1, t("status", "tertulis") - 0.1, { radius: 4 }],
  [kotak("tersimpan-2", "foot"), "Tersimpan", t("status", "tertulis"), t("simpan", "Jadi") - 0.1, { radius: 4 }],
  [kotak("tersimpan-2", "simpan"), "Simpan", t("simpan", "Jadi"), SIMPAN_KLIK + 0.25, { radius: 6 }],
  [kotak("tersimpan-2", "terbitkan"), "Simpan & Terbitkan", t("kenapa", "Tamu") - 0.1, t("ringkas") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 520],
  [NAMA_KLIK, ...tengah(kotak("lp", "nama")), true],
  [TAB_KLIK, ...tengah(kotak("kode", "tabNk")), true],
  [t("muncul") + 0.5, 300, 560],
  [KARTU_KLIK, ...tengah(kotak("tpl", "kartu")), true],
  [t("alat") + 0.6, 560, 500],
  [KONTEN_KLIK, ...tengah(kotak("kenang", "rel-konten")), true],
  [MEMPELAI_KLIK, ...tengah(kotak("konten", "mempelai")), true],
  [t("ketik", "Rani"), ...tengah(kotak("mempelai", "nama"))],
  [t("pratinjau") + 0.6, 1080, 560],
  [SIMPAN_KLIK, ...tengah(kotak("tersimpan-2", "simpan")), true],
  [t("kenapa", "Tamu"), ...tengah(kotak("tersimpan-2", "terbitkan"))],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("lanjut") - 0.05), b = fr(t("lanjut", null, true) + 0.6);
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
  [Puzzle, "Menumpang di editor halaman Scalev", t("apa", "Ia") - 0.1, t("syarat") - 0.25],
  [ListChecks, "NikahKit terpasang, sudah masuk, halaman sudah dibuat", t("syarat", "pastikan") - 0.1, t("halaman") - 0.25],
  [IkonVideo, "Caranya: video Pilih template", t("pilih", "Caranya") - 0.1, t("terbuka") - 0.25],
  [Save, "Tersimpan = di kode halaman, belum di Scalev", t("simpan") + 0.1, t("simpan", "Jadi") - 0.2],
  [TriangleAlert, "Tutup tab sebelum Simpan? Perubahan bisa hilang", t("kenapa") + 0.1, t("kenapa", "Tamu") - 0.2],
  [Eye, "Tamu melihat undangan setelah Simpan & Terbitkan", t("kenapa", "Tamu"), t("ringkas") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Buka", "NikahKit", "Menu", "Konten", "Simpan"];
export const JUDUL = [
  [0, 0, "Kenali editor NikahKit"],
  [t("apa"), 0, "Menumpang di editor Scalev"],
  [t("syarat"), 0, "Sebelum mulai"],
  [t("halaman"), 1, "Buka halaman undangan"],
  [t("editor"), 1, "Deretan tab editor"],
  [t("tab"), 2, "Klik tab NikahKit"],
  [t("menu"), 3, "Enam menu"],
  [t("abu"), 3, "Pilih template dulu"],
  [t("terbuka"), 3, "Menu dan pratinjau"],
  [t("alat"), 3, "Alat di bawah menu"],
  [t("kepala"), 3, "Kepala panel"],
  [t("konten"), 4, "Isi data di Konten"],
  [t("pratinjau"), 4, "Lihat pratinjau"],
  [t("status"), 5, "Tunggu Tersimpan"],
  [t("simpan"), 5, "Simpan di Scalev"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , dari]) => [dari, "muncul"]),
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

export const NkKenaliEditor = () => {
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
