// Klip panduan "Klik di pratinjau" tanpa narasi, lanskap 1920x1080 (NkKlikDiPratinjau; hanya untuk alat/klip.mjs).
// Panel NikahKit asli (nikahkit/dist/nk-main.js) dan kanvas pratinjau asli (nk-canvas.js) di editor Scalev tiruan dengan
// undangan Kenang Krisan, nama Rani & Dimas (src/nk-kenali-editor/rekam-layar.mjs klik-di-pratinjau, layar.json): tunjuk dan
// klik hashtag di sampul, ketik, lalu toolbar Salam Pembuka, Sembunyikan, dan Urungkan. Waktu dalam detik (tanpa waktu.json).
// ponytail: kotak/Layar/Kursor disalin dari nk-musik/Video.jsx; pindahkan ke ui/ saat klip lain memakainya juga.
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { antara, FPS, halus, HURUF, TATA, TataLetak, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Sorot } from "../ui/Sorot";
import layar from "./layar.json";

const ASET = "nk-klik-di-pratinjau";
const fr = (s) => Math.round(s * FPS);
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik (detik) ----
const TAG = 7.8, BAGIAN = 19.2, SEMBUNYI = 26, URUNG = 29.8;

// ---- Urutan layar: [detik, gambar, efek masuk] ----
const LAYAR = [
  [0, "awal"],
  [5.1, "tunjuk"],
  [TAG + 0.25, "form", "pudar"],
  [11.8, "menulis"],
  [13.4, "ketik", "pudar"],
  [17.5, "tunjuk-2", "pudar"],
  [BAGIAN + 0.25, "toolbar", "pudar"],
  [SEMBUNYI + 0.25, "sembunyi", "pudar"],
  [URUNG + 0.25, "kembali", "pudar"],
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
  [kotak("awal", "klik"), "Klik aktif", 0.4, 3.8, { radius: 6 }],
  [kotak("tunjuk", "label"), "Bagian yang ditunjuk", 5.5, 7.4, { radius: 4 }],
  [kotak("form", "kolom"), "Kursor langsung di kolomnya", TAG + 0.6, 11, { radius: 6 }],
  [kotak("menulis", "kolom"), "Ketik isi baru", 11.9, 13.2, { radius: 6 }],
  [kotak("ketik", "tag"), "Pratinjau ikut berubah", 13.7, 15.3, { radius: 6 }],
  [kotak("ketik", "foot"), "Tersimpan", 15.5, 16.9, { radius: 6 }],
  [kotak("toolbar", "toolbar"), "Isi, panah, Sembunyikan", BAGIAN + 0.6, 22.4, { radius: 8 }],
  [kotak("toolbar", "grup"), "Form bagian ini terbuka", 22.6, 24.2, { radius: 6 }],
  [kotak("toolbar", "sembunyi"), "Sembunyikan", 24.7, SEMBUNYI + 0.2, { radius: 6 }],
  [kotak("sembunyi", "toast"), "Bagian disembunyikan", SEMBUNYI + 0.6, 28.4, { radius: 8 }],
  [kotak("sembunyi", "urungkan"), "Urungkan", 28.6, URUNG + 0.2, { radius: 6 }],
  [kotak("kembali", "bagian"), "Tampil lagi", URUNG + 0.6, 32.6, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya.
const KURSOR = [
  [0, 820, 420],
  [3, ...tengah(kotak("awal", "klik"))],
  [5, ...tengah(kotak("tunjuk", "tag"))],
  [TAG, ...tengah(kotak("tunjuk", "tag")), true],
  [10.4, ...tengah(kotak("form", "kolom"))],
  [14.6, ...tengah(kotak("ketik", "tag"))],
  [17.4, ...tengah(kotak("tunjuk-2", "bagian"))],
  [BAGIAN, ...tengah(kotak("tunjuk-2", "bagian")), true],
  [21.6, ...tengah(kotak("toolbar", "toolbar"))],
  [SEMBUNYI, ...tengah(kotak("toolbar", "sembunyi")), true],
  [URUNG, ...tengah(kotak("sembunyi", "urungkan")), true],
  [32, ...tengah(kotak("kembali", "bagian"))],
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

// ---- Langkah (klip per tahap) ----
export const LANGKAH = ["Klik aktif", "Klik tulisan", "Ketik", "Toolbar", "Sembunyikan"];
export const JUDUL = [
  [0, 1, "Pastikan Klik aktif"],
  [4.2, 2, "Klik tulisan di pratinjau"],
  [11.4, 3, "Ketik perubahan"],
  [17.2, 4, "Toolbar bagian"],
  [24.4, 5, "Sembunyikan dan Urungkan"],
];
export const DURASI = fr(33.2);

// Tanpa masuk memudar: tiap langkah jadi klip berulang.
export const NkKlikDiPratinjau = () => (
  <TataLetak.Provider value={L}>
    <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
      <Kamera.Provider value={{ s: S, lihat: [0, 0, JW, JH], ukuran: [JW, JH] }}>
        <Bingkai>
          <Layar />
          {SOROT.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
          {KLIK.map(([s, x, y], i) => <Ketuk key={i} x={x} y={y} pada={fr(s)} />)}
          <Kursor />
        </Bingkai>
      </Kamera.Provider>
      <Judul daftar={JUDUL} langkah={LANGKAH} />
    </AbsoluteFill>
  </TataLetak.Provider>
);
