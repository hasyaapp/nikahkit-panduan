// Video panduan "NikahKit: Pasang Dashboard pasangan", lanskap 1920x1080 (NkPasangDashboard; dirender 4K dengan --scale=2),
// gaya kreator-minta-kursi (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800
// penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit (Template > Marketing, dialog
// Pasang, pesan Dipasang, Bagikan), halaman Dashboard pasangan yang dipasangnya (pratinjau dan tab Kelola undangan) =
// tangkapan layar asli (nk-bagikan-undangan/rekam-layar.mjs pasang-dashboard, layar.json); bingkai editor Scalev dan
// dasbor Landing Pages = replika dengan data contoh (nk-bagikan-undangan/replika.mjs). Waktu dijangkarkan ke kata narasi
// (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs nk-pasang-dashboard` lalu render ulang.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-serahkan/Video.jsx; pindahkan ke
// ui/ saat seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Link, Repeat, TriangleAlert, Video as IkonVideo } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-pasang-dashboard";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan, kemunculan pertama) mulai diucapkan di kalimat `id`; `akhir` = saat kata itu selesai.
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
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const BARIS_KLIK = t("tab", "Buka") + 0.4, TAB_KLIK = t("tab", "NikahKit") + 0.1, MK_KLIK = t("marketing", "Marketing") + 0.1;
const KARTU_KLIK = t("kartu", "Dashboard") + 0.2, PASANG_KLIK = t("pasang", "Pasang") + 0.1, TERBIT_KLIK = t("terbit", "Simpan") + 0.1;
const RANI_KLIK = t("cek", "Dimas") + 0.1, BAGIKAN_KLIK = t("cek", "Bagikan") + 0.1, DASH_KLIK = t("dash", "Buka") + 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "kelola", "kelola"],
  [t("belum") - 0.1, "belum", "studio", "pudar"],
  [t("halaman") - 0.1, "lp", "lp", "pudar"],
  [BARIS_KLIK + 0.3, "kode", "studio-dash", "tab"],
  [TAB_KLIK + 0.3, "template", "studio-dash", "pudar"],
  [MK_KLIK + 0.3, "marketing", "studio-dash", "pudar"],
  [t("profil", "boleh") + 0.2, "kartu", "studio-dash", "pudar"],
  [KARTU_KLIK + 0.3, "dialog", "studio-dash", "pudar"],
  [PASANG_KLIK + 0.3, "dipasang", "studio-dash", "pudar"],
  [t("pesan", "Kartunya") - 0.1, "dipakai", "studio-dash", "pudar"],
  [t("urungkan") - 0.1, "dipasang", "studio-dash", "pudar"],
  [t("terbit") - 0.1, "dipakai", "studio-dash", "pudar"],
  [TERBIT_KLIK + 0.15, "proses", "studio-dash"],
  [TERBIT_KLIK + 1.6, "terbit", "studio-dash", "pudar"],
  [t("cek") - 0.1, "lp-2", "lp-2", "tab"],
  [RANI_KLIK + 0.3, "editor", "studio", "tab"],
  [BAGIKAN_KLIK + 0.3, "pengantin", "studio", "pudar"],
  [DASH_KLIK + 0.4, "kelola", "kelola", "tab"],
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
const SOROT = [
  [kotak("kelola", "kartu"), "Kelola undangan", t("buka", "Dashboard") - 0.1, t("apa") - 0.2, { radius: 16 }],
  [kotak("belum", "pasang"), "Belum ada Dashboard", t("belum", "Pasang") - 0.1, t("halaman") - 0.2, { radius: 6, pad: 4 }],
  [kotak("lp", "buat"), "Halaman HTML baru", t("halaman", "buat") - 0.1, t("halaman", "Rina") - 0.1, { radius: 6 }],
  [kotak("lp", "baris"), "Dashboard Rina WO, slug /kelola", t("halaman", "Rina") - 0.05, BARIS_KLIK + 0.2, { radius: 4 }],
  [kotak("kode", "tab"), "Tab NikahKit", t("tab", "klik") - 0.1, TAB_KLIK + 0.2, { radius: 6, pad: 6 }],
  [kotak("template", "panel"), "Panel Template", TAB_KLIK + 0.5, t("marketing") - 0.1, { radius: 4, pad: 2 }],
  [kotak("template", "marketing"), "Marketing", t("marketing", "klik") - 0.1, MK_KLIK + 0.2, { radius: 6 }],
  [kotak("marketing", "profil"), "Profil merek", t("marketing", "Profil") - 0.1, t("profil") - 0.05, { radius: 6 }],
  [kotak("marketing", "profil"), "Tidak perlu untuk Dashboard", t("profil"), t("profil", "boleh") + 0.1, { radius: 6 }],
  [kotak("kartu", "kartu4"), "Empat kartu", t("profil", "boleh") + 0.5, t("kartu") - 0.1, { radius: 8 }],
  [kotak("kartu", "kartu"), "Dashboard pasangan", t("kartu") - 0.05, KARTU_KLIK + 0.2, { radius: 8 }],
  [kotak("dialog", "tanya"), "Pasang di halaman ini?", KARTU_KLIK + 0.6, t("pasang") - 0.1, { radius: 4, pad: 8 }],
  [kotak("dialog", "pasang"), "Pasang", t("pasang") - 0.05, PASANG_KLIK + 0.2, { radius: 6 }],
  [kotak("dipasang", "pv"), "Kelola undangan", t("pasang", "Pratinjau") - 0.1, t("pesan") - 0.15, { radius: 4 }],
  [kotak("dipasang", "toast"), "Dashboard pasangan dipasang", t("pesan", "muncul") - 0.1, t("pesan", "Kartunya") - 0.15, { radius: 8, pad: 4 }],
  [kotak("dipakai", "dipakai"), "Dipakai", t("pesan", "Kartunya") + 0.2, t("urungkan") - 0.15, { radius: 9, pad: 6 }],
  [kotak("dipasang", "urungkan"), "Urungkan", t("urungkan", "Klik") - 0.1, t("terbit") - 0.15, { radius: 6 }],
  [kotak("dipakai", "terbitkan"), "Simpan & Terbitkan", t("terbit", "klik") - 0.1, TERBIT_KLIK + 0.2, { radius: 6 }],
  [kotak("lp-2", "baris"), "Undangan Rani & Dimas", t("cek", "misalnya") - 0.1, RANI_KLIK + 0.2, { radius: 4 }],
  [kotak("editor", "bagikan"), "Bagikan", t("cek", "lalu") - 0.1, BAGIKAN_KLIK + 0.2, { radius: 8, pad: 4 }],
  [gabung(kotak("pengantin", "kirim"), kotak("pengantin", "dashboard")), "Kirim undangan, Buka Dashboard", t("tombol", "Kirim") - 0.1, t("tombol", "Masuk") - 0.1, { radius: 8, pad: 6 }],
  [kotak("pengantin", "masuk"), "Masuk dengan PIN dashboard", t("tombol", "Masuk") - 0.05, t("dash") - 0.1, { radius: 4, pad: 6 }],
  [kotak("pengantin", "dashboard"), "Buka Dashboard", t("dash") - 0.05, DASH_KLIK + 0.2, { radius: 6 }],
  [kotak("kelola", "pin"), "Pengantin masuk dengan PIN", t("dash", "Pengantin") - 0.1, t("lanjut") - 0.15, { radius: 8 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 600],
  [t("belum", "Pasang") + 0.3, ...tengah(kotak("belum", "pasang"))],
  [t("halaman", "buat") + 0.2, ...tengah(kotak("lp", "buat"))],
  [BARIS_KLIK, ...tengah(kotak("lp", "nama")), true],
  [TAB_KLIK, ...tengah(kotak("kode", "tab")), true],
  [MK_KLIK, ...tengah(kotak("template", "marketing")), true],
  [t("profil") + 0.3, ...tengah(kotak("marketing", "profil"))],
  [KARTU_KLIK, ...tengah(kotak("kartu", "kartu")), true],
  [PASANG_KLIK, ...tengah(kotak("dialog", "pasang")), true],
  [t("pesan", "muncul") + 0.2, ...tengah(kotak("dipasang", "toast"))],
  [t("urungkan", "Klik") + 0.1, ...tengah(kotak("dipasang", "urungkan"))],
  [TERBIT_KLIK, ...tengah(kotak("dipakai", "terbitkan")), true],
  [RANI_KLIK, ...tengah(kotak("lp-2", "nama")), true],
  [BAGIKAN_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [t("tombol", "Kirim") + 0.2, ...tengah(kotak("pengantin", "kirim"))],
  [DASH_KLIK, ...tengah(kotak("pengantin", "dashboard")), true],
  [t("dash", "Pengantin") + 0.3, ...tengah(kotak("kelola", "masuk"))],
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
// Kartu di atas jendela; jendela di belakangnya disamarkan supaya isi kartu yang dibaca.
const Kartu = ({ dari, sampai, atas = 220, lebar = 860, children }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.8 * o})` }} />
      <div style={{ position: "absolute", left: pusat.x - lebar / 2, top: pusat.y - atas, width: lebar, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <CircleCheck size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Dashboard") + 0.9);
  if (f < a || f > b + 8) return null;
  const o = antara(f, a, a + 10, 0, 1, lepas) * (1 - antara(f, b, b + 8, 0, 1));
  return (
    <div style={{ position: "absolute", left: pusat.x - 130, top: pusat.y - 130, width: 260, height: 260, borderRadius: "50%", background: WARNA.hijau, display: "grid", placeItems: "center",
      opacity: o, transform: `scale(${0.6 + 0.4 * o})`, boxShadow: "0 26px 60px rgba(31,122,63,.35)", zIndex: 10 }}>
      <svg width="150" height="150" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22" strokeDashoffset={22 * (1 - antara(f, a + 4, a + 16, 0, 1))} /></svg>
    </div>
  );
}
const PIL_Y = L.panggung.y1 - 110;
const APA = [t("apa", "halaman") - 0.1, t("sekali") - 0.2];
const PIL = [
  [Repeat, "Pasang sekali, dipakai semua undanganmu", t("sekali", "Semua") - 0.1, t("belum") - 0.25],
  [TriangleAlert, "Bukan di halaman undangan klien: seluruh isinya diganti", t("sama", "Jangan") - 0.1, t("tab") - 0.25],
  [Link, "Alamat halaman ini jadi alamat Dashboard-mu", t("terbit", "Setelah") - 0.1, t("cek") - 0.25],
  [IkonVideo, "Berikutnya: video Buat PIN dashboard", t("lanjut", "Caranya") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Kartu dari={APA[0]} sampai={APA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Di Dashboard pasangan, pengantin:</div>
      <Butir dari={t("apa", "mengirim")} teks="Mengirim undangan ke tamu" />
      <Butir dari={t("apa", "melihat")} teks="Melihat konfirmasi hadir dan ucapan" />
      <Butir dari={t("apa", "check")} teks="Check-in tamu di hari acara" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Halaman", "Template", "Pasang", "Terbitkan", "Cek"];
export const JUDUL = [
  [0, 0, "Pasang Dashboard pasangan"],
  [t("apa"), 0, "Apa itu Dashboard pasangan?"],
  [t("sekali"), 0, "Cukup sekali"],
  [t("belum"), 0, "Kalau belum dipasang"],
  [t("halaman"), 1, "Buat halaman HTML baru"],
  [t("sama"), 1, "Bukan di halaman undangan"],
  [t("tab"), 2, "Buka tab NikahKit"],
  [t("marketing"), 2, "Template, Marketing"],
  [t("kartu"), 3, "Pilih Dashboard pasangan"],
  [t("pasang"), 3, "Klik Pasang"],
  [t("urungkan"), 3, "Salah halaman?"],
  [t("terbit"), 4, "Simpan & Terbitkan"],
  [t("cek"), 5, "Cek di Bagikan"],
  [t("dash"), 5, "Buka Dashboard"],
  [t("lanjut"), 6, "Berikutnya"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , dari]) => [dari, "muncul"]), [APA[0], "muncul"],
  [KARTU_KLIK + 0.3, "menu"],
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

export const NkPasangDashboard = () => {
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
