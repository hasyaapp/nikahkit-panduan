// Video panduan "Kreator Nikahin: Buat halaman undangan", lanskap 1920x1080 (KreatorBuatHalaman; dirender 4K dengan --scale=2).
// Gaya video Minta kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Dasbor dan editor Scalev = replika HTML dengan data contoh;
// tab NikahKit di editor = NikahKit asli (rekam-layar.mjs, layar.json). Waktu dijangkarkan ke kata narasi (waktu.json dari
// naskah.js): narasi baru cukup `node alat/waktu.mjs kreator-buat-halaman` lalu render ulang; kata jangkar yang hilang
// langsung jadi galat.
// ponytail: t/kotak/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat
// seri Kreator selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Code, Copy, EyeOff, Globe, Heart, Store } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-buat-halaman";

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
const gabung = (...bs) => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};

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
const MENU_KLIK = t("menu", "Pages"), CREATE_KLIK = t("create", "Page") + 0.1, HTML_KLIK = t("html", "Page") + 0.15;
const SETTINGS_KLIK = t("settings", "Settings") + 0.1, SLUG_KLIK = t("slug", "isi"), SIMPAN_KLIK = t("simpan", "Simpan") + 0.1;
// Slug diketik huruf demi huruf dari "misalnya" sampai kata rani-dimas selesai diucapkan.
const KETIK = [t("slug", "misalnya"), t("slug", "rani-dimas", true)], HURUF_SLUG = 10;
const ketikan = (i) => KETIK[0] + ((KETIK[1] - KETIK[0]) * i) / HURUF_SLUG;
// ID halaman di ujung alamat bilah Chrome, diukur dari huruf-hurufnya di gambar bilah.
const ID_K = kotak("bilah-simpan", "id");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "sv-home", "dasbor"],
  [MENU_KLIK + 0.3, "sv-lp", "lp", "pudar"],
  [CREATE_KLIK + 0.12, "sv-lp-menu", "lp"],
  [HTML_KLIK + 0.3, "ed-kode-baru", "baru", "tab"],
  [SETTINGS_KLIK + 0.15, "ed-settings", "baru"],
  [SLUG_KLIK + 0.1, "ed-slug-0", "baru"],
  ...Array.from({ length: HURUF_SLUG }, (_, i) => [ketikan(i + 1), "ed-slug-" + (i + 1), "baru"]),
  [SIMPAN_KLIK + 0.3, "ed-simpan", "simpan", "pudar"],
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

// ---- Sorotan: [kotak, label, dari, sampai, gaya] (diekspor untuk pemeriksaan still) ----
export const SOROT = [
  [kotak("sv-home", "biz"), "Bisnis Nikahin", t("buka", "bisnis") - 0.1, t("sebelum") - 0.3, { radius: 10, pad: 4 }],
  [kotak("sv-home", "landing"), "Landing Pages", t("menu", "klik") - 0.1, MENU_KLIK + 0.2, { radius: 8 }],
  [kotak("sv-lp", "daftar"), "Hanya halaman buatanmu", t("daftar") - 0.05, t("daftar", "Kalau") - 0.15, { radius: 6 }],
  [gabung(kotak("sv-lp", "kosongJudul"), kotak("sv-lp", "kosongTeks")), "Belum ada halaman", t("daftar", "Kalau"), t("create") - 0.2, { radius: 6, pad: 8 }],
  [kotak("sv-lp", "buat"), "+ Create Landing Page", t("create") - 0.05, CREATE_KLIK + 0.1, { radius: 8 }],
  [kotak("sv-lp-menu", "menu"), "Empat pilihan", t("create", "Muncul") - 0.1, t("html") - 0.15, { radius: 8, pad: 4 }],
  [kotak("sv-lp-menu", "html"), "HTML Sales Page", t("html") - 0.05, HTML_KLIK + 0.2, { radius: 4, pad: 4 }],
  [kotak("ed-kode-baru", "jalur"), "Nama halaman: Undangan Rani & Dimas", t("nama", "beri") - 0.1, t("settings") - 0.2, { radius: 6, pad: 6, sisi: "bawah" }],
  [kotak("ed-kode-baru", "settings"), "Tab Settings", t("settings", "Klik") - 0.1, SETTINGS_KLIK + 0.2, { radius: 6, pad: 6 }],
  [kotak("ed-settings", "domain"), "DOMAIN / URL", t("settings", "cari") - 0.1, t("slug") - 0.2, { radius: 10, pad: 4 }],
  [kotak("ed-settings", "slug"), "Slug URL", t("slug") - 0.05, KETIK[1] + 0.3, { radius: 6 }],
  [kotak("ed-slug-10", "slug"), "Ujung alamat undangan", t("alamat") - 0.05, t("alamat", "jadi") - 0.1, { radius: 6 }],
  [kotak("ed-slug-10", "slug"), "Singkat dan mudah diketik", t("pilih") - 0.05, t("simpan") - 0.2, { radius: 6 }],
  [kotak("ed-slug-10", "simpan"), "Simpan", t("simpan") - 0.05, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [ID_K, "ID undangan", t("id", "alamat") - 0.1, t("draft") - 0.25, { radius: 6, pad: 5 }],
  [kotak("ed-simpan", "terbit"), "Terbitkan nanti, sesudah isinya jadi", t("draft", "Itu") - 0.1, t("lanjut") - 0.25, { radius: 6 }],
  [kotak("ed-simpan", "nikahkit"), "Berikutnya: tab NikahKit", t("lanjut", "buka") - 0.1, t("tutup") - 0.25, { radius: 6, pad: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("menu", "klik") + 0.1, 760, 520],
  [MENU_KLIK, ...tengah(kotak("sv-home", "landing")), true],
  [CREATE_KLIK, ...tengah(kotak("sv-lp", "buat")), true],
  [HTML_KLIK, ...tengah(kotak("sv-lp-menu", "html")), true],
  [t("nama", "beri"), ...tengah(kotak("ed-kode-baru", "jalur"))],
  [SETTINGS_KLIK, ...tengah(kotak("ed-kode-baru", "settings")), true],
  [SLUG_KLIK, ...tengah(kotak("ed-settings", "slug")), true],
  [SIMPAN_KLIK, ...tengah(kotak("ed-simpan", "simpan")), true],
  [t("id", "alamat"), ID_K[0] + ID_K[2] + 24, ID_K[1] + ID_K[3] / 2 + 8],
  [t("draft", "Itu"), ...tengah(kotak("ed-simpan", "terbit"))],
  [t("lanjut", "buka"), ...tengah(kotak("ed-simpan", "nikahkit"))],
];
export const KLIK = KURSOR.filter((k) => k[3]);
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 220, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Halaman") + 0.9);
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
const SEBELUM = [t("sebelum") - 0.1, t("landing") - 0.3], DUA = [t("landing") - 0.1, t("sama") - 0.3];
const Sisipan = () => (
  <>
    <Kartu dari={SEBELUM[0]} sampai={SEBELUM[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Sebelum mulai, pastikan:</div>
      <Butir dari={t("sebelum", "memegang")} teks="Kamu memegang kursi Kreator" />
      <Butir dari={t("sebelum", "bergabung")} teks="Sudah bergabung ke bisnis Nikahin" />
      <Butir dari={t("sebelum", "NikahKit")} teks="NikahKit terpasang di Chrome" />
    </Kartu>
    <Kartu dari={DUA[0]} sampai={DUA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Halaman yang kamu buat:</div>
      <Butir dari={t("landing", "Landing")} Ikon={Store} warna={WARNA.oranyeTua} teks="Landing Rina WO" sub="Halaman pertama, tempat klien memesan" />
      <Butir dari={t("klien", "setiap")} Ikon={Heart} warna={WARNA.oranyeTua} teks="Undangan Rani & Dimas" sub="Satu halaman untuk tiap klien" />
    </Kartu>
    <Pil Ikon={Copy} teks="Caranya sama untuk semua halaman" dari={t("sama") - 0.1} sampai={t("menu") - 0.25} y={PIL_Y} />
    <Pil Ikon={Code} teks="NikahKit hanya bekerja di halaman HTML" dari={t("html", "Ini") - 0.1} sampai={t("nama") - 0.25} y={PIL_Y} />
    <Pil Ikon={Globe} teks={"nikahin.id/rani-dimas"} dari={t("alamat", "jadi") - 0.1} sampai={t("pilih") - 0.25} y={PIL_Y} />
    <Pil Ikon={EyeOff} teks="Belum terbit: tamu belum bisa membuka" dari={t("draft") - 0.1} sampai={t("draft", "Itu") - 0.25} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Landing Pages", "HTML Sales Page", "Nama & slug", "Simpan"];
export const JUDUL = [
  [0, 0, "Buat halaman"],
  [t("sebelum"), 0, "Sebelum mulai"],
  [t("landing"), 0, "Landing dan undangan"],
  [t("menu"), 1, "Buka Landing Pages"],
  [t("create"), 2, "Create Landing Page"],
  [t("html"), 2, "Pilih HTML Sales Page"],
  [t("nama"), 3, "Beri nama halaman"],
  [t("settings"), 3, "Tab Settings"],
  [t("slug"), 3, "Isi slug"],
  [t("simpan"), 4, "Simpan"],
  [t("id"), 4, "ID undangan"],
  [t("draft"), 4, "Belum terbit, itu wajar"],
  [t("lanjut"), 5, "Berikutnya: masuk NikahKit"],
  [t("tutup"), 5, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, ketik: 0.3, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...Array.from({ length: HURUF_SLUG }, (_, i) => [ketikan(i + 1) - 0.02, "ketik"]),
  [CREATE_KLIK + 0.12, "menu"], [SEBELUM[0], "muncul"], [DUA[0], "muncul"], [t("alamat", "jadi") - 0.1, "muncul"],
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

export const KreatorBuatHalaman = () => {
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
