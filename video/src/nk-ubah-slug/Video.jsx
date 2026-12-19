// Video panduan "NikahKit: Atur alamat undangan (slug)", lanskap 1920x1080 (NkUbahSlug; dirender 4K dengan --scale=2).
// Gaya video Kreator (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Editor Scalev (tab Settings) = replika HTML; panel NikahKit, dialog
// Bagikan, dan undangan Rani & Dimas di pratinjau = asli (nk-buat-halaman/rekam-layar.mjs, layar.json). Waktu
// dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-ubah-slug` lalu render
// ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-buat-halaman/Video.jsx; pindahkan ke ui/ saat
// seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BookOpen, CaseLower, CircleCheck, Globe, KeyRound, MessageCircleHeart, Smartphone, TriangleAlert } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-ubah-slug";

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
const SET_KLIK = t("settings", "Settings") + 0.1, HAPUS_KLIK = t("ganti", "Hapus") + 0.1, TERBIT_KLIK = t("terbit", "Terbitkan", true) - 0.1;
const NK_KLIK = t("nikahkit", "NikahKit") + 0.1, BAGI_KLIK = t("nikahkit", "Bagikan") + 0.1, SALIN_KLIK = t("salin", "umum", true) - 0.1;
// Slug baru diketik huruf demi huruf dari "ketik" sampai "dibaca".
const KETIK = [t("ganti", "ketik"), t("ganti", "dibaca", true)], HURUF_SLUG = 10;
const ketikan = (i) => KETIK[0] + ((KETIK[1] - KETIK[0]) * i) / HURUF_SLUG;

// ---- Urutan layar: [detik, gambar, efek masuk] (bilah Chrome tetap: editor app.scalev.com/pages/365671) ----
const LAYAR = [
  [0, "editor"],
  [SET_KLIK + 0.15, "set-lama"],
  [HAPUS_KLIK + 0.15, "set-kosong"],
  ...Array.from({ length: HURUF_SLUG }, (_, i) => [ketikan(i + 1), "set-slug-" + (i + 1)]),
  [TERBIT_KLIK + 0.1, "set-proses"],
  [t("terbit", "supaya") - 0.2, "set-terbit", "pudar"],
  [NK_KLIK + 0.15, "nk-panel"],
  [BAGI_KLIK + 0.2, "bagikan", "pudar"],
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
  [kotak("editor", "settings"), "Tab Settings", t("settings", "klik") - 0.1, SET_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("set-lama", "domain"), "DOMAIN / URL", t("settings", "Bagian") - 0.1, t("lama") - 0.2, { radius: 10, pad: 4 }],
  [kotak("set-lama", "slug"), "Slug sementara", t("lama", "slugnya") - 0.1, t("lama", "bawahnya") - 0.1, { radius: 6 }],
  [kotak("set-lama", "kini"), "Alamat yang berlaku sekarang", t("lama", "bawahnya"), t("ganti") - 0.2, { radius: 6, pad: 6 }],
  [kotak("set-slug-10", "slug"), "Slug baru", KETIK[0], t("terbit") - 0.2, { radius: 6 }],
  [kotak("set-slug-10", "terbit"), "Simpan & Terbitkan", t("terbit") - 0.05, TERBIT_KLIK + 0.2, { radius: 6 }],
  [kotak("set-proses", "terbit"), "Tunggu sampai selesai", t("terbit", "tunggu") - 0.1, t("terbit", "supaya") - 0.3, { radius: 6 }],
  [kotak("set-terbit", "kini"), "Alamat baru", t("terbit", "supaya"), t("nikahkit") - 0.2, { radius: 6, pad: 6 }],
  [kotak("set-terbit", "nikahkit"), "Tab NikahKit", t("nikahkit", "Klik") - 0.1, NK_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-panel", "bagikan"), "Bagikan", t("nikahkit", "lalu") - 0.1, BAGI_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("bagikan", "salin"), "Salin tautan umum", t("salin") - 0.05, SALIN_KLIK + 0.2, { radius: 6 }],
  [kotak("bagikan-tersalin", "url"), "Alamat baru undanganmu", t("salin", "Alamat") - 0.1, t("kirim") - 0.2, { radius: 6 }],
  [kotak("bagikan-tersalin", "tersalin"), "Tersalin.", t("kirim") - 0.05, t("domain") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("settings") + 0.3, 760, 520],
  [SET_KLIK, ...tengah(kotak("editor", "settings")), true],
  [t("lama", "slugnya"), ...tengah(kotak("set-lama", "slug"))],
  [HAPUS_KLIK, ...tengah(kotak("set-lama", "slug")), true],
  [TERBIT_KLIK, ...tengah(kotak("set-slug-10", "terbit")), true],
  [NK_KLIK, ...tengah(kotak("set-terbit", "nikahkit")), true],
  [BAGI_KLIK, ...tengah(kotak("nk-panel", "bagikan")), true],
  [SALIN_KLIK, ...tengah(kotak("bagikan", "salin")), true],
  [t("kirim") + 0.4, 760, 460],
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
// Kartu di atas jendela; jendela di belakangnya disamarkan supaya isi kartu yang dibaca.
const Kartu = ({ dari, sampai, children }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.8 * o})` }} />
      <div style={{ position: "absolute", left: pusat.x - 470, top: pusat.y - 230, width: 940, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks, Ikon = CircleCheck, warna = WARNA.hijau, sub }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} />
      <div><div style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</div>{sub ? <div style={{ font: `700 26px/1.3 ${HURUF}`, color: WARNA.abu }}>{sub}</div> : null}</div>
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
const BAGIAN = [t("bagian") - 0.1, t("id") - 0.3], ID = [t("id") - 0.1, t("awas") - 0.3], AWAS = [t("awas") - 0.1, t("settings") - 0.3];
// Alamat contoh dibelah dua: domain bisnis dan slug, masing-masing dengan keterangannya.
const Bagian = ({ dari, teks, warna, sub }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <span style={{ font: `800 44px/1.2 ${HURUF}`, color: warna, padding: "6px 10px", borderRadius: 12, background: o > 0.01 ? `rgba(255,111,30,${0.1 * o})` : "transparent" }}>{teks}</span>
      <span style={{ font: `800 26px/1.2 ${HURUF}`, color: WARNA.abu, opacity: o, transform: `translateY(${(1 - o) * 10}px)` }}>{sub}</span>
    </div>
  );
};
const Sisipan = () => (
  <>
    <Kartu dari={BAGIAN[0]} sampai={BAGIAN[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 30 }}>Dua bagian alamat undangan:</div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
        <Bagian dari={t("bagian", "domain")} teks="tokomu.myscalev.com" warna={WARNA.coklat} sub="Domain bisnis Scalev-mu" />
        <span style={{ font: `800 44px/1.2 ${HURUF}`, color: WARNA.samar, padding: "6px 2px" }}>/</span>
        <Bagian dari={t("bagian", "slug")} teks="rani-dimas" warna={WARNA.oranyeTua} sub="Slug, diatur per halaman" />
      </div>
    </Kartu>
    <Kartu dari={ID[0]} sampai={ID[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Ganti slug, datanya tetap aman:</div>
      <Butir dari={t("id", "Ucapan")} Ikon={MessageCircleHeart} warna={WARNA.oranyeTua} teks="Ucapan dan konfirmasi hadir" />
      <Butir dari={t("id", "PIN")} Ikon={KeyRound} warna={WARNA.oranyeTua} teks="PIN dan buku tamu" />
      <Butir dari={t("id", "karena")} teks="Tersimpan per ID halaman, bukan per slug" />
    </Kartu>
    <Kartu dari={AWAS[0]} sampai={AWAS[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Ganti slug = ganti alamat publik</div>
      <Butir dari={t("awas", "Tautan")} Ikon={TriangleAlert} warna={WARNA.oranyeTua} teks="Tautan lama tidak bisa dibuka lagi" />
      <Butir dari={t("awas", "Jadi")} teks="Ganti slug sebelum tautannya dibagikan" />
    </Kartu>
    <Pil Ikon={CaseLower} teks="Huruf kecil, kata dipisah tanda minus" dari={t("ganti", "Pakai") - 0.1} sampai={t("terbit") - 0.25} y={PIL_Y} />
    <Pil Ikon={Globe} teks="tokomu.myscalev.com/rani-dimas" dari={t("salin", "Alamat") - 0.1} sampai={t("kirim") - 0.2} y={PIL_Y} />
    <Pil Ikon={Smartphone} teks="Coba buka dulu di HP" dari={t("kirim", "Coba") - 0.1} sampai={t("domain") - 0.25} y={PIL_Y} />
    <Pil Ikon={BookOpen} teks="Domain sendiri: video Pakai domain sendiri" dari={t("domain", "Caranya") - 0.1} sampai={t("ringkas") - 0.25} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan video Kreator ----
export const LANGKAH = ["Tab Settings", "Slug baru", "Simpan & Terbitkan", "Salin tautan"];
export const JUDUL = [
  [0, 0, "Atur alamat undangan"],
  [t("bagian"), 0, "Bagian alamat"],
  [t("id"), 0, "Data tetap aman"],
  [t("awas"), 0, "Alamat ikut berubah"],
  [t("settings"), 1, "Buka tab Settings"],
  [t("ganti"), 2, "Ketik slug baru"],
  [t("terbit"), 3, "Simpan & Terbitkan"],
  [t("nikahkit"), 4, "Bagikan di NikahKit"],
  [t("salin"), 4, "Salin tautan umum"],
  [t("domain"), 5, "Mau domain sendiri?"],
  [t("lanjut"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, ketik: 0.3, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...Array.from({ length: HURUF_SLUG }, (_, i) => [ketikan(i + 1) - 0.02, "ketik"]),
  [BAGIAN[0], "muncul"], [ID[0], "muncul"], [AWAS[0], "muncul"],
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

export const NkUbahSlug = () => {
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
