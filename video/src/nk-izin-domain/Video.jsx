// Video panduan "NikahKit: Izin domain (CSP) di tab Security", lanskap 1920x1080 (NkIzinDomain; dirender 4K dengan
// --scale=2). Gaya video Kreator (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit, Bantuan dengan Izin domain (CSP),
// Salin domain kurang, dan Periksa ulang = NikahKit asli di editor Scalev tiruan (tangkapan dari
// nk-kenali-editor/rekam-layar.mjs, layar.json); tab Security, Simpan & Terbitkan, dan bingkai editor = replika dengan data
// contoh (foto dari foto.contoh.com). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-izin-domain` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, Globe, ImagePlus, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-izin-domain";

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
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
// Kotak dipotong ke isi jendela (daftar pemeriksaan lebih tinggi dari layar).
const dalam = (b) => [b[0], b[1], b[2], Math.min(b[3], 790 - b[1])];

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
const BANTUAN_KLIK = t("bantuan", "Bantuan") + 0.1, SALIN_KLIK = t("salin", "kurang"), SEC_KLIK = t("security", "Security") + 0.1, KOLOM_KLIK = t("kolom", "kolomnya");
const CENTANG_KLIK = t("tempel", "centang") + 0.1, TERBIT_KLIK = t("terbitkan", "Simpan"), NK_KLIK = t("periksa", "NikahKit") + 0.1;
const BANTUAN2_KLIK = t("periksa", "Bantuan") + 0.1, PERIKSA_KLIK = t("periksa", "Periksa");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "panel", "studio"],
  [BANTUAN_KLIK + 0.25, "bantuan", "studio", "pudar"],
  [t("gulir") + 0.3, "csp", "studio", "pudar"],
  [t("salin") - 0.3, "tombol", "studio", "pudar"],
  [SALIN_KLIK + 0.2, "tersalin", "studio"],
  [SEC_KLIK + 0.2, "security", "studio", "pudar"],
  [t("kolom") + 0.2, "gambar", "studio", "pudar"],
  [KOLOM_KLIK + 0.2, "pilih", "studio", "pudar"],
  [t("tempel") + 0.3, "tempel", "studio", "pudar"],
  [CENTANG_KLIK + 0.15, "centang", "studio"],
  [t("terbitkan") - 0.2, "terbit", "studio", "pudar"],
  [TERBIT_KLIK + 0.1, "proses", "studio"],
  [t("terbitkan", "tunggu") + 0.8, "terbit", "studio", "pudar"],
  [NK_KLIK + 0.2, "nikahkit", "studio", "pudar"],
  [BANTUAN2_KLIK + 0.25, "bantuan-2", "studio", "pudar"],
  [t("periksa", "lalu"), "tombol-2", "studio", "pudar"],
  [PERIKSA_KLIK + 0.15, "diperiksa", "studio"],
  [t("hasilnya") - 0.2, "periksa", "studio", "pudar"],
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
  [kotak("panel", "catatan"), "Izinkan di tab Security", t("kapan", "panel") - 0.1, t("bantuan") - 0.2, { radius: 6 }],
  [kotak("panel", "bantuan"), "Bantuan", t("bantuan", "klik") - 0.1, BANTUAN_KLIK + 0.2, { radius: 6 }],
  [dalam(kotak("bantuan", "cek")), "Memeriksa sendiri", t("bantuan", "langsung") - 0.1, t("gulir") + 0.2, { radius: 4, pad: 2 }],
  [kotak("csp", "judul"), "Izin domain (CSP)", t("gulir", "Izin") - 0.1, t("gulir", "Setiap") - 0.1, { radius: 6 }],
  [kotak("csp", "manual"), "Domain, status, kegunaan", t("gulir", "Setiap"), t("status") - 0.2, { radius: 8 }],
  [kotak("csp", "sudah"), "Aman", t("status") + 0.1, t("status", "Perlu") - 0.1, { radius: 10 }],
  [kotak("csp", "status"), "Perlu ditambah manual", t("status", "Perlu"), t("contoh") - 0.2, { radius: 10 }],
  [kotak("csp", "manual"), "Foto dari foto.contoh.com", t("contoh") + 0.1, t("salin") - 0.45, { radius: 8 }],
  [kotak("tombol", "salin"), "Salin domain kurang", t("salin") - 0.05, SALIN_KLIK + 0.2, { radius: 6 }],
  [kotak("tersalin", "pesan"), "Tersalin", t("salin", "Muncul") - 0.1, t("hasil") - 0.2, { radius: 4 }],
  [kotak("security", "tabSecurity"), "Tab Security", t("security", "klik") - 0.1, SEC_KLIK + 0.2, { radius: 6 }],
  [kotak("gambar", "select"), "Image Sources", t("kolom", "Image") - 0.1, KOLOM_KLIK + 0.2, { radius: 6 }],
  [kotak("tempel", "cari"), "Tempel domainnya saja", t("tempel") + 0.4, t("tempel", "lalu") - 0.1, { radius: 6 }],
  [kotak("tempel", "cek"), "Centang", t("tempel", "lalu"), CENTANG_KLIK + 0.2, { radius: 4, pad: 8 }],
  [kotak("centang", "select"), "1 selected", CENTANG_KLIK + 0.35, t("terbitkan") - 0.25, { radius: 6 }],
  [kotak("terbit", "terbitkan"), "Simpan & Terbitkan", t("terbitkan", "Klik") - 0.1, TERBIT_KLIK + 0.25, { radius: 6 }],
  [kotak("terbit", "tabNk"), "Tab NikahKit", t("periksa", "kembali") - 0.1, NK_KLIK + 0.2, { radius: 8 }],
  [kotak("nikahkit", "bantuan"), "Bantuan", t("periksa", "buka") - 0.1, BANTUAN2_KLIK + 0.2, { radius: 6 }],
  [kotak("tombol-2", "periksa"), "Periksa ulang", t("periksa", "lalu") + 0.2, PERIKSA_KLIK + 0.2, { radius: 6 }],
  [kotak("diperiksa", "pesan"), "Diperiksa ulang.", PERIKSA_KLIK + 0.35, t("hasilnya") - 0.35, { radius: 4 }],
  [kotak("periksa", "manual"), "Sudah diizinkan", t("hasilnya") + 0.1, t("ringkas") - 0.2, { radius: 8 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 520],
  [t("kapan", "panel"), ...tengah(kotak("panel", "catatan"))],
  [BANTUAN_KLIK, ...tengah(kotak("panel", "bantuan")), true],
  [t("gulir") + 0.6, 300, 560],
  [SALIN_KLIK, ...tengah(kotak("tombol", "salin")), true],
  [SEC_KLIK, ...tengah(kotak("security", "tabSecurity")), true],
  [KOLOM_KLIK, ...tengah(kotak("gambar", "select")), true],
  [t("tempel") + 0.4, ...tengah(kotak("tempel", "cari"))],
  [CENTANG_KLIK, ...tengah(kotak("tempel", "cek")), true],
  [TERBIT_KLIK, ...tengah(kotak("terbit", "terbitkan")), true],
  [NK_KLIK, ...tengah(kotak("terbit", "tabNk")), true],
  [BANTUAN2_KLIK, ...tengah(kotak("nikahkit", "bantuan")), true],
  [PERIKSA_KLIK, ...tengah(kotak("tombol-2", "periksa")), true],
  [t("hasilnya") + 0.6, 560, 520],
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
// Kartu hasil salinan (isi clipboard sesudah Salin domain kurang, = help.jsx cspText): satu baris per jenis izin.
function Salinan() {
  const f = useCurrentFrame(), { pusat } = useTata(), dari = t("hasil") - 0.1, sampai = t("security") - 0.25;
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai), arah = antara(f, fr(t("hasil", "Untuk")), fr(t("hasil", "Untuk")) + 9, 0, 1, lepas);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.8 * o})`, zIndex: 10 }} />
      <div style={{ position: "absolute", left: pusat.x - 450, top: pusat.y - 170, width: 900, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`, zIndex: 11,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>
        <div style={{ font: `800 34px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 22 }}>Hasil salinan</div>
        <div style={{ font: `500 34px/1.4 "Roboto Mono", Menlo, monospace`, color: WARNA.coklat, background: WARNA.krem, borderRadius: 16, padding: "20px 26px" }}>
          <span style={{ color: WARNA.oranyeTua, fontWeight: 700 }}>img_src:</span> https://foto.contoh.com
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 26, opacity: arah, transform: `translateX(${(1 - arah) * 16}px)`, font: `800 32px/1.3 ${HURUF}`, color: WARNA.coklat }}>
          <span style={{ font: `700 30px "Roboto Mono", Menlo, monospace`, color: WARNA.oranyeTua }}>img_src</span> = gambar
          <ArrowRight size={34} color={WARNA.oranyeTua} strokeWidth={2.4} /> kolom Image Sources
        </div>
      </div>
    </>
  );
}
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
  [ShieldCheck, "Domain di luar Scalev harus diizinkan di tab Security", t("apa") + 0.1, t("otomatis") - 0.25],
  [Sparkles, "NikahKit menambah sebagian besar izin sendiri", t("otomatis") + 0.1, t("kapan") - 0.25],
  [ImagePlus, "Pakai foto atau musik dari situs lain?", t("kapan") + 0.1, t("kapan", "panel") - 0.15],
  [Globe, "Izin berlaku untuk tamu setelah halaman terbit", t("terbitkan") + 0.1, t("terbitkan", "Klik") - 0.15],
  [RefreshCw, "Cek lagi tiap memakai foto atau musik dari luar Media Scalev", t("ringkas", "Ulangi") + 0.2, t("ringkas", null, true) + 1],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Salinan />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Bantuan", "Salin", "Security", "Terbitkan", "Periksa"];
export const JUDUL = [
  [0, 0, "Izin domain (CSP)"],
  [t("apa"), 0, "Apa itu izin domain?"],
  [t("otomatis"), 0, "Diurus NikahKit"],
  [t("kapan"), 0, "Kapan perlu dicek?"],
  [t("bantuan"), 1, "Buka Bantuan"],
  [t("gulir"), 1, "Bagian Izin domain"],
  [t("status"), 1, "Arti status"],
  [t("salin"), 2, "Salin domain kurang"],
  [t("hasil"), 2, "Hasil salinan"],
  [t("security"), 3, "Buka tab Security"],
  [t("tempel"), 3, "Tempel dan centang"],
  [t("terbitkan"), 4, "Simpan & Terbitkan"],
  [t("periksa"), 5, "Periksa ulang"],
  [t("hasilnya"), 5, "Sudah diizinkan"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [KOLOM_KLIK + 0.2, "menu"],
  ...PIL.map(([, , dari]) => [dari, "muncul"]),
  [t("hasil") - 0.1, "muncul"],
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

export const NkIzinDomain = () => {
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
