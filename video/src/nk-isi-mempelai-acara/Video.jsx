// Video panduan "NikahKit: Isi sampul, mempelai, dan acara" (member), lanskap 1920x1080 (NkIsiMempelaiAcara; dirender 4K
// dengan --scale=2). Gaya video Minta kursi (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit asli (nikahkit/dist) di editor
// Scalev tiruan, pratinjau Kenang Krisan asli dengan data contoh undangan baru (rekam-layar.mjs, layar.json); bingkai editor
// Scalev = replika (studio.mjs). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-isi-mempelai-acara` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Clock, Image as IkonGambar, Info, LayoutTemplate, Save, Sparkles, Video as IkonVideo } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-isi-mempelai-acara";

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
// Titik di dalam kotak isian (dekat kiri), tempat penunjuk mengklik kolom ketik.
const isian = (b) => [b[0] + Math.min(90, b[2] / 3), b[1] + b[3] / 2];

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
const KONTEN_KLIK = t("konten", "Konten") + 0.1, NAMA_KLIK = t("nama", "Nama"), ACARA_KLIK = t("acara", "Acara") + 0.1, HAPUS_KLIK = t("hapus", "sampah");
const TAMBAH_KLIK = t("tambah", "Tambah") + 0.1, BARU_KLIK = t("baru", "Nama"), SELESAI_KLIK = t("jam", "Selesai"), BENAR_KLIK = t("benar", "Perbaiki");
const SAMPUL_KLIK = t("sampulnya", "Sampul") + 0.1, SIMPAN_KLIK = t("simpan", "Simpan");

// ---- Urutan layar: [detik, gambar, efek masuk] ----
const LAYAR = [
  [0, "tpl"],
  [KONTEN_KLIK + 0.3, "konten", "pudar"],
  [NAMA_KLIK - 0.5, "nama-0", "pudar"],
  [t("nama", "Rani") + 0.1, "nama-1"],
  [t("lain") + 0.1, "wanita", "pudar"],
  [t("pria", "gulir"), "pria", "pudar"],
  [t("acara") - 0.15, "ke-acara", "pudar"],
  [ACARA_KLIK + 0.3, "acara", "pudar"],
  [t("isi", "Lalu"), "acara-isi", "pudar"],
  [t("hapus") - 0.1, "hapus-0", "pudar"],
  [HAPUS_KLIK + 0.3, "hapus-1", "pudar"],
  [TAMBAH_KLIK + 0.3, "tambah-1", "pudar"],
  [t("baru", "Pengajian") + 0.1, "tambah-2"],
  [SELESAI_KLIK + 0.3, "jam-0", "pudar"],
  [BENAR_KLIK + 0.3, "jam-1", "pudar"],
  [t("sampulnya") - 0.1, "naik", "pudar"],
  [SAMPUL_KLIK + 0.3, "sampul", "pudar"],
  [t("terisi"), "terisi", "pudar"],
];
const LAMA = { pudar: 8 };
const Jendela = ({ gambar }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
    </div>
    <Img src={staticFile(`${ASET}/layar/bilah-studio.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
function Layar() {
  const f = useCurrentFrame();
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f));
  const [s, gambar, efek] = LAYAR[i];
  const p = LAMA[efek] ? antara(f, fr(s), fr(s) + LAMA[efek], 0, 1, halus) : 1;
  const lama = i > 0 && p < 1 ? LAYAR[i - 1] : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={gambar} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] ----
const SOROT = [
  [kotak("tpl", "rel-konten"), "Konten", t("konten") - 0.05, KONTEN_KLIK + 0.2, { radius: 8 }],
  [kotak("konten", "catatan"), "Isian penting yang masih contoh", t("daftar", "Tulisan") - 0.1, t("nama") - 0.2, { radius: 6 }],
  [kotak("nama-0", "nama"), "Nama panggilan", NAMA_KLIK - 0.3, t("nama", "Rani") + 0.2, { radius: 6 }],
  [kotak("nama-1", "nama"), "Tampil di sampul", t("sampul") - 0.05, t("lain") - 0.2, { radius: 6 }],
  [gabung(kotak("wanita", "lengkap"), kotak("wanita", "ibu")), "Data orang tua dan nama lengkap", t("lain", "Nama") - 0.1, t("wafat") - 0.2, { radius: 6 }],
  [gabung(kotak("wanita", "ayahWafat"), kotak("wanita", "ibuWafat")), "Hanya bila diminta klien", t("wafat", "nyalakan") - 0.1, t("pria") - 0.2, { radius: 6 }],
  [gabung(kotak("pria", "pria"), kotak("pria", "nama")), "Mempelai Pria", t("pria", "ulangi") - 0.1, t("acara") - 0.2, { radius: 6 }],
  [kotak("ke-acara", "bar"), "Acara & Tanggal", t("acara") + 0.1, ACARA_KLIK + 0.3, { radius: 6 }],
  [kotak("acara", "pv"), "Pratinjau pindah ke acara", t("acara", "Pratinjau") - 0.1, t("zona") - 0.2, { radius: 4 }],
  [kotak("acara", "zona"), "WIB, WITA, atau WIT", t("zona") - 0.05, t("isi") - 0.2, { radius: 6 }],
  [gabung(kotak("acara-isi", "mulai"), kotak("acara-isi", "peta")), "Ganti dengan data klien", t("isi", "tanggal") - 0.1, t("hapus") - 0.25, { radius: 6 }],
  [kotak("hapus-0", "hapus"), "Hapus", t("hapus", "Hapus") - 0.1, HAPUS_KLIK + 0.25, { radius: 6 }],
  [kotak("hapus-1", "tambah"), "Tambah acara", t("tambah") - 0.05, TAMBAH_KLIK + 0.25, { radius: 6 }],
  [kotak("tambah-1", "nama"), "Nama acara", t("baru", "Klik") - 0.1, t("baru", "Pengajian") + 0.2, { radius: 6 }],
  [kotak("tambah-2", "judul"), "Judul kotak ikut berganti", t("baru", "Judul") - 0.1, t("jam") - 0.2, { radius: 6 }],
  [gabung(kotak("jam-0", "selesai"), kotak("jam-0", "galat")), "Jam selesai lebih awal", t("jam", "Kalau") - 0.1, t("benar") - 0.2, { radius: 6 }],
  [kotak("jam-1", "selesai"), "Diperbaiki: 21.00", BENAR_KLIK + 0.3, t("benar", "Acara") - 0.15, { radius: 6 }],
  [kotak("jam-1", "pvAcara"), "Acara baru di pratinjau", t("benar", "Acara") - 0.1, t("sampulnya") - 0.2, { radius: 10 }],
  [kotak("naik", "sampul"), "Sampul", t("sampulnya", "klik") - 0.1, SAMPUL_KLIK + 0.3, { radius: 6 }],
  [kotak("sampul", "pvNama"), "Rani & Dimas", t("sampulnya", "nama") - 0.1, t("foto") - 0.2, { radius: 6 }],
  [kotak("sampul", "ganti"), "Ganti foto", t("foto", "Ganti") - 0.1, t("terisi") - 0.2, { radius: 6 }],
  [gabung(kotak("terisi", "sampul"), kotak("terisi", "acara")), "Terisi", t("terisi", "Sampul") - 0.1, t("simpan") - 0.2, { radius: 8 }],
  [kotak("terisi", "kaki"), "Tersimpan", t("simpan", "Tersimpan") - 0.1, t("simpan", "lalu") - 0.1, { radius: 4 }],
  [kotak("terisi", "simpan"), "Simpan", t("simpan", "klik") - 0.1, SIMPAN_KLIK + 0.35, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 420],
  [KONTEN_KLIK, ...tengah(kotak("tpl", "rel-konten")), true],
  [t("daftar") + 0.6, ...tengah(kotak("konten", "catatan"))],
  [NAMA_KLIK, ...isian(kotak("nama-0", "nama")), true],
  [t("lain") + 0.6, ...isian(kotak("wanita", "ibu"))],
  [t("wafat", "nyalakan"), ...tengah(kotak("wanita", "ayahWafat"))],
  [t("pria", "ulangi") + 0.3, ...isian(kotak("pria", "nama"))],
  [ACARA_KLIK, ...isian(kotak("ke-acara", "bar")), true],
  [t("zona") + 0.4, ...tengah(kotak("acara", "zona")), true],
  [t("isi", "tanggal"), ...isian(kotak("acara-isi", "tempat"))],
  [HAPUS_KLIK, ...tengah(kotak("hapus-0", "hapus")), true],
  [TAMBAH_KLIK, ...tengah(kotak("hapus-1", "tambah")), true],
  [BARU_KLIK, ...isian(kotak("tambah-1", "nama")), true],
  [SELESAI_KLIK, ...isian(kotak("jam-0", "selesai")), true],
  [BENAR_KLIK, ...isian(kotak("jam-1", "selesai")), true],
  [t("benar", "Acara") + 0.3, ...tengah(kotak("jam-1", "pvAcara"))],
  [SAMPUL_KLIK, ...isian(kotak("naik", "sampul")), true],
  [t("foto", "Ganti"), ...tengah(kotak("sampul", "ganti"))],
  [t("terisi", "Sampul"), ...isian(kotak("terisi", "mempelai"))],
  [t("simpan", "Tersimpan"), ...tengah(kotak("terisi", "kaki"))],
  [SIMPAN_KLIK, ...tengah(kotak("terisi", "simpan")), true],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Sampul") + 0.9);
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
  [LayoutTemplate, "Template sudah terpasang di halaman klien", t("syarat", "template") - 0.1, t("contoh") - 0.25],
  [Sparkles, "Data contoh: ganti dengan data klien", t("contoh", "Tugasmu") - 0.1, t("konten") - 0.25],
  [Info, "Alm. dan Almh. ditambahkan otomatis", t("wafat", "supaya") - 0.1, t("pria") - 0.25],
  [Clock, "Jam di undangan memakai zona ini", t("zona", "Jam") - 0.1, t("isi") - 0.25],
  [IkonVideo, "Caranya: video Unggah dan pasang foto", t("foto", "Caranya") - 0.1, t("terisi") - 0.25],
  [Save, "Tanpa Simpan, isiannya belum tersimpan di Scalev", t("simpan", "Tanpa") - 0.1, t("lanjut") - 0.25],
  [IkonGambar, "Berikutnya: galeri foto, kisah cinta, video", t("lanjut", "isi") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Konten", "Mempelai", "Acara", "Sampul", "Simpan"];
export const JUDUL = [
  [0, 0, "Isi sampul, mempelai, dan acara"],
  [t("contoh"), 0, "Ganti data contoh"],
  [t("konten"), 1, "Buka Konten"],
  [t("nama"), 2, "Mempelai Wanita"],
  [t("pria"), 2, "Mempelai Pria"],
  [t("acara"), 3, "Acara & Tanggal"],
  [t("hapus"), 3, "Hapus acara"],
  [t("tambah"), 3, "Tambah acara"],
  [t("jam"), 3, "Jam mulai dan selesai"],
  [t("sampulnya"), 4, "Sampul"],
  [t("terisi"), 5, "Periksa dan simpan"],
  [t("lanjut"), 6, "Berikutnya"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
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

export const NkIsiMempelaiAcara = () => {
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
