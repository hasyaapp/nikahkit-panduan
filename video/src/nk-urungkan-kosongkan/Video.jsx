// Klip panduan "Urungkan dan Kosongkan" tanpa narasi, lanskap 1920x1080 (NkUrungkanKosongkan; hanya untuk alat/klip.mjs).
// Panel NikahKit asli (nikahkit/dist/nk-main.js) di editor Scalev tiruan dengan undangan Kenang Krisan, nama Rani & Dimas
// (src/nk-kenali-editor/rekam-layar.mjs urungkan-kosongkan, layar.json): salah ketik Dimaz, Urungkan, Ulangi, lalu
// Kosongkan halaman dan Urungkan dari pesannya. Waktu dalam detik (tanpa waktu.json).
// ponytail: kotak/gabung/Layar/Kursor disalin dari nk-musik/Video.jsx; pindahkan ke ui/ saat klip lain memakainya juga.
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { antara, FPS, halus, HURUF, TATA, TataLetak, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Sorot } from "../ui/Sorot";
import layar from "./layar.json";

const ASET = "nk-urungkan-kosongkan";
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
const URUNG = 4.2, ULANG = 9.4, KOSONG = 15, KOSONGKAN = 19.2, URUNG2 = 23.4;

// ---- Urutan layar: [detik, gambar, efek masuk] ----
const LAYAR = [
  [0, "salah"],
  [URUNG + 0.25, "urung", "pudar"],
  [ULANG + 0.25, "ulang", "pudar"],
  [13, "rel", "pudar"],
  [KOSONG + 0.25, "dialog", "pudar"],
  [KOSONGKAN + 0.25, "kosong", "pudar"],
  [URUNG2 + 0.25, "kembali", "pudar"],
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
  [kotak("salah", "kolom"), "Salah ketik: Dimaz", 0.4, 2.5, { radius: 6 }],
  [kotak("salah", "urung"), "Urungkan (Ctrl+Z)", 2.7, URUNG + 0.2, { radius: 8 }],
  [kotak("urung", "kolom"), "Kembali ke Dimas", URUNG + 0.6, 7.2, { radius: 6 }],
  [kotak("urung", "ulang"), "Ulangi (Ctrl+Shift+Z)", 7.6, ULANG + 0.2, { radius: 8 }],
  [kotak("ulang", "kolom"), "Perubahan tadi kembali", ULANG + 0.6, 12.4, { radius: 6 }],
  [kotak("rel", "kosongkan"), "Kosongkan", 13.4, KOSONG + 0.2, { radius: 6 }],
  [kotak("dialog", "pesan"), "Ucapan dan RSVP aman", KOSONG + 0.6, 17.4, { radius: 8 }],
  [kotak("dialog", "kosongkan"), "Kosongkan halaman", 17.6, KOSONGKAN + 0.2, { radius: 8 }],
  [kotak("kosong", "toast"), "Halaman dikosongkan", KOSONGKAN + 0.6, 21.6, { radius: 8 }],
  [kotak("kosong", "urungkan"), "Urungkan", 21.8, URUNG2 + 0.2, { radius: 6 }],
  [kotak("kembali", "pv"), "Undangan kembali utuh", URUNG2 + 0.6, 27, { radius: 8 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya.
const KURSOR = [
  [0, 760, 420],
  [2.6, ...tengah(kotak("salah", "kolom"))],
  [URUNG, ...tengah(kotak("salah", "urung")), true],
  [6.4, ...tengah(kotak("urung", "kolom"))],
  [ULANG, ...tengah(kotak("urung", "ulang")), true],
  [11.6, ...tengah(kotak("ulang", "kolom"))],
  [KOSONG, ...tengah(kotak("rel", "kosongkan")), true],
  [17, ...tengah(kotak("dialog", "pesan"))],
  [KOSONGKAN, ...tengah(kotak("dialog", "kosongkan")), true],
  [21.2, ...tengah(kotak("kosong", "toast"))],
  [URUNG2, ...tengah(kotak("kosong", "urungkan")), true],
  [26, 760, 420],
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
export const LANGKAH = ["Urungkan", "Ulangi", "Kosongkan", "Batalkan"];
export const JUDUL = [
  [0, 1, "Klik Urungkan"],
  [7.4, 2, "Klik Ulangi"],
  [12.8, 3, "Kosongkan halaman"],
  [21.6, 4, "Urungkan dari pesan"],
];
export const DURASI = fr(27.5);

// Tanpa masuk memudar: tiap langkah jadi klip berulang.
export const NkUrungkanKosongkan = () => (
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
