// Video panduan "Kreator Nikahin: Minta kursi", lanskap 1920x1080 (KreatorMintaKursi). Chrome di MacBook: papan Kursi
// Kreator = tangkapan layar asli (rekam-layar.mjs, layar.json); bilah Chrome, Pilih akun Google, email undangan Scalev, dan
// Landing Pages Scalev (tampilan baru) = gambar animasi panduan. Garis langkah, judul, dan teks narasi di kolom kanan seperti
// video Kirim undangan (ui/dasar.js TATA.lanskap). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js), jadi narasi
// baru cukup `node alat/waktu.mjs kreator-minta-kursi` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Selesai/Bunyi disalin dari kirim-undangan/Video.jsx; pindahkan ke ui/ saat seri
// lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Globe } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera, useKamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import mockup from "../ui/mockup.json";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-minta-kursi";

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
// Kotak elemen dari layar.json, dalam px CSS jendela Chrome (= pt layar MacBook; y 0 = atas bilah tab).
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

// ---- MacBook Neo (public/mockup/macbook.png) dengan jendela Chrome 1440 x 900 memenuhi layarnya ----
const [JW] = layar.jendela, BILAH = layar.bilah;
const MB = mockup.macbook, MB_PT = MB.layar.w / JW;
const MAC = { w: JW, h: MB.layar.h / MB_PT, x: MB.layar.x / MB_PT, y: MB.layar.y / MB_PT, r: MB.layar.r / MB_PT, bw: MB.w / MB_PT, bh: MB.h / MB_PT };
// Kolom kanan sama dengan lanskap Kirim undangan; panggung kiri selebar MacBook utuh (TATA.lanskap.laptop), di tengah tinggi.
const L = { ...TATA.lanskap, panggung: { x0: 60, x1: 980, y0: 60, y1: 1020 }, pusat: { x: 520, y: 540 } };
const S0 = TATA.lanskap.laptop / MAC.bw;
const LX = L.pusat.x - (MAC.bw * S0) / 2, LY = L.pusat.y - (MAC.bh * S0) / 2;
const Laptop = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: MAC.bw, height: MAC.bh, transform: `scale(${S0})`, transformOrigin: "0 0" }}>
    <div style={{ position: "absolute", left: MAC.bw * 0.04, right: MAC.bw * 0.04, bottom: -18, height: 90, borderRadius: "50%", background: "rgba(43,26,7,.16)", filter: "blur(28px)" }} />
    <div style={{ position: "absolute", left: MAC.x, top: MAC.y, width: MAC.w, height: MAC.h, overflow: "hidden", borderRadius: MAC.r, background: "#fff" }}>{children}</div>
    <Img src={staticFile("mockup/macbook.png")} style={{ position: "absolute", left: 0, top: 0, width: MAC.bw, height: MAC.bh, pointerEvents: "none" }} />
  </div>
);

// ---- Klik dan jangkar layar ----
const MINTA_KLIK = t("minta", "Google") + 0.15, AKUN_KLIK = t("akun", "akunmu") + 0.3;
const GMAIL_KLIK = t("gmail", "Gmail") + 0.1, TERIMA_KLIK = t("gmail", "Scalev") + 0.12;
const LANDING_KLIK = t("landing", "Pages") + 0.05, KELUAR_KLIK = t("keluar", "bisnis") + 0.05, OKE_KLIK = t("keluar", "setujui") + 0.3;
const DIUNDANG = t("undangan") - 0.25;
// Omnibox: dari ikon cari sampai sesudah alamat; baris akun Google: avatar 48 di kiri nama, tinggi 66, selebar kartu (440 - 64).
const URL_K = kotak("bilah-kursi", "url"), OMNI = [URL_K[0] - 34, URL_K[1] + URL_K[3] / 2 - 17, URL_K[2] + 52, 34];
const NAMA = kotak("google", "nama"), AKUN = [NAMA[0] - 48, NAMA[1] - 13, 376, 66];
// Bagian Aturan digulir sampai judulnya 140 px di bawah bilah Chrome.
const PENUH = layar.layar.lepas, GULIR = Math.min(kotak("lepas", "judul-aturan")[1] - BILAH - 140, PENUH.tinggi - layar.view);
const ATURAN_3 = (() => { const li = kotak("lepas", "aturan-3"), b = gabung([li[0], li[1], 28, li[3]], kotak("lepas", "aturan-3-isi")); return [b[0], b[1] - GULIR, b[2], b[3]]; })();
// Kotak konfirmasi Chrome (confirm() halaman; teks Chrome bahasa Indonesia: "<situs> menyatakan", Batal, Oke).
const CF = { x: 495, y: BILAH + 8, w: 450, h: 212 };
const OKE = [CF.x + CF.w - 24 - 76, CF.y + CF.h - 56, 76, 36], BATAL = [OKE[0] - 84, OKE[1], 76, 36];
const PESAN_KELUAR = "Keluar dari bisnis Nikahin? Undangan Scalev dibatalkan atau kamu dikeluarkan dari tim, dan kursimu diberikan ke antrean berikutnya. Undangan pernikahan yang sudah kamu buat tetap tayang.";

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk, gulir (px)] ----
const LAYAR = [
  [0, "papan", "kursi"],
  [MINTA_KLIK + 0.3, "google", "google", "pudar"],
  [AKUN_KLIK + 0.3, "antre", "kursi", "pudar"],
  // Hitung mundur undangan: satu gambar per detik (4:52, 4:51, ...).
  ...[1, 2, 3, 4, 5, 6].map((i) => [DIUNDANG + i - 1, "diundang-" + i, "kursi", i === 1 ? "pudar" : null]),
  [GMAIL_KLIK + 0.25, "gmail", "gmail", "tab"],
  [t("milikmu") - 0.3, "milikmu", "kursi-gmail", "tab"],
  [LANDING_KLIK + 0.25, "scalev", "scalev", "tab"],
  [t("lainnya") - 0.35, "milikmu", "kursi-scalev", "tab"],
  [OKE_KLIK + 0.2, "lepas", "kursi-scalev", "pudar"],
  [t("aturan") - 0.2, "lepas", "kursi-scalev", "gulir", GULIR],
  [t("tutup") - 0.1, "lepas", "kursi-scalev", "gulir", 0],
];
const LAMA = { pudar: 8, tab: 6, gulir: 26 };
const Jendela = ({ gambar, bilah, gulir = 0 }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: MAC.w, height: MAC.h - BILAH, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: -gulir, width: JW, height: layar.layar[gambar].tinggi ?? layar.view }} />
    </div>
    <Img src={staticFile(`${ASET}/layar/bilah-${bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
function Layar() {
  const f = useCurrentFrame();
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f));
  const [s, gambar, bilah, efek, gulir = 0] = LAYAR[i];
  const p = LAMA[efek] ? antara(f, fr(s), fr(s) + LAMA[efek], 0, 1, halus) : 1;
  // Gulir: halaman yang sama bergerak; selain itu jendela baru memudar di atas yang lama.
  if (efek === "gulir") { const g0 = LAYAR[i - 1][4] ?? 0; return <Jendela gambar={gambar} bilah={bilah} gulir={g0 + (gulir - g0) * p} />; }
  const lama = i > 0 && p < 1 ? LAYAR[i - 1] : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} bilah={lama[2]} gulir={lama[4]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={gambar} bilah={bilah} gulir={gulir} /></div>
    </>
  );
}

// ---- Kamera: [mulai, lama (detik), perbesaran, fokus x, fokus y (pt layar)]. Perbesaran 1 = MacBook utuh selebar
// panggung; fokus dijepit di dalam MacBook, dan mulai perbesaran 1,5 di dalam layarnya (papan ketik tidak ikut tampak). ----
const TENGAH = [MAC.bw / 2 - MAC.x, MAC.bh / 2 - MAC.y];
const KAMERA = [
  [t("papan") - 0.3, 0.7, 1.9, 560, 300],
  [t("minta") - 0.35, 0.6, 2.2, 720, 503],
  [MINTA_KLIK + 0.25, 0.6, 2.3, 720, 360],
  [AKUN_KLIK + 0.25, 0.6, 2.0, 720, 560],
  [DIUNDANG - 0.05, 0.6, 2.15, 720, 545],
  [GMAIL_KLIK + 0.2, 0.6, 1.9, 720, 470],
  [t("milikmu") - 0.35, 0.6, 2.2, 720, 531],
  [LANDING_KLIK + 0.2, 0.6, 2.0, 560, 330],
  [t("lainnya") - 0.4, 0.6, 2.5, 600, 560],
  [t("keluar", "Klik") - 0.3, 0.6, 2.15, 720, 358],
  [OKE_KLIK + 0.15, 0.6, 2.2, 720, 503],
  [t("aturan") - 0.2, 0.9, 2.5, 560, 360],
  [t("tutup") - 0.2, 0.9, 1, ...TENGAH],
];
// Pudaran tepi panggung (px kanvas): 0 saat MacBook utuh, lembut saat diperbesar.
const pudar = (k) => 90 * Math.max(0, Math.min(1, (k - 1) / 0.25));
function kamera(f) {
  let k = 1, [fx, fy] = TENGAH;
  for (const [mulai, lama, k2, x2, y2] of KAMERA) {
    const a = fr(mulai);
    if (f < a) break;
    const p = antara(f, a, a + fr(lama), 0, 1, halus);
    k += (k2 - k) * p; fx += (x2 - fx) * p; fy += (y2 - fy) * p;
  }
  const g = L.panggung, s = S0 * k, hw = (g.x1 - g.x0) / 2 / s, hh = (g.y1 - g.y0) / 2 / s, tepi = pudar(k) / s;
  const m = Math.max(0, Math.min(1, (k - 1) / 0.5)), ke = (a, b) => a + (b - a) * m;
  const jepit = (v, lo, hi, h) => (hi - lo <= 2 * h ? (lo + hi) / 2 : Math.max(lo + h, Math.min(hi - h, v)));
  fx = jepit(fx, ke(-MAC.x, -tepi), ke(MAC.bw - MAC.x, MAC.w + tepi), hw); fy = jepit(fy, -MAC.y, ke(MAC.bh - MAC.y, MAC.h + tepi), hh);
  const px = LX + (MAC.x + fx) * S0, py = LY + (MAC.y + fy) * S0;
  return { k, s, lihat: [fx - hw + tepi, fy - hh + tepi, fx + hw - tepi, fy + hh - tepi], transform: `translate(${L.pusat.x - k * px}px, ${L.pusat.y - k * py}px) scale(${k})` };
}
// Saat diperbesar keempat tepi panggung memudar, jadi layar tidak masuk ke kolom kanan.
const masker = (k) => {
  const g = L.panggung, p = pudar(k);
  const v = `linear-gradient(to bottom, transparent ${g.y0 - 24}px, #000 ${g.y0 + p}px, #000 ${g.y1 - p}px, transparent ${g.y1 + 40}px)`;
  const h = `linear-gradient(to right, transparent ${g.x0 - 24}px, #000 ${g.x0 + p * 0.7}px, #000 ${g.x1 - p * 0.7}px, transparent ${g.x1 + 24}px)`;
  return { WebkitMaskImage: `${v}, ${h}`, maskImage: `${v}, ${h}`, WebkitMaskComposite: "source-in", maskComposite: "intersect" };
};

// ---- Sorotan, penunjuk tetikus, dan kotak konfirmasi ----
const SOROT = [
  [OMNI, "Papan Kursi Kreator", t("papan") - 0.05, t("minta") - 0.3, { radius: 22, pad: 5 }],
  [kotak("papan", "minta"), "Minta kursi dengan Google", t("minta") - 0.05, MINTA_KLIK + 0.2, { radius: 20 }],
  [AKUN, "Pilih akunmu", t("akun") - 0.1, AKUN_KLIK + 0.2, { radius: 10 }],
  [kotak("antre", "terpakai"), "Kursi penuh", t("antre") - 0.05, t("antre", "Kamu") - 0.1, { radius: 22 }],
  [kotak("antre", "nomor"), "Nomor antreanmu", t("antre", "Kamu"), t("undangan") - 0.35, { radius: 8 }],
  [kotak("diundang-1", "terkirim"), "Undangan Scalev terkirim", t("undangan", "undangan") - 0.1, t("undangan", "dengan") - 0.1, { radius: 8 }],
  [kotak("diundang-1", "sisa"), "Sisa waktu", t("undangan", "sisa") - 0.15, t("gmail") - 0.15, { radius: 8 }],
  [kotak("diundang-1", "gmail"), "Buka Gmail", t("gmail") - 0.05, GMAIL_KLIK + 0.2, { radius: 20 }],
  [kotak("gmail", "terima"), "Terima Undangan", t("gmail", "terima") - 0.1, TERIMA_KLIK + 0.25, { radius: 10 }],
  [kotak("milikmu", "milikmu"), "Kursi milikmu", t("milikmu", "Papan") - 0.1, t("landing") - 0.2, { radius: 8 }],
  [kotak("milikmu", "landing"), "Buka Landing Pages", t("landing") - 0.05, LANDING_KLIK + 0.2, { radius: 20 }],
  [kotak("scalev", "buat"), "Buat undangan di sini", t("landing", "membuat") - 0.1, t("lainnya") - 0.45, { radius: 10 }],
  [kotak("milikmu", "kelola"), "Kelola undangan", t("lainnya") - 0.05, t("lainnya", "Pasang") - 0.1, { radius: 10 }],
  [kotak("milikmu", "pasang"), "Pasang NikahKit", t("lainnya", "Pasang") - 0.05, t("keluar") - 0.25, { radius: 10 }],
  [kotak("milikmu", "keluar"), "Keluar dari bisnis", t("keluar", "Klik") - 0.1, KELUAR_KLIK + 0.2, { radius: 10 }],
  [OKE, "Setujui", t("keluar", "setujui") - 0.2, OKE_KLIK + 0.2, { radius: 20 }],
  [kotak("lepas", "belum"), "Kursi dilepas", t("lepas") - 0.05, t("lepas", "Undangan") - 0.1, { radius: 8 }],
  [ATURAN_3, "Diam 30 menit, kursi pindah", t("aturan", "ada") - 0.1, t("tutup") - 0.3, { radius: 10 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 1150, 650],
  [MINTA_KLIK, ...tengah(kotak("papan", "minta")), true],
  [AKUN_KLIK, ...tengah(AKUN), true],
  [GMAIL_KLIK, ...tengah(kotak("diundang-1", "gmail")), true],
  [TERIMA_KLIK, ...tengah(kotak("gmail", "terima")), true],
  [LANDING_KLIK, ...tengah(kotak("milikmu", "landing")), true],
  [t("lainnya", "undangan"), ...tengah(kotak("milikmu", "kelola"))],
  [t("lainnya", "NikahKit"), ...tengah(kotak("milikmu", "pasang"))],
  [KELUAR_KLIK, ...tengah(kotak("milikmu", "keluar")), true],
  [OKE_KLIK, ...tengah(OKE), true],
  [t("aturan") + 0.4, 1180, 640],
];
const KLIK = KURSOR.filter((k) => k[3]);
const PANAH = 1.35; // px kanvas per satuan gambar penunjuk (16 x 24)
function Kursor() {
  const f = useCurrentFrame(), u = 1 / useKamera().s;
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
const Tombol = ({ box, teks, utama }) => (
  <div style={{ position: "absolute", left: box[0] - CF.x, top: box[1] - CF.y, width: box[2], height: box[3], borderRadius: box[3] / 2, display: "grid", placeItems: "center",
    background: utama ? "#0b57d0" : "#fff", boxShadow: utama ? "none" : "inset 0 0 0 1px #c4c7c5", color: utama ? "#fff" : "#0b57d0", font: `500 14px ${IOS}` }}>{teks}</div>
);
function Konfirmasi() {
  const f = useCurrentFrame(), a = fr(KELUAR_KLIK + 0.12), b = fr(OKE_KLIK + 0.1);
  if (f < a || f > b + 4) return null;
  const o = antara(f, a, a + 7, 0, 1, lepas) * (1 - antara(f, b, b + 4, 0, 1));
  return (
    <div style={{ position: "absolute", left: CF.x, top: CF.y, width: CF.w, height: CF.h, borderRadius: 12, background: "#fff", opacity: o, transform: `scale(${0.96 + 0.04 * o})`,
      transformOrigin: "50% 0", boxShadow: "0 2px 6px rgba(0,0,0,.15), 0 12px 32px rgba(0,0,0,.2)", color: "#1f1f1f" }}>
      <div style={{ position: "absolute", left: 24, top: 22, font: `500 15px/20px ${IOS}` }}>nikahin.myscalev.com menyatakan</div>
      <div style={{ position: "absolute", left: 24, right: 24, top: 54, font: `400 14px/20px ${IOS}` }}>{PESAN_KELUAR}</div>
      <Tombol box={BATAL} teks="Batal" />
      <Tombol box={OKE} teks="Oke" utama />
    </div>
  );
}

// ---- Sisipan di kanvas ----
const muncul = (f, dari, sampai) => antara(f, fr(dari), fr(dari) + 9, 0, 1, lepas) * (1 - antara(f, fr(sampai), fr(sampai) + 7, 0, 1));
// Pil keterangan (ikon Lucide) di bawah panggung.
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

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
const LANGKAH = ["Minta", "Antre", "Terima", "Pakai", "Lepas"];
const JUDUL = [
  [0, 0, "Minta kursi Kreator"],
  [t("papan"), 1, "Buka papan Kursi Kreator"],
  [t("minta"), 1, "Minta dengan Google"],
  [t("antre"), 2, "Antre dengan nomor"],
  [t("undangan"), 3, "Undangan Scalev terkirim"],
  [t("gmail"), 3, "Terima di Gmail"],
  [t("milikmu"), 4, "Kursi milikmu"],
  [t("landing"), 4, "Buat undangan"],
  [t("keluar"), 5, "Lepas kursi"],
  [t("aturan"), 5, "Aturan papan"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const PIL = [t("lepas", "Undangan") - 0.1, t("aturan") - 0.25];
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab" || e === "gulir").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [DIUNDANG, "notifikasi"], [KELUAR_KLIK + 0.12, "menu"], [PIL[0], "muncul"], [t("tutup") - 0.05, "selesai"],
];
const Bunyi = () => BUNYI.map(([s, jenis], i) => (
  <Sequence key={i} from={Math.max(0, fr(s))} durationInFrames={fr(2)} layout="none">
    <Audio src={staticFile("sounds/" + SFX[jenis])} volume={VOLUME[jenis]} />
  </Sequence>
));

// ---- Komposisi ----
const POTONGAN = potong(waktu.kalimat);
export const DURASI = Math.ceil((waktu.durasi + 1.2) * FPS);

export const KreatorMintaKursi = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas), kam = kamera(f);
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(`${ASET}/narasi.mp3`)} />
        <Bunyi />
        <div style={{ position: "absolute", left: L.pusat.x - 620, top: L.pusat.y - 460, width: 1240, height: 920, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,111,30,.10), rgba(255,111,30,0))" }} />
        <div style={{ position: "absolute", inset: 0, ...masker(kam.k) }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: kam.transform, opacity: awal }}>
            <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - awal) * 60}px)` }}>
              <Kamera.Provider value={{ s: kam.s, lihat: kam.lihat, ukuran: [MAC.w, MAC.h] }}>
                <Laptop>
                  <Layar />
                  <Konfirmasi />
                  {SOROT.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
                  {KLIK.map(([s, x, y], i) => <Ketuk key={i} x={x} y={y} pada={fr(s)} />)}
                  <Kursor />
                </Laptop>
              </Kamera.Provider>
            </div>
          </div>
        </div>
        <Pil Ikon={Globe} teks="Undangan yang sudah dibuat tetap tayang" dari={PIL[0]} sampai={PIL[1]} y={Math.round(L.panggung.y0 + 0.84 * (L.panggung.y1 - L.panggung.y0))} />
        <Selesai />
        <Judul daftar={JUDUL} langkah={LANGKAH} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
