// Video panduan "Kreator Nikahin: Pasang Landing", lanskap 1920x1080 (KreatorLanding; dirender 4K dengan --scale=2), gaya Minta
// kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis
// langkah dan judul di atas, teks narasi di bawah. Panel NikahKit, Landing terpasang, dan papan Kursi Kreator = tangkapan layar
// asli (rekam-layar.mjs dan ../kreator-minta-kursi); daftar Landing Pages Scalev = replika dengan data contoh (studio.mjs).
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Kartu/Butir/Selesai/Kursor/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan
// ke ui/ saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, BadgeCheck, CircleCheck, Send, TriangleAlert, UserCheck } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layarKursi from "../kreator-minta-kursi/layar.json";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-landing";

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
// Layar "kursi/<nama>" = papan Kursi Kreator dari video Minta kursi (gambar dan kotaknya di sana).
const sumber = (nama) => (nama.startsWith("kursi/") ? ["kreator-minta-kursi", layarKursi, nama.slice(6)] : [ASET, layar, nama]);
// Kotak elemen dari layar.json, px CSS jendela Chrome (y 0 = atas bilah tab).
function kotak(nama, kunci) {
  const [, l, n] = sumber(nama), b = l.layar[n] && l.layar[n].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return b;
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
const NK_KLIK = t("template", "NikahKit"), TPL_KLIK = t("template", "Template") + 0.1, MK_KLIK = t("marketing", "Marketing");
const KLASIK_KLIK = t("klik", "Klasik"), PASANG_KLIK = t("pasang", "Pasang") + 0.1, SIMPAN_KLIK = t("simpan", "Simpan"), TERBIT_KLIK = t("terbit", "Terbitkan") + 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "landing-atas", "landing"],
  [t("apa", "desain") - 0.3, "landing-katalog", "landing", "pudar"],
  [t("apa", "memesan") - 0.3, "landing-bayar", "landing", "pudar"],
  [t("kursi") - 0.3, "kursi/milikmu", "kursi/kursi-2", "tab"],
  [t("halaman") - 0.3, "lp", "lp", "tab"],
  [t("template") - 0.3, "studio-kode", "studio", "tab"],
  [NK_KLIK + 0.2, "studio-template", "studio", "pudar"],
  [MK_KLIK + 0.2, "mk-terisi", "studio", "pudar"],
  [t("kartu") - 0.3, "mk-kartu", "studio", "pudar"],
  [KLASIK_KLIK + 0.2, "mk-dialog", "studio", "pudar"],
  [PASANG_KLIK + 0.25, "mk-dipasang", "studio", "pudar"],
  [t("simpan") - 0.3, "mk-dipakai", "studio", "pudar"],
  [t("alamat") - 0.3, "landing-atas", "studio-terbit", "tab"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => {
  const [aset, l, n] = sumber(gambar), [asetB, , nB] = sumber(bilah);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(`${aset}/layar/${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: l.layar[n].tinggi ?? VIEW }} />
      </div>
      <Img src={staticFile(`${asetB}/layar/bilah-${nB}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
    </>
  );
};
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
const URL_K = kotak("bilah-studio-terbit", "url"), OMNI = [URL_K[0] - 34, URL_K[1] + URL_K[3] / 2 - 17, URL_K[2] + 52, 34];
const SOROT = [
  [kotak("landing-atas", "nama"), "Atas nama merekmu", t("buka", "atas") - 0.1, t("apa") - 0.2, { radius: 12 }],
  [gabung(kotak("landing-katalog", "kencana"), kotak("landing-katalog", "item4")), "Desain undangan Nikahin", t("apa", "desain") + 0.1, t("apa", "memesan") - 0.35, { radius: 10 }],
  [gabung(kotak("landing-bayar", "pesanJudul"), kotak("landing-bayar", "paket")), "Pesan dan langsung bayar", t("apa", "memesan") + 0.1, t("komisi") - 0.2, { radius: 12 }],
  [kotak("kursi/milikmu", "milikmu"), "Kursi milikmu", t("kursi", "kursi") - 0.1, t("halaman") - 0.35, { radius: 8 }],
  [kotak("lp", "rina"), "Halaman HTML baru: Landing Rina WO", t("halaman", "satu") - 0.1, t("halaman", "slug") - 0.15, { radius: 6 }],
  [kotak("lp", "slug"), "Slug: rina-wo", t("halaman", "slug"), t("bukan") - 0.2, { radius: 6 }],
  [kotak("lp", "undangan"), "Bukan halaman undangan klien", t("bukan") - 0.05, t("profil") - 0.2, { radius: 6 }],
  [kotak("studio-kode", "judul"), "Editor halaman Landing", t("template", "editor") - 0.1, t("template", "klik") - 0.1, { radius: 6 }],
  [kotak("studio-kode", "tabNk"), "NikahKit", t("template", "klik"), NK_KLIK + 0.2, { radius: 6 }],
  [kotak("studio-template", "template"), "Template", t("template", "lalu"), t("marketing") - 0.2, { radius: 4 }],
  [kotak("studio-template", "marketing"), "Marketing", t("marketing") - 0.05, MK_KLIK + 0.2, { radius: 4 }],
  [kotak("mk-terisi", "badge"), "Profil merek: Terisi", t("marketing", "pastikan") - 0.1, t("kartu") - 0.4, { radius: 8 }],
  [kotak("mk-kartu", "klasik"), "Landing Klasik", t("kartu", "Klasik") - 0.6, t("kartu", "Etalase") - 0.55, { radius: 10 }],
  [kotak("mk-kartu", "etalase"), "Landing Etalase", t("kartu", "Etalase") - 0.5, t("kartu", "dan") - 0.05, { radius: 10 }],
  [kotak("mk-kartu", "langit"), "Landing Langit", t("kartu", "dan"), t("kartu", "Pilih") - 0.15, { radius: 10 }],
  [gabung(kotak("mk-kartu", "klasik"), kotak("mk-kartu", "etalase"), kotak("mk-kartu", "langit")), "Pilih yang kamu suka", t("kartu", "Pilih"), t("catatan") - 0.2, { radius: 10 }],
  [kotak("mk-kartu", "catatan"), "Harga Nikahin pusat, komisi 60%", t("catatan") - 0.05, t("klik") - 0.2, { radius: 6 }],
  [kotak("mk-kartu", "klasik"), "Landing Klasik", t("klik") - 0.05, KLASIK_KLIK + 0.2, { radius: 10 }],
  [kotak("mk-dialog", "tanya"), "Pasang Landing Klasik di halaman ini?", t("klik", "Muncul") - 0.1, t("pasang") - 0.15, { radius: 6 }],
  [kotak("mk-dialog", "hint"), "Seluruh isi diganti, bisa diurungkan", t("pasang"), t("pasang", "Klik") - 0.15, { radius: 6 }],
  [kotak("mk-dialog", "pasang"), "Pasang", t("pasang", "Klik"), PASANG_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-dipasang", "pvNama"), "Nama bisnismu", t("hasil", "Landing") - 0.2, t("hasil", "dan") - 0.1, { radius: 10, pad: 7 }],
  [kotak("mk-dipasang", "dipakai"), "Dipakai", t("hasil", "kartunya") - 0.1, t("pesan") - 0.2, { radius: 8 }],
  [kotak("mk-dipasang", "toast"), "Tekan Simpan di Scalev", t("pesan") - 0.05, t("simpan") - 0.4, { radius: 8 }],
  [kotak("mk-dipakai", "simpan"), "Simpan", t("simpan", "klik") - 0.1, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-dipakai", "terbitkan"), "Simpan & Terbitkan", t("terbit") - 0.1, TERBIT_KLIK + 0.25, { radius: 6 }],
  [OMNI, "nikahin.id/rina-wo", t("alamat", "nikahin.id") - 0.1, t("kirim") - 0.2, { radius: 22, pad: 5 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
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
  [SIMPAN_KLIK, ...tengah(kotak("mk-dipakai", "simpan")), true],
  [TERBIT_KLIK, ...tengah(kotak("mk-dipakai", "terbitkan")), true],
  [t("alamat", "nikahin.id"), ...tengah(OMNI)],
  [t("kirim") + 0.5, 900, 420],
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
const Butir = ({ dari, teks, Ikon = CircleCheck }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Landing-mu") + 0.9);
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
  [TriangleAlert, "Landing mengganti seluruh isi halaman", t("bukan", "karena") - 0.1, t("profil") - 0.25],
  [BadgeCheck, "Profil merek sudah Terisi (video Profil merek)", t("profil") - 0.1, t("template") - 0.35],
  [UserCheck, "NikahKit mencatat halaman ini atas namamu", t("simpan", "Setiap") - 0.1, t("terbit") - 0.2],
  [Send, "Kirim ke calon klien, atau pasang di bio media sosial", t("kirim") - 0.1, t("lanjut") - 0.2],
  [ArrowRight, "Berikutnya: video Klien memesan dan membayar", t("lanjut") - 0.1, t("tutup") - 0.25],
];
const KARTU = [[t("komisi") - 0.1, t("siapkan") - 0.25], [t("siapkan") - 0.05, t("kursi") - 0.35]];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Kartu dari={KARTU[0][0]} sampai={KARTU[0][1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Pesanan dari Landing-mu:</div>
      <Butir dari={t("komisi", "masuk")} teks="Klien membayar ke toko Nikahin" />
      <Butir dari={t("komisi", "komisi")} teks="Kamu dapat komisi 60%" />
      <Butir dari={t("komisi", "dari")} teks="Dari harga paket setelah diskon" />
    </Kartu>
    <Kartu dari={KARTU[1][0]} sampai={KARTU[1][1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Siapkan tiga hal:</div>
      <Butir dari={t("siapkan", "tiga")} teks="1. Kursi Kreator yang sedang kamu pegang" />
      <Butir dari={t("siapkan", "tiga") + 0.25} teks="2. Halaman HTML baru khusus Landing" />
      <Butir dari={t("siapkan", "tiga") + 0.5} teks="3. Profil merek berlabel Terisi" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Siapkan", "Buka", "Pilih", "Pasang", "Terbitkan"];
export const JUDUL = [
  [0, 0, "Pasang Landing"],
  [t("apa"), 0, "Apa itu Landing?"],
  [t("komisi"), 0, "Uang dan komisi"],
  [t("siapkan"), 1, "Siapkan tiga hal"],
  [t("kursi"), 1, "1. Kursi Kreator"],
  [t("halaman"), 1, "2. Halaman HTML baru"],
  [t("bukan"), 1, "Bukan halaman undangan klien"],
  [t("profil"), 1, "3. Profil merek Terisi"],
  [t("template"), 2, "Tab NikahKit, lalu Template"],
  [t("marketing"), 2, "Kategori Marketing"],
  [t("kartu"), 3, "Pilih tampilan Landing"],
  [t("klik"), 4, "Pasang Landing Klasik"],
  [t("hasil"), 4, "Landing terpasang"],
  [t("simpan"), 5, "Simpan di Scalev"],
  [t("terbit"), 5, "Terbitkan"],
  [t("alamat"), 6, "Alamat Landing-mu"],
  [t("kirim"), 6, "Kirim ke calon klien"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , s]) => [s, "muncul"]),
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

export const KreatorLanding = () => {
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
