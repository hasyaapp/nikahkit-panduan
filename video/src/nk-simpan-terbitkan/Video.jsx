// Video panduan "NikahKit: Simpan dan Simpan & Terbitkan", lanskap 1920x1080 (NkSimpanTerbitkan; dirender 4K dengan
// --scale=2). Gaya video Kreator (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh
// di tengah, garis langkah dan judul di atas, teks narasi di bawah. Editor Scalev = replika HTML; panel NikahKit, dialog
// Bagikan, dan undangan Rani & Dimas di pratinjau = asli (nk-buat-halaman/rekam-layar.mjs, layar.json). Waktu
// dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-simpan-terbitkan` lalu
// render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Kursor/Pil/Selesai/Bunyi disalin dari kreator-buat-halaman/Video.jsx; pindahkan ke ui/ saat
// seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { EyeOff, Globe, RotateCw, Smartphone } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-simpan-terbitkan";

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
const BAGI_KLIK = t("bagikan", "Bagikan") + 0.1, TUTUP_KLIK = t("dua", "Bagikan", true) - 0.1, TERBIT_KLIK = t("klik", "Terbitkan", true) - 0.1;
const SELESAI_PROSES = t("lagi") - 0.4, BAGI2_KLIK = t("lagi", "Bagikan") + 0.1, TUTUP2_KLIK = t("pratinjau") + 0.1;
const BAGI3_KLIK = t("hp", "Klik") + 0.05, SALIN_KLIK = t("hp", "umum", true) - 0.1;
// Dua tombol di kanan atas editor.
const DUA = ((a, b) => [a[0], a[1], b[0] + b[2] - a[0], a[3]])(kotak("editor", "simpan"), kotak("editor", "terbit"));
// Bagian atas dialog Bagikan, tempat tulisan kuning tadi.
const ATAS = ((d) => [d[0] + 8, d[1] + 64, d[2] - 16, 76])(kotak("bagikan", "dialog"));

// ---- Urutan layar: [detik, gambar, efek masuk] (bilah Chrome tetap: editor app.scalev.com/pages/365671) ----
const LAYAR = [
  [0, "editor"],
  [BAGI_KLIK + 0.2, "bagikan-belum", "pudar"],
  [TUTUP_KLIK + 0.15, "editor-2", "pudar"],
  [TERBIT_KLIK + 0.1, "proses"],
  [SELESAI_PROSES, "editor-2"],
  [BAGI2_KLIK + 0.2, "bagikan", "pudar"],
  [TUTUP2_KLIK + 0.15, "pratinjau", "pudar"],
  [BAGI3_KLIK + 0.2, "bagikan", "pudar"],
  [SALIN_KLIK + 0.1, "bagikan-tersalin"],
];
const LAMA = { pudar: 8 };
const Jendela = ({ gambar }) => (
  <>
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH }} />
    <Img src={staticFile(`${ASET}/layar/bilah-simpan.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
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
  [kotak("editor", "panel"), "Kamu mengubah undangan di sini", t("tulis") - 0.05, t("tulis", "NikahKit", true) + 0.4, { radius: 6, pad: 2 }],
  [kotak("editor", "foot"), "Tersimpan", t("kaki", "Tersimpan") - 0.2, t("belum") - 0.2, { radius: 6, pad: 4 }],
  [kotak("editor", "bagikan"), "Bagikan", t("bagikan", "klik") - 0.1, BAGI_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("bagikan-belum", "kuning"), "Perubahan belum disimpan di Scalev.", t("bagikan", "tulisan") - 0.1, t("dua") - 0.2, { radius: 6 }],
  [kotak("bagikan-belum", "tutup"), "Tutup", t("dua") - 0.05, TUTUP_KLIK + 0.2, { radius: 6, pad: 4 }],
  [DUA, "Dua tombol", t("dua", "kanan") - 0.1, t("simpan") - 0.15, { radius: 6 }],
  [kotak("editor-2", "simpan"), "Simpan: hanya menyimpan", t("simpan") - 0.05, t("terbit") - 0.15, { radius: 6 }],
  [kotak("editor-2", "terbit"), "Menyimpan dan menayangkan", t("terbit") - 0.05, t("klik") - 0.15, { radius: 6 }],
  [kotak("editor-2", "terbit"), "Simpan & Terbitkan", t("klik") - 0.05, TERBIT_KLIK + 0.2, { radius: 6 }],
  [kotak("proses", "terbit"), "Tunggu sampai selesai", t("klik", "tunggu") - 0.1, SELESAI_PROSES, { radius: 6 }],
  [kotak("editor-2", "bagikan"), "Bagikan", t("lagi") - 0.05, BAGI2_KLIK + 0.2, { radius: 8, pad: 4 }],
  [ATAS, "Tulisan kuning sudah hilang", t("lagi", "Tulisan") - 0.1, t("pratinjau") - 0.15, { radius: 8 }],
  [kotak("pratinjau", "catatan"), "Ucapan & RSVP aktif setelah terbit.", t("pratinjau", "ucapan") - 0.1, t("hp") - 0.2, { radius: 6, pad: 8 }],
  [kotak("bagikan", "salin"), "Salin tautan umum", t("hp", "Klik") + 0.3, SALIN_KLIK + 0.2, { radius: 6 }],
  [kotak("bagikan-tersalin", "tersalin"), "Tersalin.", SALIN_KLIK + 0.3, t("lama") - 0.2, { radius: 6 }],
  [kotak("bagikan-tersalin", "terbit"), "Simpan & Terbitkan, bukan hanya Simpan", t("lama", "Pastikan") - 0.1, t("ringkas") - 0.25, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("kaki", "Tersimpan"), ...tengah(kotak("editor", "foot"))],
  [BAGI_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [TUTUP_KLIK, ...tengah(kotak("bagikan-belum", "tutup")), true],
  [t("simpan"), ...tengah(kotak("editor-2", "simpan"))],
  [TERBIT_KLIK, ...tengah(kotak("editor-2", "terbit")), true],
  [BAGI2_KLIK, ...tengah(kotak("editor-2", "bagikan")), true],
  [TUTUP2_KLIK, ...tengah(kotak("bagikan", "tutup")), true],
  [BAGI3_KLIK, ...tengah(kotak("pratinjau", "bagikan")), true],
  [SALIN_KLIK, ...tengah(kotak("bagikan", "salin")), true],
  [t("lama", "Pastikan"), ...tengah(kotak("bagikan-tersalin", "terbit"))],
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
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("lanjut") - 0.05), b = fr(t("lanjut", null, true) + 0.6);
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
    <Pil Ikon={EyeOff} teks="Belum disimpan Scalev, tamu belum melihat" dari={t("belum") - 0.1} sampai={t("bagikan") - 0.25} y={PIL_Y} />
    <Pil Ikon={Globe} teks="tokomu.myscalev.com/rani-dimas" dari={t("terbit", "alamat") - 0.1} sampai={t("terbit", "Pakai") - 0.2} y={PIL_Y} />
    <Pil Ikon={Smartphone} teks="Kirim ke WhatsApp-mu, lalu buka di HP" dari={t("hp", "kirim") - 0.1} sampai={t("lama") - 0.25} y={PIL_Y} />
    <Pil Ikon={RotateCw} teks="Lalu muat ulang halaman di HP" dari={t("lama", "muat") - 0.1} sampai={t("ringkas") - 0.25} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan video Kreator ----
export const LANGKAH = ["Tersimpan", "Cek Bagikan", "Simpan & Terbitkan", "Cek di HP"];
export const JUDUL = [
  [0, 0, "Simpan dan Simpan & Terbitkan"],
  [t("tulis"), 1, "NikahKit menulis ke editor"],
  [t("kaki"), 1, "Status Tersimpan"],
  [t("belum"), 1, "Belum tersimpan di Scalev"],
  [t("bagikan"), 2, "Cek di Bagikan"],
  [t("dua"), 3, "Dua tombol Scalev"],
  [t("klik"), 3, "Klik Simpan & Terbitkan"],
  [t("lagi"), 3, "Bagikan lagi"],
  [t("pratinjau"), 4, "Pratinjau editor"],
  [t("hp"), 4, "Cek di alamat publik"],
  [t("lama"), 4, "Masih versi lama?"],
  [t("lanjut"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [t("belum") - 0.1, "muncul"], [t("hp", "kirim") - 0.1, "muncul"],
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

export const NkSimpanTerbitkan = () => {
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
