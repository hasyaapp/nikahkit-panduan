// Video panduan "Thumbnail WhatsApp dan sosmed", lanskap 1920x1080 (NkThumbnailSosmed), tanpa narasi: waktu dalam detik,
// dibuat untuk klip langkah panduan (alat/klip.mjs). Gaya nk-ubah-slug: jendela Chrome 1280 x 800 penuh di tengah, garis
// langkah dan judul di atas. Editor Scalev tab Settings, SEO & PAGE IDENTITY = replika HTML; panel NikahKit, tombol "Buat
// thumbnail di Canva", dan undangan Rani & Dimas di pratinjau = asli (rekam-layar.mjs, layar.json).
// ponytail: Bingkai/Layar/Kursor/Pil disalin dari nk-ubah-slug/Video.jsx; pindahkan ke ui/ saat seri NikahKit selesai.
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Square } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Sorot } from "../ui/Sorot";
import layar from "./layar.json";

const ASET = "nk-thumbnail-sosmed";
const fr = (s) => Math.round(s * FPS);
// Kotak elemen dari layar.json, px CSS jendela Chrome (y 0 = atas bilah tab).
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Waktu (detik) ----
const SET_KLIK = 1.7, SEO_KLIK = 3.4, DESK_KLIK = 7.0, UNGGAH_KLIK = 18.6, TERBIT_KLIK = 23.4;
const KETIK_JUDUL = 6, KETIK_DESK = 7, JEDA = 0.35;
const judulKe = (i) => 4.6 + JEDA * i, deskKe = (i) => 7.4 + JEDA * i;
const T = { seo: 2.2, judul: 4.2, sosmed: 12.8, canva: 15.0, unggah: 17.4, pensil: 19.9, terbit: 22.2, selesai: 26.0 };

// ---- Urutan layar: [detik, gambar, efek masuk] (bilah Chrome tetap: editor app.scalev.com/pages/365671) ----
const LAYAR = [
  [0, "editor"],
  [SET_KLIK + 0.15, "set"],
  [SEO_KLIK + 0.15, "seo-0", "pudar"],
  ...Array.from({ length: KETIK_JUDUL }, (_, i) => [judulKe(i + 1), "seo-judul-" + (i + 1)]),
  ...Array.from({ length: KETIK_DESK }, (_, i) => [deskKe(i + 1), "seo-desk-" + (i + 1)]),
  [T.sosmed, "sosmed", "pudar"],
  [UNGGAH_KLIK + 0.15, "sosmed-gambar", "pudar"],
  [T.pensil, "sosmed-pensil"],
  [T.terbit, "sosmed-gambar"],
  [TERBIT_KLIK + 0.1, "proses"],
  [TERBIT_KLIK + 1.6, "terbit", "pudar"],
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
const AKHIR_JUDUL = "seo-judul-" + KETIK_JUDUL, AKHIR_DESK = "seo-desk-" + KETIK_DESK;
const SOROT = [
  [kotak("editor", "settings"), "Tab Settings", 0.5, SET_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("set", "seo"), "SEO & PAGE IDENTITY", T.seo, SEO_KLIK + 0.2, { radius: 10, pad: 4 }],
  [kotak(AKHIR_JUDUL, "judul"), "Judul Tag", T.judul, DESK_KLIK - 0.2, { radius: 6 }],
  [kotak(AKHIR_DESK, "desk"), "Meta Description", DESK_KLIK, deskKe(KETIK_DESK) + 0.4, { radius: 6 }],
  [kotak(AKHIR_DESK, "google"), "Pratinjau ikut berubah", deskKe(KETIK_DESK) + 0.6, T.sosmed - 0.3, { radius: 6, pad: 6 }],
  [kotak("sosmed", "sosmed"), "Pratinjau di Sosial Media", T.sosmed + 0.4, T.canva - 0.3, { radius: 6, pad: 6 }],
  [kotak("sosmed", "canva"), "Belum punya gambar? Buat di Canva", T.canva, T.unggah - 0.3, { radius: 8, pad: 6 }],
  [kotak("sosmed", "unggah"), "Upload Meta Gambar", T.unggah, UNGGAH_KLIK + 0.2, { radius: 6 }],
  [kotak("sosmed-gambar", "gambar"), "Gambar persegi terpasang", UNGGAH_KLIK + 0.5, T.pensil - 0.2, { radius: 6 }],
  [kotak("sosmed-pensil", "pensil"), "Ganti gambar", T.pensil + 0.3, T.terbit - 0.3, { radius: 6, pad: 6 }],
  [kotak("sosmed-gambar", "terbit"), "Simpan & Terbitkan", T.terbit + 0.2, TERBIT_KLIK + 0.2, { radius: 6 }],
  [kotak("proses", "terbit"), "Tunggu sampai selesai", TERBIT_KLIK + 0.3, TERBIT_KLIK + 1.4, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [0.9, 760, 520],
  [SET_KLIK, ...tengah(kotak("editor", "settings")), true],
  [SEO_KLIK, ...tengah(kotak("set", "seo")), true],
  [T.judul + 0.2, ...tengah(kotak(AKHIR_JUDUL, "judul"))],
  [DESK_KLIK, ...tengah(kotak(AKHIR_DESK, "desk")), true],
  [T.sosmed + 0.6, 760, 520],
  [T.canva + 0.4, ...tengah(kotak("sosmed", "canva"))],
  [UNGGAH_KLIK, ...tengah(kotak("sosmed", "unggah")), true],
  [T.pensil, ...tengah(kotak("sosmed-pensil", "pensil"))],
  [TERBIT_KLIK, ...tengah(kotak("sosmed-gambar", "terbit")), true],
  [T.selesai, 760, 460],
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

// ---- Pil keterangan di bawah jendela ----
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
const PIL_Y = L.panggung.y1 - 110;

// ---- Garis waktu langkah ----
export const LANGKAH = ["Tab Settings", "Judul dan deskripsi", "Gambar", "Simpan & Terbitkan"];
export const JUDUL = [
  [0, 0, "Thumbnail WhatsApp dan sosmed"],
  [0.3, 1, "Buka tab Settings"],
  [T.seo, 1, "Buka SEO & PAGE IDENTITY"],
  [T.judul, 2, "Isi Judul Tag"],
  [DESK_KLIK - 0.2, 2, "Isi Meta Description"],
  [T.sosmed, 3, "Pratinjau di Sosial Media"],
  [T.canva, 3, "Buat thumbnail di Canva"],
  [T.unggah, 3, "Upload Meta Gambar"],
  [T.terbit, 4, "Simpan & Terbitkan"],
  [T.selesai, 5, "Selesai!"],
];
export const DURASI = fr(T.selesai + 1.5);

export const NkThumbnailSosmed = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas);
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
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
        <Pil Ikon={Square} teks="Gambar persegi 1:1, misalnya 1080 x 1080 px" dari={T.unggah} sampai={T.terbit - 0.3} y={PIL_Y} />
        <Judul daftar={JUDUL} langkah={LANGKAH} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
