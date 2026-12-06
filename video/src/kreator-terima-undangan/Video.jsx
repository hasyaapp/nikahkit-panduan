// Video panduan "Kreator Nikahin: Terima undangan Scalev", lanskap 1920x1080 (KreatorTerimaUndangan; dirender 4K dengan
// --scale=2). Gaya kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Papan Kursi Kreator = tangkapan layar asli; Google,
// Gmail, dan Scalev = replika HTML dengan data contoh (rekam-layar.mjs, replika.mjs, layar.json). Waktu dijangkarkan ke kata
// narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Layar/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx (sama di
// kreator-bergabung); pindahkan ke ui/ saat seri Kreator lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, CircleCheck, Timer } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-terima-undangan";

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
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const GMAIL_KLIK = t("gmail", "Gmail") + 0.1, EMAIL_KLIK = t("email", null, true) - 0.15, TERIMA_KLIK = t("terima", "Undangan", true) - 0.1;
const GOOGLE_KLIK = t("google", "Google", true) - 0.1, AKUN_KLIK = t("sama", null, true) - 0.1, LANJUT_KLIK = t("izin", "Lanjutkan", true) - 0.1;
const CENTANG_KLIK = t("centang", "changes") + 0.2, ACCEPT_KLIK = t("dashboard") - 0.15, BIZ_KLIK = t("lanjut", "atas");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
// Papan: hitung mundur undangan, satu gambar per detik sampai Gmail dibuka.
const N_PAPAN = Object.keys(layar.layar).filter((k) => k.startsWith("papan-")).length;
const LAYAR = [
  ...Array.from({ length: N_PAPAN }, (_, i) => [i, "papan-" + (i + 1), "kursi"]),
  [GMAIL_KLIK + 0.25, "gmail-daftar", "gmail", "tab"],
  [EMAIL_KLIK + 0.3, "gmail-email", "gmail", "pudar"],
  [TERIMA_KLIK + 0.3, "scalev-login", "scalev-login", "tab"],
  [GOOGLE_KLIK + 0.3, "google", "google", "pudar"],
  [AKUN_KLIK + 0.3, "izin", "google", "pudar"],
  [LANJUT_KLIK + 0.3, "scalev-terms", "scalev-home", "pudar"],
  [CENTANG_KLIK + 0.08, "scalev-terms-on", "scalev-home"],
  [ACCEPT_KLIK + 0.25, "scalev-home", "scalev-home", "pudar"],
  [BIZ_KLIK + 0.12, "scalev-pilih", "scalev-home"],
];
if (fr(N_PAPAN) < fr(GMAIL_KLIK + 0.25)) throw new Error("gambar papan kurang: tambah DETIK_PAPAN di rekam-layar.mjs");
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => (
  <>
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW }} />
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
  [kotak("papan-1", "terkirim"), "Undangan terkirim", t("sebelum", "dikirim") - 0.1, t("segera") - 0.2, { radius: 8 }],
  [kotak("papan-1", "sisa"), "Sisa waktu 5 menit", t("segera", "undangan") - 0.1, t("segera", "Jadi") - 0.15, { radius: 8 }],
  [kotak("papan-1", "gmail"), "Buka Gmail", t("segera", "Jadi"), GMAIL_KLIK + 0.2, { radius: 20 }],
  [kotak("gmail-daftar", "foto"), "rina.wo@gmail.com", t("gmail", "dengan") - 0.1, t("email") - 0.15, { radius: 20, pad: 6 }],
  [kotak("gmail-daftar", "email"), "You are invited to join Scalev", t("email") - 0.05, EMAIL_KLIK + 0.2, { radius: 4 }],
  [kotak("gmail-email", "isi"), "Diundang oleh Nikahin", t("isi") - 0.05, t("terima") - 0.15, { radius: 8 }],
  [kotak("gmail-email", "terima"), "Terima Undangan", t("terima") - 0.05, TERIMA_KLIK + 0.2, { radius: 8 }],
  [kotak("scalev-login", "judul"), "Halaman Login", t("login", "halaman") - 0.2, t("google") - 0.15, { radius: 8 }],
  [kotak("scalev-login", "google"), "Login dengan Google", t("google") - 0.05, GOOGLE_KLIK + 0.2, { radius: 6 }],
  [kotak("google", "akun"), "Akun yang menerima email undangan", t("google", "pilih") - 0.1, t("sama") - 0.15, { radius: 10 }],
  [kotak("google", "email"), "Email sama dengan email undangan", t("sama"), AKUN_KLIK + 0.2, { radius: 6 }],
  [kotak("izin", "bagi"), "Nama, foto profil, dan email", t("izin", "membagikan") - 0.1, t("izin", "Klik") - 0.15, { radius: 8 }],
  [kotak("izin", "lanjut"), "Lanjutkan", t("izin", "Klik") - 0.05, LANJUT_KLIK + 0.2, { radius: 20 }],
  [kotak("scalev-terms", "judul"), "Akun Scalev baru", t("ketentuan", "muncul") - 0.1, t("centang") - 0.15, { radius: 8 }],
  [kotak("scalev-terms", "centang"), "Centang kotak ini", t("centang") - 0.05, CENTANG_KLIK + 0.2, { radius: 6 }],
  [kotak("scalev-terms-on", "accept"), "Lalu klik Accept", t("centang", "lalu") - 0.05, t("close") - 0.15, { radius: 6 }],
  [kotak("scalev-terms-on", "close"), "Jangan klik Close", t("close"), t("dashboard") - 0.35, { radius: 6 }],
  [kotak("scalev-home", "biz"), "Belum di bisnis Nikahin", t("belum") - 0.05, t("lanjut") - 0.15, { radius: 8 }],
  [kotak("scalev-home", "biz"), "Kotak bisnis", t("lanjut", "klik") - 0.1, BIZ_KLIK + 0.2, { radius: 8 }],
  [kotak("scalev-pilih", "nikahin"), "Nikahin", t("lanjut", "pilih") - 0.1, t("tutup") - 0.2, { radius: 8 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 640],
  [GMAIL_KLIK, ...tengah(kotak("papan-1", "gmail")), true],
  [EMAIL_KLIK, ...tengah(kotak("gmail-daftar", "email")), true],
  [TERIMA_KLIK, ...tengah(kotak("gmail-email", "terima")), true],
  [GOOGLE_KLIK, ...tengah(kotak("scalev-login", "google")), true],
  [AKUN_KLIK, ...tengah(kotak("google", "akun")), true],
  [LANJUT_KLIK, ...tengah(kotak("izin", "lanjut")), true],
  [CENTANG_KLIK, ...tengah(kotak("scalev-terms", "kotak")), true],
  [ACCEPT_KLIK, ...tengah(kotak("scalev-terms-on", "accept")), true],
  [ACCEPT_KLIK + 1.2, 760, 420],
  [BIZ_KLIK, ...tengah(kotak("scalev-home", "biz")), true],
  [t("lanjut", "Nikahin"), ...tengah(kotak("scalev-pilih", "nikahin"))],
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 180, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Undangan") + 0.9);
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
const KENAPA = [t("kenapa") - 0.1, t("sebelum") - 0.3];
const PIL = [
  [Timer, "Tidak diterima 5 menit? Pindah ke orang berikutnya", t("segera") - 0.1, t("segera", "Jadi") - 0.2],
  [CircleCheck, "Sudah masuk Scalev", t("dashboard", "Artinya") - 0.1, t("belum") - 0.2],
  [ArrowRight, "Video berikutnya: Bergabung ke bisnis Nikahin", t("lanjut") - 0.1, t("lanjut", "klik") - 0.2],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kenapa perlu akun Scalev?</div>
      <Butir dari={t("kenapa", "halaman")} teks="Undangan pernikahanmu berupa halaman di Scalev" />
      <Butir dari={t("kenapa", "akun")} teks="Akun Scalev-mu diundang ke bisnis Nikahin" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Gmail", "Terima", "Login", "Setujui", "Masuk"];
export const JUDUL = [
  [0, 0, "Terima undangan Scalev"],
  [t("kenapa"), 0, "Kenapa perlu akun Scalev?"],
  [t("sebelum"), 0, "Setelah dapat kursi"],
  [t("segera"), 0, "Jangan ditunda"],
  [t("gmail"), 1, "Buka Gmail"],
  [t("email"), 1, "Cari email dari Scalev"],
  [t("terima"), 2, "Klik Terima Undangan"],
  [t("login"), 3, "Login ke Scalev"],
  [t("google"), 3, "Login dengan Google"],
  [t("izin"), 3, "Izinkan di Google"],
  [t("ketentuan"), 4, "Ketentuan baru Scalev"],
  [t("close"), 4, "Jangan klik Close"],
  [t("dashboard"), 5, "Sudah masuk Scalev"],
  [t("belum"), 5, "Belum bergabung"],
  [t("lanjut"), 5, "Berikutnya: bergabung"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , s]) => [s, "muncul"]), [KENAPA[0], "muncul"], [BIZ_KLIK + 0.1, "menu"],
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

export const KreatorTerimaUndangan = () => {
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
