// Video panduan "Kreator Nikahin: Cek Buku Tamu", lanskap 1920x1080 (KreatorBukuTamu; dirender 4K dengan --scale=2), gaya
// kreator-minta-kursi (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Jendela Buku Tamu dan panel NikahKit = tangkapan layar
// asli (kreator-terbitkan/rekam-layar.mjs buku-tamu, layar.json); dasbor Scalev = replika dengan data contoh. Waktu
// dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/
// saat seri Kreator selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Lock, Smartphone, Sparkles } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-buku-tamu";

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
const MENU_KLIK = t("menu", "Buku") + 0.1, CARI_KLIK = t("cari", "Ketik") + 0.1, KARTU_KLIK = t("detail", "kartunya") + 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "lp", "lp-2"],
  [t("guna", "melihat") - 0.2, "bt-daftar", "lp-2", "pudar"],
  [t("guna", "ucapan") - 0.2, "bt-pantau", "lp-2", "pudar"],
  [t("kapan") - 0.2, "editor", "studio", "tab"],
  [t("bisnis") - 0.2, "lp", "lp-2", "tab"],
  [MENU_KLIK + 0.3, "bt-memuat", "lp-2", "pudar"],
  [t("atas", "daftarnya") - 0.1, "bt-daftar", "lp-2", "pudar"],
  [t("cari", "kotak") - 0.1, "bt-cari", "lp-2", "pudar"],
  [KARTU_KLIK + 0.3, "bt-detail", "lp-2", "pudar"],
  [t("pantau") - 0.1, "bt-pantau", "lp-2", "pudar"],
  [t("privasi") - 0.2, "bt-daftar", "lp-2", "pudar"],
  [t("lanjut") - 0.2, "editor", "studio", "tab"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW, overflow: "hidden", background: "#fff" }}>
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
  [kotak("lp", "menu"), "Buku Tamu", t("buka", "Buku") - 0.1, t("buka", null, true) + 0.2, { radius: 8 }],
  [kotak("bt-daftar", "daftar"), "Semua undangan buatanmu", t("guna", "semua") - 0.1, t("guna", "beserta"), { radius: 10 }],
  [kotak("bt-pantau", "ringkasan"), "Ucapan dan konfirmasi hadir", t("guna", "ucapan") + 0.1, t("kapan") - 0.35, { radius: 10 }],
  [kotak("editor", "simpan"), "Sudah disimpan", t("kapan", "disimpan") - 0.1, t("bisnis") - 0.35, { radius: 6 }],
  [kotak("lp", "biz"), "Nikahin", t("bisnis", "kotak") - 0.1, t("menu") - 0.2, { radius: 10 }],
  [kotak("lp", "lp"), "Landing Pages", t("menu", "Landing") - 0.1, t("menu", "klik") - 0.1, { radius: 8 }],
  [kotak("lp", "menu"), "Buku Tamu", t("menu", "klik"), MENU_KLIK + 0.2, { radius: 8 }],
  [kotak("bt-memuat", "email"), "Email NikahKit-mu", t("atas", "email") - 0.1, t("atas", "tautan") - 0.1, { radius: 6, pad: 6 }],
  [kotak("bt-memuat", "keluar"), "Keluar", t("atas", "tautan"), t("atas", "Sebentar") - 0.1, { radius: 6, pad: 6 }],
  [kotak("bt-memuat", "memuat"), "Memuat undangan...", t("atas", "Memuat") - 0.2, t("atas", "daftarnya") - 0.25, { radius: 6, pad: 6 }],
  [kotak("bt-daftar", "kartu"), "Undangan Rani & Dimas", t("kartu", "kartu") - 0.1, t("id") - 0.15, { radius: 10 }],
  [kotak("bt-daftar", "id"), "ID undangan", t("id", "angka") - 0.1, t("id", "lalu") - 0.05, { radius: 6, pad: 6 }],
  [kotak("bt-daftar", "status"), "Status", t("id", "lalu"), t("status") - 0.1, { radius: 6, pad: 6 }],
  [kotak("bt-daftar", "status"), "Belum terbit: tamu belum bisa membuka", t("status"), t("ringkas") - 0.25, { radius: 6, pad: 6 }],
  [kotak("bt-daftar", "ringkas"), "Ucapan, hadir, tidak hadir, ragu", t("ringkas", "ringkasan") - 0.1, t("nol") - 0.15, { radius: 6, pad: 6 }],
  [kotak("bt-daftar", "ringkas"), "Undangan baru: semua 0, normal", t("nol"), t("cari") - 0.25, { radius: 6, pad: 6 }],
  [kotak("bt-daftar", "cari"), "Kotak Cari", t("cari", "Ketik") - 0.3, t("cari", "kotak") - 0.15, { radius: 6 }],
  [kotak("bt-cari", "cari"), "Nama atau ID undangan", t("cari", "kotak"), t("detail") - 0.1, { radius: 6 }],
  [kotak("bt-cari", "kartu"), "Klik kartunya", t("detail"), KARTU_KLIK + 0.2, { radius: 10 }],
  [kotak("bt-detail", "ucapan"), "Ucapan tamu", t("detail", "ucapan") - 0.1, t("detail", "daftar") - 0.1, { radius: 8 }],
  [kotak("bt-detail", "rsvp"), "Konfirmasi hadir (RSVP)", t("detail", "daftar"), t("pantau") - 0.3, { radius: 8, pad: 6 }],
  [kotak("bt-pantau", "ucapan"), "Ucapan yang masuk", t("pantau", "memantau") - 0.1, t("pantau", "jumlah") - 0.1, { radius: 8 }],
  [kotak("bt-pantau", "ringkasan"), "Jumlah tamu yang hadir", t("pantau", "jumlah"), t("privasi") - 0.35, { radius: 8 }],
  [kotak("bt-daftar", "daftar"), "Hanya undangan buatanmu", t("privasi", "hanya") - 0.1, t("hp") - 0.35, { radius: 10 }],
  [kotak("editor", "terbitkan"), "Simpan & Terbitkan", t("lanjut", "Simpan") - 0.15, t("tutup") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 700, 520],
  [t("bisnis", "kotak"), ...tengah(kotak("lp", "biz"))],
  [t("menu", "Landing"), ...tengah(kotak("lp", "lp"))],
  [MENU_KLIK, ...tengah(kotak("lp", "menu")), true],
  [t("atas", "email") + 0.2, ...tengah(kotak("bt-memuat", "email"))],
  [t("kartu", "Undangan"), ...tengah(kotak("bt-daftar", "nama"))],
  [CARI_KLIK, ...tengah(kotak("bt-daftar", "cari")), true],
  [KARTU_KLIK, ...tengah(kotak("bt-cari", "kartu")), true],
  [t("pantau") + 0.6, 1040, 560],
  [t("lanjut", "Simpan"), ...tengah(kotak("editor", "terbitkan"))],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Sekarang") + 0.9);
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
const PIL = [
  [Sparkles, "Contoh: beberapa hari setelah undangan disebar", t("pantau") - 0.05, t("pantau", "memantau") - 0.2],
  [Lock, "Kreator lain tidak bisa melihat undanganmu", t("privasi", "Kreator") - 0.1, t("hp") - 0.3],
  [Smartphone, "Dari HP: tonton video Kelola undangan dari HP", t("hp", "Undanganmu") - 0.1, t("lanjut") - 0.3],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, a, b], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Menu", "Daftar", "Kartu", "Detail", "Lanjut"];
export const JUDUL = [
  [0, 0, "Buku Tamu"],
  [t("guna"), 0, "Apa itu Buku Tamu?"],
  [t("kapan"), 0, "Kapan dibuka?"],
  [t("bisnis"), 1, "Pastikan bisnis Nikahin"],
  [t("menu"), 1, "Klik Buku Tamu"],
  [t("atas"), 2, "Daftar undanganmu"],
  [t("kartu"), 3, "Kartu undanganmu"],
  [t("status"), 3, "Belum terbit"],
  [t("ringkas"), 3, "Ringkasan tanggapan tamu"],
  [t("cari"), 3, "Cari undangan"],
  [t("detail"), 4, "Ucapan dan konfirmasi hadir"],
  [t("pantau"), 4, "Pantau menjelang acara"],
  [t("privasi"), 4, "Hanya undangan buatanmu"],
  [t("hp"), 4, "Cek dari HP"],
  [t("lanjut"), 5, "Berikutnya: Simpan & Terbitkan"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , a]) => [a, "muncul"]),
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

export const KreatorBukuTamu = () => {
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
