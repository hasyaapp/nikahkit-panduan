// Video panduan "NikahKit: Pasang Landing page jualan", lanskap 1920x1080 (NkLandingPage; dirender 4K dengan --scale=2), gaya
// kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Langkah di HP klien: halaman HP selebar 390 di tengah, sudut
// membulat dan bayangan, tanpa bingkai HP (seperti kreator-serahkan). Panel NikahKit, Landing page terpasang, dan form di
// dalamnya = tangkapan layar asli (rekam-layar.mjs, akun member biasa); daftar Landing Pages Scalev = replika dengan data
// contoh (studio.mjs). Layar "fk/..." = Pesanan masuk dari video Form data klien (../nk-form-data-klien).
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Ponsel/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-landing dan kreator-serahkan;
// pindahkan ke ui/ saat seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, BadgeCheck, CircleCheck, Eye, Smartphone, TriangleAlert } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layarFk from "../nk-form-data-klien/layar.json";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-landing-page";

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
// Layar "fk/<nama>" = layar video Form data klien (gambar dan kotaknya di sana).
const sumber = (nama) => (nama.startsWith("fk/") ? ["nk-form-data-klien", layarFk, nama.slice(3)] : [ASET, layar, nama]);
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
const NK_KLIK = t("template", "NikahKit"), TPL_KLIK = t("template", "Template") + 0.1, MK_KLIK = t("marketing", "Marketing");
const KLASIK_KLIK = t("klik", "Klasik"), PASANG_KLIK = t("pasang", "Pasang") + 0.1, TERBIT_KLIK = t("terbit", "Terbitkan") + 0.1;
const PILIH_TAP = t("katalog", "pada"), PAKET_TAP = t("paket", "ini");

// ---- Urutan layar: [detik, gambar, bilah Chrome (layar HP: alamat di bilah HP), efek masuk] ----
const URL_LP = "tokomu.myscalev.com/rina-wo";
const LAYAR = [
  [0, "landing-atas", "landing"],
  [t("apa", "desain") - 0.3, "landing-katalog", "landing", "pudar"],
  [t("apa", "paket") - 0.3, "landing-paket", "landing", "pudar"],
  [t("apa", "mengisi") - 0.3, "landing-form", "landing", "pudar"],
  [t("masuk") - 0.2, "fk/fk-baru", "fk/fk-studio-2", "tab"],
  [t("profil") - 0.3, "mk-terisi", "studio", "tab"],
  [t("halaman") - 0.3, "lp", "lp", "tab"],
  [t("template") - 0.3, "studio-kode", "studio", "tab"],
  [NK_KLIK + 0.2, "studio-template", "studio", "pudar"],
  [MK_KLIK + 0.2, "mk-terisi", "studio", "pudar"],
  [t("kartu") - 0.3, "mk-kartu", "studio", "pudar"],
  [KLASIK_KLIK + 0.2, "mk-dialog", "studio", "pudar"],
  [PASANG_KLIK + 0.25, "mk-dipasang", "studio", "pudar"],
  [t("terbit") - 0.3, "mk-dipakai", "studio", "pudar"],
  [t("coba") - 0.2, "hp-atas", URL_LP, "pudar"],
  [t("katalog") - 0.3, "hp-katalog", URL_LP, "pudar"],
  [t("paket") - 0.3, "hp-paket", URL_LP, "pudar"],
  [t("form") - 0.3, "hp-form", URL_LP, "pudar"],
  [t("lanjut") - 0.2, "fk/fk-baru", "fk/fk-studio-2", "pudar"],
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
  [kotak("landing-atas", "nama"), "Atas nama bisnismu", t("buka", "atas") - 0.1, t("apa") - 0.2, { radius: 12 }],
  [gabung(kotak("landing-katalog", "item1"), kotak("landing-katalog", "item2")), "Desain undangan", t("apa", "desain") + 0.1, t("apa", "paket") - 0.35, { radius: 10 }],
  [gabung(kotak("landing-paket", "paket1"), kotak("landing-paket", "paket2")), "Paket dan harga darimu", t("apa", "paket") + 0.1, t("apa", "mengisi") - 0.35, { radius: 14 }],
  [kotak("landing-form", "kartu"), "Form pesanan", t("apa", "mengisi") + 0.1, t("masuk") - 0.25, { radius: 14, pad: 4 }],
  [kotak("fk/fk-baru", "rani"), "Masuk ke Pesanan masuk", t("masuk", "Pesanan") - 0.1, t("siapkan") - 0.2, { radius: 8 }],
  [kotak("mk-terisi", "box"), "Profil merek: Terisi", t("profil", "Profil") - 0.1, t("halaman") - 0.35, { radius: 6 }],
  [kotak("lp", "buat"), "+ Create Landing Page", t("halaman", "satu") - 0.1, t("halaman", "misalnya") - 0.15, { radius: 8 }],
  [kotak("lp", "rina"), "Halaman baru: Landing Rina WO", t("halaman", "misalnya"), t("bukan") - 0.2, { radius: 6 }],
  [kotak("lp", "undangan"), "Bukan halaman undangan klien", t("bukan") - 0.05, t("template") - 0.35, { radius: 6 }],
  [kotak("studio-kode", "judul"), "Editor halaman Landing", t("template", "editor") - 0.1, t("template", "klik") - 0.1, { radius: 6 }],
  [kotak("studio-kode", "tabNk"), "NikahKit", t("template", "klik"), NK_KLIK + 0.2, { radius: 6 }],
  [kotak("studio-template", "template"), "Template", t("template", "lalu"), t("marketing") - 0.2, { radius: 4 }],
  [kotak("studio-template", "marketing"), "Marketing", t("marketing") - 0.05, MK_KLIK + 0.2, { radius: 4 }],
  [kotak("mk-terisi", "badge"), "Profil merek: Terisi", t("marketing", "pastikan") - 0.1, t("kartu") - 0.35, { radius: 8 }],
  [kotak("mk-kartu", "klasik"), "Landing Klasik", t("kartu", "Klasik") - 0.5, t("kartu", "Etalase") - 0.5, { radius: 10 }],
  [kotak("mk-kartu", "etalase"), "Landing Etalase", t("kartu", "Etalase") - 0.45, t("kartu", "dan") - 0.05, { radius: 10 }],
  [kotak("mk-kartu", "langit"), "Landing Langit", t("kartu", "dan"), t("kartu", "Isinya") - 0.15, { radius: 10 }],
  [gabung(kotak("mk-kartu", "klasik"), kotak("mk-kartu", "etalase"), kotak("mk-kartu", "langit")), "Isinya sama, tampilannya beda", t("kartu", "Isinya"), t("klik") - 0.2, { radius: 10 }],
  [kotak("mk-kartu", "klasik"), "Landing Klasik", t("klik") - 0.05, KLASIK_KLIK + 0.2, { radius: 10 }],
  [kotak("mk-dialog", "tanya"), "Pasang Landing Klasik di halaman ini?", t("klik", "Muncul") - 0.1, t("pasang") - 0.15, { radius: 6 }],
  [kotak("mk-dialog", "hint"), "Seluruh isi diganti, bisa diurungkan", t("pasang"), t("pasang", "Klik") - 0.15, { radius: 6 }],
  [kotak("mk-dialog", "pasang"), "Pasang", t("pasang", "Klik"), PASANG_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-dipasang", "pvNama"), "Nama bisnismu", t("hasil", "Landing") - 0.2, t("hasil", "dan") - 0.1, { radius: 10, pad: 7 }],
  [kotak("mk-dipasang", "dipakai"), "Dipakai", t("hasil", "kartunya") - 0.1, t("pesan") - 0.2, { radius: 8 }],
  [kotak("mk-dipasang", "toast"), "Tekan Simpan di Scalev", t("pesan") - 0.05, t("terbit") - 0.4, { radius: 8 }],
  [kotak("mk-dipakai", "terbitkan"), "Simpan & Terbitkan", t("terbit", "Klik") - 0.1, TERBIT_KLIK + 0.25, { radius: 6 }],
  [kotak("fk/fk-baru", "rani"), "Pesanan baru: Rani & Dimas", t("lanjut", "Pesanan") - 0.1, t("tutup") - 0.2, { radius: 8 }],
];
const SOROT_HP = [
  [kotak("hp-atas", "nama"), "Nama bisnismu", t("atas", "nama") - 0.1, t("atas", "tombol") - 0.1, { radius: 10 }],
  [kotak("hp-atas", "ctaPesan"), "Pesan undangan", t("atas", "tombol"), t("atas", "Lihat") - 0.1, { radius: 24 }],
  [kotak("hp-atas", "ctaDesain"), "Lihat desain", t("atas", "Lihat"), t("katalog") - 0.35, { radius: 24 }],
  [kotak("hp-katalog", "judul"), "Pilih desain undangan", t("katalog") - 0.05, t("katalog", "klien") - 0.1, { radius: 10 }],
  [kotak("hp-katalog", "demo1"), "Lihat demo", t("katalog", "klien"), t("katalog", "menekan") - 0.1, { radius: 8 }],
  [kotak("hp-katalog", "pilih1"), "Pilih", t("katalog", "menekan"), t("paket") - 0.35, { radius: 20 }],
  [gabung(kotak("hp-paket", "paket1"), kotak("hp-paket", "judul")), "Paket dari Profil merekmu", t("paket", "tampil") - 0.1, t("paket", "masing") - 0.1, { radius: 14 }],
  [kotak("hp-paket", "pilih1"), "Pilih paket ini", t("paket", "masing"), t("form") - 0.35, { radius: 20 }],
  [kotak("hp-form", "pilihan"), "Pilihan klien tercatat", t("form") - 0.05, t("form", "Klien") - 0.1, { radius: 10 }],
  [kotak("hp-form", "langkah"), "Langkah demi langkah, lalu kirim data", t("form", "Klien"), t("lanjut") - 0.3, { radius: 8 }],
];
// Penunjuk (jendela): [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("halaman", "satu") + 0.2, ...tengah(kotak("lp", "buat"))],
  [t("halaman", "misalnya") + 0.2, ...tengah(kotak("lp", "rinaNama"))],
  [t("template", "klik") + 0.2, ...tengah(kotak("studio-kode", "tabNk"))],
  [NK_KLIK, ...tengah(kotak("studio-kode", "tabNk")), true],
  [TPL_KLIK, ...tengah(kotak("studio-template", "template")), true],
  [MK_KLIK, ...tengah(kotak("studio-template", "marketing")), true],
  [t("marketing", "pastikan"), ...tengah(kotak("mk-terisi", "badge"))],
  [t("kartu", "Klasik"), ...tengah(kotak("mk-kartu", "klasik"))],
  [t("kartu", "Etalase"), ...tengah(kotak("mk-kartu", "etalase"))],
  [t("kartu", "Langit"), ...tengah(kotak("mk-kartu", "langit"))],
  [KLASIK_KLIK, ...tengah(kotak("mk-kartu", "klasik")), true],
  [PASANG_KLIK, ...tengah(kotak("mk-dialog", "pasang")), true],
  [t("hasil", "kartunya"), ...tengah(kotak("mk-dipasang", "dipakai"))],
  [TERBIT_KLIK, ...tengah(kotak("mk-dipakai", "terbitkan")), true],
  [t("lanjut") + 0.4, ...tengah(kotak("fk/fk-baru", "rani"))],
];
const KLIK = KURSOR.filter((k) => k[3]);
const KETUK_HP = [[PILIH_TAP, ...tengah(kotak("hp-katalog", "pilih1"))], [PAKET_TAP, ...tengah(kotak("hp-paket", "pilih1"))]];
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 200, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks, Ikon = CircleCheck }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "siap") + 0.9);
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
  [BadgeCheck, "Nama bisnis, WhatsApp, minimal satu paket", t("profil", "nama") - 0.1, t("halaman") - 0.35],
  [TriangleAlert, "Landing page mengganti seluruh isi halaman", t("bukan", "karena") - 0.1, t("template") - 0.35],
  [Eye, "Belum terbit: klien belum bisa melihat", t("terbit") - 0.05, t("terbit", "Klik") - 0.15],
  [ArrowRight, "Berikutnya: video Proses Pesanan masuk", t("lanjut", "Cara") - 0.1, t("tutup") - 0.25],
];
const PIL_HP = [[Smartphone, "Yang dilihat klien di HP", t("coba") - 0.05, t("atas") - 0.2, 470]];
const KARTU = [[t("siapkan") - 0.05, t("profil") - 0.35]];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    {PIL_HP.map(([Ikon, teks, dari, sampai, y], i) => <Pil key={"h" + i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={y} x={PIL_X_HP} />)}
    <Kartu dari={KARTU[0][0]} sampai={KARTU[0][1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Siapkan dua hal:</div>
      <Butir dari={t("siapkan", "dua")} teks="1. Profil merek yang lengkap" />
      <Butir dari={t("siapkan", "dua") + 0.3} teks="2. Halaman HTML baru yang kosong" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Siapkan", "Buka", "Pilih", "Pasang", "Terbitkan", "Coba"];
export const JUDUL = [
  [0, 0, "Pasang Landing page"],
  [t("apa"), 0, "Apa itu Landing page?"],
  [t("masuk"), 0, "Pesanan langsung masuk"],
  [t("siapkan"), 1, "Siapkan dua hal"],
  [t("profil"), 1, "1. Profil merek lengkap"],
  [t("halaman"), 1, "2. Halaman HTML baru"],
  [t("bukan"), 1, "Bukan halaman undangan klien"],
  [t("template"), 2, "Tab NikahKit, lalu Template"],
  [t("marketing"), 2, "Kategori Marketing"],
  [t("kartu"), 3, "Pilih template Landing page"],
  [t("klik"), 4, "Pasang Landing Klasik"],
  [t("hasil"), 4, "Landing page terpasang"],
  [t("terbit"), 5, "Simpan & Terbitkan"],
  [t("coba"), 6, "Coba dari HP"],
  [t("katalog"), 6, "Pilih desain undangan"],
  [t("paket"), 6, "Paket dan harga"],
  [t("form"), 6, "Isi data pesanan"],
  [t("lanjut"), 7, "Masuk ke Pesanan masuk"],
  [t("tutup"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...[...KLIK, ...KETUK_HP].map(([s]) => [s - 0.02, "ketuk"]),
  ...[...PIL, ...PIL_HP].map(([, , s]) => [s, "muncul"]),
  ...KARTU.map(([s]) => [s, "muncul"]),
  [t("pesan") - 0.05, "notifikasi"],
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

export const NkLandingPage = () => {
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
