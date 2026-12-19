// Video panduan "NikahKit: Hubungkan bisnis Scalev", lanskap 1920x1080 (NkHubungkanScalev; dirender 4K dengan --scale=2).
// Gaya video Kreator (revisi 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Editor Scalev = replika HTML; panel NikahKit dan jendela NikahKit =
// NikahKit asli (nk-buat-halaman/rekam-layar.mjs, layar.json); jendela Scalev terpisah (Login, izin) = replika. Waktu
// dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-hubungkan-scalev` lalu
// render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-buat-halaman/Video.jsx; pindahkan ke ui/ saat
// seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Keyboard, Lock, MessageCircleHeart, ShieldCheck, Store, TriangleAlert, UserRoundCog } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-hubungkan-scalev";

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
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const TAB_KLIK = t("tab", "NikahKit") + 0.1, HUB_KLIK = t("klik", "Scalev", true) - 0.1, CONNECT_KLIK = t("klik2", "Scalev", true) - 0.1;
const LANJUT_KLIK = t("setuju") + 0.2, IZIN_KLIK = t("setuju", null, true) - 0.25, ESC = t("esc", "Escape", true) + 0.1;
const PERIKSA_KLIK = t("periksa", "Periksa") + 0.15, CHIP_KLIK = t("caranya", "panel", true) - 0.1;
// Jendela Scalev terpisah (gambar 480 x 640 dengan bilah alamatnya), di kanan atas jendela Chrome.
const [PW, PH] = layar.popup, POP = { x: 768, y: 104, dari: t("klik2", "Jendela") - 0.15, sampai: t("hasil") + 0.05 };
const pop = (nama, kunci) => { const b = kotak(nama, kunci); return [POP.x + b[0], POP.y + b[1], b[2], b[3]]; };
const ISI_LOGIN = t("masuk", "akun") + 0.2;
// Omnibox: dari ikon cari sampai sesudah alamat.
const URL_K = kotak("bilah-simpan", "url"), OMNI = [URL_K[0] - 34, URL_K[1] + URL_K[3] / 2 - 17, URL_K[2] + 52, 34];

// ---- Urutan layar: [detik, gambar, efek masuk] (bilah Chrome tetap: editor app.scalev.com/pages/365671) ----
const LAYAR = [
  [0, "ed-kode"],
  [TAB_KLIK + 0.15, "nk-gerbang"],
  [HUB_KLIK + 0.2, "pin-belum", "pudar"],
  [CONNECT_KLIK + 0.1, "pin-proses"],
  [t("hasil") + 0.15, "pin-terhubung", "pudar"],
  [ESC + 0.1, "nk-gerbang-2", "pudar"],
  [PERIKSA_KLIK + 0.25, "nk-template", "pudar"],
  [CHIP_KLIK + 0.25, "pin-ulang", "pudar"],
];
const JENDELA_SV = [[POP.dari, "sv-login"], [ISI_LOGIN, "sv-login-isi"], [LANJUT_KLIK + 0.3, "sv-izin"]];
const LAMA = { pudar: 8 };
const Jendela = ({ gambar }) => (
  <>
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH }} />
    <Img src={staticFile(`${ASET}/layar/bilah-simpan.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
function Layar() {
  const f = useCurrentFrame();
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f));
  const [s, gambar, efek] = LAYAR[i];
  const p = LAMA[efek] ? antara(f, fr(s), fr(s) + LAMA[efek], 0, 1, halus) : 1;
  const lama = i > 0 && p < 1 ? LAYAR[i - 1] : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={gambar} /></div>
    </>
  );
}
function JendelaScalev() {
  const f = useCurrentFrame(), a = fr(POP.dari), b = fr(POP.sampai);
  if (f < a || f > b + 6) return null;
  const o = antara(f, a, a + 9, 0, 1, lepas) * (1 - antara(f, b, b + 6, 0, 1));
  const i = Math.max(0, JENDELA_SV.findLastIndex(([s]) => fr(s) <= f));
  return (
    <div style={{ position: "absolute", left: POP.x, top: POP.y, width: PW, height: PH, borderRadius: 10, overflow: "hidden", opacity: o, transform: `scale(${0.94 + 0.06 * o})`,
      boxShadow: "0 0 0 1px rgba(0,0,0,.14), 0 18px 48px rgba(0,0,0,.32)" }}>
      <Img src={staticFile(`${ASET}/layar/${JENDELA_SV[i][1]}.png`)} style={{ width: PW, height: PH, display: "block" }} />
    </div>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] ----
const SOROT = [
  [OMNI, "Angka di ujung = ID halaman", t("editor", "alamatnya") - 0.1, t("tab") - 0.25, { radius: 22, pad: 5 }],
  [kotak("ed-kode", "nikahkit"), "Tab NikahKit", t("tab", "Klik") - 0.1, TAB_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("nk-gerbang", "note"), "Bisnis belum terhubung", t("tab", "panel") - 0.1, t("klik") - 0.2, { radius: 8, pad: 4 }],
  [kotak("nk-gerbang", "hubungkan"), "Hubungkan bisnis Scalev", t("klik", "tombol") - 0.1, HUB_KLIK + 0.2, { radius: 6 }],
  [kotak("pin-belum", "kartu"), "Jendela NikahKit", t("klik", "Jendela") - 0.05, t("kartu") - 0.2, { radius: 10, pad: 4 }],
  [kotak("pin-belum", "bizkartu"), "Bisnis yang dihubungkan", t("kartu", "kartu") - 0.1, t("kartu", "Isinya") - 0.1, { radius: 8, pad: 4 }],
  [kotak("pin-belum", "biz"), "Belum terhubung.", t("kartu", "Isinya"), t("klik2") - 0.2, { radius: 6 }],
  [kotak("pin-belum", "connect"), "Hubungkan bisnis Scalev", t("klik2") - 0.05, CONNECT_KLIK + 0.2, { radius: 6 }],
  [pop("sv-login", "email"), "Akun Scalev pemilik bisnis", t("masuk", "akun") - 0.1, t("aman") - 0.2, { radius: 6 }],
  [pop("sv-login-isi", "sandi"), "Kata sandi hanya di jendela Scalev", t("aman", "Kamu") - 0.1, t("setuju") - 0.15, { radius: 6 }],
  [pop("sv-izin", "bisnis"), "Bisnis tempat halamanmu", t("setuju", "pilihan") - 0.1, IZIN_KLIK - 0.3, { radius: 10, pad: 6 }],
  [kotak("pin-terhubung", "biz"), "Nama bisnismu", t("hasil", "Kartu") - 0.1, t("hasil", "muncul") - 0.1, { radius: 6 }],
  [kotak("pin-terhubung", "pesan"), "Bisnis Scalev terhubung.", t("hasil", "muncul"), t("ulang") - 0.15, { radius: 6 }],
  [kotak("pin-terhubung", "connect"), "Sekarang: Hubungkan ulang", t("ulang") - 0.05, t("esc") - 0.2, { radius: 6 }],
  [kotak("nk-gerbang-2", "periksa"), "Periksa lagi", t("periksa", "klik") - 0.1, PERIKSA_KLIK + 0.2, { radius: 6 }],
  [kotak("nk-template", "rail"), "Menu editor NikahKit", t("periksa", "menu") - 0.1, t("periksa", "template") - 0.1, { radius: 8, pad: 4 }],
  [kotak("nk-template", "template"), "Mulai dari Template", t("periksa", "template"), t("kapan") - 0.25, { radius: 8, pad: 4 }],
  [kotak("nk-template", "chip"), "Tombol nama paket", t("caranya", "tombol") - 0.1, CHIP_KLIK + 0.2, { radius: 16, pad: 5 }],
  [kotak("pin-ulang", "connect"), "Hubungkan ulang", t("caranya", "Hubungkan") - 0.1, t("ringkas") - 0.25, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("editor", "alamatnya"), OMNI[0] + OMNI[2] + 16, OMNI[1] + OMNI[3] / 2 + 8],
  [TAB_KLIK, ...tengah(kotak("ed-kode", "nikahkit")), true],
  [HUB_KLIK, ...tengah(kotak("nk-gerbang", "hubungkan")), true],
  [t("kartu", "Isinya"), ...tengah(kotak("pin-belum", "biz"))],
  [CONNECT_KLIK, ...tengah(kotak("pin-belum", "connect")), true],
  [t("masuk", "akun"), ...tengah(pop("sv-login", "email"))],
  [LANJUT_KLIK, ...tengah(pop("sv-login-isi", "lanjut")), true],
  [IZIN_KLIK, ...tengah(pop("sv-izin", "izin")), true],
  [t("hasil", "Kartu"), ...tengah(kotak("pin-terhubung", "biz"))],
  [t("esc", "klik"), 600, 700],
  [PERIKSA_KLIK, ...tengah(kotak("nk-gerbang-2", "periksa")), true],
  [t("kapan") + 0.4, 760, 460],
  [CHIP_KLIK, ...tengah(kotak("nk-template", "chip")), true],
  [t("caranya", "Hubungkan"), ...tengah(kotak("pin-ulang", "connect"))],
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
      <div style={{ position: "absolute", left: pusat.x - 470, top: pusat.y - 230, width: 940, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks, Ikon = CircleCheck, warna = WARNA.hijau, sub }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} />
      <div><div style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</div>{sub ? <div style={{ font: `700 26px/1.3 ${HURUF}`, color: WARNA.abu }}>{sub}</div> : null}</div>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("lanjut") - 0.05), b = fr(t("lanjut", null, true) + 0.6);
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
const KENAPA = [t("kenapa") - 0.1, t("sebelum") - 0.3], SEBELUM = [t("sebelum") - 0.1, t("editor") - 0.3], KAPAN = [t("kapan") - 0.1, t("caranya") - 0.3];
const Sisipan = () => (
  <>
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kenapa perlu dihubungkan?</div>
      <Butir dari={t("kenapa", "Ucapan")} Ikon={MessageCircleHeart} warna={WARNA.oranyeTua} teks="Ucapan, konfirmasi hadir, dan PIN" sub="Disimpan per halaman Scalev" />
      <Butir dari={t("kenapa", "NikahKit")} Ikon={ShieldCheck} warna={WARNA.oranyeTua} teks="NikahKit memeriksa halamannya" sub="Benar ada di bisnis Scalev milikmu" />
      <Butir dari={t("kenapa", "supaya")} Ikon={Lock} warna={WARNA.oranyeTua} teks="Tidak bisa diaku orang lain" />
    </Kartu>
    <Kartu dari={SEBELUM[0]} sampai={SEBELUM[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Sebelum mulai, pastikan:</div>
      <Butir dari={t("sebelum", "masuk")} teks="Sudah masuk ke NikahKit, langganan aktif" />
      <Butir dari={t("sebelum", "menyimpan")} teks="Halaman undangan sudah disimpan di Scalev" />
    </Kartu>
    <Pil Ikon={Lock} teks="NikahKit tidak pernah meminta kata sandi Scalev" dari={t("aman") - 0.1} sampai={t("aman", "Kamu") - 0.2} y={PIL_Y} />
    <Pil Ikon={Keyboard} teks="Esc, atau klik area gelap" dari={t("esc", "Escape") - 0.2} sampai={t("periksa") - 0.25} y={PIL_Y} />
    <Kartu dari={KAPAN[0]} sampai={KAPAN[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kapan perlu Hubungkan ulang?</div>
      <Butir dari={t("kapan", "membuat")} Ikon={Store} warna={WARNA.oranyeTua} teks="Membuat bisnis baru di Scalev" />
      <Butir dari={t("kapan", "panel")} Ikon={TriangleAlert} warna={WARNA.oranyeTua} teks="Halaman belum ada di bisnis Scalev yang terhubung." sub="Tulisan ini muncul di panel NikahKit" />
      <Butir dari={t("kapan", "ingin")} Ikon={UserRoundCog} warna={WARNA.oranyeTua} teks="Ingin memakai akun Scalev lain" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan video Kreator ----
export const LANGKAH = ["Tab NikahKit", "Jendela NikahKit", "Izin Scalev", "Periksa lagi"];
export const JUDUL = [
  [0, 0, "Hubungkan bisnis Scalev"],
  [t("kenapa"), 0, "Kenapa perlu?"],
  [t("sebelum"), 0, "Sebelum mulai"],
  [t("editor"), 1, "Buka editor halaman"],
  [t("tab"), 1, "Klik tab NikahKit"],
  [t("klik"), 2, "Hubungkan bisnis Scalev"],
  [t("kartu"), 2, "Bisnis yang dihubungkan"],
  [t("klik2"), 3, "Jendela Scalev"],
  [t("masuk"), 3, "Masuk ke Scalev"],
  [t("setuju"), 3, "Setujui akses"],
  [t("hasil"), 3, "Bisnis terhubung"],
  [t("esc"), 4, "Tutup jendela NikahKit"],
  [t("periksa"), 4, "Periksa lagi"],
  [t("kapan"), 5, "Kapan Hubungkan ulang?"],
  [t("lanjut"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [ESC - 0.02, "ketuk"], [POP.dari, "layar"],
  [KENAPA[0], "muncul"], [SEBELUM[0], "muncul"], [KAPAN[0], "muncul"], [t("aman") - 0.1, "muncul"],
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

export const NkHubungkanScalev = () => {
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
              <JendelaScalev />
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
