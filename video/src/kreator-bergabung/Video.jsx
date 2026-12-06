// Video panduan "Kreator Nikahin: Bergabung ke bisnis Nikahin", lanskap 1920x1080 (KreatorBergabung; dirender 4K dengan
// --scale=2). Gaya kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Semua layar = replika dasbor Scalev dengan data contoh
// (rekam-layar.mjs, replika.mjs, layar.json). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang
// hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Layar/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx (sama di
// kreator-terima-undangan); pindahkan ke ui/ saat seri Kreator lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Info, LogIn, Puzzle } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-bergabung";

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
const BIZ_KLIK = t("choose") - 0.15, TIP = t("nikahin", "bertanda") - 0.1, NIKAHIN_KLIK = t("nikahin", null, true) - 0.15;
const NOMOR_KLIK = t("nomor", "isi"), NOMOR_ISI = t("nomor", "HP"), DIPAKAI = t("alasan", "tidak");
const GABUNG_KLIK = t("verifikasi") - 0.15, METODE_KLIK = t("otp", "lain", true) - 0.1, OTP_KLIK = t("otp", null, true) - 0.1, CANCEL_KLIK = t("cancel", null, true) - 0.1;

// ---- Urutan layar: [detik, gambar, efek masuk]; bilah Chrome selalu tab Scalev ----
const LAYAR = [
  [0, "scalev-home"],
  [BIZ_KLIK + 0.12, "scalev-pilih"],
  [TIP, "scalev-pilih-tip"],
  [NIKAHIN_KLIK + 0.3, "tawaran-kosong", "pudar"],
  [NOMOR_ISI, "tawaran-isi", "pudar"],
  [DIPAKAI, "tawaran-dipakai", "pudar"],
  [t("gabung") - 0.25, "tawaran-isi", "pudar"],
  [GABUNG_KLIK + 0.3, "verifikasi", "pudar"],
  [t("otp") - 0.1, "tawaran-isi", "pudar"],
  [METODE_KLIK + 0.12, "tawaran-otp"],
  [OTP_KLIK + 0.3, "nikahin", "pudar"],
  [t("buat-bisnis") - 0.15, "buat", "pudar"],
  [t("cancel", "jendela") - 0.05, "buat-baru", "pudar"],
  [CANCEL_KLIK + 0.2, "buat", "pudar"],
  [t("lanjut") - 0.1, "nikahin", "pudar"],
];
const LAMA = { pudar: 8 };
const Jendela = ({ gambar }) => (
  <>
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW }} />
    <Img src={staticFile(`${ASET}/layar/bilah-scalev.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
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
const MENU = gabung(...["home", "landing", "buku", "checkout"].map((k) => kotak("nikahin", k)));
const SOROT = [
  [kotak("scalev-home", "biz"), "Kotak bisnis: Pilih Bisnis", t("kotak", "klik") - 0.1, BIZ_KLIK + 0.2, { radius: 8 }],
  [kotak("scalev-pilih", "choose"), "Choose Business", t("choose", "Choose") - 0.1, t("nikahin") - 0.15, { radius: 8 }],
  [gabung(kotak("scalev-pilih-tip", "nikahin"), kotak("scalev-pilih-tip", "tip")), "Tanda tanya kuning", TIP + 0.1, t("nikahin", "Klik") - 0.1, { radius: 8 }],
  [kotak("scalev-pilih", "nikahin"), "Klik Nikahin", t("nikahin", "Klik") - 0.05, NIKAHIN_KLIK + 0.2, { radius: 8 }],
  [kotak("tawaran-kosong", "judul"), "Jendela tawaran", t("tawaran", "jendela") - 0.1, t("sendiri") - 0.15, { radius: 8 }],
  [kotak("tawaran-kosong", "kolom"), "Nomor HP-mu yang aktif di WhatsApp", t("nomor") - 0.05, t("terisi") - 0.15, { radius: 8 }],
  [kotak("tawaran-isi", "nomor"), "Pastikan ini nomormu sendiri", t("terisi", "pastikan") - 0.1, t("alasan") - 0.15, { radius: 6 }],
  [kotak("tawaran-isi", "nomor"), "Untuk verifikasi Scalev", t("alasan") - 0.05, DIPAKAI - 0.1, { radius: 6 }],
  [kotak("tawaran-dipakai", "pesan"), "Sudah dipakai anggota lain: ditolak", DIPAKAI + 0.2, t("gabung") - 0.3, { radius: 6, sisi: "bawah" }],
  [kotak("tawaran-isi", "gabung"), "Bergabung ke Bisnis", t("gabung") - 0.05, t("lewati") - 0.15, { radius: 6 }],
  [kotak("tawaran-isi", "lewati"), "Jangan klik Lewati", t("lewati"), t("verifikasi") - 0.35, { radius: 6 }],
  [kotak("verifikasi", "wa"), "Verifikasi lewat WhatsApp", t("verifikasi", "lewat") - 0.1, t("verifikasi", "Ikuti") - 0.15, { radius: 8 }],
  [kotak("verifikasi", "verif"), "Ikuti petunjuk sampai selesai", t("verifikasi", "Ikuti") - 0.05, t("otp") - 0.25, { radius: 10 }],
  [kotak("tawaran-isi", "metode"), "Metode verifikasi lain", t("otp", "klik") - 0.1, METODE_KLIK + 0.2, { radius: 6, pad: 7 }],
  [kotak("tawaran-otp", "otp"), "Kirim kode OTP ke HP", t("otp", "pilih") - 0.1, OTP_KLIK + 0.2, { radius: 6 }],
  [kotak("nikahin", "biz"), "Nikahin", t("hasil", "kotak") - 0.1, t("menu") - 0.15, { radius: 8 }],
  [MENU, "Menu untuk Kreator", t("menu", "Home") - 0.2, t("buat-bisnis") - 0.25, { radius: 8 }],
  [kotak("buat", "biz"), "Jangan buat bisnis baru", t("buat-bisnis", "tertulis") - 0.1, t("cancel") - 0.2, { radius: 8 }],
  [kotak("buat-baru", "cancel"), "Klik Cancel", t("cancel", "terbuka") - 0.1, CANCEL_KLIK + 0.2, { radius: 6 }],
  [kotak("nikahin", "landing"), "Landing Pages", t("lanjut", "buat") - 0.1, t("tutup") - 0.2, { radius: 8 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 560],
  [BIZ_KLIK, ...tengah(kotak("scalev-home", "biz")), true],
  [TIP, ...tengah(kotak("scalev-pilih", "tanya"))],
  [NIKAHIN_KLIK, ...tengah(kotak("scalev-pilih", "nikahin")), true],
  [NOMOR_KLIK, ...tengah(kotak("tawaran-kosong", "nomor")), true],
  [t("gabung", "klik"), ...tengah(kotak("tawaran-isi", "gabung"))],
  [GABUNG_KLIK, ...tengah(kotak("tawaran-isi", "gabung")), true],
  [METODE_KLIK, ...tengah(kotak("tawaran-isi", "metode")), true],
  [OTP_KLIK, ...tengah(kotak("tawaran-otp", "otp")), true],
  [t("hasil") + 0.8, 700, 420],
  [t("buat-bisnis") + 1, 700, 420],
  [CANCEL_KLIK, ...tengah(kotak("buat-baru", "cancel")), true],
  [t("lanjut", "menu"), ...tengah(kotak("nikahin", "landing"))],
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
const KENAPA = [t("kenapa") - 0.1, t("kotak") - 0.3];
const PIL = [
  [LogIn, "Sudah terima undangan dan masuk Scalev", t("sebelum") - 0.1, t("kenapa") - 0.3],
  [Info, "Jendela ini muncul sendiri? Lanjut dari sini", t("sendiri") - 0.1, t("nomor") - 0.25],
  [Puzzle, "Pasang NikahKit di Chrome kalau belum", t("lanjut", "pasang") - 0.1, t("lanjut", "lalu") - 0.15],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Supaya jadi anggota tim Nikahin:</div>
      <Butir dari={t("kenapa", "Menerima")} teks="Terima undangan Scalev" />
      <Butir dari={t("kenapa", "Bergabung")} teks="Klik Bergabung ke Bisnis" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Kotak bisnis", "Nikahin", "Nomor HP", "Bergabung", "Verifikasi"];
export const JUDUL = [
  [0, 0, "Bergabung ke bisnis Nikahin"],
  [t("sebelum"), 0, "Sudah masuk Scalev"],
  [t("kenapa"), 0, "Kenapa harus bergabung?"],
  [t("kotak"), 1, "Klik kotak bisnis"],
  [t("choose"), 1, "Choose Business"],
  [t("nikahin"), 2, "Pilih Nikahin"],
  [t("tawaran"), 2, "Tawaran Bergabung ke Bisnis"],
  [t("nomor"), 3, "Isi nomor HP-mu"],
  [t("alasan"), 3, "Kenapa nomor HP?"],
  [t("gabung"), 4, "Klik Bergabung ke Bisnis"],
  [t("lewati"), 4, "Jangan klik Lewati"],
  [t("verifikasi"), 5, "Verifikasi lewat WhatsApp"],
  [t("otp"), 5, "Atau kode OTP"],
  [t("hasil"), 6, "Sudah di bisnis Nikahin"],
  [t("menu"), 6, "Menu Kreator"],
  [t("buat-bisnis"), 6, "Jangan buat bisnis baru"],
  [t("lanjut"), 6, "Berikutnya"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , s]) => [s, "muncul"]), [KENAPA[0], "muncul"], [BIZ_KLIK + 0.1, "menu"], [METODE_KLIK + 0.1, "menu"], [DIPAKAI, "notifikasi"],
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

export const KreatorBergabung = () => {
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
