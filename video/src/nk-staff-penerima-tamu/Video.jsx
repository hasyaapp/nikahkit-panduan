// Video panduan "NikahKit: Kode staff penerima tamu", lanskap 1920x1080 (NkStaffPenerimaTamu; dirender 4K dengan --scale=2),
// gaya kreator-minta-kursi (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh
// di tengah untuk langkah di laptop, layar Safari iPhone tanpa bingkai (seperti kreator-dashboard-hp) untuk langkah staff di
// HP, garis langkah dan judul di atas, teks narasi di bawah. Jendela Buku Tamu dan Dashboard pasangan (gerbang, Hari-H) =
// tangkapan layar asli (rekam-layar.mjs, layar.json); dasbor Scalev, WhatsApp Web, dan WhatsApp HP (ui/wa) = replika dengan
// data contoh. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Kursor/Konfirmasi/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi dan
// kreator-dashboard-hp; pindahkan ke ui/ saat seri NikahKit selesai dibuat ulang.
import { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CalendarCheck, CaseLower, KeyRound, LayoutDashboard, Link2, RefreshCw, ScanLine, TicketCheck, Timer } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import { ATAS, Gelembung, Hari, WA, WaKepala, WaLayar, WaTulis } from "../ui/wa/Wa";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-staff-penerima-tamu";

// ---- Jangkar waktu dan kotak ----
const K = Object.fromEntries(waktu.kalimat.map((k) => [k.id, k]));
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
// Detik saat `kata` (awalan, kemunculan pertama, atau kemunculan ke-`ke` mulai 0) mulai diucapkan di kalimat `id`;
// `akhir` = saat kata itu selesai.
function t(id, kata, akhir, ke = 0) {
  const k = K[id];
  if (!k) throw new Error(`kalimat "${id}" tidak ada di waktu.json`);
  if (!kata) return akhir ? k.selesai : k.mulai;
  const w = k.kata.filter(([x]) => norm(x).startsWith(norm(kata)))[ke];
  if (!w) throw new Error(`kata "${kata}" tidak ada di kalimat "${id}"`);
  return akhir ? w[2] : w[1];
}
const fr = (s) => Math.round(s * FPS);
// Kotak dari layar.json. Laptop: px CSS jendela Chrome (y 0 = atas bilah tab); HP: pt layar iPhone (isi web di bawah bilah
// status, WEB_Y).
function kotak(nama, kunci) {
  const l = layar.layar[nama], b = l && l.kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return l.hp ? [b[0], b[1] + WEB_Y, b[2], b[3]] : b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
const gabung = (...bs) => {
  const x0 = Math.min(...bs.map((b) => b[0])), y0 = Math.min(...bs.map((b) => b[1]));
  return [x0, y0, Math.max(...bs.map((b) => b[0] + b[2])) - x0, Math.max(...bs.map((b) => b[1] + b[3])) - y0];
};
// Ringkasan "Staff penerima tamu": dari tepi kiri elemen <summary> (segitiga) sampai ujung tulisannya.
const ringkasStaff = (nama) => { const a = kotak(nama, "staffBaris"), b = kotak(nama, "staff"); return [a[0], a[1], b[0] + b[2] - a[0], a[3]]; };

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome atau layar HP di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const TINGGI = L.panggung.y1 - L.panggung.y0;
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = TINGGI / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
// HP: layar 402 x 874 pt setinggi panggung, sudut layar iPhone, tanpa bingkai.
const SP = TINGGI / HP.h, PX = L.pusat.x - (HP.w * SP) / 2, SUDUT = 56;

// ---- Klik dan ketukan ----
const BUKU_KLIK = t("buku", "Buku") + 0.1, KARTU_KLIK = t("kartu", "Rani"), STAFF_KLIK = t("staff", "Staff") + 0.1, TAMBAH_KLIK = t("tambah", "Tambah") + 0.1;
const KETIK = t("nama", "Dewi"), BUAT_KLIK = t("nama", "Buat") + 0.1, WA_KLIK = t("wa") + 0.4, DEWI_KLIK = t("wa", "Dewi") + 0.1, KIRIM_KLIK = t("pesan", "kirim") + 0.1;
const TAUTAN_TAP = t("hp", "tautannya") + 0.2, PIN_KETIK = [t("ketik", "mengetik"), t("ketik", "kodenya", true)], MASUK_TAP = t("ketik", "Masuk") + 0.15;
const CABUT = t("cabut", "Cabut", false, 1); // "cabut kodenya" dulu, lalu "klik Cabut"
const HASIL = t("scan", "dan"), STAFF_LAGI = t("cabut", "Staff") + 0.1, CABUT_KLIK = CABUT + 0.15, OKE_KLIK = t("oke", "Oke") + 0.15;
const HP_DARI = t("hp") - 0.2, HP_SAMPAI = t("cabut") + 0.2;

// ---- Urutan layar: [detik, gambar, bilah Chrome (null = HP), efek masuk] ----
const ketikan = (dasar, n, [a, b]) => Array.from({ length: n }, (_, i) => [a + ((b - a) * i) / n, `${dasar}-${i + 1}`]);
const LAYAR = [
  [0, "lp", "lp"],
  [BUKU_KLIK + 0.25, "bt-daftar", "lp", "pudar"],
  [KARTU_KLIK + 0.25, "bt-detail", "lp", "pudar"],
  [STAFF_KLIK + 0.15, "bt-staff", "lp"],
  [TAMBAH_KLIK + 0.15, "bt-form", "lp"],
  ...ketikan("bt-ketik", 4, [KETIK, KETIK + 0.5]).map(([s, g]) => [s, g, "lp"]),
  [BUAT_KLIK + 0.25, "bt-kode", "lp", "pudar"],
  [WA_KLIK + 0.3, "wa-awal", "wa", "tab"],
  [DEWI_KLIK + 0.2, "wa-draf", "wa", "pudar"],
  [KIRIM_KLIK + 0.15, "wa-terkirim", "wa"],
  [HP_DARI, "wa-hp", null],
  [TAUTAN_TAP + 0.3, "gerbang", null, "pudar"],
  ...ketikan("gerbang", 8, PIN_KETIK).map(([s, g]) => [s, g, null]),
  [MASUK_TAP + 0.3, "harih", null, "pudar"],
  [HASIL, "harih-ok", null, "pudar"],
  [HP_SAMPAI, "bt-detail", "lp-2"],
  [STAFF_LAGI + 0.15, "bt-staff-ada", "lp-2"],
  [OKE_KLIK + 0.15, "bt-dicabut", "lp-2", "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const hpKah = (l) => l[2] === null;
function lapis(f, hp) {
  const daftar = LAYAR.filter((l) => hpKah(l) === hp);
  const i = daftar.findLastIndex(([s]) => fr(s) <= f), cur = daftar[Math.max(0, i)];
  const p = i >= 0 && LAMA[cur[3]] ? antara(f, fr(cur[0]), fr(cur[0]) + LAMA[cur[3]], 0, 1, halus) : 1;
  return { cur, lama: i > 0 && p < 1 ? daftar[i - 1] : null, p };
}
// Seberapa tampak HP (0 = jendela, 1 = HP): pudar 10 bingkai saat berganti.
function keHp(f) {
  if (f < fr(HP_DARI)) return 0;
  if (f < fr(HP_SAMPAI)) return antara(f, fr(HP_DARI), fr(HP_DARI) + 10, 0, 1, halus);
  return antara(f, fr(HP_SAMPAI), fr(HP_SAMPAI) + 10, 1, 0, halus);
}
const Jendela = ({ gambar, bilah }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
    </div>
    <Img src={staticFile(`${ASET}/layar/bilah-${bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
function LayarJendela() {
  const f = useCurrentFrame(), { cur, lama, p } = lapis(f, false);
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} bilah={lama[2]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={cur[1]} bilah={cur[2]} /></div>
    </>
  );
}

// WhatsApp di HP Dewi: pesan dari Rina WO (persis isi tombol Kirim lewat WA), tautan check-in diketuk.
const PESAN = layar.pesan;
const [PESAN_ATAS, PESAN_TAUTAN] = [PESAN.split("https://")[0], "https://" + PESAN.split("https://")[1].split(/\s/)[0]];
// Tautan check-in di gelembung WhatsApp: kotaknya diukur dari DOM yang digambar (getBoundingClientRect span tautan terhadap
// layar HP, dalam pt), jadi sorotan dan ketukan tepat di tautan apa pun pembungkusan barisnya.
const TAUTAN_DARI = t("hp", "lalu") - 0.1;
function SorotTautan() {
  const f = useCurrentFrame(), aktif = f >= fr(TAUTAN_DARI) && f <= fr(TAUTAN_TAP + 0.2) + 20;
  const [box, setBox] = useState(null), tunda = useRef(null);
  if (aktif && !box && tunda.current === null) tunda.current = delayRender("ukur tautan WhatsApp");
  useLayoutEffect(() => {
    if (!aktif || box) return;
    const el = document.getElementById("nkstaff-tautan"), root = document.getElementById("nkstaff-hp");
    // Sesudah layar WhatsApp berganti (ekor ketukan), tautannya sudah tidak ada: tanpa sorotan.
    if (el && root) {
      const r = el.getBoundingClientRect(), o = root.getBoundingClientRect(), k = HP.w / o.width;
      setBox([(r.left - o.left) * k, (r.top - o.top) * k, r.width * k, r.height * k]);
    }
    continueRender(tunda.current);
  }, [aktif, box]);
  if (!box) return null;
  const [x, y] = tengah(box);
  return (
    <>
      <Sorot kotak={box} label="Tautan halaman check-in" dari={fr(TAUTAN_DARI)} sampai={fr(TAUTAN_TAP + 0.2)} radius={6} pad={5} />
      <Ketuk x={x} y={y} pada={fr(TAUTAN_TAP)} />
    </>
  );
}
function WaDewi() {
  return (
    <WaLayar>
      <WaKepala nama="Rina WO" sub="online" />
      <div style={{ position: "absolute", left: 0, right: 0, top: ATAS, bottom: 96, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "4px 0 10px" }}>
        <Hari>Jumat</Hari>
        <Gelembung jam="19.44" lebar={340}>{PESAN_ATAS}<span id="nkstaff-tautan" style={{ color: WA.link, wordBreak: "break-all" }}>{PESAN_TAUTAN}</span>{PESAN.slice(PESAN.indexOf(PESAN_TAUTAN) + PESAN_TAUTAN.length)}</Gelembung>
      </div>
      <WaTulis />
    </WaLayar>
  );
}
const HOST = "tokomu.myscalev.com";
const LayarHp = ({ gambar }) => gambar === "wa-hp" ? <><WaDewi /><StatusIOS jam="07.48" /></> : (
  <>
    <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari }} />
    <Safari url={HOST} />
    <StatusIOS jam="07.48" />
  </>
);
function LayarHpBerganti() {
  const f = useCurrentFrame(), { cur, lama, p } = lapis(f, true);
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><LayarHp gambar={lama[1]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><LayarHp gambar={cur[1]} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya]; SOROT_HP dalam pt layar iPhone ----
const SOROT = [
  [kotak("lp", "kelola"), "Dashboard pasangan di /kelola", t("syarat", "Dashboard") - 0.1, t("buku") - 0.2, { radius: 6, pad: 4 }],
  [kotak("lp", "menu"), "Buku Tamu", t("buku", "klik") - 0.1, BUKU_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("bt-daftar", "kartu"), "Undangan Rani & Dimas", t("kartu", "misalnya") - 0.1, KARTU_KLIK + 0.2, { radius: 10, pad: 4 }],
  [kotak("bt-detail", "ringkasan"), "Ringkasan kehadiran", t("staff", "ringkasan") - 0.1, t("staff", "klik") - 0.1, { radius: 10, pad: 4 }],
  [ringkasStaff("bt-detail"), "Staff penerima tamu", t("staff", "klik"), STAFF_KLIK + 0.15, { radius: 8 }],
  [kotak("bt-staff", "hint"), "Kode sendiri, tanpa PIN dashboard", t("staff", "Keterangannya") - 0.1, t("tambah") - 0.2, { radius: 6 }],
  [kotak("bt-staff", "tambah"), "+ Tambah staff", t("tambah") - 0.05, TAMBAH_KLIK + 0.15, { radius: 8, pad: 5 }],
  [gabung(kotak("bt-form", "label"), kotak("bt-form", "nama")), "Nama staff", t("tambah", "Kolom") - 0.1, KETIK - 0.15, { radius: 8, pad: 6 }],
  [kotak("bt-form", "buat"), "Buat kode", t("nama", "lalu"), BUAT_KLIK + 0.15, { radius: 8, pad: 5 }],
  [kotak("bt-kode", "baris"), "8 karakter, hanya untuk Dewi", t("tampil") - 0.05, t("sekali") - 0.1, { radius: 6 }],
  [kotak("bt-kode", "sekali"), "Hanya tampil sekali: kirim sekarang", t("sekali") - 0.05, t("tombol") - 0.2, { radius: 6, sisi: "bawah" }],
  [kotak("bt-kode", "salinKode"), "Kodenya saja", t("tombol", "Salin") - 0.1, t("tombol", "Kirim") - 0.15, { radius: 8, pad: 5 }],
  [gabung(kotak("bt-kode", "kirimWa"), kotak("bt-kode", "salinPesan")), "Pesan lengkap", t("tombol", "Kirim") - 0.1, t("wa") - 0.1, { radius: 8, pad: 5 }],
  [kotak("bt-kode", "kirimWa"), "Kirim lewat WA", t("wa") - 0.05, WA_KLIK + 0.2, { radius: 8, pad: 5 }],
  [kotak("wa-awal", "chat"), "Kontak Dewi", t("wa", "pilih") - 0.1, DEWI_KLIK + 0.15, { radius: 10, pad: 2 }],
  [kotak("wa-draf", "tautan"), "Tautan halaman check-in", t("pesan", "tautan") - 0.1, t("pesan", "kode") - 0.1, { radius: 6, pad: 5 }],
  [kotak("wa-draf", "kode"), "Kode staff", t("pesan", "kode") - 0.05, t("pesan", "Klik") - 0.1, { radius: 6, pad: 5 }],
  [kotak("wa-draf", "kirim"), "Kirim", t("pesan", "Klik") - 0.05, KIRIM_KLIK + 0.15, { radius: 21, pad: 4 }],
  [ringkasStaff("bt-detail"), "Staff penerima tamu", t("cabut", "buka") - 0.1, STAFF_LAGI + 0.15, { radius: 8 }],
  [kotak("bt-staff-ada", "daftar"), "Dewi", t("cabut", "lalu") - 0.1, CABUT - 0.1, { radius: 8, pad: 2 }],
  [kotak("bt-staff-ada", "cabut"), "Cabut", CABUT - 0.05, CABUT_KLIK + 0.1, { radius: 8, pad: 5 }],
  [kotak("bt-dicabut", "belum"), "Kode Dewi tidak berlaku lagi", OKE_KLIK + 0.4, t("hilang") - 0.1, { radius: 6, pad: 7 }],
  [kotak("bt-dicabut", "tambah"), "Buat kode baru", t("hilang", "Caranya") - 0.05, t("hasil") - 0.2, { radius: 8, pad: 5 }],
];
const SOROT_HP = [
  [gabung(kotak("gerbang", "label"), kotak("gerbang", "pin")), "PIN atau kode staff", t("ketik") - 0.05, PIN_KETIK[0] - 0.1, { radius: 10 }],
  [kotak("gerbang", "masuk"), "Masuk", t("ketik", "Lalu") - 0.05, MASUK_TAP + 0.2, { radius: 20, pad: 5, sisi: "bawah" }],
  [kotak("harih", "judul"), "Scan tamu", t("harih", "Hari-H") - 0.1, t("harih", "Hanya") - 0.15, { radius: 8, pad: 6 }],
  [kotak("harih", "harih"), "Hanya Hari-H yang terbuka", t("harih", "Hanya") - 0.1, t("scan") - 0.2, { radius: 18, pad: 4 }],
  [kotak("harih", "kamera"), "Buka kamera, arahkan ke QR tamu", t("scan", "memindai") - 0.2, HASIL - 0.1, { radius: 20, pad: 5 }],
  [kotak("harih-ok", "hasil"), "Tamu tercatat hadir", t("scan", "tercatat") - 0.15, HP_SAMPAI - 0.3, { radius: 14, pad: 4 }],
];
const TAP_HP = [[MASUK_TAP, tengah(kotak("gerbang", "masuk"))]];
// Kotak konfirmasi Chrome dari confirm() jendela Buku Tamu (iframe chrome-extension di app.scalev.com): judul Chrome bahasa
// Indonesia untuk halaman tersemat, Batal, Oke. [INFERENSI] dari string Chrome, belum difoto dari Chrome asli.
const JUDUL_CF = "Halaman tersemat di chrome-extension://ibljeopjjcapnmcclgcggefhgnolmmeb menyatakan";
const CF = { x: (JW - 450) / 2, y: BILAH + 8, w: 450, h: 196 };
const OKE = [CF.x + CF.w - 24 - 76, CF.y + CF.h - 56, 76, 36], BATAL = [OKE[0] - 84, OKE[1], 76, 36];
// Penunjuk (jendela): [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("syarat", "Dashboard") + 0.4, 520, 420],
  [BUKU_KLIK, ...tengah(kotak("lp", "menu")), true],
  [KARTU_KLIK, ...tengah(kotak("bt-daftar", "kartu")), true],
  [STAFF_KLIK, ...tengah(ringkasStaff("bt-detail")), true],
  [TAMBAH_KLIK, ...tengah(kotak("bt-staff", "tambah")), true],
  [KETIK - 0.4, kotak("bt-form", "nama")[0] + 260, tengah(kotak("bt-form", "nama"))[1], true],
  [BUAT_KLIK, ...tengah(kotak("bt-form", "buat")), true],
  [t("tombol", "Salin") + 0.2, ...tengah(kotak("bt-kode", "salinKode"))],
  [WA_KLIK, ...tengah(kotak("bt-kode", "kirimWa")), true],
  [DEWI_KLIK, ...tengah(kotak("wa-awal", "chat")), true],
  [KIRIM_KLIK, ...tengah(kotak("wa-draf", "kirim")), true],
  [HP_SAMPAI + 0.3, 800, 500],
  [STAFF_LAGI, ...tengah(ringkasStaff("bt-detail")), true],
  [CABUT_KLIK, ...tengah(kotak("bt-staff-ada", "cabut")), true],
  [OKE_KLIK, ...tengah(OKE), true],
  [t("hilang", "Caranya"), ...tengah(kotak("bt-dicabut", "tambah"))],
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

const Tombol = ({ box, teks, utama }) => (
  <div style={{ position: "absolute", left: box[0] - CF.x, top: box[1] - CF.y, width: box[2], height: box[3], borderRadius: box[3] / 2, display: "grid", placeItems: "center",
    background: utama ? "#0b57d0" : "#fff", boxShadow: utama ? "none" : "inset 0 0 0 1px #c4c7c5", color: utama ? "#fff" : "#0b57d0", font: `500 14px ${IOS}` }}>{teks}</div>
);
function Konfirmasi() {
  const f = useCurrentFrame(), a = fr(CABUT_KLIK + 0.12), b = fr(OKE_KLIK + 0.1);
  if (f < a || f > b + 4) return null;
  const o = antara(f, a, a + 7, 0, 1, lepas) * (1 - antara(f, b, b + 4, 0, 1));
  return (
    <div style={{ position: "absolute", left: CF.x, top: CF.y, width: CF.w, height: CF.h, borderRadius: 12, background: "#fff", opacity: o, transform: `scale(${0.96 + 0.04 * o})`,
      transformOrigin: "50% 0", boxShadow: "0 2px 6px rgba(0,0,0,.15), 0 12px 32px rgba(0,0,0,.2)", color: "#1f1f1f", zIndex: 8 }}>
      <div style={{ position: "absolute", left: 24, right: 24, top: 22, font: `500 15px/20px ${IOS}`, overflowWrap: "anywhere" }}>{JUDUL_CF}</div>
      <div style={{ position: "absolute", left: 24, right: 24, top: 94, font: `400 14px/20px ${IOS}` }}>Cabut kode Dewi? Kodenya langsung tidak berlaku.</div>
      <Tombol box={BATAL} teks="Batal" />
      <Tombol box={OKE} teks="Oke" utama />
    </div>
  );
}

// ---- Sisipan di kanvas ----
const muncul = (f, dari, sampai) => antara(f, fr(dari), fr(dari) + 9, 0, 1, lepas) * (1 - antara(f, fr(sampai), fr(sampai) + 7, 0, 1));
// Pil keterangan (ikon Lucide); `x` = ditambatkan di kiri pada x itu (di samping layar HP).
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
// Kartu di atas layar; layar di belakangnya disamarkan supaya isi kartu yang dibaca.
const Kartu = ({ dari, sampai, children }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.8 * o})` }} />
      <div style={{ position: "absolute", left: pusat.x - 460, top: pusat.y - 250, width: 920, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks, Ikon, warna = WARNA.oranyeTua }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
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
const PIL_Y = L.panggung.y1 - 110, SAMPING = PX + HP.w * SP + 48;
const KENAPA = [t("kenapa") - 0.1, t("kode") - 0.35], APA = [t("kode") - 0.1, t("syarat") - 0.35];
const PIL = [
  [LayoutDashboard, "Staff check-in di Dashboard pasangan", t("syarat", "karena") - 0.1, t("buku") - 0.2, PIL_Y],
  [CaseLower, "Huruf kecil dan spasi tidak masalah", t("ketik", "Huruf") - 0.1, t("ketik", "Lalu") - 0.1, L.pusat.y - 40, SAMPING],
  [CalendarCheck, "Selesai acara: cabut kodenya", t("cabut") + 0.1, t("cabut", "Kembali") - 0.1, PIL_Y],
  [RefreshCw, "Kode hilang? Cabut, lalu buat kode baru", t("hilang") - 0.05, t("hilang", "Caranya") - 0.15, PIL_Y],
];
const Sisipan = () => (
  <>
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Penerima tamu: kode staff, bukan PIN</div>
      <Butir dari={t("kenapa", "PIN")} Ikon={KeyRound} warna="#b42318" teks="PIN: semua menu, termasuk hapus data" />
      <Butir dari={t("kenapa", "Penerima")} Ikon={ScanLine} warna={WARNA.hijau} teks="Kode staff: hanya check-in tamu" />
    </Kartu>
    <Kartu dari={APA[0]} sampai={APA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kode staff</div>
      <Butir dari={t("kode", "delapan")} Ikon={TicketCheck} teks="8 huruf dan angka" />
      <Butir dari={t("kode", "check-in")} Ikon={ScanLine} teks="Hanya untuk check-in" />
      <Butir dari={t("kode", "satu")} Ikon={Link2} teks="Hanya untuk satu undangan" />
      <Butir dari={t("kode", "berlaku")} Ikon={Timer} teks="Selama paket Tahunan atau Sekali Bayar aktif" />
    </Kartu>
    {PIL.map(([Ikon, teks, a, b, y, x], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} y={y} x={x} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Buka", "Buat kode", "Kirim", "Check-in", "Cabut"];
export const JUDUL = [
  [0, 0, "Kode staff penerima tamu"],
  [t("kenapa"), 0, "Kenapa bukan PIN dashboard?"],
  [t("kode"), 0, "Apa itu kode staff?"],
  [t("syarat"), 1, "Dashboard pasangan sudah terpasang"],
  [t("buku"), 1, "Buka Buku Tamu"],
  [t("kartu"), 1, "Pilih undangan"],
  [t("staff"), 2, "Staff penerima tamu"],
  [t("tambah"), 2, "+ Tambah staff"],
  [t("nama"), 2, "Ketik nama, klik Buat kode"],
  [t("tampil"), 2, "Kode 8 karakter"],
  [t("sekali"), 2, "Hanya tampil sekali"],
  [t("tombol"), 3, "Salin atau kirim"],
  [t("wa"), 3, "Kirim lewat WA"],
  [t("hp"), 4, "Staff membuka tautan di HP"],
  [t("ketik"), 4, "Masuk dengan kode staff"],
  [t("harih"), 4, "Langsung ke Hari-H"],
  [t("scan"), 4, "Scan QR tamu"],
  [t("cabut"), 5, "Cabut setelah acara"],
  [t("oke"), 5, "Klik Oke"],
  [t("hilang"), 5, "Kode hilang?"],
  [t("hasil"), 5, "Tanpa PIN pengantin"],
  [t("lanjut"), 6, "Selesai!"],
];
const WA_DARI = WA_KLIK + 0.3, WA_SAMPAI = TAUTAN_TAP + 0.3;
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]), [HP_DARI, "layar"], [HP_SAMPAI, "layar"],
  ...[...KLIK, ...TAP_HP, [TAUTAN_TAP]].map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , a]) => [a, "muncul"]), [KENAPA[0], "muncul"], [APA[0], "muncul"],
  [HASIL, "notifikasi"],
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

export const NkStaffPenerimaTamu = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas), h = keHp(f), s = f / FPS;
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(`${ASET}/narasi.mp3`)} />
        <Bunyi />
        <div style={{ position: "absolute", inset: 0, opacity: awal, transform: `translateY(${(1 - awal) * 40}px)` }}>
          {h < 1 ? (
            <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
              background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: 1 - h }}>
              <Kamera.Provider value={{ s: S, lihat: [0, 0, JW, JH], ukuran: [JW, JH] }}>
                <LayarJendela />
                <Konfirmasi />
                {SOROT.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
                {KLIK.map(([s0, x, y], i) => <Ketuk key={i} x={x} y={y} pada={fr(s0)} />)}
                <Kursor />
              </Kamera.Provider>
            </div>
          ) : null}
          {h > 0 ? (
            <div id="nkstaff-hp" style={{ position: "absolute", left: PX, top: LY, width: HP.w, height: HP.h, transform: `scale(${SP})`, transformOrigin: "0 0", borderRadius: SUDUT, overflow: "hidden",
              background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: h }}>
              <Kamera.Provider value={{ s: SP, lihat: [0, 0, HP.w, HP.h], ukuran: [HP.w, HP.h] }}>
                <LayarHpBerganti />
                {SOROT_HP.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
                {TAP_HP.map(([s0, [x, y]], i) => <Ketuk key={i} x={x} y={y} pada={fr(s0)} />)}
                <SorotTautan />
              </Kamera.Provider>
            </div>
          ) : null}
        </div>
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} wa={(s >= WA_DARI && s < WA_SAMPAI) || undefined} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
