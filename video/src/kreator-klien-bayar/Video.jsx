// Video panduan "Kreator Nikahin: Klien memesan dan membayar", lanskap 1920x1080 (KreatorKlienBayar; dirender 4K dengan
// --scale=2), gaya Minta kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh
// di tengah, garis langkah dan judul di atas, teks narasi di bawah. Semua layar tangkapan asli (../kreator-landing/
// rekam-layar.mjs, layar.json): Landing Rina WO yang dipasang panel NikahKit, pembayaran di Landing dengan Storefront API
// tiruan (QRIS, virtual account, lunas), form Data undangan (/order hasil build), dan Pesanan masuk di panel NikahKit.
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Kartu/Butir/Selesai/Kursor/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan
// ke ui/ saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Banknote, CircleCheck, RotateCcw, Smartphone } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-klien-bayar";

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
// Kotak elemen dari layar.json, px CSS jendela Chrome (y 0 = atas bilah tab), dipotong di tepi bawah jendela.
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return [b[0], b[1], b[2], Math.min(b[3], layar.jendela[1] - 14 - b[1])];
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
const KENCANA_KLIK = t("katalog", "Kencana") + 0.1, INTI_KLIK = t("paket", "Undangan");
const NAMA_KLIK = t("kontak", "Nama") - 0.1, WA_KLIK = t("kontak", "Nomor") - 0.1, EMAIL_KLIK = t("kontak", "Email") - 0.1;
const CARA_KLIK = t("cara", "QRIS"), BAYAR_KLIK = t("bayar", null, true) - 0.05, INBOX_KLIK = t("pesanan", "NikahKit");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "landing-atas", "landing"],
  [t("katalog") - 0.3, "landing-katalog", "landing", "pudar"],
  [KENCANA_KLIK + 0.3, "bayar-form", "landing", "pudar"],
  [t("desain") - 0.3, "bayar-isi", "landing", "pudar"],
  [NAMA_KLIK + 0.2, "bayar-nama", "landing"],
  [WA_KLIK + 0.2, "bayar-wa", "landing"],
  [EMAIL_KLIK + 0.2, "bayar-email", "landing"],
  [BAYAR_KLIK + 0.3, "bayar-qris", "landing", "pudar"],
  [t("va") - 0.3, "bayar-va", "landing", "pudar"],
  [t("tertutup", "Minta") - 0.2, "landing-atas", "landing", "pudar"],
  [t("sama") - 0.3, "bayar-lagi", "landing", "pudar"],
  [t("lunas") - 0.2, "bayar-lunas", "landing", "pudar"],
  [t("lunas", "form") - 0.3, "order", "order", "pudar"],
  [t("pesanan") - 0.3, "studio-klien", "studio-klien", "tab"],
  [INBOX_KLIK + 0.25, "pesanan", "studio-klien", "pudar"],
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
const URL_K = kotak("bilah-landing", "url"), OMNI = [URL_K[0] - 34, URL_K[1] + URL_K[3] / 2 - 17, URL_K[2] + 52, 34];
const SOROT = [
  [kotak("landing-atas", "nama"), "Landing Rina WO", t("buka", "Landing-mu") - 0.1, t("kenapa") + 0.6, { radius: 12 }],
  [OMNI, "nikahin.id/rina-wo", t("landing", "alamat") - 0.1, t("landing", "biasanya") - 0.1, { radius: 22, pad: 5 }],
  [gabung(kotak("landing-katalog", "kencana"), kotak("landing-katalog", "item4")), "Katalog desain", t("katalog", "desain") - 0.1, t("katalog", "memilih") - 0.1, { radius: 10 }],
  [kotak("landing-katalog", "kencana"), "Kencana", t("katalog", "memilih"), t("katalog", "Kencana") - 0.15, { radius: 10 }],
  [kotak("landing-katalog", "kencanaPilih"), "Pilih", t("katalog", "Kencana") - 0.1, KENCANA_KLIK + 0.2, { radius: 18 }],
  [kotak("bayar-form", "judul"), "Pesan dan bayar", t("paket", "Pesan") - 0.1, t("paket", "klien") - 0.1, { radius: 8 }],
  [kotak("bayar-form", "inti"), "Paket: Undangan Inti", t("paket", "klien"), t("paket", "dan") - 0.1, { radius: 8 }],
  [kotak("bayar-form", "addons"), "Tambahan kalau perlu", t("paket", "dan"), t("paket", "Harganya") - 0.1, { radius: 8 }],
  [gabung(kotak("bayar-form", "plans"), kotak("bayar-form", "addons")), "Harga di tiap pilihan", t("paket", "Harganya"), t("desain") - 0.35, { radius: 8 }],
  [kotak("bayar-isi", "desain"), "Desain: Kencana", t("desain") - 0.05, t("kontak") - 0.15, { radius: 8 }],
  [kotak("bayar-nama", "nama"), "Nama pemesan", NAMA_KLIK, WA_KLIK - 0.05, { radius: 8 }],
  [kotak("bayar-wa", "wa"), "Nomor WhatsApp", WA_KLIK, EMAIL_KLIK - 0.05, { radius: 8 }],
  [kotak("bayar-email", "email"), "Email", EMAIL_KLIK, t("cara") - 0.15, { radius: 8 }],
  [kotak("bayar-email", "cara"), "QRIS atau virtual account", t("cara") - 0.05, t("bayar") - 0.2, { radius: 8 }],
  [kotak("bayar-email", "tombol"), "Tombol bayar", t("bayar") - 0.05, t("bayar", "Totalnya") - 0.1, { radius: 20 }],
  [kotak("bayar-email", "tombol"), "Total: Rp130.300", t("bayar", "Totalnya"), t("bayar", "sudah") - 0.1, { radius: 20 }],
  [kotak("bayar-email", "biaya"), "Sudah termasuk biaya layanan", t("bayar", "sudah"), BAYAR_KLIK - 0.25, { radius: 6 }],
  [kotak("bayar-qris", "qr"), "Kode QRIS di halaman yang sama", t("qris", "kode") - 0.1, t("qris", "Tombol") - 0.1, { radius: 10 }],
  [kotak("bayar-qris", "simpanQr"), "Simpan gambar QR", t("qris", "Tombol"), t("va") - 0.35, { radius: 22 }],
  [kotak("bayar-va", "vaNomor"), "Nomor virtual account", t("va", "nomornya") - 0.1, t("va", "tombol") - 0.1, { radius: 6 }],
  [kotak("bayar-va", "salin"), "Salin nomor", t("va", "tombol"), t("tunggu") - 0.1, { radius: 22 }],
  [kotak("bayar-va", "total"), "Total bayar", t("tunggu", "Total") - 0.1, t("tunggu", "langkah") - 0.1, { radius: 6 }],
  [kotak("bayar-va", "langkah"), "Langkah bayar", t("tunggu", "langkah"), t("tunggu", "batas") - 0.1, { radius: 6 }],
  [kotak("bayar-va", "batas"), "Batas waktu", t("tunggu", "batas"), t("tunggu", "tulisan") - 0.1, { radius: 6 }],
  [kotak("bayar-va", "tunggu"), "Menunggu pembayaran", t("tunggu", "tulisan"), t("tertutup") - 0.2, { radius: 6 }],
  [kotak("bayar-lagi", "qr"), "Kode bayar yang sama", t("sama") + 0.1, t("lunas") - 0.3, { radius: 10 }],
  // Tulisan lunas dua baris, di tempat Menunggu pembayaran (satu baris).
  [[...kotak("bayar-lunas", "tunggu").slice(0, 3), 48], "Lunas: pindah ke form data", t("lunas", "lunas") - 0.1, t("lunas", "form") - 0.35, { radius: 6 }],
  [kotak("order", "pilihan"), "Sesuai paket yang dibayar", t("lunas", "isiannya") - 0.1, t("form") - 0.15, { radius: 6 }],
  [kotak("order", "form"), "Langkah demi langkah", t("form", "mengisi") - 0.1, t("pesanan") - 0.35, { radius: 10 }],
  [kotak("studio-klien", "inbox"), "Pesanan masuk", t("pesanan", "Pesanan") - 0.1, INBOX_KLIK + 0.2, { radius: 6 }],
  [kotak("pesanan", "baris"), "Data klien, tanpa ketik ulang", t("pesanan", "jadi") - 0.2, t("komisi") - 0.2, { radius: 6 }],
  [kotak("pesanan", "komisi"), "Komisimu", t("komisi", "komisi") - 0.2, t("komisi", "dari") - 0.1, { radius: 8 }],
  [kotak("pesanan", "lead"), "60% dari harga paket setelah diskon", t("komisi", "dari"), t("lanjut") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 420],
  [t("katalog", "memilih"), ...tengah(kotak("landing-katalog", "kencana"))],
  [KENCANA_KLIK, ...tengah(kotak("landing-katalog", "kencanaPilih")), true],
  [INTI_KLIK, ...tengah(kotak("bayar-form", "inti")), true],
  [NAMA_KLIK, ...tengah(kotak("bayar-isi", "nama")), true],
  [WA_KLIK, ...tengah(kotak("bayar-isi", "wa")), true],
  [EMAIL_KLIK, ...tengah(kotak("bayar-isi", "email")), true],
  [CARA_KLIK, ...tengah(kotak("bayar-email", "cara"))],
  [BAYAR_KLIK, ...tengah(kotak("bayar-email", "tombol")), true],
  [t("qris", "Tombol"), ...tengah(kotak("bayar-qris", "simpanQr"))],
  [t("va", "tombol"), ...tengah(kotak("bayar-va", "salin"))],
  [t("pesanan", "Pesanan"), ...tengah(kotak("studio-klien", "inbox"))],
  [INBOX_KLIK, ...tengah(kotak("studio-klien", "inbox")), true],
  [t("komisi", "komisi"), ...tengah(kotak("pesanan", "komisi"))],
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
      boxShadow: "0 14px 32px rgba(43,26,7,.16)", whiteSpace: "nowrap", zIndex: 8 }}>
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 200, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
  [Smartphone, "Klien biasanya membuka dari HP", t("landing", "biasanya") - 0.1, t("katalog") - 0.25],
  [RotateCcw, "Belum lunas? Buka lagi Landing di HP yang sama", t("tertutup", "Minta") - 0.1, t("sama") - 0.35],
  [Banknote, "Ditransfer 2 hari kerja setelah klien membayar", t("komisi", "ditransfer") - 0.1, t("lanjut") - 0.2],
];
const LANJUT = [t("lanjut") - 0.1, t("tutup") - 0.25];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Kartu dari={LANJUT[0]} sampai={LANJUT[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Berikutnya, untuk klien ini:</div>
      <Butir dari={t("lanjut", "buat")} teks="Buat halaman undangan" />
      <Butir dari={t("lanjut", "pasang")} teks="Pasang template" />
      <Butir dari={t("lanjut", "isi")} teks="Isi dari Pesanan masuk" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Pilih", "Isi", "Bayar", "Lunas", "Pesanan"];
export const JUDUL = [
  [0, 0, "Klien memesan dan membayar"],
  [t("landing"), 1, "Klien membuka Landing-mu"],
  [t("katalog"), 1, "Pilih desain"],
  [t("paket"), 1, "Pilih paket"],
  [t("kontak"), 2, "Isi kontak"],
  [t("cara"), 2, "Cara bayar"],
  [t("bayar"), 3, "Tekan bayar"],
  [t("qris"), 3, "Bayar dengan QRIS"],
  [t("va"), 3, "Atau virtual account"],
  [t("tertutup"), 3, "Halaman tertutup?"],
  [t("lunas"), 4, "Lunas: form Data undangan"],
  [t("pesanan"), 5, "Masuk ke Pesanan masuk"],
  [t("komisi"), 5, "Komisimu"],
  [t("lanjut"), 6, "Berikutnya"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , s]) => [s, "muncul"]),
  [LANJUT[0], "muncul"],
  [t("lunas") - 0.2, "notifikasi"],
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

export const KreatorKlienBayar = () => {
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
