// Video panduan "NikahKit: Isi RSVP, Amplop Digital, dan penutup" (member), lanskap 1920x1080 (NkIsiRsvpHadiah; dirender 4K
// dengan --scale=2). Gaya video Minta kursi (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit asli (nikahkit/dist) di editor
// Scalev tiruan, pratinjau Kenang Krisan asli (layar dari src/nk-isi-mempelai-acara/rekam-layar.mjs, layar.json); bingkai
// editor Scalev = replika. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-isi-rsvp-hadiah` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Info, Save, Share2, ShieldCheck, Store } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-isi-rsvp-hadiah";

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
const KONTEN_KLIK = t("konten", "Konten") + 0.1, TUTUP_KLIK = t("konten", "tutup"), RSVP_KLIK = t("rsvp", "RSVP") + 0.1, FORM_KLIK = t("isi-form", "pilih");
const TAMU_KLIK = t("tamu", "Jumlah"), AMPLOP_KLIK = t("amplop", "Amplop") + 0.1, NOMOR_KLIK = t("rekening", "Nomor"), HAPUS_KLIK = t("hapus", "ikon");
const WA_KLIK = t("wa", "WhatsApp"), TURUT_KLIK = t("turut", "Turut") + 0.1, PENUTUP_KLIK = t("penutup", "Salam") + 0.1, KAKI_KLIK = t("kaki", "Kaki") + 0.1;
const SIMPAN_KLIK = t("simpan", "Simpan");

// ---- Urutan layar: [detik, gambar, efek masuk] ----
const LAYAR = [
  [0, "tpl"],
  [KONTEN_KLIK + 0.3, "konten", "pudar"],
  [TUTUP_KLIK + 0.3, "daftar", "pudar"],
  [RSVP_KLIK + 0.3, "rsvp", "pudar"],
  [t("tanya") - 0.1, "tanya", "pudar"],
  [t("amplop") - 0.1, "ke-amplop", "pudar"],
  [AMPLOP_KLIK + 0.3, "amplop-0", "pudar"],
  [t("rekening", "ketik") + 0.3, "amplop-1", "pudar"],
  [t("hapus") - 0.1, "amplop-2", "pudar"],
  [t("wa") - 0.1, "wa", "pudar"],
  [TURUT_KLIK + 0.3, "turut", "pudar"],
  [t("penutup") - 0.1, "ke-penutup", "pudar"],
  [PENUTUP_KLIK + 0.3, "penutup", "pudar"],
  [t("kaki") - 0.1, "ke-kaki", "pudar"],
  [KAKI_KLIK + 0.3, "kaki", "pudar"],
  [t("merek") - 0.2, "kaki-2", "pudar"],
  [t("simpan") - 0.1, "simpan", "pudar"],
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
  [kotak("tpl", "rel-konten"), "Konten", t("konten") - 0.05, KONTEN_KLIK + 0.2, { radius: 8 }],
  [kotak("konten", "mempelai"), "Klik untuk menutup", t("konten", "lalu") - 0.1, TUTUP_KLIK + 0.25, { radius: 6 }],
  [kotak("daftar", "rsvp"), "RSVP & Ucapan", t("rsvp") - 0.05, RSVP_KLIK + 0.25, { radius: 6 }],
  [kotak("rsvp", "pv"), "Form untuk tamu", t("rsvp", "Bagian") - 0.1, t("tersambung") - 0.2, { radius: 4 }],
  [kotak("rsvp", "catatan"), "Tersambung", t("tersambung") - 0.05, t("kuning") - 0.1, { radius: 6 }],
  [kotak("rsvp", "catatan"), "Kuning? Isi slug di Settings, lalu Simpan", t("kuning"), t("isi-form") - 0.2, { radius: 6 }],
  [kotak("rsvp", "isiForm"), "Isi form", t("isi-form") - 0.05, t("tamu") - 0.2, { radius: 6 }],
  [kotak("rsvp", "tamu"), "Jumlah tamu per undangan", t("tamu") - 0.05, t("tanya") - 0.2, { radius: 6 }],
  [gabung(kotak("tanya", "judul"), kotak("tanya", "wa")), "Tanyakan juga", t("tanya", "nyalakan") - 0.1, t("amplop") - 0.2, { radius: 6 }],
  [kotak("ke-amplop", "bar"), "Amplop Digital", t("amplop") + 0.1, AMPLOP_KLIK + 0.25, { radius: 6 }],
  [kotak("amplop-0", "nomor"), "Nomor contoh", t("amplop", "Undangan") - 0.1, NOMOR_KLIK + 0.3, { radius: 6 }],
  [gabung(kotak("amplop-1", "bank"), kotak("amplop-1", "pemilik")), "Data rekening klien", t("rekening", "ketik") + 0.3, t("teliti") - 0.1, { radius: 6 }],
  [kotak("amplop-1", "nomor"), "Periksa dua kali", t("teliti"), t("hapus") - 0.2, { radius: 6 }],
  [kotak("amplop-2", "hapus"), "Hapus", t("hapus") + 0.1, HAPUS_KLIK + 0.6, { radius: 6 }],
  [kotak("wa", "wa"), "WhatsApp konfirmasi", WA_KLIK - 0.1, t("turut") - 0.2, { radius: 6 }],
  [kotak("wa", "turut"), "Turut Mengundang", t("turut") - 0.05, TURUT_KLIK + 0.25, { radius: 6 }],
  [kotak("turut", "wanita"), "Satu nama per baris", t("turut", "Tulis") - 0.1, t("penutup") - 0.2, { radius: 6 }],
  [kotak("ke-penutup", "bar"), "Salam Penutup", t("penutup") + 0.1, PENUTUP_KLIK + 0.25, { radius: 6 }],
  [gabung(kotak("penutup", "ucapan"), kotak("penutup", "foto")), "Ucapan dan foto penutup", t("penutup", "isi") - 0.1, t("kaki") - 0.2, { radius: 6 }],
  [kotak("ke-kaki", "bar"), "Kaki Halaman", t("kaki") + 0.1, KAKI_KLIK + 0.25, { radius: 6 }],
  [kotak("kaki", "pvKaki"), "Merek usahamu", t("kaki", "Ini") - 0.1, t("merek") - 0.2, { radius: 6 }],
  [gabung(kotak("kaki-2", "merek"), kotak("kaki-2", "wa")), "Nama brand dan WhatsApp pemesanan", t("merek") + 0.1, t("simpan") - 0.2, { radius: 6 }],
  [kotak("simpan", "kaki"), "Tersimpan", t("simpan", "Tersimpan") - 0.1, t("simpan", "lalu") - 0.1, { radius: 4 }],
  [kotak("simpan", "simpan"), "Simpan", t("simpan", "klik") - 0.1, SIMPAN_KLIK + 0.35, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 420],
  [KONTEN_KLIK, ...tengah(kotak("tpl", "rel-konten")), true],
  [TUTUP_KLIK, ...isian(kotak("konten", "mempelai")), true],
  [RSVP_KLIK, ...isian(kotak("daftar", "rsvp")), true],
  [t("tersambung") + 0.3, ...tengah(kotak("rsvp", "catatan"))],
  [FORM_KLIK, ...isian(kotak("rsvp", "isiForm")), true],
  [TAMU_KLIK, ...isian(kotak("rsvp", "tamu")), true],
  [t("tanya", "nyalakan"), ...tengah(kotak("tanya", "pihak"))],
  [AMPLOP_KLIK, ...isian(kotak("ke-amplop", "bar")), true],
  [NOMOR_KLIK, ...isian(kotak("amplop-0", "nomor")), true],
  [t("rekening", "ketik") + 0.5, ...isian(kotak("amplop-1", "nomor"))],
  [HAPUS_KLIK, ...tengah(kotak("amplop-2", "hapus")), true],
  [WA_KLIK, ...isian(kotak("wa", "wa")), true],
  [TURUT_KLIK, ...isian(kotak("wa", "turut")), true],
  [t("turut", "Tulis") + 0.2, ...isian(kotak("turut", "wanita"))],
  [PENUTUP_KLIK, ...isian(kotak("ke-penutup", "bar")), true],
  [KAKI_KLIK, ...isian(kotak("ke-kaki", "bar")), true],
  [t("merek") + 0.4, ...isian(kotak("kaki-2", "merek"))],
  [t("simpan", "Tersimpan"), ...tengah(kotak("simpan", "kaki"))],
  [SIMPAN_KLIK, ...tengah(kotak("simpan", "simpan")), true],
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
  [Save, "Halaman sudah pernah disimpan di Scalev", t("syarat", "halaman") - 0.1, t("konten") - 0.25],
  [Info, "Jawaban tamu tampil di Dashboard", t("tanya", "Jawabannya") - 0.1, t("amplop") - 0.25],
  [ShieldCheck, "Salah satu angka, hadiah salah rekening", t("teliti", "Salah") - 0.1, t("hapus") - 0.25],
  [Store, "Iklan gratis: setiap tamu melihatnya", t("merek", "Setiap") - 0.1, t("simpan") - 0.25],
  [Share2, "Coba isi RSVP sebagai tamu lewat Bagikan", t("coba", "coba") - 0.1, t("hasil") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Konten", "RSVP", "Amplop", "Penutup", "Simpan"];
export const JUDUL = [
  [0, 0, "Isi RSVP, Amplop Digital, dan penutup"],
  [t("syarat"), 0, "Sebelum mulai"],
  [t("konten"), 1, "Buka Konten"],
  [t("rsvp"), 2, "RSVP & Ucapan"],
  [t("isi-form"), 2, "Isi form dan jumlah tamu"],
  [t("tanya"), 2, "Tanyakan juga"],
  [t("amplop"), 3, "Amplop Digital"],
  [t("wa"), 3, "WhatsApp konfirmasi"],
  [t("turut"), 4, "Turut Mengundang"],
  [t("penutup"), 4, "Salam Penutup"],
  [t("kaki"), 4, "Kaki Halaman"],
  [t("simpan"), 5, "Simpan"],
  [t("coba"), 6, "Coba sebagai tamu"],
  [t("hasil"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [AMPLOP_KLIK + 0.25, "menu"],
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

export const NkIsiRsvpHadiah = () => {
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
