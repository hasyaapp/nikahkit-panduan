// Video panduan "NikahKit: Bayar membership", lanskap 1920x1080 (NkBayarMembership; dirender 4K dengan --scale=2). Gaya Kreator
// (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah dan
// judul di atas, teks narasi di bawah. Panel NikahKit, jendela NikahKit (Cek pembayaran, Langganan aktif), dan tabel Pilih paket
// = NikahKit asli (nk-main.js, pin.html) di editor Scalev replika; halaman tagihan Scalev = replika dengan data contoh (layar
// dari ../nk-pasang-ekstensi/rekam-layar.mjs). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-bayar-membership` lalu render ulang.
// ponytail: t/kotak/Kursor/Pil/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat seri lain
// dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Link2, ListChecks, Timer } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-bayar-membership";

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
// Tab pertama Chrome (editor Scalev), bentuk tab panduan/anim/ui/kit.mjs chrome(): x 84, lebar 240, y 6 sampai 41.
const TAB1 = [84, 6, 240, 35];

// ---- Klik ----
const TAB_KLIK = t("tabel", "buka") + 0.1, PILIH_KLIK = t("tabel", "klik") + 0.1, KARTU_KLIK = t("tabel", "klik#2") + 0.1, TAHUNAN_KLIK = t("pilih", "Tahunan") + 0.1;
const QRIS_KLIK = t("metode", "QRIS") + 0.1, BAYAR_KLIK = t("metode", "Bayar") + 0.1, TAB1_KLIK = t("kembali", "kembali") + 0.1, CEK_KLIK = t("cek", "Cek") + 0.1;
const GELAP_KLIK = t("tutup-jendela", "klik") + 0.1, PERIKSA_KLIK = t("periksa", "klik") + 0.1;
const GELAP = [1120, 600];

// ---- Urutan layar: [detik, gambar, bilah, efek masuk] ----
const LAYAR = [
  [0, "ed-kode", "editor"],
  [TAB_KLIK + 0.15, "nk-belum", "editor"],
  [PILIH_KLIK + 0.25, "nk-paket", "editor", "pudar"],
  [KARTU_KLIK + 0.25, "nk-tabel", "editor", "pudar"],
  [TAHUNAN_KLIK + 0.3, "bayar", "bayar", "pudar"],
  [QRIS_KLIK + 0.1, "bayar-qris", "bayar"],
  [TAB1_KLIK + 0.2, "nk-tunggu", "editor-2", "tab"],
  [CEK_KLIK + 0.3, "nk-aktif", "editor-2", "pudar"],
  [t("belum") - 0.1, "nk-belum-tercatat", "editor-2", "pudar"],
  [t("tutup-jendela") - 0.2, "nk-aktif", "editor-2", "pudar"],
  [GELAP_KLIK + 0.15, "nk-tutup", "editor-2", "pudar"],
  [PERIKSA_KLIK + 0.3, "nk-editor", "editor-2", "pudar"],
  [t("tunda", "Di") - 0.2, "nk-tabel-lanjut", "editor-2", "pudar"],
  [t("hasil") - 0.1, "nk-editor", "editor-2", "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => (
  <>
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH }} />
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
  [kotak("ed-kode", "nikahkit"), "Tab NikahKit", t("tabel", "buka") - 0.1, TAB_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-belum", "pilih"), "Pilih paket", t("tabel", "klik") - 0.1, PILIH_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-paket", "choose"), "Pilih paket", t("tabel", "lalu") - 0.05, KARTU_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-tabel", "btnTahunan"), "Pilih Tahunan", t("pilih", "Klik") - 0.1, TAHUNAN_KLIK + 0.25, { radius: 6, pad: 4 }],
  [kotak("bayar", "tagihan"), "Tagihan Scalev dari toko Nikahin", t("tab") + 0.2, t("kenapa") - 0.1, { radius: 10, pad: 4 }],
  [kotak("bayar", "metode"), "QRIS atau Virtual Account", t("kenapa", "QRIS") - 0.1, t("rincian") - 0.1, { radius: 8, pad: 6 }],
  [kotak("bayar", "ringkas"), "NikahKit Membership - Tahunan", t("rincian", "NikahKit") - 0.1, t("rincian", "batas") - 0.1, { radius: 6, pad: 6 }],
  [kotak("bayar", "batas"), "Batas waktu bayar", t("rincian", "batas"), t("metode") - 0.1, { radius: 6, pad: 8 }],
  [kotak("bayar", "qris"), "QRIS", t("metode", "misalnya") - 0.1, QRIS_KLIK + 0.25, { radius: 6, pad: 4 }],
  [kotak("bayar-qris", "bayar"), "Bayar ke Nikahin", t("metode", "lalu") - 0.05, BAYAR_KLIK + 0.3, { radius: 6, pad: 4 }],
  [TAB1, "Tab editor Scalev", t("kembali", "kembali") - 0.4, TAB1_KLIK + 0.25, { radius: 10, pad: 2 }],
  [kotak("nk-tunggu", "msg"), "Bayar di tab baru, lalu tekan Cek pembayaran.", t("kembali", "pesan") - 0.1, t("cek") - 0.1, { radius: 6 }],
  [kotak("nk-tunggu", "paid"), "Cek pembayaran", t("cek") - 0.05, CEK_KLIK + 0.25, { radius: 6, pad: 4 }],
  [kotak("nk-aktif", "license"), "Paket Tahunan, aktif sampai ...", t("aktif", "Paket") - 0.1, t("aktif", "muncul") - 0.1, { radius: 6, pad: 6 }],
  [kotak("nk-aktif", "msg"), "Langganan aktif", t("aktif", "muncul"), t("belum") - 0.2, { radius: 6 }],
  [kotak("nk-belum-tercatat", "msg"), "Belum tercatat? Tunggu, lalu cek lagi", t("belum", "Pembayaran") - 0.1, t("tutup-jendela") - 0.3, { radius: 6 }],
  [kotak("nk-tutup", "periksa"), "Periksa lagi", t("periksa") - 0.05, PERIKSA_KLIK + 0.25, { radius: 6, pad: 4 }],
  [kotak("nk-editor", "rail"), "Menu editor NikahKit", t("editor", "Menu") - 0.1, t("editor", "kanan") - 0.1, { radius: 4, pad: 2 }],
  [kotak("nk-editor", "chip"), "Tahunan", t("editor", "kanan"), t("hubungkan") - 0.2, { radius: 16, pad: 6 }],
  [kotak("nk-tabel-lanjut", "btnTahunan"), "Lanjutkan bayar", t("tunda", "Lanjutkan") - 0.2, t("hasil") - 0.2, { radius: 6, pad: 4 }],
];
const KURSOR = [
  [0, 820, 470],
  [TAB_KLIK, ...tengah(kotak("ed-kode", "nikahkit")), true],
  [PILIH_KLIK, ...tengah(kotak("nk-belum", "pilih")), true],
  [KARTU_KLIK, ...tengah(kotak("nk-paket", "choose")), true],
  [TAHUNAN_KLIK, ...tengah(kotak("nk-tabel", "btnTahunan")), true],
  [t("rincian", "NikahKit"), ...((b) => [b[0] + b[2] - 30, b[1] + b[3] + 18])(kotak("bayar", "ringkas"))],
  [QRIS_KLIK, ...tengah(kotak("bayar", "qris")), true],
  [BAYAR_KLIK, ...tengah(kotak("bayar-qris", "bayar")), true],
  [TAB1_KLIK, ...tengah(TAB1), true],
  [CEK_KLIK, ...tengah(kotak("nk-tunggu", "paid")), true],
  [t("aktif", "Paket"), ...((b) => [b[0] + b[2] + 20, b[1] + 26])(kotak("nk-aktif", "license"))],
  [GELAP_KLIK, ...GELAP, true],
  [PERIKSA_KLIK, ...tengah(kotak("nk-tutup", "periksa")), true],
  [t("editor", "Menu"), ...((b) => [b[0] + b[2] + 40, b[1] + 60])(kotak("nk-editor", "rail"))],
  [t("tunda", "Lanjutkan"), ...((b) => [b[0] + b[2] / 2, b[1] + b[3] + 26])(kotak("nk-tabel-lanjut", "btnTahunan"))],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("lanjut") - 0.05), b = fr(t("lanjut", null, true) + 0.4);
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
    <Pil Ikon={ListChecks} teks="Ikuti petunjuk pembayaran sampai selesai" dari={t("metode", "ikuti") - 0.1} sampai={t("kembali") - 0.2} y={PIL_Y} />
    <Pil Ikon={Link2} teks="Hubungkan bisnis Scalev dulu? Tonton videonya" dari={t("hubungkan") - 0.05} sampai={t("tunda") - 0.2} y={PIL_Y} />
    <Pil Ikon={Timer} teks="Pesanan belum dibayar tersimpan 7 hari" dari={t("tunda", "Pesanannya") - 0.1} sampai={t("tunda", "Di") - 0.2} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara ----
export const LANGKAH = ["Pilih paket", "Bayar", "Cek pembayaran", "Periksa lagi"];
export const JUDUL = [
  [0, 0, "Bayar membership"],
  [t("tabel"), 1, "Buka tabel Pilih paket"],
  [t("pilih"), 1, "Klik Pilih"],
  [t("tab"), 2, "Halaman tagihan Scalev"],
  [t("metode"), 2, "Pilih cara bayar"],
  [t("kembali"), 3, "Kembali ke editor"],
  [t("cek"), 3, "Cek pembayaran"],
  [t("belum"), 3, "Belum tercatat?"],
  [t("tutup-jendela"), 4, "Tutup, lalu Periksa lagi"],
  [t("editor"), 4, "Editor NikahKit terbuka"],
  [t("tunda"), 4, "Belum sempat bayar?"],
  [t("hasil"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [TAHUNAN_KLIK + 0.3, "layar"], [TAB1_KLIK + 0.2, "layar"], [CEK_KLIK + 0.35, "notifikasi"],
  [t("metode", "ikuti") - 0.1, "muncul"], [t("hubungkan") - 0.05, "muncul"], [t("tunda", "Pesanannya") - 0.1, "muncul"],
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

export const NkBayarMembership = () => {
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
