// Video panduan "NikahKit: Unggah dan pasang foto" (member), lanskap 1920x1080 (NkFotoDanMedia; dirender 4K dengan --scale=2).
// Gaya video Minta kursi (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit asli (nikahkit/dist): Media, unggah asli lewat input
// file panel, Konten, jendela Pilih foto, pratinjau Kenang Krisan (layar dari src/nk-isi-mempelai-acara/rekam-layar.mjs,
// layar.json); bingkai editor Scalev dan jendela pilih file macOS = replika. Waktu dijangkarkan ke kata narasi (waktu.json
// dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-foto-dan-media` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Accessibility, Hourglass, Image as IkonGambar, Images, Save } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-foto-dan-media";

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
// Titik di dalam kotak isian (dekat kiri), tempat penunjuk mengklik kolom ketik atau bilah grup.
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
const MEDIA_KLIK = t("media", "Media") + 0.1, UNGGAH_KLIK = t("unggah", "Unggah") + 0.1, PILIH_KLIK = t("pilih", "Klik") + 0.1, CMD = t("pilih", "sambil");
const CMD_KLIK = [CMD, CMD + 0.45, CMD + 0.9], BUKA_KLIK = t("buka-file", "Buka"), KONTEN_KLIK = t("konten", "Konten") + 0.1, GANTI_KLIK = t("contoh", "itu");
const FOTO_KLIK = t("klik", "Rani"), PAKAI_KLIK = t("pakai", "Pakai") + 0.1, DESK_KLIK = t("deskripsi", "Deskripsi"), ATAS_KLIK = t("fokus", "klik") + 0.25;
const SIMPAN_KLIK = t("simpan", "Simpan");

// ---- Urutan layar: [detik, gambar, efek masuk] ----
const LAYAR = [
  [0, "tpl"],
  [MEDIA_KLIK + 0.3, "media", "pudar"],
  [UNGGAH_KLIK + 0.3, "file-0", "pudar"],
  [PILIH_KLIK + 0.05, "file-1"],
  [CMD_KLIK[2] + 0.05, "file-4"],
  [BUKA_KLIK + 0.3, "unggah-1", "pudar"],
  [t("proses", "Mengunggah") - 0.2, "unggah-2", "pudar"],
  [t("selesai") - 0.1, "selesai", "pudar"],
  [KONTEN_KLIK + 0.3, "konten", "pudar"],
  [t("contoh") - 0.1, "foto-0", "pudar"],
  [GANTI_KLIK + 0.3, "dialog-0", "pudar"],
  [FOTO_KLIK + 0.1, "dialog-1"],
  [PAKAI_KLIK + 0.3, "foto-1", "pudar"],
  [DESK_KLIK + 0.4, "deskripsi", "pudar"],
  [ATAS_KLIK + 0.2, "fokus", "pudar"],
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
  [kotak("tpl", "rel-media"), "Media", t("media") - 0.05, MEDIA_KLIK + 0.2, { radius: 8 }],
  [kotak("media", "kosong"), "Masih kosong", t("media", "masih") - 0.1, t("unggah") - 0.2, { radius: 4 }],
  [kotak("media", "unggah"), "Unggah foto", t("unggah") - 0.05, UNGGAH_KLIK + 0.25, { radius: 6 }],
  [kotak("file-0", "fw"), "Jendela pilih file", t("unggah", "Jendela") - 0.1, t("pilih") - 0.2, { radius: 12, pad: 3 }],
  [kotak("file-4", "buka"), "Buka", t("buka-file") - 0.1, BUKA_KLIK + 0.25, { radius: 8 }],
  [kotak("unggah-2", "status"), "Mengunggah 2 dari 4", t("proses", "Tulisan") - 0.1, t("selesai") - 0.2, { radius: 4 }],
  [kotak("selesai", "grid"), "Paling depan di Media", t("selesai", "keempat") - 0.1, t("konten") - 0.2, { radius: 6 }],
  [kotak("konten", "rel-konten"), "Konten", t("konten") - 0.05, KONTEN_KLIK + 0.2, { radius: 8 }],
  [kotak("konten", "mempelai"), "Mempelai sudah terbuka", t("konten", "buka") - 0.1, t("contoh") - 0.2, { radius: 6 }],
  [kotak("foto-0", "foto"), "Foto contoh", t("contoh", "Undangan") - 0.1, t("contoh", "Klik") - 0.1, { radius: 6 }],
  [kotak("foto-0", "ganti"), "Ganti foto", t("contoh", "Klik") - 0.05, GANTI_KLIK + 0.3, { radius: 6 }],
  [kotak("dialog-0", "grid"), "Foto yang tadi diunggah", t("jendela", "berisi") - 0.1, t("klik") - 0.2, { radius: 6 }],
  [kotak("dialog-1", "pilih"), "Terpilih", FOTO_KLIK + 0.2, t("pakai") - 0.2, { radius: 6 }],
  [kotak("dialog-1", "pakai"), "Pakai foto", t("pakai") - 0.05, PAKAI_KLIK + 0.25, { radius: 6 }],
  [kotak("foto-1", "pvMempelai"), "Foto Rani di pratinjau", t("pakai", "Fotomu") - 0.1, t("deskripsi") - 0.2, { radius: 6 }],
  [kotak("deskripsi", "desk"), "Deskripsi foto", DESK_KLIK - 0.1, t("fokus") - 0.2, { radius: 6 }],
  [kotak("fokus", "fokus"), "Titik fokus: Atas", t("fokus", "Kalau") - 0.1, t("galeri") - 0.2, { radius: 6 }],
  [kotak("fokus", "kaki"), "Tersimpan", t("simpan", "Tersimpan") - 0.1, t("simpan", "lalu") - 0.1, { radius: 4 }],
  [kotak("fokus", "simpan"), "Simpan", t("simpan", "klik") - 0.1, SIMPAN_KLIK + 0.35, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 420],
  [MEDIA_KLIK, ...tengah(kotak("tpl", "rel-media")), true],
  [UNGGAH_KLIK, ...tengah(kotak("media", "unggah")), true],
  [PILIH_KLIK, ...tengah(kotak("file-0", "file0")), true],
  [CMD_KLIK[0], ...tengah(kotak("file-0", "file1")), true],
  [CMD_KLIK[1], ...tengah(kotak("file-0", "file2")), true],
  [CMD_KLIK[2], ...tengah(kotak("file-0", "file3")), true],
  [BUKA_KLIK, ...tengah(kotak("file-4", "buka")), true],
  [t("proses", "Tulisan"), ...tengah(kotak("unggah-2", "status"))],
  [KONTEN_KLIK, ...tengah(kotak("konten", "rel-konten")), true],
  [GANTI_KLIK, ...tengah(kotak("foto-0", "ganti")), true],
  [FOTO_KLIK, ...tengah(kotak("dialog-0", "pilih")), true],
  [PAKAI_KLIK, ...tengah(kotak("dialog-1", "pakai")), true],
  [DESK_KLIK, ...isian(kotak("deskripsi", "desk")), true],
  [ATAS_KLIK, ...tengah(kotak("fokus", "atas")), true],
  [t("simpan", "Tersimpan"), ...tengah(kotak("fokus", "kaki"))],
  [SIMPAN_KLIK, ...tengah(kotak("fokus", "simpan")), true],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("hasil") - 0.05), b = fr(t("lanjut", "playlist") + 0.9);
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
  [Images, "Undangan memakai foto dari Media Scalev", t("kenapa") - 0.1, t("siapkan") - 0.25],
  [IkonGambar, "JPG, PNG, WebP, atau GIF", t("siapkan", "dalam") - 0.1, t("media") - 0.25],
  [Hourglass, "Jangan tutup tab selama mengunggah", t("proses", "Jangan") - 0.1, t("selesai") - 0.25],
  [Accessibility, "Dibacakan untuk tamu yang memakai pembaca layar", t("deskripsi", "Kalimat") - 0.1, t("fokus") - 0.25],
  [Images, "Galeri: Tambah foto, boleh beberapa sekaligus", t("galeri") - 0.1, t("simpan") - 0.25],
  [Save, "Tanpa Simpan, fotonya belum tersimpan di Scalev", t("simpan", "klik") - 0.1, t("hasil") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Media", "Unggah", "Konten", "Pasang", "Simpan"];
export const JUDUL = [
  [0, 0, "Unggah dan pasang foto"],
  [t("kenapa"), 0, "Kenapa diunggah dulu?"],
  [t("media"), 1, "Buka Media"],
  [t("unggah"), 2, "Pilih banyak foto"],
  [t("proses"), 2, "Tunggu proses unggah"],
  [t("konten"), 3, "Buka Konten"],
  [t("contoh"), 4, "Ganti foto contoh"],
  [t("deskripsi"), 4, "Deskripsi foto"],
  [t("fokus"), 4, "Titik fokus"],
  [t("simpan"), 5, "Simpan"],
  [t("hasil"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [UNGGAH_KLIK + 0.25, "menu"],
  [GANTI_KLIK + 0.25, "menu"],
  ...PIL.map(([, , dari]) => [dari, "muncul"]),
  [t("hasil") - 0.05, "selesai"],
];
const Bunyi = () => BUNYI.map(([s, jenis], i) => (
  <Sequence key={i} from={Math.max(0, fr(s))} durationInFrames={fr(2)} layout="none">
    <Audio src={staticFile("sounds/" + SFX[jenis])} volume={VOLUME[jenis]} />
  </Sequence>
));

// ---- Komposisi ----
const POTONGAN = potong(waktu.kalimat);
export const DURASI = Math.ceil((waktu.durasi + 1.2) * FPS);

export const NkFotoDanMedia = () => {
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
