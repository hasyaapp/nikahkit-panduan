// Video panduan "Kreator Nikahin: Isi undangan dari Pesanan masuk", lanskap 1920x1080 (KreatorIsiPesanan; dirender 4K dengan
// --scale=2). Gaya video Minta kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Editor = panel NikahKit asli di editor Scalev
// tiruan: Pesanan masuk, isi dari pesanan (order-data.js), ganti template Kenang Krisan ke Kencana, Lapisan; pratinjau =
// template asli (tangkapan dari ../kreator-template/rekam-layar.mjs, layar.json). Form Data undangan klien ditunjukkan sebagai
// kartu ringkas. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs kreator-isi-pesanan` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan
// ke ui/ saat seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BookOpen, CircleCheck, ClipboardList, Inbox, Palette } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-isi-pesanan";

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
const TAB_KLIK = t("tab", "NikahKit") + 0.1, INBOX_KLIK = t("ikon", "ikonnya") + 0.1, NAMA_KLIK = t("nama", "Dimas");
const TPL_KLIK = t("template", "Template") + 0.1, KETIK = t("cari", "Kencana", true), LAPISAN_KLIK = t("lapisan") + 0.3;
const SIMPAN_KLIK = t("simpan", "Scalev");
// "Kencana" diucapkan dua kali di kalimat cari: ketik (kata pertama) dan klik kartu (kata terakhir).
const KARTU_K = K.cari.kata.at(-1)[1] + 0.15;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "kode", "studio"],
  [TAB_KLIK + 0.25, "buka", "studio", "pudar"],
  [INBOX_KLIK + 0.25, "inbox", "studio", "pudar"],
  [NAMA_KLIK + 0.15, "memuat", "studio"],
  [t("terisi") - 0.1, "terisi", "studio", "pudar"],
  [TPL_KLIK + 0.25, "tpl", "studio", "pudar"],
  [KETIK, "cari", "studio", "pudar"],
  [KARTU_K + 0.3, "kencana", "studio", "pudar"],
  [t("foto") - 0.2, "kencana-bersih", "studio", "pudar"],
  [LAPISAN_KLIK + 0.25, "lapisan", "studio", "pudar"],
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
  [kotak("kode", "pv"), "Sudah dipasangi template", t("syarat", "dipasangi") - 0.1, t("tab") - 0.2, { radius: 4 }],
  [kotak("kode", "judul"), "Undangan Rani & Dimas", t("tab", "misalnya") - 0.1, t("tab", "lalu") - 0.1, { radius: 4, pad: 6 }],
  [kotak("kode", "tabNk"), "Tab NikahKit", t("tab", "lalu"), TAB_KLIK + 0.2, { radius: 8 }],
  [kotak("buka", "inbox"), "Ikon kotak masuk", t("angka", "ikon") - 0.1, t("angka", "Angka") - 0.1, { radius: 10 }],
  [kotak("buka", "hitung"), "1 pesanan belum dipakai", t("angka", "Angka"), t("ikon") - 0.15, { radius: 10, pad: 6 }],
  [kotak("buka", "inbox"), "Pesanan masuk", t("ikon") - 0.05, INBOX_KLIK + 0.2, { radius: 10 }],
  [kotak("inbox", "daftar"), "Terbaru paling atas", t("ikon", "pesanan") - 0.1, t("baris") - 0.15, { radius: 6, sisi: "bawah" }],
  [kotak("inbox", "nama"), "Nama pasangan", t("baris", "nama") - 0.1, t("baris", "desain") - 0.1, { radius: 4, pad: 6 }],
  [kotak("inbox", "meta"), "Desain, paket, waktu kirim", t("baris", "desain"), t("baris", "Pesanan") - 0.1, { radius: 4, pad: 6, sisi: "bawah" }],
  [kotak("inbox", "baru"), "Baru = belum dipakai", t("baris", "Pesanan"), t("cocok") - 0.15, { radius: 10, pad: 6 }],
  [kotak("inbox", "nama"), "Nama di pesanan", t("cocok") - 0.05, t("cocok", "halaman") - 0.1, { radius: 4, pad: 6 }],
  [kotak("inbox", "judul"), "Halaman yang sedang dibuka", t("cocok", "halaman"), t("nama") - 0.2, { radius: 4, pad: 6 }],
  [kotak("inbox", "nama"), "Rani & Dimas", t("nama") - 0.05, NAMA_KLIK + 0.2, { radius: 4, pad: 6 }],
  [kotak("memuat", "memuat"), "Memuat", t("nama", "Labelnya") - 0.1, t("terisi") - 0.2, { radius: 10, pad: 6 }],
  [kotak("terisi", "rel-konten"), "Konten", t("terisi") + 0.1, t("terisi", "muncul") - 0.05, { radius: 8 }],
  [kotak("terisi", "toast"), "Undangan terisi", t("terisi", "muncul"), t("urungkan") - 0.15, { radius: 8 }],
  [kotak("terisi", "urungkan"), "Urungkan", t("urungkan", "Klik") - 0.1, t("desain") - 0.2, { radius: 6 }],
  [kotak("terisi", "pv"), "Halaman ini: Kenang Krisan", t("desain", "sedangkan") - 0.1, t("template") - 0.2, { radius: 4 }],
  [kotak("terisi", "rel-template"), "Template", t("template") - 0.05, TPL_KLIK + 0.2, { radius: 8 }],
  [kotak("tpl", "kartu"), "Dipakai", t("template", "Kartu") - 0.1, t("cari") - 0.15, { radius: 8 }],
  [kotak("tpl", "cari"), "Ketik Kencana", t("cari") - 0.05, KETIK + 0.1, { radius: 6 }],
  [kotak("cari", "kartu"), "Kencana", t("cari", "lalu") - 0.1, KARTU_K + 0.2, { radius: 8 }],
  [kotak("kencana", "toast"), "Template diganti ke Kencana", t("ganti") + 0.05, t("ganti", "Hanya") - 0.1, { radius: 8 }],
  [kotak("kencana", "pv"), "Isi tetap: Rani & Dimas", t("ganti", "Hanya"), t("foto") - 0.3, { radius: 4 }],
  [kotak("kencana-bersih", "pv"), "Foto masih contoh", t("foto", "tapi") - 0.1, t("foto", "Ganti") - 0.1, { radius: 4 }],
  [gabung(kotak("kencana-bersih", "rel-media"), kotak("kencana-bersih", "rel-konten")), "Media dan Konten", t("foto", "Ganti"), LAPISAN_KLIK - 0.3, { radius: 8, sisi: "bawah" }],
  [kotak("lapisan", "kisah"), "Tidak diisi klien: disembunyikan", t("lapisan", "disembunyikan") - 0.1, t("lapisan", "Kalau") - 0.1, { radius: 6 }],
  [kotak("lapisan", "sakelar"), "Nyalakan lagi di sini", t("lapisan", "nyalakan") - 0.1, t("simpan") - 0.2, { radius: 12, pad: 8 }],
  [kotak("lapisan", "simpan"), "Simpan", t("simpan", "klik") - 0.1, SIMPAN_KLIK + 0.25, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 520],
  [TAB_KLIK, ...tengah(kotak("kode", "tabNk")), true],
  [INBOX_KLIK, ...tengah(kotak("buka", "inbox")), true],
  [NAMA_KLIK, ...tengah(kotak("inbox", "nama")), true],
  [t("urungkan", "Klik"), ...tengah(kotak("terisi", "urungkan"))],
  [TPL_KLIK, ...tengah(kotak("terisi", "rel-template")), true],
  [t("cari") + 0.1, ...tengah(kotak("tpl", "cari")), true],
  [KARTU_K, ...tengah(kotak("cari", "kartu")), true],
  [t("foto", "Ganti") + 0.3, ...tengah(kotak("kencana-bersih", "rel-media"))],
  [LAPISAN_KLIK, ...tengah(kotak("kencana-bersih", "rel-lapisan")), true],
  [t("lapisan", "nyalakan"), ...tengah(kotak("lapisan", "sakelar"))],
  [SIMPAN_KLIK, ...tengah(kotak("lapisan", "simpan")), true],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Undangan") + 0.9);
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
const ASAL = [t("asal") + 0.1, t("masuk") - 0.2];
const PIL = [
  [Inbox, "Masuk ke Pesanan masuk di NikahKit", t("masuk") + 0.1, t("syarat") - 0.25],
  [Palette, "Pesanan: Desain Kencana. Halaman: Kenang Krisan", t("desain", "Baris") - 0.1, t("desain", "sedangkan") - 0.15],
  [BookOpen, "Cek di Buku Tamu, lalu terbitkan", t("lanjut") + 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    <Kartu dari={ASAL[0]} sampai={ASAL[1]}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>
        <ClipboardList size={44} color={WARNA.oranyeTua} strokeWidth={2.2} />Form Data undangan dari klien</div>
      <Butir dari={t("asal", "nama")} teks="Nama mempelai" />
      <Butir dari={t("asal", "orang")} teks="Orang tua" />
      <Butir dari={t("asal", "acara")} teks="Acara" />
      <Butir dari={t("asal", "lainnya")} teks="Dan lainnya" />
    </Kartu>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Buka", "Isi", "Desain", "Rapikan"];
export const JUDUL = [
  [0, 0, "Isi undangan dari Pesanan masuk"],
  [t("asal"), 0, "Dari mana datanya?"],
  [t("syarat"), 1, "Siapkan halaman klien"],
  [t("tab"), 1, "Buka tab NikahKit"],
  [t("angka"), 1, "Ada pesanan baru"],
  [t("ikon"), 2, "Buka Pesanan masuk"],
  [t("cocok"), 2, "Cocokkan namanya"],
  [t("nama"), 2, "Klik nama pasangan"],
  [t("terisi"), 2, "Undangan terisi"],
  [t("desain"), 3, "Cek desainnya"],
  [t("template"), 3, "Ganti ke desain klien"],
  [t("foto"), 4, "Ganti foto contoh"],
  [t("lapisan"), 4, "Bagian yang disembunyikan"],
  [t("simpan"), 4, "Simpan"],
  [t("lanjut"), 5, "Berikutnya"],
  [t("tutup"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, ketik: 0.3, langkah: 0.35, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [t("cari", "Kencana") - 0.05, "ketik"], [KETIK - 0.3, "ketik"],
  [t("terisi", "muncul"), "notifikasi"], [KARTU_K + 0.4, "notifikasi"],
  [ASAL[0], "muncul"], ...PIL.map(([, , dari]) => [dari, "muncul"]),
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

export const KreatorIsiPesanan = () => {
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
