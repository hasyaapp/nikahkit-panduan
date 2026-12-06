// Video panduan "NikahKit: Isi Profil merek" (member), lanskap 1920x1080 (NkProfilMerek; dirender 4K dengan --scale=2), gaya
// Minta kursi (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis langkah
// dan judul di atas, teks narasi di bawah. Panel NikahKit dan Landing = tangkapan layar asli (rekam-layar.mjs, layar.json):
// panel nikahkit/dist di editor Scalev tiruan, bisnis Scalev milik member Rina WO, data contoh.
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Selesai/Kursor/Bunyi disalin dari kreator-profil-merek/Video.jsx; pindahkan ke ui/ saat
// seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, BadgeCheck, CaseSensitive, Mail, Repeat } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-profil-merek";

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
const L = { ...TATA.lanskap, langkah: { x0: 460, x1: 1460, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const NK_KLIK = t("tab", "NikahKit"), TPL_KLIK = t("tab", "Template"), MK_KLIK = t("marketing", "Marketing");
const FOTO_KLIK = t("logo", "Pilih") + 0.1, LOGO_KLIK = t("logo", "gambarnya"), PAKAI_KLIK = t("logo", "Pakai") + 0.1;
const PNAMA_KLIK = t("pnama", "Nama"), PHARGA_KLIK = t("pharga", "Harga"), PISI_KLIK = t("pisi", "Kalau");
const TAMBAH_KLIK = t("tambah", "Tambah"), SIMPAN_KLIK = t("simpan", "Simpan");
const BUKA_KLIK = t("ubah", "Buka"), SIMPAN2_KLIK = t("ubah", "Simpan"), PERBARUI_KLIK = t("perbarui", "Perbarui") + 0.1;
// Ketik bertahap: gambar <nama>-1..n tersebar rata dari `dari` sampai `sampai`.
const ketik = (nama, n, dari, sampai) => Array.from({ length: n }, (_, i) => [dari + ((sampai - dari) * i) / Math.max(1, n - 1), `${nama}-${i + 1}`, "studio"]);

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "mk-awal", "studio"],
  [t("landing") - 0.2, "landing-atas", "landing", "tab"],
  [t("harga") - 0.2, "landing-harga", "landing", "pudar"],
  [t("tanya") - 0.2, "landing-tanya", "landing", "pudar"],
  [t("sebelum") - 0.3, "studio-kode", "studio", "tab"],
  [NK_KLIK + 0.2, "studio-template", "studio", "pudar"],
  [MK_KLIK + 0.2, "mk-awal", "studio", "pudar"],
  [FOTO_KLIK + 0.2, "mk-media", "studio", "pudar"],
  [LOGO_KLIK + 0.15, "mk-media-pilih", "studio"],
  [PAKAI_KLIK + 0.2, "mk-logo", "studio", "pudar"],
  [t("paket", "Gulir") - 0.1, "mk-paket", "studio", "pudar"],
  ...ketik("p1nama", 4, t("pnama", "misalnya"), t("pnama", "Digital", true)),
  ...ketik("p1harga", 3, t("pharga", "seratus"), t("pharga", "ribu", true)),
  ...ketik("p1isi", 3, t("pisi", "tulis"), t("pisi", "baris", true)),
  [t("tambah") - 0.1, "mk-tambah", "studio", "pudar"],
  [TAMBAH_KLIK + 0.2, "mk-paket2", "studio", "pudar"],
  ...ketik("p2nama", 2, t("tambah", "isi"), t("tambah", "sama", true)),
  ...ketik("p2harga", 2, t("singkat", "satu"), t("singkat", "lima", true)),
  [t("simpan") - 0.1, "mk-siap", "studio", "pudar"],
  [SIMPAN_KLIK + 0.25, "mk-terisi", "studio", "pudar"],
  [t("kartu") - 0.1, "mk-kartu", "studio", "pudar"],
  [t("ubah") - 0.2, "mk-terisi", "studio", "pudar"],
  [BUKA_KLIK + 0.2, "mk-ubah", "studio", "pudar"],
  [t("ubah", "merek") + 0.2, "mk-ubah-harga", "studio", "pudar"],
  [t("ubah", "lalu") + 0.1, "mk-ubah-siap", "studio", "pudar"],
  [SIMPAN2_KLIK + 0.25, "mk-tersimpan", "studio"],
  [t("perbarui") - 0.3, "mk-berubah", "studio", "pudar"],
  [PERBARUI_KLIK + 0.25, "mk-diperbarui", "studio", "pudar"],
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
const PAKET_AWAL = gabung(kotak("mk-awal", "paketHint"), [101, 618, 269, 170]);
const SOROT = [
  [kotak("mk-awal", "nama"), "Nama bisnis", t("buka", "nama") - 0.1, t("buka", "nomor") - 0.1, { radius: 6 }],
  [kotak("mk-awal", "wa"), "Nomor WhatsApp", t("buka", "nomor"), t("buka", "logo") - 0.1, { radius: 6 }],
  [kotak("mk-awal", "logo"), "Logo", t("buka", "logo"), t("buka", "paket") - 0.1, { radius: 8 }],
  [PAKET_AWAL, "Paket", t("buka", "paket"), t("landing") - 0.3, { radius: 8 }],
  [gabung(kotak("landing-atas", "nama"), kotak("landing-atas", "logo")), "Nama dan logomu", t("landing", "atas") - 0.1, t("harga") - 0.3, { radius: 12 }],
  [kotak("landing-harga", "kartuPaket"), "Paket dan harga dari profilmu", t("harga", "Paket") - 0.1, t("tanya") - 0.3, { radius: 10 }],
  [kotak("landing-tanya", "tanya"), "Tanya lewat WhatsApp: ke nomormu", t("tanya") - 0.05, t("kaki") - 0.2, { radius: 6, sisi: "bawah" }],
  [kotak("studio-kode", "judul"), "Halaman di bisnis Scalev milikmu", t("sebelum", "Lalu") - 0.1, t("tab") - 0.2, { radius: 6 }],
  [kotak("studio-kode", "tabNk"), "NikahKit", t("tab") - 0.1, NK_KLIK + 0.2, { radius: 6 }],
  [kotak("studio-template", "template"), "Template", t("tab", "lalu") - 0.1, t("marketing") - 0.2, { radius: 4 }],
  [kotak("studio-template", "marketing"), "Marketing", t("marketing") - 0.05, MK_KLIK + 0.2, { radius: 4 }],
  [kotak("mk-awal", "badge"), "Belum diisi", t("marketing", "label") - 0.1, t("nama") - 0.2, { radius: 8 }],
  [kotak("mk-awal", "nama"), "Terisi dari bisnis Scalev", t("nama") - 0.05, t("wa") - 0.2, { radius: 6 }],
  [gabung(kotak("mk-awal", "wa"), kotak("mk-awal", "waHint")), "Awalan 62 = nomor Indonesia", t("wa") - 0.05, t("logo") - 0.2, { radius: 6 }],
  [kotak("mk-awal", "logo"), "Logo (opsional)", t("logo") - 0.05, t("logo", "klik") - 0.1, { radius: 8 }],
  [kotak("mk-awal", "pilihFoto"), "Pilih foto", t("logo", "klik"), FOTO_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-media", "logoFoto"), "Logo dari Media", LOGO_KLIK - 0.5, LOGO_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-media-pilih", "pakai"), "Pakai foto", LOGO_KLIK + 0.25, PAKAI_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-logo", "logo"), "Logomu terpasang", PAKAI_KLIK + 0.4, t("tanpa") + 0.6, { radius: 8 }],
  [kotak("mk-paket", "paketHint"), "Wajib: 1 sampai 3 paket", t("paket", "tulisan") + 0.2, t("pnama") - 0.2, { radius: 6 }],
  [kotak("mk-paket", "p1nama"), "Nama paket", PNAMA_KLIK - 0.1, t("pharga") - 0.2, { radius: 6 }],
  [kotak("mk-paket", "p1harga"), "Harga (Rp)", PHARGA_KLIK - 0.1, t("pisi") - 0.2, { radius: 6 }],
  [kotak("mk-paket", "p1isi"), "Isi paket (opsional)", t("pisi") - 0.05, t("pisi", "paling") - 0.1, { radius: 6 }],
  [kotak("mk-paket", "p1isiHint"), "Maksimal 6 baris", t("pisi", "paling"), t("tambah") - 0.2, { radius: 6 }],
  [kotak("mk-tambah", "tambah"), "Tambah paket", t("tambah", "Klik") - 0.1, TAMBAH_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-paket2", "paket2"), "Paket 2", t("tambah", "isi") - 0.05, t("tambah", "Paling") - 0.1, { radius: 8 }],
  [kotak("mk-paket2", "tambah"), "Paling banyak 3 paket", t("tambah", "Paling"), t("singkat") - 0.2, { radius: 6 }],
  [kotak("mk-paket2", "p2harga"), "1,5jt = Rp1.500.000", t("singkat", "disingkat") - 0.1, t("simpan") - 0.3, { radius: 6 }],
  [kotak("mk-siap", "simpanProfil"), "Simpan profil", t("simpan", "Klik") - 0.1, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-terisi", "badge"), "Terisi", t("simpan", "labelnya"), t("kartu") - 0.2, { radius: 8 }],
  [kotak("mk-kartu", "kartu"), "Dashboard pasangan dan tiga Landing", t("kartu", "kartu") - 0.1, t("kartu", "Sekarang") - 0.1, { radius: 10 }],
  [gabung(kotak("mk-kartu", "klasik"), kotak("mk-kartu", "etalase"), kotak("mk-kartu", "langit")), "Landing sudah bisa dipasang", t("kartu", "Sekarang"), t("ubah") - 0.3, { radius: 10 }],
  [kotak("mk-terisi", "ringkas"), "Profil merek", t("ubah", "Buka") - 0.4, BUKA_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-ubah-harga", "p1harga"), "Ubah isinya", t("ubah", "merek") + 0.3, t("ubah", "lalu"), { radius: 6 }],
  [kotak("mk-ubah-siap", "simpanProfil"), "Simpan profil", t("ubah", "lalu") + 0.2, SIMPAN2_KLIK + 0.2, { radius: 6 }],
  [gabung(kotak("mk-tersimpan", "simpanProfil"), kotak("mk-tersimpan", "tersimpan")), "Tersimpan.", t("ubah", "Tersimpan") - 0.1, t("perbarui") - 0.35, { radius: 6 }],
  [kotak("mk-berubah", "berubah"), "Profil merek berubah.", t("perbarui", "menulis") - 0.2, t("perbarui", "Klik") - 0.1, { radius: 6 }],
  [kotak("mk-berubah", "perbarui"), "Perbarui halaman ini", t("perbarui", "Klik"), PERBARUI_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-diperbarui", "terbitkan"), "Simpan & Terbitkan", t("perbarui", "Simpan") - 0.1, t("lanjut") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("tab") + 0.3, ...tengah(kotak("studio-kode", "tabNk"))],
  [NK_KLIK, ...tengah(kotak("studio-kode", "tabNk")), true],
  [TPL_KLIK, ...tengah(kotak("studio-template", "template")), true],
  [MK_KLIK, ...tengah(kotak("studio-template", "marketing")), true],
  [t("nama", "Kolom"), ...tengah(kotak("mk-awal", "nama"))],
  [t("wa", "Pastikan"), ...tengah(kotak("mk-awal", "wa"))],
  [FOTO_KLIK, ...tengah(kotak("mk-awal", "pilihFoto")), true],
  [LOGO_KLIK, ...tengah(kotak("mk-media", "logoFoto")), true],
  [PAKAI_KLIK, ...tengah(kotak("mk-media-pilih", "pakai")), true],
  [PNAMA_KLIK, ...tengah(kotak("mk-paket", "p1nama")), true],
  [PHARGA_KLIK, ...tengah(kotak("mk-paket", "p1harga")), true],
  [PISI_KLIK, ...tengah(kotak("mk-paket", "p1isi")), true],
  [TAMBAH_KLIK, ...tengah(kotak("mk-tambah", "tambah")), true],
  [t("tambah", "isi") + 0.1, ...tengah(kotak("mk-paket2", "p2nama")), true],
  [t("singkat", "satu") - 0.1, ...tengah(kotak("mk-paket2", "p2harga")), true],
  [SIMPAN_KLIK, ...tengah(kotak("mk-siap", "simpanProfil")), true],
  [t("kartu", "kartu"), ...tengah(kotak("mk-kartu", "klasik"))],
  [BUKA_KLIK, ...tengah(kotak("mk-terisi", "ringkas")), true],
  [t("ubah", "merek"), ...tengah(kotak("mk-ubah-harga", "p1harga")), true],
  [SIMPAN2_KLIK, ...tengah(kotak("mk-ubah-siap", "simpanProfil")), true],
  [t("perbarui", "menulis"), ...tengah(kotak("mk-berubah", "berubah"))],
  [PERBARUI_KLIK, ...tengah(kotak("mk-berubah", "perbarui")), true],
  [t("perbarui", "Simpan"), ...tengah(kotak("mk-diperbarui", "terbitkan"))],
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
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "dipakai", true) + 0.9);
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
  [Mail, "Undangan baru: nama dan WhatsApp di Kaki Halaman", t("kaki") - 0.1, t("sekali") - 0.2],
  [Repeat, "Isi sekali, dipakai Landing page dan undangan baru", t("sekali") - 0.1, t("sebelum") - 0.3],
  [BadgeCheck, "Sudah masuk NikahKit dengan akun berlisensi", t("sebelum", "pastikan") - 0.1, t("sebelum", "Lalu") - 0.2],
  [CaseSensitive, "Tanpa logo: huruf awal nama bisnis", t("tanpa") - 0.1, t("paket") - 0.2],
  [Repeat, "Boleh ditulis 150.000, 150rb, atau 1,5jt", t("pharga", "Tulis") - 0.1, t("pisi") - 0.2],
  [ArrowRight, "Berikutnya: video Landing page", t("lanjut") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Buka", "Cek data", "Logo", "Paket", "Simpan", "Ubah"];
export const JUDUL = [
  [0, 0, "Profil merek"],
  [t("landing"), 0, "Dipakai di Landing page"],
  [t("kaki"), 0, "Dan di undangan baru"],
  [t("sebelum"), 1, "Buka editor halaman"],
  [t("tab"), 1, "Tab NikahKit, lalu Template"],
  [t("marketing"), 1, "Kategori Marketing"],
  [t("nama"), 2, "Nama bisnis"],
  [t("wa"), 2, "Nomor WhatsApp"],
  [t("logo"), 3, "Logo (opsional)"],
  [t("paket"), 4, "Paket di Landing page"],
  [t("pnama"), 4, "Nama paket dan harga"],
  [t("pisi"), 4, "Isi paket (opsional)"],
  [t("tambah"), 4, "Tambah paket"],
  [t("simpan"), 5, "Simpan profil"],
  [t("ubah"), 6, "Ubah profil"],
  [t("perbarui"), 6, "Perbarui Landing page"],
  [t("lanjut"), 7, "Berikutnya: Landing page"],
  [t("tutup"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , s]) => [s, "muncul"]),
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

export const NkProfilMerek = () => {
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
