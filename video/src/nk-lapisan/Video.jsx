// Video panduan "NikahKit: Atur urutan bagian di Lapisan", lanskap 1920x1080 (NkLapisan; dirender 4K dengan --scale=2). Gaya
// video Kreator (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Panel Lapisan = panel NikahKit asli di editor Scalev tiruan dengan
// undangan Kencana (contoh Rani & Dimas); pratinjau = halaman hasil NikahKit, digulir ke bagian yang dibahas
// (src/nk-musik/rekam-layar.mjs lapisan, layar.json). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi
// baru cukup `node alat/waktu.mjs nk-lapisan` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Info, Layers, LayoutTemplate, ShieldCheck, Undo2 } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-lapisan";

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
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const LAP_KLIK = t("lapisan", "Lapisan") + 0.1, KAKI = t("kunci", "pertama", true) + 0.2, NAIK_KLIK = t("naik", "baris") + 0.35, TURUN_KLIK = t("turun", "Galeri");
const SEMBUNYI_KLIK = t("sembunyi", "sakelar") + 0.3, TAMPIL_KLIK = t("tampil", "sakelar") + 0.3, GULIR = t("kembali", "Gulir") + 0.2;
const KEMBALI_KLIK = t("kembali", "Kembalikan") + 0.2, DOCK_KLIK = t("matikan", "Matikan") + 0.2, SIMPAN_KLIK = t("simpan", "Simpan");
// Panah naik dan turun di baris Video (tombol turun Video sejajar dengan tombol turun Galeri Foto di baris atasnya).
const NAIK = kotak("lap", "naik-video"), PANAH_VIDEO = [NAIK[0], NAIK[1], kotak("lap", "turun-galeri")[0] + kotak("lap", "turun-galeri")[2] - NAIK[0], NAIK[3]];

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "ed", "studio"],
  [LAP_KLIK + 0.25, "lap", "studio", "pudar"],
  [KAKI, "lap-bawah", "studio", "pudar"],
  [t("kosong") - 0.2, "lap", "studio", "pudar"],
  [NAIK_KLIK + 0.25, "lap-naik", "studio", "pudar"],
  [TURUN_KLIK + 0.25, "lap-turun", "studio", "pudar"],
  [SEMBUNYI_KLIK + 0.25, "lap-sembunyi", "studio", "pudar"],
  [TAMPIL_KLIK + 0.25, "lap-tampil", "studio", "pudar"],
  [GULIR, "lap-bawah-ubah", "studio", "pudar"],
  [KEMBALI_KLIK + 0.3, "lap-awal", "studio", "pudar"],
  [DOCK_KLIK + 0.25, "lap-dock", "studio", "pudar"],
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
  [kotak("ed", "pv"), "Galeri Foto, salah satu bagian undangan", t("bagian", "Galeri") - 0.4, t("bagian", "Urutan") - 0.1, { radius: 4 }],
  [kotak("ed", "rel-lapisan"), "Lapisan", t("lapisan", "klik") - 0.1, LAP_KLIK + 0.2, { radius: 6 }],
  [gabung(kotak("lap", "baris-sampul"), kotak("lap", "baris-acara")), "Urutannya sama dengan di undangan", LAP_KLIK + 0.5, t("baris") - 0.2, { radius: 6, pad: 4 }],
  [kotak("lap", "baris-video"), "Satu baris, satu bagian", t("baris"), t("baris", "panah") - 0.1, { radius: 6 }],
  [PANAH_VIDEO, "Naik dan turun", t("baris", "panah"), t("baris", "sakelar") - 0.1, { radius: 8 }],
  [kotak("lap", "sakelar-video"), "Tampilkan atau sembunyikan", t("baris", "sakelar"), t("kunci") - 0.2, { radius: 12, pad: 8 }],
  [kotak("lap", "baris-sampul"), "Selalu pertama", t("kunci") - 0.05, KAKI - 0.1, { radius: 6 }],
  [kotak("lap-bawah", "baris-kaki"), "Selalu terakhir", KAKI + 0.3, t("kosong") - 0.3, { radius: 6 }],
  [kotak("lap", "lead"), "Bagian kosong tidak tampil.", t("kosong", "tulisan") - 0.1, t("naik") - 0.2, { radius: 4, pad: 6 }],
  [kotak("lap", "naik-video"), "Naikkan Video", t("naik", "Klik") - 0.1, NAIK_KLIK + 0.2, { radius: 8 }],
  [kotak("lap-naik", "baris-video"), "Video naik satu langkah", NAIK_KLIK + 0.4, t("hasil", "Di") - 0.1, { radius: 6 }],
  [kotak("lap-naik", "pv"), "Video kini di atas Galeri Foto", t("hasil", "Di"), t("turun") - 0.2, { radius: 4 }],
  [kotak("lap-naik", "turun-galeri"), "Turunkan Galeri Foto", t("turun", "Klik") - 0.1, TURUN_KLIK + 0.2, { radius: 8 }],
  [kotak("lap-turun", "pv"), "Rangkaian Acara di atas Galeri Foto", t("turun", "Sekarang") - 0.1, t("sembunyi") - 0.2, { radius: 4 }],
  [kotak("lap-turun", "sakelar-video"), "Sakelar Video", t("sembunyi", "Klik") - 0.1, SEMBUNYI_KLIK + 0.2, { radius: 12, pad: 8 }],
  [kotak("lap-sembunyi", "disembunyikan"), "Disembunyikan", t("hilang") - 0.05, t("hilang", "Video") - 0.1, { radius: 4, pad: 6 }],
  [kotak("lap-sembunyi", "pv"), "Video hilang dari pratinjau", t("hilang", "Video"), t("tampil") - 0.2, { radius: 4 }],
  [kotak("lap-sembunyi", "sakelar-video"), "Klik lagi sampai biru", t("tampil", "Klik") - 0.1, TAMPIL_KLIK + 0.2, { radius: 12, pad: 8 }],
  [kotak("lap-tampil", "pv"), "Video tampil lagi", TAMPIL_KLIK + 0.45, t("kembali") - 0.2, { radius: 4 }],
  [kotak("lap-bawah-ubah", "kembalikan"), "Kembalikan urutan template", GULIR + 0.4, KEMBALI_KLIK + 0.2, { radius: 6 }],
  [kotak("lap-awal", "dock"), "Menu bawah", t("menu") - 0.05, t("menu", "Itu") - 0.1, { radius: 6 }],
  [kotak("lap-awal", "menuBawah"), "Menu bawah di undangan", t("menu", "Itu"), t("matikan") - 0.2, { radius: 18 }],
  [kotak("lap-awal", "sakelarDock"), "Matikan", t("matikan") - 0.05, DOCK_KLIK + 0.2, { radius: 12, pad: 8 }],
  [kotak("lap-dock", "pv"), "Menu bawah tidak tampil", DOCK_KLIK + 0.45, t("salah") - 0.2, { radius: 4 }],
  [kotak("lap-dock", "urungkan"), "Urungkan", t("salah", "Urungkan") - 0.1, t("simpan") - 0.2, { radius: 8 }],
  [kotak("lap-dock", "simpan"), "Simpan", t("simpan", "klik") - 0.1, t("ringkas") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 420],
  [LAP_KLIK, ...tengah(kotak("ed", "rel-lapisan")), true],
  [t("baris") + 0.3, 160, tengah(kotak("lap", "baris-video"))[1]],
  [t("baris", "panah") + 0.2, ...tengah(PANAH_VIDEO)],
  [t("baris", "sakelar") + 0.2, ...tengah(kotak("lap", "sakelar-video"))],
  [t("kunci") + 0.3, ...tengah(kotak("lap", "gembok"))],
  [KAKI + 0.5, 340, tengah(kotak("lap-bawah", "baris-kaki"))[1]],
  [t("kosong", "tulisan") + 0.2, ...tengah(kotak("lap", "lead"))],
  [NAIK_KLIK, ...tengah(kotak("lap", "naik-video")), true],
  [TURUN_KLIK, ...tengah(kotak("lap-naik", "turun-galeri")), true],
  [SEMBUNYI_KLIK, ...tengah(kotak("lap-turun", "sakelar-video")), true],
  [TAMPIL_KLIK, ...tengah(kotak("lap-sembunyi", "sakelar-video")), true],
  [KEMBALI_KLIK, ...tengah(kotak("lap-bawah-ubah", "kembalikan")), true],
  [t("menu") + 0.3, ...tengah(kotak("lap-awal", "dock"))],
  [DOCK_KLIK, ...tengah(kotak("lap-awal", "sakelarDock")), true],
  [t("salah", "Urungkan"), ...tengah(kotak("lap-dock", "urungkan"))],
  [SIMPAN_KLIK, ...tengah(kotak("lap-dock", "simpan")), true],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("ringkas") - 0.05), b = fr(t("lanjut", "playlist") + 0.9);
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
  [Layers, "Urutan awal mengikuti template", t("bagian", "Urutan") - 0.1, t("syarat") - 0.25],
  [LayoutTemplate, "Template undangan sudah dipilih", t("syarat", "pastikan") - 0.1, t("lapisan") - 0.25],
  [ShieldCheck, "Isinya tetap tersimpan", t("hilang", "Isinya") - 0.1, t("tampil") - 0.25],
  [Info, "Muncul hanya setelah urutan diubah", t("kembali", "Tombol") - 0.1, t("menu") - 0.25],
  [Undo2, "Atau tekan Ctrl+Z (Mac: Cmd+Z)", t("salah", "Klik") - 0.1, t("simpan") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Lapisan", "Pindahkan", "Sembunyikan", "Menu bawah", "Simpan"];
export const JUDUL = [
  [0, 0, "Atur urutan bagian di Lapisan"],
  [t("bagian"), 0, "Bagian undangan"],
  [t("syarat"), 0, "Sebelum mulai"],
  [t("lapisan"), 1, "Buka menu Lapisan"],
  [t("baris"), 1, "Isi tiap baris"],
  [t("kunci"), 1, "Sampul dan Kaki Halaman"],
  [t("kosong"), 1, "Bagian kosong tidak tampil"],
  [t("naik"), 2, "Naikkan bagian"],
  [t("turun"), 2, "Turunkan bagian"],
  [t("sembunyi"), 3, "Sembunyikan bagian"],
  [t("tampil"), 3, "Tampilkan lagi"],
  [t("kembali"), 3, "Kembalikan urutan template"],
  [t("menu"), 4, "Menu bawah"],
  [t("salah"), 4, "Salah klik? Urungkan"],
  [t("simpan"), 5, "Simpan"],
  [t("ringkas"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , dari]) => [dari, "muncul"]),
  [t("ringkas") - 0.05, "selesai"],
];
const Bunyi = () => BUNYI.map(([s, jenis], i) => (
  <Sequence key={i} from={Math.max(0, fr(s))} durationInFrames={fr(2)} layout="none">
    <Audio src={staticFile("sounds/" + SFX[jenis])} volume={VOLUME[jenis]} />
  </Sequence>
));

// ---- Komposisi ----
const POTONGAN = potong(waktu.kalimat);
export const DURASI = Math.ceil((waktu.durasi + 1.2) * FPS);

export const NkLapisan = () => {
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
