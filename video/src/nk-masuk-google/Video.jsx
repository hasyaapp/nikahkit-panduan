// Video panduan "NikahKit: Masuk dengan Google", lanskap 1920x1080 (NkMasukGoogle; dirender 4K dengan --scale=2). Gaya Kreator
// (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah dan
// judul di atas, teks narasi di bawah. Panel NikahKit dan jendela NikahKit = NikahKit asli (nk-main.js, pin.html) di editor
// Scalev replika; jendela Google = replika (layar dari ../nk-pasang-ekstensi/rekam-layar.mjs, layar.json di sini). Waktu
// dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-masuk-google` lalu render.
// ponytail: t/kotak/Kursor/Pil/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat seri lain
// dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CalendarClock, DoorOpen, Mail, UserRoundCheck } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-masuk-google";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan; "kata#2" = kemunculan kedua) mulai diucapkan di kalimat `id`; `akhir` = saat kata itu selesai.
function t(id, kata, akhir) {
  const k = K[id];
  if (!k) throw new Error(`kalimat "${id}" tidak ada di waktu.json`);
  if (!kata) return akhir ? k.selesai : k.mulai;
  const [w0, ke = 1] = kata.split("#");
  const w = k.kata.filter(([x]) => norm(x).startsWith(norm(w0)))[ke - 1];
  if (!w) throw new Error(`kata "${kata}" tidak ada di kalimat "${id}"`);
  return akhir ? w[2] : w[1];
}
const fr = (s) => Math.round(s * FPS);
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);
const URL_K = kotak("bilah-editor", "url"), OMNI = [URL_K[0] - 34, URL_K[1] + URL_K[3] / 2 - 17, URL_K[2] + 52, 34];

// ---- Klik ----
const TAB_KLIK = t("tab", "Klik") + 0.1, MASUK_KLIK = t("gerbang", "Klik") + 0.1;
const AKUN_KLIK = t("tutup-google") + 0.05, TUTUP_KLIK = t("lanjut") + 0.1;
// Jendela Google terpisah (gambar 460 x 560) di kanan jendela Chrome: muncul saat "Google terbuka", tutup saat akun diklik.
const POP = { x: 790, y: 150, w: 460, h: 560, dari: t("google", "Google") - 0.1, sampai: AKUN_KLIK + 0.2 };
const pop = (kunci) => { const b = kotak("google", kunci); return [POP.x + b[0], POP.y + b[1] - BILAH, b[2], b[3]]; };
const AKUN_TITIK = ((b) => [b[0] + b[2] - 60, b[1] + b[3] / 2])(pop("akun"));

// ---- Urutan layar: [detik, gambar, efek masuk] (bilah Chrome tetap: editor app.scalev.com/pages/365671) ----
const LAYAR = [
  [0, "ed-kode"],
  [TAB_KLIK + 0.15, "nk-gerbang"],
  [MASUK_KLIK + 0.2, "nk-cek", "pudar"],
  [t("google") - 0.1, "nk-jendela", "pudar"],
  [AKUN_KLIK + 0.3, "nk-masuk", "pudar"],
  [TUTUP_KLIK + 0.15, "nk-belum", "pudar"],
];
const LAMA = { pudar: 8 };
const Jendela = ({ gambar }) => (
  <>
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH }} />
    <Img src={staticFile(`${ASET}/layar/bilah-editor.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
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

// ---- Sorotan: [kotak, label, dari, sampai, gaya] ----
const SOROT = [
  [OMNI, "app.scalev.com/pages/...", t("editor", "Alamatnya") - 0.1, t("tab") - 0.25, { radius: 22, pad: 5 }],
  [kotak("ed-kode", "nikahkit"), "Tab NikahKit", t("tab") - 0.05, TAB_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-gerbang", "note"), "Masuk ke NikahKit", t("gerbang", "Masuk") - 0.1, t("gerbang", "dengan") - 0.1, { radius: 6 }],
  [kotak("nk-gerbang", "google"), "Masuk dengan Google", t("gerbang", "dengan"), MASUK_KLIK + 0.2, { radius: 6 }],
  [kotak("nk-cek", "kartu"), "Jendela NikahKit", t("jendela", "jendela") - 0.1, t("google") - 0.2, { radius: 10, pad: 4 }],
  [kotak("nk-jendela", "hint"), "Pilih akun di jendela Google yang terbuka.", t("google", "menulis") - 0.1, t("akun") - 0.2, { radius: 6, pad: 4 }],
  [pop("akun"), "Akunmu", t("akun", "klik") - 0.1, t("akun", "Belum") - 0.1, { radius: 6, pad: 4 }],
  [pop("lain"), "Gunakan akun lain", t("akun", "Klik"), t("tutup-google") - 0.15, { radius: 6, pad: 4 }],
  [kotak("nk-masuk", "email"), "Email Google-mu", t("email", "emailmu") - 0.1, t("email", "tautan") - 0.1, { radius: 6, pad: 6 }],
  [kotak("nk-masuk", "keluar"), "Keluar", t("email", "tautan"), t("paket") - 0.2, { radius: 6, pad: 6 }],
  [kotak("nk-masuk", "paket"), "Belum berlangganan", t("paket") - 0.05, t("bisnis") - 0.2, { radius: 8 }],
  [kotak("nk-masuk", "bisnis"), "Bisnis Scalev: Belum terhubung", t("bisnis") - 0.05, t("sudah") - 0.2, { radius: 8 }],
  [kotak("nk-masuk", "msg"), "Sudah masuk", t("sudah") - 0.05, t("aktif") - 0.2, { radius: 6 }],
  [kotak("nk-masuk", "tutup"), "Tutup", t("lanjut") - 0.3, TUTUP_KLIK + 0.2, { radius: 8 }],
  [kotak("nk-belum", "pilih"), "Berikutnya: Pilih paket", TUTUP_KLIK + 0.5, t("tutup") - 0.2, { radius: 6 }],
];
const KURSOR = [
  [0, 820, 470],
  [t("editor", "Alamatnya"), OMNI[0] + OMNI[2] + 16, OMNI[1] + OMNI[3] / 2 + 8],
  [TAB_KLIK, ...tengah(kotak("ed-kode", "nikahkit")), true],
  [MASUK_KLIK, ...tengah(kotak("nk-gerbang", "google")), true],
  [t("akun", "klik") + 0.2, ...AKUN_TITIK],
  [t("akun", "Klik") + 0.3, ...tengah(pop("lain"))],
  [AKUN_KLIK, ...AKUN_TITIK, true],
  [t("email", "emailmu"), ...((b) => [b[0] + b[2] + 40, b[1] + 30])(kotak("nk-masuk", "email"))],
  [TUTUP_KLIK, ...tengah(kotak("nk-masuk", "tutup")), true],
  [t("lanjut", "pilih") + 0.3, ...((b) => [b[0] + b[2] + 30, b[1] + b[3] + 20])(kotak("nk-belum", "pilih"))],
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

// ---- Sisipan di kanvas ----
const muncul = (f, dari, sampai) => antara(f, fr(dari), fr(dari) + 9, 0, 1, lepas) * (1 - antara(f, fr(sampai), fr(sampai) + 7, 0, 1));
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
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Kamu") + 1.2);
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
const Sisipan = () => (
  <>
    <Pil Ikon={Mail} teks="Paket, PIN, dan undangan tercatat di email Google-mu" dari={t("kenapa", "Paket") - 0.1} sampai={t("satu") - 0.2} y={PIL_Y} />
    <Pil Ikon={UserRoundCheck} teks="Pakai satu akun Google yang sama setiap kali" dari={t("satu") - 0.05} sampai={t("editor") - 0.2} y={PIL_Y} />
    <Pil Ikon={DoorOpen} teks="Paket sudah aktif? Editor NikahKit langsung terbuka" dari={t("aktif") - 0.05} sampai={t("sesi") - 0.2} y={PIL_Y} />
    <Pil Ikon={CalendarClock} teks="Sesi masuk berlaku 7 hari, diperpanjang tiap dibuka" dari={t("sesi") - 0.05} sampai={t("lanjut") - 0.3} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara ----
export const LANGKAH = ["Buka editor", "Masuk", "Pilih akun", "Cek"];
export const JUDUL = [
  [0, 0, "Masuk dengan Google"],
  [t("kenapa"), 0, "Kenapa harus masuk?"],
  [t("editor"), 1, "Buka editor dan tab NikahKit"],
  [t("gerbang"), 2, "Klik Masuk dengan Google"],
  [t("google"), 3, "Pilih akun Google"],
  [t("email"), 4, "Sudah masuk"],
  [t("aktif"), 4, "Paket aktif dan sesi masuk"],
  [t("lanjut"), 4, "Berikutnya: Pilih paket"],
  [t("tutup"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, muncul: 0.35, aplikasi: 0.3, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [POP.dari, "aplikasi"], [t("kenapa", "Paket") - 0.1, "muncul"], [t("satu") - 0.05, "muncul"], [t("aktif") - 0.05, "muncul"], [t("sesi") - 0.05, "muncul"],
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

export const NkMasukGoogle = () => {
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
