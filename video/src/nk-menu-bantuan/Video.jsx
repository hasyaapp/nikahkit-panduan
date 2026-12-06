// Klip panduan "Menu Bantuan di editor", lanskap 1920x1080 tanpa suara (NkMenuBantuan; hanya untuk klip docs.page, lewat
// alat/klip.mjs). Gaya sama dengan nk-izin-domain: jendela Chrome 1280 x 800 penuh di tengah, tanpa bingkai perangkat dan
// tanpa zoom. Layar = NikahKit asli di editor Scalev tiruan (rekam-layar.mjs, layar.json). Waktu dalam detik.
// ponytail: kotak/Bingkai/Layar/Kursor/Pil/Selesai disalin dari nk-izin-domain/Video.jsx; pindahkan ke ui/ saat klip berikutnya
// memakainya juga.
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Sorot } from "../ui/Sorot";
import layar from "./layar.json";

const ASET = "nk-menu-bantuan";
const fr = (s) => Math.round(s * FPS);
// Kotak elemen dari layar.json, px CSS jendela Chrome (y 0 = atas bilah tab).
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah ----
const L = { ...TATA.lanskap, langkah: { x0: 560, x1: 1360, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Langkah (detik): 1 Buka, 2 Cek, 3 Salin, 4 Kirim ----
const T = { buka: 0.8, cek: 4.4, gulir: 8.6, salin: 12.2, kirim: 16.2, tutup: 20.6, akhir: 22 };
const BANTUAN_KLIK = 2.7, SALIN_KLIK = 13.6, TUTUP_KLIK = 19.6;

// ---- Urutan layar: [detik, gambar, efek masuk] ----
const LAYAR = [
  [0, "rel"],
  [BANTUAN_KLIK + 0.25, "bantuan", "pudar"],
  [T.gulir, "laporan", "pudar"],
  [SALIN_KLIK + 0.2, "tersalin"],
  [TUTUP_KLIK + 0.2, "rel", "pudar"],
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
  [kotak("rel", "bantuan"), "Bantuan", T.buka + 0.3, BANTUAN_KLIK + 0.2, { radius: 6 }],
  [kotak("bantuan", "status"), "Status", T.cek + 0.1, T.cek + 2.1, { radius: 6 }],
  [kotak("bantuan", "ok"), "✓ = berjalan", T.cek + 2.3, T.gulir - 0.2, { radius: 4, pad: 2 }],
  [kotak("laporan", "bad"), "! = perlu dibereskan", T.gulir + 0.4, T.salin - 0.2, { radius: 4, pad: 2 }],
  [kotak("laporan", "salin"), "Salin laporan", T.salin + 0.1, SALIN_KLIK + 0.2, { radius: 6 }],
  [kotak("tersalin", "hint"), "Tersalin", SALIN_KLIK + 0.35, T.kirim - 0.2, { radius: 4 }],
  [kotak("tersalin", "wa"), "Kirim lewat WhatsApp", T.kirim + 0.1, T.kirim + 2.6, { radius: 6 }],
  [kotak("tersalin", "tutup"), "Tutup", TUTUP_KLIK - 0.9, TUTUP_KLIK + 0.2, { radius: 8, pad: 4 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 520],
  [BANTUAN_KLIK, ...tengah(kotak("rel", "bantuan")), true],
  [T.cek + 1, 330, 560],
  [SALIN_KLIK, ...tengah(kotak("laporan", "salin")), true],
  [T.kirim + 0.6, ...tengah(kotak("tersalin", "wa"))],
  [TUTUP_KLIK, ...tengah(kotak("tersalin", "tutup")), true],
  [T.tutup, 700, 520],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(T.tutup), b = fr(T.akhir - 0.4);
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
  [ShieldCheck, "Laporan tanpa data undangan", SALIN_KLIK + 0.5, T.kirim - 0.3],
  [MessageCircle, "WhatsApp admin terbuka, laporan sudah terisi", T.kirim + 0.4, TUTUP_KLIK - 1.1],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

export const LANGKAH = ["Buka", "Cek", "Salin", "Kirim"];
export const JUDUL = [
  [0, 0, "Menu Bantuan"],
  [T.buka, 1, "Klik Bantuan"],
  [T.cek, 2, "Baca status"],
  [T.gulir, 2, "Cari tanda !"],
  [T.salin, 3, "Salin laporan"],
  [T.kirim, 4, "Kirim lewat WhatsApp"],
  [T.tutup, 5, "Selesai!"],
];
export const DURASI = fr(T.akhir);

export const NkMenuBantuan = () => {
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
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
