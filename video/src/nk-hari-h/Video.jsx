// Video panduan "NikahKit: Check-in tamu di hari-H", lanskap 1920x1080 (NkHariH; dirender 4K dengan --scale=2), gaya
// kreator-minta-kursi: tanpa bingkai perangkat dan tanpa zoom, garis langkah dan judul di atas, teks narasi di bawah. Layar HP =
// layar Safari iPhone 402 x 874 pt di tengah (sudut membulat dan bayangan, tanpa bingkai ponsel) seperti kreator-dashboard-hp:
// bilah status dan bilah Safari digambar (ui/ios.jsx), isi webnya tangkapan layar asli Dashboard pasangan di
// tokomu.myscalev.com/kelola (rekam-layar.mjs, layar.json), termasuk gambar kamera yang dipindai halaman check-in asli.
// Izin kamera Safari = replika (Izin di bawah). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar
// yang hilang langsung jadi galat.
// ponytail: t/kotak/muncul/Pil/Kartu/Butir/Selesai/Bunyi/LayarHpBerganti disalin dari kreator-dashboard-hp/Video.jsx;
// pindahkan ke ui/ saat seri pasangan selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { KeyRound, LogOut, QrCode, Send, Smartphone } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-hari-h";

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
// Kotak dari layar.json (px CSS isi web) → pt layar iPhone (isi web mulai di bawah bilah status, WEB_Y).
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return [b[0], b[1] + WEB_Y, b[2], b[3]];
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, layar HP di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 480, x1: 1440, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const TINGGI = L.panggung.y1 - L.panggung.y0;
const SP = TINGGI / HP.h, PX = L.pusat.x - (HP.w * SP) / 2, PY = L.panggung.y0, SUDUT = 56;

// ---- Izin kamera Safari (replika iOS 26): "<situs>" Ingin Mengakses Kamera, Jangan Izinkan / Izinkan (pt layar) ----
const ALERT = { x: 51, y: 372, w: 300, h: 152 };
const TOMBOL_W = (ALERT.w - 32 - 10) / 2, TOMBOL_Y = ALERT.y + 88;
const JANGAN = [ALERT.x + 16, TOMBOL_Y, TOMBOL_W, 48], IZINKAN = [ALERT.x + 16 + TOMBOL_W + 10, TOMBOL_Y, TOMBOL_W, 48];

// ---- Ketukan ----
const MASUK_TAP = t("masuk", "Masuk") + 0.15, HARIH_TAP = t("tab", "bawah") - 0.1, KAMERA_TAP = t("scan", "kamera", true) + 0.05;
const IZIN_TAP = t("izin", "Izinkan", true) + 0.05, KIRIM_TAP = t("kirim", "kolom", true) + 0.05, TUTUP_TAP = t("tutup", "kamera", true) + 0.05;
const ME_TAP = t("keluar", "bawah", true) - 0.2, KELUAR_TAP = t("keluar", "Keluar", true) + 0.05, TAMU_TAP = t("tamu", "Tamu") + 0.15, SARING_TAP = t("tamu", "datang", true);
const IZIN_MULAI = KAMERA_TAP + 0.3;

// ---- Urutan layar HP: [detik, gambar ("izin" = scan dengan izin kamera di atasnya), efek masuk] ----
const LAYAR = [
  [0, "kamera-ok"],
  [t("masuk") - 0.3, "gerbang", "pudar"],
  [t("masuk", "Ketik") + 0.5, "gerbang-pin"],
  [MASUK_TAP + 0.2, "beranda", "pudar"],
  [HARIH_TAP + 0.15, "scan", "pudar"],
  [KAMERA_TAP + 0.15, "izin"],
  [IZIN_TAP + 0.15, "kamera", "pudar"],
  [t("tunjuk", "menunjukkan"), "kamera-qr", "pudar"],
  [t("hijau", "terbaca") - 0.1, "kamera-ok", "cepat"],
  [t("kuning", "muncul") - 0.2, "kamera-warn", "cepat"],
  [t("tempel") - 0.2, "kamera-redup", "pudar"],
  [t("tempel", "tempel"), "tempel", "cepat"],
  [KIRIM_TAP + 0.2, "tempel-ok", "cepat"],
  [t("daftar") - 0.2, "daftar", "pudar"],
  [t("tutup") - 0.2, "kamera-tutup", "pudar"],
  [TUTUP_TAP + 0.15, "tutup", "pudar"],
  [ME_TAP + 0.08, "menu"],
  [KELUAR_TAP + 0.15, "keluar", "pudar"],
  [t("beranda") - 0.2, "beranda-datang", "pudar"],
  [TAMU_TAP + 0.15, "tamu", "pudar"],
  [t("tamu", "pilih") - 0.3, "tamu-gulir", "pudar"],
  [SARING_TAP + 0.15, "tamu-datang", "pudar"],
];
const LAMA = { pudar: 8, cepat: 4 };

function Izin() {
  const f = useCurrentFrame(), a = fr(IZIN_MULAI), o = antara(f, a, a + 8, 0, 1, lepas);
  const tombol = (teks, utama) => (
    <div style={{ width: TOMBOL_W, height: 48, borderRadius: 24, display: "grid", placeItems: "center", font: `${utama ? 600 : 500} 17px ${IOS}`,
      background: utama ? "#0088ff" : "rgba(120,120,128,.16)", color: utama ? "#fff" : "#000" }}>{teks}</div>
  );
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.22 * o})` }} />
      <div style={{ position: "absolute", left: ALERT.x, top: ALERT.y, width: ALERT.w, height: ALERT.h, borderRadius: 34, padding: "24px 16px 16px", boxSizing: "border-box",
        background: "rgba(250,250,252,.97)", boxShadow: "0 20px 50px rgba(0,0,0,.25)", opacity: o, transform: `scale(${1.08 - 0.08 * o})` }}>
        <div style={{ height: 44, margin: "0 6px", font: `600 17px/22px ${IOS}`, color: "#000", textAlign: "center", letterSpacing: "-0.01em" }}>“tokomu.myscalev.com” Ingin Mengakses Kamera</div>
        <div style={{ position: "absolute", left: 16, top: TOMBOL_Y - ALERT.y, display: "flex", gap: 10 }}>{tombol("Jangan Izinkan")}{tombol("Izinkan", true)}</div>
      </div>
    </>
  );
}

const LayarHp = ({ gambar }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
    <Img src={staticFile(`${ASET}/layar/${gambar === "izin" ? "scan" : gambar}.png`)} style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari }} />
    <Safari url="tokomu.myscalev.com" />
    {gambar === "izin" ? <Izin /> : null}
    <StatusIOS jam="11.04" />
  </>
);
function LayarHpBerganti() {
  const f = useCurrentFrame();
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f));
  const [s, gambar, efek] = LAYAR[i];
  const p = LAMA[efek] ? antara(f, fr(s), fr(s) + LAMA[efek], 0, 1, halus) : 1;
  const lama = i > 0 && p < 1 ? LAYAR[i - 1] : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><LayarHp gambar={lama[1]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><LayarHp gambar={gambar} /></div>
    </>
  );
}

// ---- Sorotan HP: [kotak, label, dari, sampai, gaya] (pt layar) ----
const SOROT_HP = [
  [kotak("kamera-ok", "hasil"), "Tamu tercatat datang", t("siapa", "Tiap") - 0.1, t("siapkan") - 0.3, { radius: 10 }],
  [kotak("gerbang", "kartu"), "Kelola undangan", t("masuk", "buka") - 0.1, t("masuk", "Ketik") - 0.15, { radius: 24 }],
  [kotak("gerbang-pin", "pin"), "PIN atau kode staff", t("masuk", "Ketik") - 0.05, t("masuk", "Masuk") - 0.15, { radius: 10 }],
  [kotak("gerbang-pin", "masuk"), "Masuk", t("masuk", "Masuk") - 0.1, MASUK_TAP + 0.2, { radius: 22 }],
  [kotak("beranda", "harih"), "Hari-H", t("tab", "Ketuk") - 0.1, HARIH_TAP + 0.2, { radius: 18 }],
  [kotak("scan", "judul"), "Scan tamu", t("scan") - 0.05, t("scan", "Ketuk") - 0.15, { radius: 8 }],
  [kotak("scan", "kamera"), "Buka kamera", t("scan", "Ketuk") - 0.1, KAMERA_TAP + 0.2, { radius: 22 }],
  [IZINKAN, "Izinkan", t("izin", "Ketuk") - 0.1, IZIN_TAP + 0.2, { radius: 26 }],
  [kotak("kamera", "stage"), "Jendela kamera", t("arah") - 0.05, t("arah", "tulisan") - 0.15, { radius: 14 }],
  [kotak("kamera", "pesan"), "Arahkan ke QR tamu.", t("arah", "tulisan") - 0.1, t("tunjuk") - 0.25, { radius: 8 }],
  [kotak("kamera-qr", "aim"), "Garis bidik", t("tunjuk", "Arahkan") - 0.1, t("hijau") - 0.25, { radius: 18 }],
  [kotak("kamera-ok", "hasil"), "Selamat datang", t("hijau", "kartu") - 0.1, t("hijau", "nama") - 0.15, { radius: 10 }],
  [kotak("kamera-ok", "nama"), "Nama tamu", t("hijau", "nama") - 0.1, t("hijau", "kategori") - 0.15, { radius: 8 }],
  [kotak("kamera-ok", "info"), "Kategori · jumlah orang", t("hijau", "kategori") - 0.1, t("hijau", "Artinya") - 0.15, { radius: 8 }],
  [kotak("kamera-ok", "daftar"), "Tercatat datang", t("hijau", "Artinya") - 0.1, t("kuning") - 0.25, { radius: 12 }],
  [kotak("kamera-warn", "hasil"), "Sudah check-in pukul 11.04", t("kuning", "muncul") - 0.05, t("tempel") - 0.25, { radius: 10 }],
  [kotak("kamera-redup", "stage"), "QR redup, tidak terbaca", t("tempel", "misalnya") - 0.1, t("tempel", "Salin") - 0.15, { radius: 14 }],
  [kotak("tempel", "kolom"), "Atau tempel link tamu", t("tempel", "tempel") - 0.05, t("kirim") - 0.2, { radius: 28 }],
  [kotak("tempel", "kirim"), "Check-in", t("kirim", "tombol") - 0.1, KIRIM_TAP + 0.2, { radius: 22 }],
  [kotak("tempel-ok", "hasil"), "Hasilnya sama seperti scan", t("kirim", "Hasilnya") - 0.1, t("daftar") - 0.25, { radius: 10 }],
  [kotak("daftar", "daftar"), "Check-in di perangkat ini", t("daftar", "daftar") - 0.1, t("daftar", "satu") - 0.15, { radius: 14 }],
  [kotak("daftar", "andi"), "Satu baris per tamu", t("daftar", "satu") - 0.1, t("tutup") - 0.25, { radius: 12 }],
  [kotak("kamera-tutup", "kamera"), "Tutup kamera", t("tutup", "ketuk") - 0.1, TUTUP_TAP + 0.2, { radius: 22 }],
  [kotak("tutup", "kamera"), "Buka kamera", t("tutup", "Buka") - 0.1, t("keluar") - 0.25, { radius: 22 }],
  [kotak("tutup", "me"), "Lingkaran inisial", t("keluar", "lingkaran") - 0.1, ME_TAP + 0.2, { radius: 22 }],
  [kotak("menu", "keluar"), "Keluar", t("keluar", "Keluar") - 0.1, KELUAR_TAP + 0.2, { radius: 10 }],
  [kotak("keluar", "pesan"), "Anda sudah keluar.", KELUAR_TAP + 0.45, t("beranda") - 0.25, { radius: 8 }],
  [kotak("beranda-datang", "datang"), "Sudah datang", t("beranda", "angka") - 0.1, t("beranda", "setelah") - 0.15, { radius: 10 }],
  [kotak("beranda-datang", "muat"), "Muat ulang data", t("beranda", "setelah") - 0.1, t("tamu") - 0.25, { radius: 22 }],
  [kotak("beranda-datang", "tamu"), "Tamu", t("tamu") - 0.05, TAMU_TAP + 0.2, { radius: 18 }],
  [kotak("tamu-gulir", "saringan"), "Sudah datang", t("tamu", "pilih") - 0.05, SARING_TAP + 0.2, { radius: 18 }],
  [kotak("tamu-datang", "jam"), "Jam datang", t("tamu", "lengkap") - 0.1, t("hasil") - 0.25, { radius: 8 }],
];
const TAP = [[MASUK_TAP, kotak("gerbang-pin", "masuk")], [HARIH_TAP, kotak("beranda", "harih")], [KAMERA_TAP, kotak("scan", "kamera")], [IZIN_TAP, IZINKAN],
  [KIRIM_TAP, kotak("tempel", "kirim")], [TUTUP_TAP, kotak("kamera-tutup", "kamera")], [ME_TAP, kotak("tutup", "me")], [KELUAR_TAP, kotak("menu", "keluar")],
  [TAMU_TAP, kotak("beranda-datang", "tamu")], [SARING_TAP, kotak("tamu-gulir", "saringan")]];

const Hp = () => (
  <div style={{ position: "absolute", left: PX, top: PY, width: HP.w, height: HP.h, transform: `scale(${SP})`, transformOrigin: "0 0", borderRadius: SUDUT, overflow: "hidden",
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>
    <Kamera.Provider value={{ s: SP, lihat: [0, 0, HP.w, HP.h], ukuran: [HP.w, HP.h] }}>
      <LayarHpBerganti />
      {SOROT_HP.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
      {TAP.map(([s, b], i) => <Ketuk key={i} x={tengah(b)[0]} y={tengah(b)[1]} pada={fr(s)} />)}
    </Kamera.Provider>
  </div>
);

// ---- Sisipan di kanvas ----
const muncul = (f, dari, sampai) => antara(f, fr(dari), fr(dari) + 9, 0, 1, lepas) * (1 - antara(f, fr(sampai), fr(sampai) + 7, 0, 1));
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
const Kartu = ({ dari, sampai, children }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.8 * o})` }} />
      <div style={{ position: "absolute", left: pusat.x - 450, top: pusat.y - 220, width: 900, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks, Ikon }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={WARNA.oranyeTua} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("lanjut") - 0.05), b = fr(t("lanjut", "Lanjut") + 0.9);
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
const SIAPKAN = [t("siapkan") - 0.1, t("masuk") - 0.35];
const PIL = [[t("tab", "Kalau") - 0.1, t("scan") - 0.3], [t("keluar", "Ini") - 0.1, t("beranda") - 0.35], [t("beranda") - 0.1, t("beranda", "angka") - 0.2]];
const Sisipan = () => (
  <>
    <Kartu dari={SIAPKAN[0]} sampai={SIAPKAN[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Siapkan sebelum hari-H</div>
      <Butir dari={t("qr")} Ikon={QrCode} teks="QR masuk aktif untuk undangan khusus" />
      <Butir dari={t("link")} Ikon={Send} teks="Link pribadi tamu sudah dikirim dari tab Kirim" />
      <Butir dari={t("hp")} Ikon={Smartphone} teks="HP dengan kamera dan internet" />
      <Butir dari={t("hp", "Keempat")} Ikon={KeyRound} teks="PIN pasangan atau kode staff" />
    </Kartu>
    <Pil Ikon={KeyRound} teks="Kode staff: langsung ke Hari-H, tanpa tab lain" dari={PIL[0][0]} sampai={PIL[0][1]} y={PIL_Y} />
    <Pil Ikon={LogOut} teks="HP orang lain? Selalu Keluar sesudah acara" dari={PIL[1][0]} sampai={PIL[1][1]} y={L.panggung.y0 + 110} />
    <Pil Ikon={Smartphone} teks="Dashboard pengantin" dari={PIL[2][0]} sampai={PIL[2][1]} y={PIL_Y} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kreator dashboard HP ----
export const LANGKAH = ["Siapkan", "Masuk", "Kamera", "Scan QR", "Tempel link", "Keluar", "Hasil"];
export const JUDUL = [
  [0, 0, "Check-in tamu di hari-H"],
  [t("siapkan"), 1, "Siapkan sebelum hari-H"],
  [t("masuk"), 2, "Masuk dengan PIN atau kode staff"],
  [t("tab"), 2, "Buka tab Hari-H"],
  [t("scan"), 3, "Buka kamera"],
  [t("izin"), 3, "Izinkan kamera"],
  [t("arah"), 4, "Arahkan ke QR tamu"],
  [t("hijau"), 4, "Kartu hijau: Selamat datang"],
  [t("kuning"), 4, "Kartu kuning: sudah check-in"],
  [t("tempel"), 5, "QR tidak terbaca? Tempel link"],
  [t("daftar"), 5, "Check-in di perangkat ini"],
  [t("tutup"), 6, "Tutup kamera saat sepi"],
  [t("keluar"), 6, "Keluar setelah acara"],
  [t("beranda"), 7, "Hasil di dashboard pengantin"],
  [t("tamu"), 7, "Tab Tamu: Sudah datang"],
  [t("hasil"), 7, "Siap untuk hari-H"],
  [t("lanjut"), 8, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...TAP.map(([s]) => [s - 0.02, "ketuk"]),
  [ME_TAP + 0.08, "menu"], [IZIN_MULAI, "muncul"], [t("hijau", "terbaca") - 0.1, "notifikasi"], [t("kuning", "muncul") - 0.2, "notifikasi"], [KIRIM_TAP + 0.2, "notifikasi"],
  [SIAPKAN[0], "muncul"], ...PIL.map(([s]) => [s, "muncul"]),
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

export const NkHariH = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas);
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(`${ASET}/narasi.mp3`)} />
        <Bunyi />
        <div style={{ position: "absolute", inset: 0, opacity: awal, transform: `translateY(${(1 - awal) * 40}px)` }}>
          <Hp />
        </div>
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
