// Video panduan "Kreator Nikahin: Masuk ke NikahKit", lanskap 1920x1080 (KreatorMasuk; dirender 4K dengan --scale=2). Gaya
// video Minta kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit dan jendela akunnya = NikahKit asli di editor Scalev
// replika; jendela Google = replika (layar dari ../kreator-buat-halaman/rekam-layar.mjs, layar.json di sini). Waktu dijangkarkan
// ke kata narasi (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs kreator-masuk` lalu render ulang.
// ponytail: t/kotak/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat
// seri Kreator selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, BadgeCheck, CircleCheck, Keyboard, Puzzle } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-masuk";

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
// Seperti t, tetapi kemunculan terakhir kata itu (kalimat rail menyebut Template dan Media dua kali).
function tAkhir(id, kata) {
  const w = K[id].kata.filter(([x]) => norm(x).startsWith(norm(kata))).at(-1);
  if (!w) throw new Error(`kata "${kata}" tidak ada di kalimat "${id}"`);
  return w[1];
}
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
const TAB_KLIK = t("tab", "NikahKit") + 0.1, MASUK_KLIK = t("klik", "Google") + 0.1, AKUN_KLIK = t("kenapa", null, true) + 0.15;
const TUTUP_SENDIRI = t("gratis", "menutup") + 0.1, CHIP_KLIK = t("cek", "Kreator") + 0.1, TUTUP_KLIK = t("tutup-jendela", "silang") + 0.1;
// Jendela Google terpisah (gambar 460 x 560) di kanan atas jendela Chrome: muncul saat "Google terbuka", tutup saat akun diklik.
const POP = { x: 812, y: 112, w: 460, h: 560, dari: t("jendela", "Google") - 0.3, sampai: AKUN_KLIK + 0.15 };
const pop = (kunci) => { const b = kotak("google", kunci); return [POP.x + b[0], POP.y + b[1] - BILAH, b[2], b[3]]; };
const AKUN_TITIK = ((b) => [b[0] + b[2] - 60, b[1] + b[3] / 2])(pop("akun")); // kanan baris akun, tidak menutupi email
// Alamat di bilah Chrome (tulisannya) dan ID halaman di ujungnya, diukur dari huruf-hurufnya di gambar bilah.
const URL_K = kotak("bilah-simpan", "url"), ID_K = kotak("bilah-simpan", "id");

// ---- Urutan layar: [detik, gambar, efek masuk] (bilah Chrome tetap: editor app.scalev.com/pages/365671) ----
const LAYAR = [
  [0, "ed-kode"],
  [TAB_KLIK + 0.15, "nk-gerbang"],
  [MASUK_KLIK + 0.2, "nk-jendela", "pudar"],
  // Sesudah akun dipilih: jendela NikahKit sebentar menulis paketnya, lalu menutup sendiri dan editor NikahKit terbuka.
  [AKUN_KLIK + 0.25, "nk-akun", "pudar"],
  [TUTUP_SENDIRI, "nk-template", "pudar"],
  [CHIP_KLIK + 0.25, "nk-akun", "pudar"],
  [TUTUP_KLIK + 0.15, "nk-template", "pudar"],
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
function Google() {
  const f = useCurrentFrame(), a = fr(POP.dari), b = fr(POP.sampai);
  if (f < a || f > b + 6) return null;
  const o = antara(f, a, a + 9, 0, 1, lepas) * (1 - antara(f, b, b + 6, 0, 1));
  return (
    <div style={{ position: "absolute", left: POP.x, top: POP.y, width: POP.w, height: POP.h, borderRadius: 10, overflow: "hidden", opacity: o, transform: `scale(${0.94 + 0.06 * o})`,
      boxShadow: "0 0 0 1px rgba(0,0,0,.14), 0 18px 48px rgba(0,0,0,.32)" }}>
      <Img src={staticFile(`${ASET}/layar/google.png`)} style={{ width: POP.w, height: POP.h, display: "block" }} />
    </div>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] (diekspor untuk pemeriksaan still) ----
export const SOROT = [
  [URL_K, "app.scalev.com/pages/...", t("editor", "Alamatnya") - 0.1, t("editor", "lalu") - 0.1, { radius: 6, pad: 6 }],
  [ID_K, "ID halaman", t("editor", "lalu"), t("tab") - 0.25, { radius: 6, pad: 5 }],
  [kotak("ed-kode", "nikahkit"), "Tab NikahKit", t("tab", "klik") - 0.1, TAB_KLIK + 0.2, { radius: 6, pad: 6 }],
  [kotak("nk-gerbang", "note"), "Masuk ke NikahKit", t("gerbang") - 0.05, t("gerbang", "dengan") - 0.1, { radius: 6 }],
  [kotak("nk-gerbang", "google"), "Masuk dengan Google", t("gerbang", "dengan"), MASUK_KLIK + 0.2, { radius: 6 }],
  [kotak("nk-jendela", "kartu"), "Jendela NikahKit", t("jendela") - 0.05, POP.dari - 0.1, { radius: 10, pad: 4 }],
  [pop("akun"), "Akun yang didaftarkan tim Nikahin", t("akun") - 0.05, t("kenapa") - 0.15, { radius: 6, pad: 4 }],
  [pop("email"), "Hak Kreator terhubung ke email ini", t("kenapa"), AKUN_KLIK + 0.1, { radius: 6, pad: 5, sisi: "bawah" }],
  [kotak("nk-akun", "paket"), "Kreator Nikahin aktif", t("gratis") - 0.05, TUTUP_SENDIRI - 0.15, { radius: 8 }],
  [kotak("nk-template", "chip"), "Kreator", t("chip", "Di") - 0.1, t("rail") - 0.25, { radius: 16, pad: 6 }],
  [kotak("nk-template", "rail"), "Menu NikahKit", t("rail") - 0.05, t("rail", "Sebelum") - 0.15, { radius: 4, pad: 2 }],
  [kotak("nk-template", "template"), "Bisa diklik: Template", t("rail", "Sebelum") - 0.05, tAkhir("rail", "Media") - 0.1, { radius: 4, pad: 2 }],
  [kotak("nk-template", "media"), "Bisa diklik: Media", tAkhir("rail", "Media") - 0.05, t("cek") - 0.25, { radius: 4, pad: 2 }],
  [kotak("nk-template", "chip"), "Klik chip Kreator", t("cek", "Klik") - 0.1, CHIP_KLIK + 0.2, { radius: 16, pad: 6 }],
  [kotak("nk-akun", "paket"), "Kreator Nikahin: aktif di bisnis Nikahin", t("paket") - 0.05, t("bisnis") - 0.15, { radius: 8 }],
  [kotak("nk-akun", "bisnis"), "Belum terhubung: wajar untuk Kreator", t("bisnis") - 0.05, t("jangan") - 0.15, { radius: 8 }],
  [kotak("nk-akun", "hubungkan"), "Jangan diklik", t("jangan") - 0.05, t("tutup-jendela") - 0.25, { radius: 6 }],
  [kotak("nk-akun", "tutup"), "Tutup", t("tutup-jendela") - 0.05, TUTUP_KLIK + 0.2, { radius: 8 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 820, 470],
  [t("editor", "Alamatnya"), URL_K[0] + URL_K[2] + 24, URL_K[1] + URL_K[3] / 2 + 8],
  [TAB_KLIK, ...tengah(kotak("ed-kode", "nikahkit")), true],
  [MASUK_KLIK, ...tengah(kotak("nk-gerbang", "google")), true],
  [t("akun", "Pilih") + 0.2, ...AKUN_TITIK],
  [AKUN_KLIK, ...AKUN_TITIK, true],
  [t("chip", "chip"), ...tengah(kotak("nk-template", "chip"))],
  [t("rail", "kiri"), 560, 520],
  [CHIP_KLIK, ...tengah(kotak("nk-template", "chip")), true],
  [t("paket", "menulis"), ...((b) => [b[0] + b[2] - 26, b[1] + b[3] - 14])(kotak("nk-akun", "paket"))],
  [t("jangan", "Hubungkan"), ...((b) => [b[0] + b[2] + 14, b[1] + b[3] / 2 + 6])(kotak("nk-akun", "hubungkan"))],
  [TUTUP_KLIK, ...tengah(kotak("nk-akun", "tutup")), true],
];
export const KLIK = KURSOR.filter((k) => k[3]);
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 220, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <CircleCheck size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Kamu") + 0.9);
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
const SEBELUM = [t("sebelum") - 0.1, t("editor") - 0.3];
const Sisipan = () => (
  <>
    <Kartu dari={SEBELUM[0]} sampai={SEBELUM[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Sebelum mulai, pastikan:</div>
      <Butir dari={t("sebelum", "NikahKit")} teks="NikahKit terpasang di Chrome" />
      <Butir dari={t("sebelum", "membuat")} teks="Halaman HTML sudah dibuat dan disimpan" />
    </Kartu>
    <Pil Ikon={Puzzle} teks="Muncul karena NikahKit terpasang" dari={t("tab", "Tab") - 0.1} sampai={t("gerbang") - 0.25} y={PIL_Y} />
    <Pil Ikon={BadgeCheck} teks="Tanpa memilih dan tanpa membayar paket" dari={t("gratis", "Kamu") - 0.1} sampai={t("chip") - 0.25} y={PIL_Y} />
    <Pil Ikon={Keyboard} teks="Bisa juga: tombol Esc atau klik area gelap" dari={t("tutup-jendela", "Esc") - 0.5} sampai={t("lanjut") - 0.25} y={PIL_Y} />
    <Pil Ikon={ArrowRight} teks="Berikutnya: Profil merek di halaman Landing" dari={t("lanjut") - 0.1} sampai={t("tutup") - 0.25} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Editor", "Tab NikahKit", "Google", "Panel & akun"];
export const JUDUL = [
  [0, 0, "Masuk ke NikahKit"],
  [t("sebelum"), 0, "Sebelum mulai"],
  [t("editor"), 1, "Buka editor halaman"],
  [t("tab"), 2, "Klik tab NikahKit"],
  [t("gerbang"), 3, "Masuk dengan Google"],
  [t("akun"), 3, "Pilih akun Google"],
  [t("gratis"), 3, "NikahKit sudah aktif"],
  [t("chip"), 4, "Editor NikahKit terbuka"],
  [t("rail"), 4, "Menu NikahKit"],
  [t("cek"), 4, "Cek jendela akun"],
  [t("jangan"), 4, "Jangan hubungkan bisnis"],
  [t("tutup-jendela"), 4, "Tutup jendela akun"],
  [t("lanjut"), 5, "Berikutnya: Profil merek"],
  [t("tutup"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [POP.dari, "layar"], [SEBELUM[0], "muncul"], [MASUK_KLIK + 0.2, "menu"], [CHIP_KLIK + 0.25, "menu"],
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

export const KreatorMasuk = () => {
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
              <Google />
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
