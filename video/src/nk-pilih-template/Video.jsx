// Video panduan "NikahKit: Pilih template", lanskap 1920x1080 (NkPilihTemplate; dirender 4K dengan --scale=2). Gaya video
// Kreator (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis
// langkah dan judul di atas, teks narasi di bawah. Panel Template, katalog, pratinjau Kenang Krisan, dialog Ganti isi
// halaman, dan Konten = NikahKit asli di editor Scalev tiruan (tangkapan dari nk-kenali-editor/rekam-layar.mjs, layar.json);
// bingkai editor = replika dengan data contoh. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru
// cukup `node alat/waktu.mjs nk-pilih-template` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Info, LayoutTemplate, Palette, Save, Video as IkonVideo } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-pilih-template";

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
// Kotak dipotong ke isi jendela (daftar kartu dan isi panel lebih tinggi dari layar).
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
const TAB_KLIK = t("tab", "NikahKit") + 0.1, KARTU_KLIK = t("pilih", "Krisan"), KONTEN_KLIK = t("konten", "Konten") + 0.1, SIMPAN_KLIK = t("simpan", "Simpan");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "kode", "studio"],
  [TAB_KLIK + 0.25, "tpl", "studio", "pudar"],
  [t("gulir", "bawah"), "gulir", "studio", "pudar"],
  [t("pilih") - 0.3, "tpl", "studio", "pudar"],
  [KARTU_KLIK + 0.3, "kenang", "studio", "pudar"],
  [t("dialog") - 0.1, "dialog", "studio", "pudar"],
  [t("dipakai") - 0.2, "kenang", "studio", "pudar"],
  [KONTEN_KLIK + 0.25, "konten", "studio", "pudar"],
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
  [kotak("kode", "tabNk"), "Tab NikahKit", t("tab", "klik") - 0.1, TAB_KLIK + 0.2, { radius: 8 }],
  [dalam(kotak("tpl", "body")), "Panel Template", t("panel", "panel") - 0.1, t("pilihan") - 0.2, { radius: 4, pad: 2 }],
  [kotak("tpl", "seg"), "Dua pilihan", t("pilihan", "dua") - 0.1, t("pilihan", "Pastikan") - 0.1, { radius: 8 }],
  [kotak("tpl", "segTemplate"), "Template: untuk undangan", t("pilihan", "Pastikan"), t("pilihan", "karena") - 0.1, { radius: 8 }],
  [kotak("tpl", "segMarketing"), "Marketing: halaman jualan", t("pilihan", "karena"), t("cari") - 0.2, { radius: 8 }],
  [kotak("tpl", "cari"), "Kotak Cari", t("cari", "kotak") - 0.1, t("cari", "tombol") - 0.1, { radius: 6 }],
  [kotak("tpl", "chips"), "Tombol kategori", t("cari", "tombol"), t("gulir") - 0.2, { radius: 10 }],
  [dalam(kotak("gulir", "body")), "Gambar = tampilan asli di HP", t("gulir", "Gambar") - 0.1, t("pilih") - 0.4, { radius: 4, pad: 2 }],
  [kotak("tpl", "kartu"), "Kenang Krisan", t("pilih", "Klik") - 0.1, KARTU_KLIK + 0.2, { radius: 8 }],
  [kotak("kenang", "pv"), "Berisi data contoh", t("pasang", "pratinjau") - 0.1, t("dialog") - 0.25, { radius: 4 }],
  [kotak("dialog", "dialog"), "Ganti isi halaman?", t("dialog", "muncul") - 0.1, t("dialog", "Klik") - 0.1, { radius: 10 }],
  [kotak("dialog", "ganti"), "Ganti: kode lama hilang", t("dialog", "Klik"), t("dipakai") - 0.35, { radius: 6 }],
  [kotak("kenang", "dipakai"), "Dipakai", t("dipakai", "Dipakai") - 0.15, t("menu") - 0.2, { radius: 10 }],
  [gabung(kotak("kenang", "rel-gaya"), kotak("kenang", "rel-konten")), "Sekarang bisa diklik", t("menu") + 0.1, t("ganti") - 0.2, { radius: 6 }],
  [kotak("kenang", "rel-konten"), "Konten", t("konten", "Klik") - 0.1, KONTEN_KLIK + 0.2, { radius: 6 }],
  [kotak("konten", "catatan"), "Isian yang masih contoh", t("catatan") + 0.1, t("catatan", "Klik") - 0.1, { radius: 6 }],
  [kotak("konten", "tombol"), "Buka bagian yang perlu diganti", t("catatan", "Klik"), t("status") - 0.2, { radius: 6 }],
  [kotak("konten", "foot"), "Tersimpan", t("status", "tulisan") - 0.1, t("simpan") - 0.1, { radius: 4 }],
  [kotak("konten", "simpan"), "Simpan", t("simpan"), SIMPAN_KLIK + 0.25, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 520],
  [TAB_KLIK, ...tengah(kotak("kode", "tabNk")), true],
  [t("pilihan", "Pastikan"), ...tengah(kotak("tpl", "segTemplate"))],
  [t("cari", "kotak"), ...tengah(kotak("tpl", "cari"))],
  [t("gulir") + 0.5, 300, 560],
  [KARTU_KLIK, ...tengah(kotak("tpl", "kartu")), true],
  [t("dialog", "Klik") + 0.3, ...tengah(kotak("dialog", "ganti"))],
  [t("dipakai", "Dipakai"), ...tengah(kotak("kenang", "dipakai"))],
  [KONTEN_KLIK, ...tengah(kotak("kenang", "rel-konten")), true],
  [t("catatan", "Klik"), ...tengah(kotak("konten", "tombol"))],
  [t("status", "tulisan"), ...tengah(kotak("konten", "foot"))],
  [SIMPAN_KLIK, ...tengah(kotak("konten", "simpan")), true],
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
  [LayoutTemplate, "Tanpa template, menu lain belum bisa dipakai", t("kenapa", "Tanpa") - 0.1, t("syarat") - 0.25],
  [Save, "Halaman sudah dibuat dan disimpan di Scalev", t("syarat") + 0.1, t("syarat", "Caranya") - 0.15],
  [IkonVideo, "Caranya: video Buat halaman undangan di Scalev", t("syarat", "Caranya"), t("tab") - 0.2],
  [Info, "Hanya bila halaman sudah berisi kode lain", t("dialog") + 0.1, t("dipakai") - 0.35],
  [Palette, "Ganti desain kapan saja, isiannya tetap", t("ganti") + 0.1, t("konten") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Buka", "Template", "Pilih", "Konten", "Simpan"];
export const JUDUL = [
  [0, 0, "Pilih template"],
  [t("kenapa"), 0, "Kenapa template dulu?"],
  [t("syarat"), 0, "Sebelum mulai"],
  [t("tab"), 1, "Buka tab NikahKit"],
  [t("panel"), 2, "Panel Template"],
  [t("pilihan"), 2, "Template, bukan Marketing"],
  [t("cari"), 2, "Cari dan kategori"],
  [t("gulir"), 2, "Lihat gambar contoh"],
  [t("pilih"), 3, "Klik kartu template"],
  [t("dialog"), 3, "Halaman berisi kode lain?"],
  [t("dipakai"), 3, "Tanda Dipakai"],
  [t("ganti"), 3, "Bisa diganti nanti"],
  [t("konten"), 4, "Ganti data contoh"],
  [t("status"), 5, "Tunggu Tersimpan"],
  [t("simpan"), 5, "Simpan di Scalev"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [t("dialog") - 0.1, "menu"],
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

export const NkPilihTemplate = () => {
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
