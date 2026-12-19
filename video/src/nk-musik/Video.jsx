// Video panduan "NikahKit: Pasang musik dari YouTube", lanskap 1920x1080 (NkMusik; dirender 4K dengan --scale=2). Gaya video
// Kreator (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis
// langkah dan judul di atas, teks narasi di bawah. Panel Musik = panel NikahKit asli di editor Scalev tiruan dengan undangan
// Kencana (contoh Rani & Dimas); halaman YouTube, jendela Bagikan, dan pemutar uji = replika dengan data contoh
// (src/nk-musik/rekam-layar.mjs, layar.json). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-musik` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Ban, Info, Keyboard, LayoutTemplate, Timer, Video as IkonVideo } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-musik";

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
const BAGIKAN_KLIK = t("bagikan", "Bagikan") + 0.1, SALIN_KLIK = t("salin", "Salin") + 0.1, TAB_KLIK = t("audio", "tab") + 0.1, AUDIO_KLIK = t("audio", "Audio") + 0.1;
const TAUTAN_KLIK = t("tempel", "kolom"), PILIH = t("tempel", "Control") + 0.25, HAPUS = t("tempel", "Delete") + 0.2, TEMPEL = t("tempel", "V") + 0.15;
const MULAI_KLIK = t("mulai", "Isi") + 0.1, KETIK = t("tulis", "nol") + 0.1, COBA_KLIK = t("coba", "Coba") + 0.1, HENTI_KLIK = t("hentikan", "Hentikan") + 0.1;
const SIMPAN_KLIK = t("simpan", "Simpan");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "yt", "yt"],
  [BAGIKAN_KLIK + 0.25, "yt-bagi", "yt", "pudar"],
  [SALIN_KLIK + 0.15, "yt-salin", "yt"],
  [TAB_KLIK + 0.2, "ed", "studio-yt", "tab"],
  [AUDIO_KLIK + 0.25, "musik", "studio-yt", "pudar"],
  [PILIH, "musik-pilih", "studio-yt"],
  [HAPUS, "musik-kosong", "studio-yt"],
  [TEMPEL, "musik-baru", "studio-yt", "pudar"],
  [KETIK, "musik-mulai", "studio-yt", "pudar"],
  [COBA_KLIK + 0.3, "musik-putar", "studio-yt", "pudar"],
  [HENTI_KLIK + 0.25, "musik-henti", "studio-yt", "pudar"],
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
  [gabung(kotak("yt", "video"), kotak("yt", "judul")), "Lagu pilihanmu di YouTube", t("cari", "buka") - 0.1, t("bagikan") - 0.2, { radius: 12 }],
  [kotak("yt", "bagikan"), "Bagikan", t("bagikan") - 0.05, BAGIKAN_KLIK + 0.2, { radius: 18 }],
  [kotak("yt-bagi", "tautan"), "Tautan lagu ini", t("bagikan", "Jendela"), t("salin") - 0.2, { radius: 12 }],
  [kotak("yt-bagi", "salin"), "Salin", t("salin") - 0.05, SALIN_KLIK + 0.2, { radius: 18 }],
  [kotak("yt-salin", "toast"), "Tautan tersalin", SALIN_KLIK + 0.35, TAB_KLIK - 0.1, { radius: 8 }],
  [kotak("ed", "rel-audio"), "Audio", t("audio", "Di") - 0.1, AUDIO_KLIK + 0.2, { radius: 6 }],
  [kotak("musik", "judul"), "Panel Musik", AUDIO_KLIK + 0.45, t("contoh") - 0.2, { radius: 6 }],
  [kotak("musik", "tautan"), "Lagu contoh bawaan undangan", t("contoh") + 0.1, t("tempel") - 0.2, { radius: 6 }],
  [kotak("musik", "tautan"), "Tautan lagu", t("tempel"), PILIH - 0.05, { radius: 6 }],
  [kotak("musik-baru", "pemutar"), "Gambar video lagu barumu", t("gambar") - 0.05, t("mulai") - 0.2, { radius: 10 }],
  [kotak("musik-baru", "mulai"), "Mulai dari", t("mulai", "Isi") - 0.1, KETIK - 0.1, { radius: 6 }],
  [kotak("musik-mulai", "mulai"), "1:05 = satu menit lima detik", KETIK + 0.2, t("coba") - 0.2, { radius: 6 }],
  [kotak("musik-mulai", "coba"), "Coba putar dari 1:05", t("coba", "klik") - 0.1, COBA_KLIK + 0.2, { radius: 6 }],
  [kotak("musik-putar", "pemutar"), "Pemutar uji", COBA_KLIK + 0.5, t("hentikan") - 0.2, { radius: 10 }],
  [kotak("musik-putar", "hentikan"), "Hentikan", t("hentikan") - 0.05, HENTI_KLIK + 0.2, { radius: 6 }],
  [gabung(kotak("musik-henti", "putar"), kotak("musik-henti", "ulang")), "Sudah menyala", t("sakelar") + 0.2, t("putar") - 0.2, { radius: 8 }],
  [kotak("musik-henti", "putar"), "Mulai saat tamu membuka undangan", t("putar"), t("ulang") - 0.2, { radius: 8 }],
  [kotak("musik-henti", "ulang"), "Diulang dari detik pilihanmu", t("ulang"), t("pratinjau") - 0.2, { radius: 8 }],
  [kotak("musik-henti", "cakram"), "Musik diputar setelah terbit", t("pratinjau") + 0.1, t("simpan") - 0.2, { radius: 40, pad: 6 }],
  [kotak("musik-henti", "simpan"), "Simpan", t("simpan", "klik") - 0.1, t("cek") - 0.2, { radius: 6 }],
  [kotak("musik-henti", "terbitkan"), "Terbitkan saat undangan siap", t("cek") + 0.1, t("hasil") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 640, 420],
  [t("cari", "lagu") + 0.5, 440, 330],
  [BAGIKAN_KLIK, ...tengah(kotak("yt", "bagikan")), true],
  [SALIN_KLIK, ...tengah(kotak("yt-bagi", "salin")), true],
  [AUDIO_KLIK, ...tengah(kotak("ed", "rel-audio")), true],
  [TAUTAN_KLIK, ...tengah(kotak("musik", "tautan")), true],
  [t("gambar") + 0.4, ...tengah(kotak("musik-baru", "pemutar"))],
  [MULAI_KLIK, ...tengah(kotak("musik-baru", "mulai")), true],
  [COBA_KLIK, ...tengah(kotak("musik-mulai", "coba")), true],
  [HENTI_KLIK, ...tengah(kotak("musik-putar", "hentikan")), true],
  [t("putar") + 0.3, ...tengah(kotak("musik-henti", "putar"))],
  [t("ulang") + 0.3, ...tengah(kotak("musik-henti", "ulang"))],
  [t("pratinjau") + 0.5, ...tengah(kotak("musik-henti", "cakram"))],
  [SIMPAN_KLIK, ...tengah(kotak("musik-henti", "simpan")), true],
  [t("cek") + 0.6, ...tengah(kotak("musik-henti", "terbitkan"))],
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
  [Ban, "Media Scalev menolak file lagu", t("kenapa", "Media") - 0.1, t("syarat") - 0.25],
  [LayoutTemplate, "Template undangan sudah dipilih", t("syarat", "pastikan") - 0.1, t("cari") - 0.25],
  [Keyboard, "Di Mac: Cmd+A, Delete, lalu Cmd+V", PILIH, t("gambar") - 0.25],
  [Timer, "1:05 atau 65, sama saja", t("tulis", "Bisa") - 0.1, t("coba") - 0.25],
  [Info, "Pratinjau Scalev memblokir pemutar YouTube", t("pratinjau", "Itu") - 0.1, t("simpan") - 0.25],
  [IkonVideo, "Caranya: video Simpan & Terbitkan, lalu cek di HP", t("cek", "Caranya") - 0.1, t("hasil") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["YouTube", "Audio", "Tautan lagu", "Mulai dari", "Simpan"];
export const JUDUL = [
  [0, 0, "Pasang musik dari YouTube"],
  [t("kenapa"), 0, "Kenapa dari YouTube?"],
  [t("syarat"), 0, "Sebelum mulai"],
  [t("cari"), 1, "Buka lagu di YouTube"],
  [t("bagikan"), 1, "Bagikan"],
  [t("salin"), 1, "Salin tautan"],
  [t("audio"), 2, "Buka menu Audio"],
  [t("contoh"), 3, "Ganti lagu contoh"],
  [t("tempel"), 3, "Tempel tautan lagu"],
  [t("gambar"), 3, "Tautannya benar"],
  [t("mulai"), 4, "Mulai dari detik tertentu"],
  [t("coba"), 4, "Coba dengarkan"],
  [t("sakelar"), 4, "Cara lagu diputar"],
  [t("pratinjau"), 4, "Pratinjau belum berbunyi"],
  [t("simpan"), 5, "Simpan"],
  [t("cek"), 6, "Cek di HP"],
  [t("hasil"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [BAGIKAN_KLIK + 0.25, "menu"],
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

export const NkMusik = () => {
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
