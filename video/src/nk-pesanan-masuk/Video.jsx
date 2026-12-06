// Video panduan "NikahKit: Proses Pesanan masuk", lanskap 1920x1080 (NkPesananMasuk; dirender 4K dengan --scale=2), gaya
// kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit (Pesanan masuk, Konten, Media, Tempel data
// pesanan) dan undangan di pratinjau = tangkapan layar asli (../nk-landing-page/rekam-layar.mjs, akun member biasa); pesan
// WhatsApp = pesan asli yang dikirim form di video Form data klien (pesan-form.txt) dalam WhatsApp Web replika. Layar
// "fk/..." = form di HP dari video Form data klien, "al/..." = daftar Landing Pages dari video Alur kerja dengan klien.
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Ponsel/Kursor/Pil/Selesai/Bunyi disalin dari nk-landing-page/Video.jsx; pindahkan ke ui/ saat seri
// NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layarFk from "../nk-form-data-klien/layar.json";
import layarAl from "../nk-alur-kerja-klien/layar.json";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-pesanan-masuk";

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
// Layar "fk/<nama>" dan "al/<nama>" = layar video Form data klien dan Alur kerja (gambar dan kotaknya di sana).
const LUAR = { fk: ["nk-form-data-klien", layarFk], al: ["nk-alur-kerja-klien", layarAl] };
const sumber = (nama) => { const m = /^(fk|al)\/(.+)$/.exec(nama); return m ? [...LUAR[m[1]], m[2]] : [ASET, layar, nama]; };
// Kotak elemen dari layar.json: px CSS jendela Chrome (y 0 = atas bilah tab), atau px CSS isi HP untuk layar HP.
function kotak(nama, kunci) {
  const [, l, n] = sumber(nama), b = l.layar[n] && l.layar[n].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
}
const hpKah = (nama) => { const [, l, n] = sumber(nama); return !!l.layar[n].hp; };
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
const NK_KLIK = t("tab", "NikahKit"), INBOX_KLIK = t("ikon", "Klik") + 0.1, NAMA_KLIK = t("nama", "Rani") + 0.1, MEDIA_KLIK = t("foto", "Media") + 0.05;
const TERBIT_KLIK = t("terbit", "Terbitkan") + 0.1, SALIN_KLIK = t("salinwa", "Salin") + 0.15, TEMPEL_KLIK = t("tempel", "Tempel") + 0.1;
const KOTAK_KLIK = t("tempel", "pesannya"), ISI_KLIK = t("isiundangan", "Isi") + 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome (layar HP: alamat di bilah HP), efek masuk] ----
const URL_F = "nikahin.id/order?k=rinawo27";
const LAYAR = [
  [0, "pm-inbox", "pm-studio"],
  [t("asal") - 0.2, "fk/form-terkirim", URL_F, "pudar"],
  [t("asal", "masuk") - 0.2, "pm-inbox", "pm-studio", "pudar"],
  [t("syarat") - 0.2, "al/lp-undangan", "al/al-lp", "tab"],
  [t("syarat", "pasang") - 0.2, "pm-kode", "pm-studio", "tab"],
  [NK_KLIK + 0.2, "pm-buka", "pm-studio", "pudar"],
  [INBOX_KLIK + 0.2, "pm-inbox", "pm-studio", "pudar"],
  [NAMA_KLIK + 0.2, "pm-memuat", "pm-studio", "pudar"],
  [t("terisi") - 0.2, "pm-terisi", "pm-studio", "pudar"],
  [t("foto") - 0.2, "pm-konten", "pm-studio", "pudar"],
  [MEDIA_KLIK + 0.2, "pm-media", "pm-studio", "pudar"],
  [t("terbit") - 0.3, "pm-konten", "pm-studio", "pudar"],
  [t("wa") - 0.2, "wa-pesan", "pm-wa", "tab"],
  [t("salinwa") - 0.1, "wa-salin", "pm-wa", "pudar"],
  [t("tempel") - 0.2, "pm-inbox", "pm-studio-2", "tab"],
  [TEMPEL_KLIK + 0.2, "pm-tempel", "pm-studio-2", "pudar"],
  [KOTAK_KLIK + 0.25, "pm-tempel-isi", "pm-studio-2", "pudar"],
  [ISI_KLIK + 0.25, "pm-tempel-hasil", "pm-studio-2", "pudar"],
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
  [kotak("pm-inbox", "rani"), "Pesanan dari klien", t("buka", "pesanan") - 0.1, t("asal") - 0.25, { radius: 8 }],
  [kotak("pm-inbox", "rani"), "Masuk ke Pesanan masuk", t("asal", "masuk") + 0.1, t("syarat") - 0.25, { radius: 8 }],
  [kotak("al/lp-undangan", "undangan"), "Halaman undangan baru untuk klien", t("syarat", "buat") - 0.1, t("syarat", "pasang") - 0.3, { radius: 6 }],
  [kotak("pm-kode", "pv"), "Template sudah terpasang", t("syarat", "pasang") + 0.1, t("kenapa", "jadi") - 0.1, { radius: 10, pad: 4 }],
  [kotak("pm-kode", "judul"), "Halaman klien yang benar", t("kenapa", "jadi"), t("tab", "klik") - 0.15, { radius: 6 }],
  [kotak("pm-kode", "tabNk"), "NikahKit", t("tab", "klik"), NK_KLIK + 0.2, { radius: 6 }],
  [kotak("pm-buka", "inbox"), "Ikon kotak masuk", t("angka", "ikon") - 0.1, t("angka", "Angka") - 0.1, { radius: 8, pad: 6 }],
  [kotak("pm-buka", "hitung"), "Belum diisi: 1", t("angka", "Angka"), t("ikon") - 0.15, { radius: 10, pad: 6 }],
  [kotak("pm-buka", "inbox"), "Klik ikonnya", t("ikon"), INBOX_KLIK + 0.2, { radius: 8, pad: 6 }],
  [kotak("pm-inbox", "rani"), "Terbaru paling atas", t("ikon", "pesanan") - 0.1, t("label") - 0.15, { radius: 8 }],
  [kotak("pm-inbox", "baru"), "Baru: belum dipakai", t("label") - 0.05, t("label", "Sudah") - 0.1, { radius: 10, pad: 6 }],
  [kotak("pm-inbox", "diisi"), "Sudah diisi", t("label", "Sudah"), t("nama") - 0.15, { radius: 10, pad: 6 }],
  [kotak("pm-inbox", "nama"), "Rani & Dimas", t("nama") - 0.05, NAMA_KLIK + 0.2, { radius: 6 }],
  [kotak("pm-memuat", "memuat"), "Memuat…", NAMA_KLIK + 0.3, t("terisi") - 0.25, { radius: 10, pad: 6 }],
  [kotak("pm-terisi", "konten"), "Konten", t("terisi", "Konten") - 0.1, t("terisi", "muncul") - 0.1, { radius: 6, pad: 4 }],
  [kotak("pm-terisi", "toast"), "Undangan terisi", t("terisi", "muncul"), t("isi") - 0.15, { radius: 8 }],
  [kotak("pm-terisi", "pv"), "Nama dan acara sudah terisi", t("isi") - 0.05, t("urungkan") - 0.15, { radius: 10, pad: 4 }],
  [kotak("pm-terisi", "urungkan"), "Urungkan", t("urungkan", "Klik") - 0.1, t("foto") - 0.25, { radius: 6 }],
  [kotak("pm-konten", "media"), "Media", t("foto", "Unduh") - 0.1, MEDIA_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("pm-media", "unggah"), "Unggah foto klien", MEDIA_KLIK + 0.3, t("terbit") - 0.35, { radius: 8 }],
  [kotak("pm-konten", "terbitkan"), "Simpan & Terbitkan", t("terbit", "klik") - 0.1, TERBIT_KLIK + 0.25, { radius: 6 }],
  [kotak("wa-pesan", "gelembung"), "Pesan data dari klien", t("wa") + 0.1, t("salinwa") - 0.2, { radius: 10, pad: 4 }],
  [kotak("wa-salin", "salin"), "Salin", t("salinwa") + 0.1, SALIN_KLIK + 0.2, { radius: 6 }],
  [kotak("wa-salin", "gelembung"), "Seluruh pesan, sampai baris #data-undangan", SALIN_KLIK + 0.35, t("tempel") - 0.3, { radius: 10, pad: 4 }],
  [kotak("pm-inbox", "tempel"), "Tempel data pesanan", t("tempel", "klik") - 0.1, TEMPEL_KLIK + 0.2, { radius: 6 }],
  [kotak("pm-tempel", "kotak"), "Kotak teks", TEMPEL_KLIK + 0.35, KOTAK_KLIK + 0.2, { radius: 6 }],
  [kotak("pm-tempel-isi", "kotak"), "Ctrl+V atau Cmd+V", KOTAK_KLIK + 0.3, t("isiundangan") - 0.1, { radius: 6 }],
  [kotak("pm-tempel-isi", "isi"), "Isi undangan", t("isiundangan"), ISI_KLIK + 0.2, { radius: 6 }],
  [kotak("pm-tempel-hasil", "konten"), "Konten", t("isiundangan", "panel") - 0.1, t("isiundangan", "lengkap") - 0.1, { radius: 6, pad: 4 }],
  [kotak("pm-tempel-hasil", "urungkan"), "Urungkan", t("isiundangan", "lengkap"), t("lanjut") - 0.2, { radius: 6 }],
];
const SOROT_HP = [
  [kotak("fk/form-terkirim", "judul"), "Data terkirim", t("asal") + 0.1, t("asal", "masuk") - 0.3, { radius: 8 }],
];
// Penunjuk (jendela): [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("tab", "klik") + 0.2, ...tengah(kotak("pm-kode", "tabNk"))],
  [NK_KLIK, ...tengah(kotak("pm-kode", "tabNk")), true],
  [t("angka", "ikon"), ...tengah(kotak("pm-buka", "inbox"))],
  [INBOX_KLIK, ...tengah(kotak("pm-buka", "inbox")), true],
  [NAMA_KLIK, ...tengah(kotak("pm-inbox", "nama")), true],
  [t("urungkan", "Klik") + 0.2, ...tengah(kotak("pm-terisi", "urungkan"))],
  [MEDIA_KLIK, ...tengah(kotak("pm-konten", "media")), true],
  [TERBIT_KLIK, ...tengah(kotak("pm-konten", "terbitkan")), true],
  [SALIN_KLIK, ...tengah(kotak("wa-salin", "salin")), true],
  [TEMPEL_KLIK, ...tengah(kotak("pm-inbox", "tempel")), true],
  [KOTAK_KLIK, ...tengah(kotak("pm-tempel", "kotak")), true],
  [ISI_KLIK, ...tengah(kotak("pm-tempel-isi", "isi")), true],
  [t("isiundangan", "lengkap") + 0.3, ...tengah(kotak("pm-tempel-hasil", "urungkan"))],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "tanpa") + 0.9);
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
  [TriangleAlert, "Mengisi mengganti teks undangan yang terbuka", t("kenapa") - 0.05, t("kenapa", "jadi") - 0.15],
  [ArrowRight, "Berikutnya: PIN dashboard dan pesan untuk pengantin", t("lanjut") - 0.05, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Siapkan", "Pesanan masuk", "Klik nama", "Rapikan", "Terbitkan", "Dari WhatsApp"];
export const JUDUL = [
  [0, 0, "Proses Pesanan masuk"],
  [t("asal"), 0, "Kiriman form klien"],
  [t("syarat"), 1, "Halaman undangan klien"],
  [t("kenapa"), 1, "Buka halaman yang benar"],
  [t("tab"), 2, "Tab NikahKit"],
  [t("angka"), 2, "Ikon kotak masuk"],
  [t("ikon"), 2, "Pesanan masuk"],
  [t("label"), 2, "Baru dan Sudah diisi"],
  [t("nama"), 3, "Klik nama pasangan"],
  [t("terisi"), 3, "Undangan terisi"],
  [t("urungkan"), 3, "Bisa diurungkan"],
  [t("foto"), 4, "Ganti foto"],
  [t("terbit"), 5, "Simpan & Terbitkan"],
  [t("wa"), 6, "Pesanan dari WhatsApp"],
  [t("tempel"), 6, "Tempel data pesanan"],
  [t("isiundangan"), 6, "Isi undangan"],
  [t("lanjut"), 7, "Berikutnya"],
  [t("tutup"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , s]) => [s, "muncul"]),
  [t("terisi", "muncul") - 0.05, "notifikasi"],
  [ISI_KLIK + 0.3, "notifikasi"],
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

export const NkPesananMasuk = () => {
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
