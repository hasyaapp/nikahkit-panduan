// Video panduan "NikahKit: Tarik saldo hasil penjualan di Scalev", lanskap 1920x1080 (NkTarikSaldo; dirender 4K dengan
// --scale=2). Gaya seri member 30 Nov: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Semua layar = replika HTML dengan data contoh (replika.mjs,
// rekam-layar.mjs, layar.json); asal saldo, Pending/Active Balance, hari settlement, dan siapa yang bisa menarik tampil
// sebagai Kartu. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-tarik-saldo` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-produk-harga/Video.jsx; pindahkan ke ui/
// saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, Check, CircleCheck, CircleMinus, Clock, Hourglass, Timer, TriangleAlert, User, Users, X } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-tarik-saldo";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan, kemunculan ke-`ke`) mulai diucapkan di kalimat `id`; `akhir` = saat kata itu selesai.
// Tanpa kata: awal (atau akhir) kalimat.
function t(id, kata, akhir, ke = 1) {
  const k = K[id];
  if (!k) throw new Error(`kalimat "${id}" tidak ada di waktu.json`);
  if (!kata) return akhir ? k.selesai : k.mulai;
  const w = k.kata.filter(([x]) => norm(x).startsWith(norm(kata)))[ke - 1];
  if (!w) throw new Error(`kata "${kata}" (ke-${ke}) tidak ada di kalimat "${id}"`);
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
const di = (nama, kunci) => tengah(kotak(nama, kunci));

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 460, x1: 1460, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const EP_KLIK = t("menu", "E-Payment"), DOKU_KLIK = t("tab", "saldomu"), WD_KLIK = t("withdraw", "Withdraw");
const NOMINAL_KLIK = t("nominal", "Isi"), OTP_KLIK = t("otp", "Masukkan"), TARIK_KLIK = t("klik", "Withdraw");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "sv-home", "home"],
  [EP_KLIK + 0.25, "ep-xendit", "ep", "pudar"],
  [DOKU_KLIK + 0.25, "ep-doku", "ep", "pudar"],
  [WD_KLIK + 0.25, "wd-kosong", "ep", "pudar"],
  [NOMINAL_KLIK + 0.4, "wd-nominal", "ep"],
  [OTP_KLIK + 0.5, "wd-otp", "ep"],
  [TARIK_KLIK + 0.3, "wd-selesai", "ep", "pudar"],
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
  [kotak("sv-home", "m-e-payment"), "E-Payment", EP_KLIK - 0.6, EP_KLIK + 0.3, { radius: 8 }],
  [kotak("ep-xendit", "pv"), "Tab payment gateway", t("tab") - 0.05, t("tab", "DurianPay") - 0.15, { radius: 6 }],
  [kotak("ep-xendit", "pv-durianpay"), "DurianPay", t("tab", "DurianPay") - 0.1, t("tab", "SingaPay") - 0.1, { radius: 6 }],
  [kotak("ep-xendit", "pv-singapay"), "SingaPay", t("tab", "SingaPay") - 0.1, t("tab", "DOKU") - 0.1, { radius: 6 }],
  [kotak("ep-xendit", "pv-doku"), "DOKU", t("tab", "DOKU") - 0.1, DOKU_KLIK + 0.3, { radius: 6 }],
  [kotak("ep-doku", "aktif"), "Bisa ditarik sekarang", t("aktif") - 0.05, t("withdraw") - 0.2, { radius: 8 }],
  [kotak("ep-doku", "tab-withdraw"), "Withdraw", WD_KLIK - 0.5, WD_KLIK + 0.3, { radius: 6 }],
  [kotak("wd-kosong", "rek"), "Rekening tujuan", t("rekening") - 0.05, t("nominal") - 0.2, { radius: 8 }],
  [kotak("wd-nominal", "nominal"), "Nominal withdraw", NOMINAL_KLIK + 0.1, t("nominal", "Paling") - 0.1, { radius: 8 }],
  [kotak("wd-nominal", "hint"), "Minimal Rp15.000, maks Active Balance", t("nominal", "Paling") - 0.05, t("biaya") - 0.2, { radius: 4 }],
  [kotak("wd-nominal", "r-biaya"), "Biaya dari payment gateway", t("biaya", "biaya") - 0.1, t("biaya", "jumlah") - 0.1, { radius: 6 }],
  [kotak("wd-nominal", "r-masuk"), "Masuk ke rekeningmu", t("biaya", "jumlah") - 0.05, t("biaya", "Scalev") - 0.1, { radius: 6 }],
  [kotak("wd-nominal", "r-ok"), "Scalev tidak memotong", t("biaya", "Scalev") - 0.05, t("otp") - 0.2, { radius: 4 }],
  [kotak("wd-kosong", "otp"), "Kode OTP", OTP_KLIK - 0.3, t("otp", "Kodenya") - 0.1, { radius: 8 }],
  [kotak("wd-otp", "otp-note"), "Email atau Authenticator", t("otp", "Kodenya") - 0.05, t("klik") - 0.2, { radius: 6 }],
  [kotak("wd-otp", "btn-withdraw"), "Withdraw", TARIK_KLIK - 0.5, TARIK_KLIK + 0.3, { radius: 8 }],
  [kotak("wd-selesai", "hist-0"), "Withdraw berhasil", TARIK_KLIK + 0.6, t("riwayat") - 0.2, { radius: 8 }],
  [kotak("wd-selesai", "history"), "History Withdrawal", t("riwayat") - 0.05, t("riwayat", "invoicenya") - 0.15, { radius: 8 }],
  [kotak("wd-selesai", "inv-0"), "Download Invoice", t("riwayat", "invoicenya") - 0.1, t("npwp") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 560],
  [EP_KLIK, ...di("sv-home", "m-e-payment"), true],
  [t("tab", "DurianPay"), ...di("ep-xendit", "pv-durianpay")],
  [t("tab", "SingaPay"), ...di("ep-xendit", "pv-singapay")],
  [DOKU_KLIK, ...di("ep-xendit", "pv-doku"), true],
  [t("aktif", "kanan"), ...di("ep-doku", "aktif")],
  [WD_KLIK, ...di("ep-doku", "tab-withdraw"), true],
  [t("rekening", "Pastikan"), ...di("wd-kosong", "rek")],
  [NOMINAL_KLIK, ...di("wd-kosong", "nominal-in"), true],
  [t("biaya", "jumlah"), ...di("wd-nominal", "r-masuk")],
  [OTP_KLIK, ...di("wd-kosong", "otp"), true],
  [TARIK_KLIK, ...di("wd-otp", "btn-withdraw"), true],
  [t("riwayat", "invoicenya"), ...di("wd-selesai", "inv-0")],
  [t("npwp") + 0.6, 1000, 560],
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
const masuk = (f, dari) => antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 240, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const KepalaKartu = ({ children }) => <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>{children}</div>;
const Butir = ({ dari, teks, Ikon = CircleCheck, warna = WARNA.hijau }) => {
  const f = useCurrentFrame(), o = masuk(f, dari);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
const Catatan = ({ dari, children }) => {
  const f = useCurrentFrame(), o = masuk(f, dari);
  return <div style={{ font: `700 26px/1.35 ${HURUF}`, color: WARNA.abu, marginTop: 18, opacity: o }}>{children}</div>;
};
// Kotak pilihan berdampingan (Pending/Active, Owner/Anggota tim).
const Kotak = ({ dari, Ikon, judul, sub, warna, redup }) => {
  const f = useCurrentFrame(), o = masuk(f, dari);
  return (
    <div style={{ flex: 1, borderRadius: 22, padding: "26px 26px 24px", border: `2px solid ${redup ? WARNA.garis : warna}`, background: redup ? WARNA.krem : "#fff", opacity: o,
      transform: `translateY(${(1 - o) * 14}px)` }}>
      <Ikon size={44} color={redup ? WARNA.samar : warna} strokeWidth={2.2} />
      <div style={{ font: `900 34px/1.2 ${HURUF}`, color: redup ? WARNA.abu : WARNA.coklat, marginTop: 14 }}>{judul}</div>
      <div style={{ font: `800 26px/1.3 ${HURUF}`, color: redup ? WARNA.abu : warna, marginTop: 8 }}>{sub}</div>
    </div>
  );
};
const BIRU = "#0e8fc7";
// Hari kerja bank: Senin-Jumat dihitung; Sabtu, Minggu, tanggal merah tidak (muncul saat kata "Sabtu").
const HARI = [["Sen", 1], ["Sel", 1], ["Rab", 1], ["Kam", 1], ["Jum", 1], ["Sab", 0], ["Min", 0], ["Tgl merah", 0]];
const Hari = ({ dari, libur }) => {
  const f = useCurrentFrame(), o = masuk(f, dari), x = masuk(f, libur);
  return (
    <div style={{ display: "flex", gap: 12, marginTop: 22, opacity: o }}>
      {HARI.map(([n, kerja]) => (
        <div key={n} style={{ flex: n.length > 3 ? 1.5 : 1, height: 104, borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8,
          background: kerja ? "#fff" : x > 0 ? `rgba(214,58,58,${0.08 * x})` : "#fff", border: `2px solid ${kerja ? WARNA.garis : x > 0 ? `rgba(214,58,58,${0.6 * x})` : WARNA.garis}` }}>
          <span style={{ font: `900 ${n.length > 3 ? 22 : 26}px/1 ${HURUF}`, color: !kerja && x > 0.5 ? "#c23a3a" : WARNA.coklat, whiteSpace: "nowrap" }}>{n}</span>
          {kerja ? <Check size={30} color={WARNA.hijau} strokeWidth={3} /> : <X size={30} color="#c23a3a" strokeWidth={3} style={{ opacity: x }} />}
        </div>
      ))}
    </div>
  );
};
const Chip = ({ dari, teks }) => {
  const f = useCurrentFrame(), o = masuk(f, dari);
  return <span style={{ padding: "8px 18px", borderRadius: 999, background: "#e4f5fc", color: BIRU, font: `900 28px/1 ${HURUF}`, opacity: o, transform: `scale(${0.9 + 0.1 * o})`, display: "inline-block" }}>{teks}</span>;
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("lanjut") - 0.05), b = fr(t("lanjut", null, true) + 0.9);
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
// Sesudah Withdraw, Pil di atas formulir yang sudah kosong supaya baris History Withdrawal tetap terlihat.
const PIL_ATAS = LY + 330 * S;
const KARTU = {
  dari: [t("dari") - 0.1, t("dua") - 0.3], dua: [t("dua") - 0.1, t("settle") - 0.3], hari: [t("settle") - 0.1, t("owner") - 0.3], owner: [t("owner") - 0.1, t("menu") - 0.3],
};
const PIL = [
  [Timer, "Biasanya hitungan detik, paling lama 1x24 jam", t("masuk") - 0.1, t("masuk", "Supaya") - 0.15, PIL_ATAS],
  [Clock, "Paling cepat: tarik pukul 07.00 sampai 22.00", t("masuk", "Supaya") - 0.05, t("riwayat") - 0.25, PIL_ATAS],
  [TriangleAlert, "Tanpa NPWP: tarik saldo maks. Rp5 juta/bulan", t("npwp") - 0.1, t("tutup") - 0.25, PIL_ATAS],
];
const Sisipan = () => (
  <>
    <Kartu dari={KARTU.dari[0]} sampai={KARTU.dari[1]}>
      <KepalaKartu>Dari mana saldonya?</KepalaKartu>
      <Butir dari={t("dari", "klien")} teks="Klien bayar lewat QRIS, virtual account, atau e-wallet" />
      <Butir dari={t("dari", "masuk")} teks="Masuk ke saldo E-Payment bisnismu" />
      <Butir dari={t("dari", "dipotong")} teks="Sudah dipotong biaya payment gateway dan Scalev Fee" Ikon={CircleMinus} warna={WARNA.oranyeTua} />
    </Kartu>
    <Kartu dari={KARTU.dua[0]} sampai={KARTU.dua[1]}>
      <KepalaKartu>Saldonya terbagi dua</KepalaKartu>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18 }}>
        <Kotak dari={t("dua", "Pending")} Ikon={Hourglass} judul="Pending Balance" sub="Masih menunggu settlement" warna={WARNA.oranyeTua} />
        <ArrowRight size={44} color={WARNA.samar} strokeWidth={2.4} style={{ flex: "none" }} />
        <Kotak dari={t("dua", "Active")} Ikon={CircleCheck} judul="Active Balance" sub="Sudah bisa ditarik" warna={BIRU} />
      </div>
      <Catatan dari={t("dua", "Active") + 0.6}>Setelah settlement selesai, saldo pindah ke Active Balance.</Catatan>
    </Kartu>
    <Kartu dari={KARTU.hari[0]} sampai={KARTU.hari[1]}>
      <KepalaKartu>Settlement: hari kerja bank</KepalaKartu>
      <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
        <Chip dari={t("settle", "satu")} teks="H+1" /><Chip dari={t("settle", "satu") + 0.2} teks="H+2" /><Chip dari={t("settle", "tiga")} teks="H+3" />
      </div>
      <Hari dari={t("settle", "hari")} libur={t("libur", "Sabtu")} />
      <Catatan dari={t("settle", "tergantung")}>Tergantung payment gateway dan cara bayar klien.</Catatan>
      <Catatan dari={t("libur", "baru")}>Bayar di hari libur: mulai dihitung hari kerja berikutnya.</Catatan>
    </Kartu>
    <Kartu dari={KARTU.owner[0]} sampai={KARTU.owner[1]}>
      <KepalaKartu>Yang bisa menarik saldo</KepalaKartu>
      <div style={{ display: "flex", gap: 24, marginTop: 18 }}>
        <Kotak dari={t("owner", "pemilik")} Ikon={User} judul="Pemilik bisnis" sub="Bisa withdraw" warna={WARNA.hijau} />
        <Kotak dari={t("owner", "Anggota")} Ikon={Users} judul="Anggota tim" sub="Tidak bisa" redup />
      </div>
    </Kartu>
    {PIL.map(([Ikon, teks, dari, sampai, y = PIL_Y], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Saldo", "E-Payment", "Withdraw", "OTP", "Riwayat"];
export const JUDUL = [
  [0, 0, "Tarik saldo ke rekening"],
  [t("dari"), 1, "Dari mana saldonya"],
  [t("dua"), 1, "Pending dan Active Balance"],
  [t("settle"), 1, "Kapan saldo bisa ditarik"],
  [t("owner"), 1, "Hanya pemilik bisnis"],
  [t("menu"), 2, "Buka E-Payment"],
  [t("tab"), 2, "Pilih payment gateway"],
  [t("aktif"), 2, "Cek Active Balance"],
  [t("withdraw"), 3, "Buka tab Withdraw"],
  [t("rekening"), 3, "Cek rekening tujuan"],
  [t("nominal"), 3, "Isi nominal"],
  [t("biaya"), 3, "Biaya withdraw"],
  [t("otp"), 4, "Masukkan kode OTP"],
  [t("klik"), 4, "Klik Withdraw"],
  [t("masuk"), 4, "Dana masuk rekening"],
  [t("riwayat"), 5, "History Withdrawal"],
  [t("npwp"), 5, "Belum punya NPWP?"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [TARIK_KLIK + 0.6, "notifikasi"], ...Object.values(KARTU).map(([s]) => [s, "muncul"]), ...PIL.map(([, , s]) => [s, "muncul"]),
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

export const NkTarikSaldo = () => {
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
