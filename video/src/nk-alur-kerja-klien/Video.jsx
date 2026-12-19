// Video panduan "NikahKit: Alur kerja dengan klien", lanskap 1920x1080 (NkAlurKerjaKlien; dirender 4K dengan --scale=2), gaya
// kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, sebelas langkah alur (jualan/alur-dengan-klien.mdx) sebagai garis langkah di atas, judul, teks narasi di bawah.
// Tiap langkah memakai layar asli dari video seri ini: "lp/" Pasang Landing page, "fk/" Form data klien, "pm/" Proses Pesanan
// masuk, dan "ks/" Serahkan ke pasangan (nk-serahkan-ke-pasangan: pesan untuk pengantin di WhatsApp Web, Dashboard pasangan di HP; bilah
// Chrome-nya diganti bilah video ini). Daftar Landing Pages dan WhatsApp pembayaran = replika dengan data contoh
// (../nk-landing-page/rekam-layar.mjs). PIN dashboard, hari-H, dan Buka untuk semua = kartu keterangan.
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Ponsel/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-landing-page/Video.jsx; pindahkan ke
// ui/ saat seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CalendarCheck, Eye, Heart, KeyRound, ListChecks, QrCode, Settings, Share2, Smartphone, TriangleAlert, User, Users } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layarLp from "../nk-landing-page/layar.json";
import layarFk from "../nk-form-data-klien/layar.json";
import layarPm from "../nk-pesanan-masuk/layar.json";
import layarKs from "../nk-serahkan-ke-pasangan/layar.json";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-alur-kerja-klien";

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
// Layar "<video>/<nama>" = layar video lain (gambar dan kotaknya di sana).
const LUAR = { lp: ["nk-landing-page", layarLp], fk: ["nk-form-data-klien", layarFk], pm: ["nk-pesanan-masuk", layarPm], ks: ["nk-serahkan-ke-pasangan", layarKs] };
const sumber = (nama) => { const m = /^(lp|fk|pm|ks)\/(.+)$/.exec(nama); return m ? [...LUAR[m[1]], m[2]] : [ASET, layar, nama]; };
// Kotak elemen dari layar.json: px CSS jendela Chrome (y 0 = atas bilah tab), atau px CSS isi HP untuk layar HP.
function kotak(nama, kunci) {
  const [, l, n] = sumber(nama), b = l.layar[n] && l.layar[n].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const hpKah = (nama) => { const [, l, n] = sumber(nama); return !!l.layar[n].hp; };
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome (atau halaman HP) di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 440, x1: 1480, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
// HP: bilah alamat 56 di atas isi 390 x 724, setinggi panggung.
const [HW, HH] = layar.hp, HB = 56, HS = (L.panggung.y1 - L.panggung.y0) / (HH + HB), HX = L.pusat.x - (HW * HS) / 2;
const Bingkai = ({ children, o }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>{children}</div>
);
const Ponsel = ({ children, o, url }) => (
  <div style={{ position: "absolute", left: HX, top: LY, width: HW, height: HH + HB, transform: `scale(${HS})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 28,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: HW, height: HB, background: "#fff", borderBottom: "1px solid #e3e3e3", display: "flex", alignItems: "center", gap: 10, padding: "0 12px" }}>
      <div style={{ flex: 1, minWidth: 0, height: 38, borderRadius: 19, background: "#f1f3f4", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", font: `400 15px ${IOS}`, color: "#1f1f1f", whiteSpace: "nowrap", overflow: "hidden" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#444746" strokeWidth="2.2" style={{ flex: "none" }}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{url}
      </div>
      <div style={{ width: 20, height: 20, border: "2px solid #444746", borderRadius: 5, display: "grid", placeItems: "center", font: `600 11px ${IOS}`, color: "#444746" }}>1</div>
      <svg width="4" height="18" viewBox="0 0 4 18"><circle cx="2" cy="2" r="2" fill="#444746" /><circle cx="2" cy="9" r="2" fill="#444746" /><circle cx="2" cy="16" r="2" fill="#444746" /></svg>
    </div>
    <div style={{ position: "absolute", left: 0, top: HB, width: HW, height: HH, overflow: "hidden" }}>{children}</div>
  </div>
);

// ---- Klik ----
const TERBIT_KLIK = t("l7", "Terbitkan") + 0.1, NAMA_KLIK = t("l5", "nama") + 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome (layar HP: alamat di bilah HP), efek masuk] ----
const URL_LP = "tokomu.myscalev.com/rina-wo", URL_F = "nikahin.id/order?k=rinawo27", URL_D = "tokomu.myscalev.com/kelola";
const LAYAR = [
  [0, "lp/landing-atas", "lp/landing"],
  [t("persiapan", "Profil") - 0.3, "lp/mk-terisi", "lp/studio", "tab"],
  [t("persiapan", "Dashboard") - 0.3, "lp/mk-kartu", "lp/studio", "pudar"],
  [t("persiapan", "lalu") - 0.2, "lp/mk-dipakai", "lp/studio", "pudar"],
  [t("halaman") - 0.2, "lp-undangan", "al-lp", "tab"],
  [t("l1") - 0.2, "lp/hp-atas", URL_LP, "pudar"],
  [t("l1", "desain") - 0.3, "lp/hp-katalog", URL_LP, "pudar"],
  [t("l1", "paket") - 0.3, "lp/hp-paket", URL_LP, "pudar"],
  [t("l2") - 0.2, "fk/form-1-isi", URL_F, "pudar"],
  [t("l2", "kirim") - 0.1, "fk/form-terkirim", URL_F, "pudar"],
  [t("l3") - 0.2, "wa-bayar", "al-wa", "pudar"],
  [t("l4") - 0.2, "lp-undangan", "al-lp", "pudar"],
  [t("l4", "pasang") - 0.2, "pm/pm-kode", "pm/pm-studio", "tab"],
  [t("l5") - 0.2, "pm/pm-inbox", "pm/pm-studio", "pudar"],
  [NAMA_KLIK + 0.3, "pm/pm-terisi", "pm/pm-studio", "pudar"],
  [t("l6") - 0.2, "pm/pm-media", "pm/pm-studio", "pudar"],
  [t("l7") - 0.2, "pm/pm-konten", "pm/pm-studio", "pudar"],
  [t("l8", "kirim") - 0.2, "ks/wa-draf", "al-wa", "tab"],
  [t("l9") - 0.2, "ks/gerbang", URL_D, "pudar"],
  [t("l9", "mengirim") - 0.2, "ks/beranda", URL_D, "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => {
  const [aset, , n] = sumber(gambar), [asetB, , nB] = sumber(bilah);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(`${aset}/layar/${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
      </div>
      <Img src={staticFile(`${asetB}/layar/bilah-${nB}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
    </>
  );
};
const IsiHp = ({ gambar }) => { const [aset, , n] = sumber(gambar); return <Img src={staticFile(`${aset}/layar/${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: HW, height: HH }} />; };
// Layar sekarang dan sebelumnya untuk satu jenis (jendela atau HP), dengan pudar di antaranya.
function lapis(f, hp) {
  const daftar = LAYAR.filter(([, g]) => hpKah(g) === hp);
  const i = daftar.findLastIndex(([s]) => fr(s) <= f), cur = daftar[Math.max(0, i)];
  const p = i >= 0 && LAMA[cur[3]] ? antara(f, fr(cur[0]), fr(cur[0]) + LAMA[cur[3]], 0, 1, halus) : 1;
  return { cur, lama: i > 0 && p < 1 ? daftar[i - 1] : null, p };
}
// Seberapa tampak lapis HP (0 = jendela, 1 = HP): pudar 8 bingkai saat jenis layar berganti.
function keHp(f) {
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f)), cur = LAYAR[i], prev = LAYAR[i - 1];
  const now = hpKah(cur[1]) ? 1 : 0;
  if (!prev || hpKah(prev[1]) === !!now) return now;
  return antara(f, fr(cur[0]), fr(cur[0]) + 8, 1 - now, now, halus);
}
function LayarJendela() {
  const f = useCurrentFrame(), { cur, lama, p } = lapis(f, false);
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} bilah={lama[2]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={cur[1]} bilah={cur[2]} /></div>
    </>
  );
}
function LayarHp() {
  const f = useCurrentFrame(), { cur, lama, p } = lapis(f, true);
  return (
    <>
      {lama ? <IsiHp gambar={lama[1]} /> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><IsiHp gambar={cur[1]} /></div>
    </>
  );
}
const urlHp = (f) => lapis(f, true).cur[2];

// ---- Sorotan: [kotak, label, dari, sampai, gaya]; SOROT_HP dalam px isi HP ----
const SOROT = [
  [kotak("lp/landing-atas", "nama"), "Bisnismu: Rina WO", t("buka", "alur") - 0.1, t("persiapan") - 0.2, { radius: 12 }],
  [kotak("lp/mk-terisi", "box"), "1. Profil merek", t("persiapan", "Profil") - 0.1, t("persiapan", "Dashboard") - 0.35, { radius: 6 }],
  [kotak("lp/mk-kartu", "dashboard"), "2. Dashboard pasangan", t("persiapan", "Dashboard") - 0.1, t("persiapan", "lalu") - 0.25, { radius: 10 }],
  [kotak("lp/mk-dipakai", "dipakai"), "3. Landing page dipasang", t("persiapan", "lalu"), t("halaman") - 0.25, { radius: 8 }],
  [kotak("lp-undangan", "lp"), "Landing page: halamannya sendiri", t("halaman") - 0.05, t("l1") - 0.25, { radius: 6 }],
  [kotak("wa-bayar", "gelembung"), "Tagihan dan konfirmasi lewat WhatsApp", t("l3", "pembayaran") - 0.1, t("l3", "Cara") - 0.15, { radius: 10 }],
  [kotak("wa-bayar", "gelembung"), "Cara menagih kamu atur sendiri", t("l3", "Cara") - 0.05, t("l4") - 0.25, { radius: 10 }],
  [kotak("lp-undangan", "undangan"), "Halaman undangan baru", t("l4", "buat") - 0.1, t("l4", "pasang") - 0.3, { radius: 6 }],
  [kotak("pm/pm-kode", "pv"), "Template terpasang", t("l4", "pasang") + 0.1, t("l5") - 0.25, { radius: 10, pad: 4 }],
  [kotak("pm/pm-inbox", "nama"), "Klik nama klien", t("l5", "klik") - 0.1, NAMA_KLIK + 0.25, { radius: 6 }],
  [kotak("pm/pm-terisi", "pv"), "Semua kolom terisi sendiri", NAMA_KLIK + 0.45, t("l6") - 0.25, { radius: 10, pad: 4 }],
  [kotak("pm/pm-media", "unggah"), "Ganti foto contoh", t("l6", "ganti") - 0.1, t("l7") - 0.25, { radius: 8 }],
  [kotak("pm/pm-konten", "terbitkan"), "Simpan & Terbitkan", t("l7", "klik") - 0.1, TERBIT_KLIK + 0.25, { radius: 6 }],
  [kotak("ks/wa-draf", "input"), "Pesan untuk pengantin", t("l8", "pesan") - 0.1, t("l9") - 0.25, { radius: 8 }],
];
const SOROT_HP = [
  [kotak("lp/hp-atas", "nama"), "Landing page-mu", t("l1", "Landing") - 0.1, t("l1", "desain") - 0.35, { radius: 10 }],
  [kotak("lp/hp-katalog", "grid"), "Desain", t("l1", "desain") + 0.1, t("l1", "paket") - 0.35, { radius: 12 }],
  [kotak("lp/hp-paket", "paket1"), "Paket dan harga", t("l1", "paket") + 0.1, t("l2") - 0.25, { radius: 14 }],
  [kotak("fk/form-1-isi", "fitur"), "Form langkah demi langkah", t("l2", "form") - 0.1, t("l2", "kirim") - 0.15, { radius: 10 }],
  [kotak("fk/form-terkirim", "judul"), "Data terkirim", t("l2", "kirim") + 0.1, t("l3") - 0.25, { radius: 8 }],
  [kotak("ks/gerbang", "pin"), "Masuk dengan PIN", t("l9", "PIN") - 0.2, t("l9", "mengirim") - 0.25, { radius: 12 }],
];
// Penunjuk (jendela): [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [NAMA_KLIK, ...tengah(kotak("pm/pm-inbox", "nama")), true],
  [TERBIT_KLIK, ...tengah(kotak("pm/pm-konten", "terbitkan")), true],
  [t("l8", "kirim"), ...tengah(kotak("ks/wa-draf", "kirim"))],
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
// Pil keterangan (ikon Lucide) di bawah jendela; `x` = ditambatkan di kiri pada x itu (di samping halaman HP).
const Pil = ({ Ikon, teks, dari, sampai, y, x }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <div style={{ position: "absolute", left: x ?? pusat.x, top: y, display: "flex", alignItems: "center", gap: 14, padding: "18px 26px 18px 20px", borderRadius: 999, background: WARNA.kertas,
      border: `1.5px solid ${WARNA.garis}`, color: WARNA.coklat, font: `800 28px ${HURUF}`, opacity: o, transform: `translateX(${x == null ? "-50%" : "0"}) translateY(${(1 - o) * 18}px) scale(${0.94 + 0.06 * o})`,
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
const Butir = ({ dari, teks, Ikon }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
const KepalaKartu = ({ teks }) => <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>{teks}</div>;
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
const PIL_Y = L.panggung.y1 - 110, PIL_X_HP = HX + HW * HS + 40;
const PIL = [
  [TriangleAlert, "Masing-masing di halaman baru yang kosong", t("halaman", "jadi") - 0.1, t("l1") - 0.25],
  [ListChecks, "Checklist serah: cek sebelum menyerahkan", t("checklist") - 0.05, t("tutup") - 0.25],
];
const PIL_HP = [[Smartphone, "Klien cukup pakai HP", t("l1", "klien") - 0.1, t("l1", "desain") - 0.3, 470]];
// Kartu: hari-H, setelah acara, dan empat peran.
const KARTU = [[t("l8") - 0.1, t("l8", "kirim") - 0.3], [t("l10") - 0.1, t("l11") - 0.3], [t("l11") - 0.1, t("peran") - 0.3], [t("peran") - 0.1, t("checklist") - 0.3]];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    {PIL_HP.map(([Ikon, teks, dari, sampai, y], i) => <Pil key={"h" + i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={y} x={PIL_X_HP} />)}
    <Kartu dari={KARTU[0][0]} sampai={KARTU[0][1]}>
      <KepalaKartu teks="Untuk pengantin" />
      <Butir dari={t("l8", "PIN")} Ikon={Share2} teks="Menu Bagikan, lalu Kelola PIN dashboard" />
      <Butir dari={t("l8", "menu")} Ikon={KeyRound} teks="Buat PIN dashboard pengantin" />
    </Kartu>
    <Kartu dari={KARTU[1][0]} sampai={KARTU[1][1]}>
      <KepalaKartu teks="Hari pernikahan: check-in" />
      <Butir dari={t("l10", "penerima")} Ikon={Users} teks="Penerima tamu membuka halaman check-in" />
      <Butir dari={t("l10", "memindai")} Ikon={QrCode} teks="Memindai QR tamu, kedatangan tercatat" />
    </Kartu>
    <Kartu dari={KARTU[2][0]} sampai={KARTU[2][1]}>
      <KepalaKartu teks="Setelah acara: Buka untuk semua" />
      <Butir dari={t("l11", "pengantin")} Ikon={Settings} teks="Pengantin: Dashboard, lalu Pengaturan" />
      <Butir dari={t("l11", "supaya")} Ikon={Eye} teks="Undangan terbuka tanpa tautan tamu" />
    </Kartu>
    <Kartu dari={KARTU[3][0]} sampai={KARTU[3][1]}>
      <KepalaKartu teks="Empat peran" />
      <Butir dari={t("peran", "klien")} Ikon={Smartphone} teks="Klien: langkah 1 dan 2" />
      <Butir dari={t("peran", "kamu")} Ikon={User} teks="Kamu: langkah 3 sampai 8" />
      <Butir dari={t("peran", "pengantin")} Ikon={Heart} teks="Pengantin: langkah 9 dan 11" />
      <Butir dari={t("peran", "penerima")} Ikon={CalendarCheck} teks="Penerima tamu: langkah 10" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Landing", "Form", "Bayar", "Halaman", "Pesanan", "Rapikan", "Terbit", "PIN", "Kirim", "Hari-H", "Buka"];
export const JUDUL = [
  [0, 0, "Alur kerja dengan klien"],
  [t("persiapan"), 0, "Persiapan sekali saja"],
  [t("halaman"), 0, "Halaman baru yang kosong"],
  [t("l1"), 1, "1. Klien buka Landing page"],
  [t("l2"), 2, "2. Klien isi form"],
  [t("l3"), 3, "3. Sepakati pembayaran"],
  [t("l4"), 4, "4. Buat halaman undangan"],
  [t("l5"), 5, "5. Pesanan masuk: klik nama"],
  [t("l6"), 6, "6. Rapikan isi, ganti foto"],
  [t("l7"), 7, "7. Simpan & Terbitkan"],
  [t("l8"), 8, "8. PIN dan pesan pengantin"],
  [t("l9"), 9, "9. Kirim undangan ke tamu"],
  [t("l10"), 10, "10. Hari-H: check-in"],
  [t("l11"), 11, "11. Buka untuk semua"],
  [t("peran"), 12, "Empat peran"],
  [t("checklist"), 12, "Checklist serah"],
  [t("lanjut"), 12, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...[...PIL, ...PIL_HP].map(([, , s]) => [s, "muncul"]),
  ...KARTU.map(([s]) => [s, "muncul"]),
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

export const NkAlurKerjaKlien = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas), h = keHp(f);
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(`${ASET}/narasi.mp3`)} />
        <Bunyi />
        <div style={{ position: "absolute", inset: 0, opacity: awal, transform: `translateY(${(1 - awal) * 40}px)` }}>
          {h < 1 ? (
            <Kamera.Provider value={{ s: S, lihat: [0, 0, JW, JH], ukuran: [JW, JH] }}>
              <Bingkai o={1 - h}>
                <LayarJendela />
                {SOROT.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
                {KLIK.map(([s, x, y], i) => <Ketuk key={i} x={x} y={y} pada={fr(s)} />)}
                <Kursor />
              </Bingkai>
            </Kamera.Provider>
          ) : null}
          {h > 0 ? (
            <Kamera.Provider value={{ s: HS, lihat: [0, 0, HW, HH], ukuran: [HW, HH] }}>
              <Ponsel o={h} url={urlHp(f)}>
                <LayarHp />
                {SOROT_HP.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
              </Ponsel>
            </Kamera.Provider>
          ) : null}
        </div>
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
