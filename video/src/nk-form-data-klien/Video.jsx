// Video panduan "NikahKit: Bagikan form data klien", lanskap 1920x1080 (NkFormDataKlien; dirender 4K dengan --scale=2), gaya
// kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Langkah di HP klien: halaman HP selebar 390 di tengah, sudut
// membulat dan bayangan, tanpa bingkai HP (seperti kreator-serahkan). Panel NikahKit (Pesanan masuk, Link form klien) dan form
// Data undangan = tangkapan layar asli (../nk-landing-page/rekam-layar.mjs, akun member biasa); WhatsApp Web = replika dengan
// data contoh. Layar "lp/..." = Landing page di HP dari video Pasang Landing page (../nk-landing-page).
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Ponsel/Kursor/Pil/Selesai/Bunyi disalin dari nk-landing-page/Video.jsx; pindahkan ke ui/ saat seri
// NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, Smartphone, TriangleAlert } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layarLp from "../nk-landing-page/layar.json";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-form-data-klien";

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
// Layar "lp/<nama>" = layar video Pasang Landing page (gambar dan kotaknya di sana).
const sumber = (nama) => (nama.startsWith("lp/") ? ["nk-landing-page", layarLp, nama.slice(3)] : [ASET, layar, nama]);
// Kotak elemen dari layar.json: px CSS jendela Chrome (y 0 = atas bilah tab), atau px CSS isi HP untuk layar HP.
function kotak(nama, kunci) {
  const [, l, n] = sumber(nama), b = l.layar[n] && l.layar[n].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const hpKah = (nama) => { const [, l, n] = sumber(nama); return !!l.layar[n].hp; };
const gabung = (...bs) => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome (atau halaman HP) di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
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
const NK_KLIK = t("panel", "NikahKit"), INBOX_KLIK = t("ikon", "Klik") + 0.1, LINK_KLIK = t("kotak", "Link") + 0.1, SALIN_KLIK = t("salin", "Salin") + 0.1;
const KIRIM_KLIK = t("kirim", "kirim.") + 0.05, QR_TAP = t("pesanan", "QR"), LANJUT_TAP = t("isi", "lanjut"), KIRIMDATA_TAP = t("akhir", "kirim") + 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome (layar HP: alamat di bilah HP), efek masuk] ----
const URL_F = "nikahin.id/order?k=rinawo27", URL_LP = "tokomu.myscalev.com/rina-wo";
const LAYAR = [
  [0, "form-1-isi", URL_F],
  [t("kenapa") - 0.2, "wa-chat", "fk-wa", "pudar"],
  [t("dua", "Landing") - 0.3, "lp/hp-form", URL_LP, "pudar"],
  [t("dua", "link") - 0.3, "form-1", URL_F, "pudar"],
  [t("link", "Begini") - 0.2, "fk-kode", "fk-studio", "pudar"],
  [NK_KLIK + 0.2, "fk-panel", "fk-studio", "pudar"],
  [INBOX_KLIK + 0.2, "fk-inbox", "fk-studio", "pudar"],
  [LINK_KLIK + 0.2, "fk-link", "fk-studio", "pudar"],
  [SALIN_KLIK + 0.2, "fk-tersalin", "fk-studio", "pudar"],
  [t("kirim") - 0.25, "wa-chat", "fk-wa", "tab"],
  [t("kirim", "chat") - 0.1, "wa-draf", "fk-wa", "pudar"],
  [KIRIM_KLIK + 0.2, "wa-terkirim", "fk-wa", "pudar"],
  [t("klien") - 0.2, "form-1", URL_F, "pudar"],
  [QR_TAP + 0.2, "form-1-isi", URL_F, "pudar"],
  [t("wajib") - 0.3, "form-2-wajib", URL_F, "pudar"],
  [t("isi") - 0.2, "form-2-isi", URL_F, "pudar"],
  [t("akhir") - 0.3, "form-10", URL_F, "pudar"],
  [KIRIMDATA_TAP + 0.25, "form-terkirim", URL_F, "pudar"],
  [t("terkirim", "Di") - 0.2, "fk-baru", "fk-studio-2", "tab"],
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
  [kotak("wa-chat", "gelembung"), "Data masih tercecer di chat", t("kenapa", "tidak") - 0.1, t("dua") - 0.25, { radius: 10 }],
  [kotak("fk-kode", "judul"), "Halaman mana saja", t("panel", "editor") - 0.1, t("panel", "klik") - 0.15, { radius: 6 }],
  [kotak("fk-kode", "tabNk"), "NikahKit", t("panel", "klik"), NK_KLIK + 0.2, { radius: 6 }],
  [kotak("fk-panel", "inbox"), "Ikon kotak masuk", t("ikon", "ikon") - 0.1, INBOX_KLIK + 0.2, { radius: 8, pad: 6 }],
  [kotak("fk-inbox", "judul"), "Pesanan masuk", INBOX_KLIK + 0.4, t("kotak") - 0.15, { radius: 6 }],
  [kotak("fk-inbox", "link"), "Link form klien", t("kotak") - 0.05, LINK_KLIK + 0.2, { radius: 6 }],
  [kotak("fk-link", "url"), "Berisi kode akunmu sendiri", t("kotak", "Alamat") - 0.1, t("salin") - 0.15, { radius: 6 }],
  [kotak("fk-link", "salin"), "Salin link form", t("salin") - 0.05, SALIN_KLIK + 0.2, { radius: 6 }],
  [kotak("fk-tersalin", "tersalin"), "Tersalin.", t("salin", "Tersalin") - 0.2, t("kirim") - 0.3, { radius: 6, pad: 6 }],
  [kotak("wa-chat", "input"), "Tempel di chat klien", t("kirim") - 0.05, t("kirim", "chat") - 0.15, { radius: 8 }],
  [kotak("wa-draf", "kirim"), "Kirim", t("kirim", "lalu") - 0.1, KIRIM_KLIK + 0.2, { radius: 22 }],
  [kotak("wa-terkirim", "gelembung"), "Link form untuk klien", KIRIM_KLIK + 0.4, t("klien") - 0.25, { radius: 10 }],
  [kotak("fk-baru", "baru"), "Label Baru", t("terkirim", "berlabel") - 0.1, t("terkirim", "masuk") - 0.1, { radius: 10, pad: 6 }],
  [kotak("fk-baru", "rani"), "Pesanan baru: Rani & Dimas", t("terkirim", "masuk"), t("tutup") - 0.2, { radius: 8 }],
];
const SOROT_HP = [
  [kotak("form-1-isi", "kartu"), "Klien menulis sendiri", t("buka", "tempat") - 0.1, t("kenapa") - 0.25, { radius: 14, pad: 4 }],
  [gabung(kotak("lp/hp-form", "pilihan"), kotak("lp/hp-form", "langkah")), "Form di Landing page", t("dua", "Landing") - 0.1, t("dua", "atau") - 0.1, { radius: 10 }],
  [kotak("form-1", "langkah"), "Lewat link form", t("dua", "link") - 0.1, t("link", "Begini") - 0.25, { radius: 8 }],
  [kotak("form-1", "langkah"), "Langkah 1 dari 11", t("klien", "form") - 0.1, t("pesanan", "Klien") - 0.15, { radius: 8 }],
  [kotak("form-1", "fitur"), "Fitur undangan", t("pesanan", "Klien") - 0.05, QR_TAP - 0.05, { radius: 10 }],
  [kotak("form-1-isi", "qr"), "QR check-in tamu", QR_TAP, t("pesanan", "lalu") - 0.1, { radius: 10 }],
  [kotak("form-1-isi", "desain"), "Desain pilihannya", t("pesanan", "lalu"), t("wajib") - 0.35, { radius: 8 }],
  [kotak("form-2-wajib", "nama"), "Nama *", t("wajib", "kolom") - 0.1, t("wajib", "Kalau") - 0.1, { radius: 8 }],
  [kotak("form-2-wajib", "galat"), "Nama wajib diisi.", t("wajib", "Kalau"), t("isi") - 0.3, { radius: 6, pad: 6 }],
  [gabung(kotak("form-2-isi", "nama"), kotak("form-2-isi", "wa")), "Nama dan WhatsApp", t("isi") - 0.05, LANJUT_TAP - 0.1, { radius: 10 }],
  [kotak("form-2-isi", "lanjut"), "lanjut", LANJUT_TAP, t("simpan") - 0.2, { radius: 20 }],
  [kotak("form-10", "langkah"), "Langkah 11 dari 11 · Catatan", t("akhir") - 0.05, KIRIMDATA_TAP - 0.15, { radius: 8 }],
  [kotak("form-10", "kirim"), "kirim data", KIRIMDATA_TAP - 0.1, KIRIMDATA_TAP + 0.25, { radius: 20 }],
  [kotak("form-terkirim", "judul"), "Data terkirim", t("terkirim") - 0.05, t("terkirim", "Di") - 0.35, { radius: 8 }],
];
// Penunjuk (jendela): [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("panel", "klik") + 0.2, ...tengah(kotak("fk-kode", "tabNk"))],
  [NK_KLIK, ...tengah(kotak("fk-kode", "tabNk")), true],
  [INBOX_KLIK, ...tengah(kotak("fk-panel", "inbox")), true],
  [LINK_KLIK, ...tengah(kotak("fk-inbox", "link")), true],
  [SALIN_KLIK, ...tengah(kotak("fk-link", "salin")), true],
  [t("kirim", "chat"), ...tengah(kotak("wa-chat", "input"))],
  [KIRIM_KLIK, ...tengah(kotak("wa-draf", "kirim")), true],
  [t("terkirim", "pesanan") + 0.3, ...tengah(kotak("fk-baru", "rani"))],
];
const KLIK = KURSOR.filter((k) => k[3]);
const KETUK_HP = [[QR_TAP, ...tengah(kotak("form-1-isi", "qr"))], [LANJUT_TAP, ...tengah(kotak("form-2-isi", "lanjut"))], [KIRIMDATA_TAP, ...tengah(kotak("form-10", "kirim"))]];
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
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "dengan") + 0.9);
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
  [TriangleAlert, "Bagikan hanya ke klien", t("aman") - 0.05, t("klien") - 0.25],
  [ArrowRight, "Berikutnya: video Proses Pesanan masuk", t("lanjut") - 0.05, t("tutup") - 0.25],
];
const PIL_HP = [[Smartphone, "Isian tersimpan di HP klien", t("simpan") - 0.05, t("akhir") - 0.3, 470]];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    {PIL_HP.map(([Ikon, teks, dari, sampai, y], i) => <Pil key={"h" + i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={y} x={PIL_X_HP} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Buka", "Salin", "Kirim", "Klien isi", "Terkirim"];
export const JUDUL = [
  [0, 0, "Bagikan form data klien"],
  [t("kenapa"), 0, "Kenapa pakai form?"],
  [t("dua"), 0, "Dua cara membuka form"],
  [t("link"), 0, "Kirim link form"],
  [t("panel"), 1, "Buka panel NikahKit"],
  [t("ikon"), 1, "Pesanan masuk"],
  [t("kotak"), 2, "Link form klien"],
  [t("salin"), 2, "Salin link form"],
  [t("kirim"), 3, "Kirim lewat WhatsApp"],
  [t("aman"), 3, "Bagikan hanya ke klien"],
  [t("klien"), 4, "Klien membuka form"],
  [t("pesanan"), 4, "Langkah 1: Pesanan"],
  [t("wajib"), 4, "Langkah 2: Pemesan"],
  [t("isi"), 4, "Lanjut sampai selesai"],
  [t("simpan"), 4, "Isian tersimpan di HP"],
  [t("akhir"), 5, "Kirim data"],
  [t("terkirim"), 5, "Data terkirim"],
  [t("lanjut"), 6, "Masuk ke Pesanan masuk"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...[...KLIK, ...KETUK_HP].map(([s]) => [s - 0.02, "ketuk"]),
  ...[...PIL, ...PIL_HP].map(([, , s]) => [s, "muncul"]),
  [KIRIM_KLIK + 0.3, "notifikasi"],
  [t("terkirim", "Di"), "notifikasi"],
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

export const NkFormDataKlien = () => {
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
                {KETUK_HP.map(([s, x, y], i) => <Ketuk key={i} x={x} y={y} pada={fr(s)} />)}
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
