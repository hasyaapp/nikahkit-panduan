// Video panduan "Kreator Nikahin: Pilih template dan unggah foto", lanskap 1920x1080 (KreatorTemplate; dirender 4K dengan
// --scale=2). Gaya video Minta kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Editor = panel NikahKit asli di editor Scalev
// tiruan, katalog template dan pratinjau Kenang Krisan asli, unggah Media asli (rekam-layar.mjs, layar.json); daftar
// Landing Pages dan jendela pilih file macOS = replika dengan data contoh (studio.mjs). Waktu dijangkarkan ke kata narasi
// (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs kreator-template` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Armchair, CreditCard, EyeOff, Images, Info, Layers, Palette, Save, Video as IkonVideo } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-template";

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
const NAMA_KLIK = t("tab", "editor"), TAB_KLIK = t("tab", "NikahKit") + 0.1, KARTU_KLIK = t("pilih", "Krisan");
const MEDIA_KLIK = t("media", "Media") + 0.1, UNGGAH_KLIK = t("unggah", "foto"), FILE_KLIK = t("file", "Rani"), BUKA_KLIK = t("file", "Buka") + 0.1;
const SIMPAN_KLIK = t("simpan", "Scalev");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "lp", "lp"],
  [NAMA_KLIK + 0.3, "kode", "studio", "tab"],
  [TAB_KLIK + 0.25, "tpl", "studio", "pudar"],
  [KARTU_KLIK + 0.3, "kenang", "studio", "pudar"],
  [MEDIA_KLIK + 0.2, "media", "studio", "pudar"],
  [UNGGAH_KLIK + 0.25, "file-0", "studio", "pudar"],
  [FILE_KLIK + 0.1, "file-1", "studio"],
  [BUKA_KLIK + 0.3, "unggah", "studio", "pudar"],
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
const MENU = gabung(kotak("kenang", "rel-gaya"), kotak("kenang", "rel-konten"));
const SOROT = [
  [kotak("lp", "baris"), "Halaman klien sudah dibuat", t("syarat", "halaman") - 0.1, t("halaman") - 0.2, { radius: 6 }],
  [kotak("lp", "nama"), "Undangan Rani & Dimas", t("tab") - 0.05, NAMA_KLIK + 0.2, { radius: 6 }],
  [kotak("kode", "tabNk"), "Tab NikahKit", t("tab", "lalu"), TAB_KLIK + 0.2, { radius: 8 }],
  [kotak("tpl", "panel"), "Panel Template", t("panel") + 0.15, t("panel", "Halamannya") - 0.1, { radius: 4, pad: 2 }],
  [kotak("tpl", "pv"), "Halaman masih kosong", t("panel", "Halamannya"), t("panel", "jadi") - 0.1, { radius: 4 }],
  [kotak("tpl", "daftar"), "Daftar template, tanpa catatan", t("panel", "jadi"), t("kenapa") - 0.25, { radius: 6 }],
  [kotak("tpl", "kartu"), "Kenang Krisan", t("pilih") - 0.05, KARTU_KLIK + 0.2, { radius: 8 }],
  [kotak("kenang", "pv"), "Pratinjau di kanan", t("pilih", "pratinjau") - 0.1, t("bebas") - 0.2, { radius: 4 }],
  [MENU, "Sekarang bisa diklik", t("menu") + 0.2, t("media") - 0.2, { radius: 8, sisi: "bawah" }],
  [kotak("kenang", "rel-media"), "Media", t("media", "Klik") - 0.1, MEDIA_KLIK + 0.2, { radius: 8 }],
  [gabung(kotak("media", "unggah"), kotak("media", "kosong")), "Hanya foto unggahanmu sendiri", t("kosong") + 0.1, t("kosong", "jadi") - 0.1, { radius: 6 }],
  [kotak("media", "kosong"), "Masih kosong", t("kosong", "jadi"), t("unggah") - 0.2, { radius: 4 }],
  [kotak("media", "unggah"), "Unggah foto", t("unggah") - 0.05, UNGGAH_KLIK + 0.2, { radius: 6 }],
  [kotak("file-0", "fw"), "Jendela pilih file", t("unggah", "Jendela"), t("file") - 0.2, { radius: 12, pad: 3 }],
  [kotak("file-0", "file"), "Foto Rani dan Dimas", t("file") + 0.1, FILE_KLIK + 0.2, { radius: 8 }],
  [kotak("file-1", "buka"), "Buka", t("file", "lalu") - 0.1, BUKA_KLIK + 0.2, { radius: 8 }],
  [kotak("unggah", "foto"), "Tampil paling depan", t("tampil", "tampil") - 0.1, t("tampil", "Nanti") - 0.1, { radius: 4 }],
  [kotak("unggah", "simpan"), "Simpan", t("simpan", "klik") - 0.1, SIMPAN_KLIK + 0.25, { radius: 6 }],
  [kotak("unggah", "terbitkan"), "Terbitkan nanti, setelah isinya lengkap", t("belum", "Menerbitkannya") - 0.1, t("lanjut") - 0.2, { radius: 6 }],
  [kotak("unggah", "inbox"), "Pesanan masuk", t("lanjut", "isi") - 0.1, t("tutup") - 0.2, { radius: 10 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 520],
  [NAMA_KLIK, ...tengah(kotak("lp", "nama")), true],
  [TAB_KLIK, ...tengah(kotak("kode", "tabNk")), true],
  [t("panel", "jadi") + 0.4, 300, 560],
  [KARTU_KLIK, ...tengah(kotak("tpl", "kartu")), true],
  [t("menu") + 0.6, ...tengah(kotak("kenang", "rel-audio"))],
  [MEDIA_KLIK, ...tengah(kotak("kenang", "rel-media")), true],
  [UNGGAH_KLIK, ...tengah(kotak("media", "unggah")), true],
  [FILE_KLIK, ...tengah(kotak("file-0", "file")), true],
  [BUKA_KLIK, ...tengah(kotak("file-1", "buka")), true],
  [t("tampil") + 0.6, ...tengah(kotak("unggah", "foto"))],
  [SIMPAN_KLIK, ...tengah(kotak("unggah", "simpan")), true],
  [t("belum", "Menerbitkannya"), ...tengah(kotak("unggah", "terbitkan"))],
  [t("lanjut", "Pesanan"), ...tengah(kotak("unggah", "inbox"))],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Halaman") + 0.9);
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
  [CreditCard, "Klien sudah membayar di Landing-mu", t("kapan", "setiap") - 0.1, t("syarat") - 0.25],
  [Armchair, "Pegang kursi Kreator dulu", t("syarat", "pastikan") - 0.1, t("syarat", "dan") - 0.1],
  [IkonVideo, "Caranya: video Buat halaman", t("halaman") + 0.1, t("halaman", "Ingat") - 0.15],
  [Layers, "Satu klien, satu halaman", t("halaman", "Ingat"), t("tab") - 0.25],
  [Info, "Data pesanan hanya bisa diisi ke halaman bertemplate", t("kenapa", "Data") - 0.1, t("pilih") - 0.25],
  [Palette, "Desain bisa diganti nanti, isinya tetap", t("bebas", "Pakai") - 0.1, t("menu") - 0.25],
  [Images, "Nanti dipasang ke sampul, mempelai, atau galeri", t("tampil", "Nanti") - 0.1, t("simpan") - 0.25],
  [Save, "Tanpa Simpan, isinya belum tersimpan di Scalev", t("penting", "NikahKit") - 0.1, t("belum") - 0.25],
  [EyeOff, "Belum bisa dilihat tamu", t("belum") + 0.1, t("belum", "Menerbitkannya") - 0.2],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Siapkan", "Template", "Foto", "Simpan"];
export const JUDUL = [
  [0, 0, "Pilih template dan unggah foto"],
  [t("kapan"), 0, "Kapan dikerjakan?"],
  [t("syarat"), 1, "Siapkan halaman klien"],
  [t("tab"), 1, "Buka tab NikahKit"],
  [t("panel"), 2, "Panel Template"],
  [t("kenapa"), 2, "Kenapa template dulu?"],
  [t("pilih"), 2, "Pasang template"],
  [t("bebas"), 2, "Desain bisa diganti nanti"],
  [t("media"), 3, "Buka Media"],
  [t("unggah"), 3, "Unggah foto klien"],
  [t("simpan"), 4, "Simpan"],
  [t("belum"), 4, "Terbitkan nanti saja"],
  [t("lanjut"), 5, "Berikutnya"],
  [t("tutup"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [UNGGAH_KLIK + 0.25, "menu"],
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

export const KreatorTemplate = () => {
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
