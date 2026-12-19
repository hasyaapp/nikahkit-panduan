// Video panduan "Kreator Nikahin: Serahkan undangan ke pengantin", lanskap 1920x1080 (KreatorSerahkan; dirender 4K dengan
// --scale=2), gaya kreator-minta-kursi (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome
// 1280 x 800 penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Langkah di HP: halaman HP selebar 390 di
// tengah, sudut membulat dan bayangan, tanpa bingkai HP. Panel NikahKit, jendela PIN (pin.html), pesan serah terima (teks
// asli dari tombol WhatsApp pin.js), dan Dashboard pasangan = tangkapan layar asli (kreator-terbitkan/rekam-layar.mjs
// serahkan, layar.json); bingkai editor Scalev, dasbor Scalev, dan WhatsApp Web = replika dengan data contoh. Waktu
// dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx, Ponsel/Layar
// sama dengan kreator-terbitkan/Video.jsx; pindahkan ke ui/ saat seri Kreator selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CalendarCheck, CircleCheck, LayoutGrid, Lock, MessageSquareText, Send, Sparkles } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-serahkan";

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
// Kotak elemen dari layar.json: px CSS jendela Chrome (y 0 = atas bilah tab), atau px CSS isi HP untuk layar HP.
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
const hpKah = (nama) => !!layar.layar[nama].hp;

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
const URL_HP = "nikahin.id/dashboard";
const Ponsel = ({ children, o }) => (
  <div style={{ position: "absolute", left: HX, top: LY, width: HW, height: HH + HB, transform: `scale(${HS})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 28,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: HW, height: HB, background: "#fff", borderBottom: "1px solid #e3e3e3", display: "flex", alignItems: "center", gap: 10, padding: "0 12px" }}>
      <div style={{ flex: 1, height: 38, borderRadius: 19, background: "#f1f3f4", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", font: `400 15px ${IOS}`, color: "#1f1f1f" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#444746" strokeWidth="2.2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{URL_HP}
      </div>
      <div style={{ width: 20, height: 20, border: "2px solid #444746", borderRadius: 5, display: "grid", placeItems: "center", font: `600 11px ${IOS}`, color: "#444746" }}>2</div>
      <svg width="4" height="18" viewBox="0 0 4 18"><circle cx="2" cy="2" r="2" fill="#444746" /><circle cx="2" cy="9" r="2" fill="#444746" /><circle cx="2" cy="16" r="2" fill="#444746" /></svg>
    </div>
    <div style={{ position: "absolute", left: 0, top: HB, width: HW, height: HH, overflow: "hidden" }}>{children}</div>
  </div>
);

// ---- Klik ----
const BARIS_KLIK = t("editor", "Dimas") + 0.1, BAGIKAN_KLIK = t("bagikan", "Bagikan") + 0.1, KELOLA_KLIK = t("kelola", "dashboard") - 0.05, BUAT_KLIK = t("buat", "PIN.");
// "PIN," pertama di kalimat aktif ada di "PIN aktif?"; klik Lihat PIN tepat sesudah kata "Lihat PIN" diucapkan.
const LIHAT_KLIK = t("aktif", "angkanya") - 0.45, WA_KLIK = t("wa", "PIN.") + 0.05, CHAT_KLIK = t("kirim", "pengantin") + 0.1, KIRIM_KLIK = t("kirim", "kirim.") + 0.1;
const PIN_KETIK = t("masuk", "mengetik"), MASUK_TAP = t("masuk", "Masuk") - 0.1;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk]; layar HP (layar.json hp) tanpa bilah ----
const LAYAR = [
  [0, "editor", "studio"],
  [t("dashboard") - 0.1, "beranda", null, "pudar"],
  [t("pin") - 0.1, "gerbang", null, "pudar"],
  [t("tanpa") - 0.15, "lp", "lp", "pudar"],
  [BARIS_KLIK + 0.3, "editor", "studio", "tab"],
  [BAGIKAN_KLIK + 0.3, "bagikan", "studio", "pudar"],
  [KELOLA_KLIK + 0.3, "pin-belum", "studio", "pudar"],
  [BUAT_KLIK + 0.3, "pin-dibuat", "studio", "pudar"],
  [t("aktif") - 0.15, "pin-aktif", "studio", "pudar"],
  [LIHAT_KLIK + 0.3, "pin-lihat", "studio", "pudar"],
  [WA_KLIK + 0.3, "pin-wa", "studio"],
  [t("wa", "WhatsApp", false) + 2.0, "wa-awal", "wa", "tab"],
  [CHAT_KLIK + 0.3, "wa-draf", "wa", "pudar"],
  [KIRIM_KLIK + 0.3, "wa-terkirim", "wa", "pudar"],
  [t("masuk") - 0.1, "gerbang", null, "pudar"],
  ...Array.from({ length: 6 }, (_, i) => [PIN_KETIK + i * 0.11, "gerbang-pin-" + (i + 1), null]),
  [MASUK_TAP + 0.3, "beranda", null, "pudar"],
  [t("rahasia") - 0.1, "wa-terkirim", "wa", "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ gambar, bilah }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
    </div>
    <Img src={staticFile(`${ASET}/layar/bilah-${bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
const IsiHp = ({ gambar }) => <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: HW, height: HH }} />;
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

// ---- Sorotan: [kotak, label, dari, sampai, gaya]; SOROT_HP dalam px isi HP ----
const PIN_BAGIAN = gabung(kotak("bagikan", "pinjudul"), kotak("bagikan", "pinhint"));
const SOROT = [
  [kotak("lp", "baris"), "Undangan Rani & Dimas", t("editor", "Undangan") - 0.1, BARIS_KLIK + 0.2, { radius: 4 }],
  [kotak("editor", "tab"), "Tab NikahKit", t("editor", "klik") - 0.1, t("bagikan") - 0.15, { radius: 6, pad: 6 }],
  [kotak("editor", "bagikan"), "Bagikan", t("bagikan") - 0.05, BAGIKAN_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("bagikan", "pengantin"), "Untuk pengantin", t("pengantin", "Untuk") - 0.1, t("pengantin", "Kirim") - 0.1, { radius: 6, pad: 6 }],
  [kotak("bagikan", "kirim"), "Kirim undangan", t("pengantin", "Kirim"), t("pengantin", "Buka") - 0.1, { radius: 8 }],
  [kotak("bagikan", "dashboard"), "Buka Dashboard", t("pengantin", "Buka"), t("pengantin", "bawahnya") - 0.1, { radius: 8 }],
  [PIN_BAGIAN, "PIN dashboard", t("pengantin", "bawahnya"), t("kelola") - 0.1, { radius: 8 }],
  [kotak("bagikan", "kelola"), "Kelola PIN dashboard", t("kelola"), KELOLA_KLIK + 0.2, { radius: 8 }],
  [kotak("pin-belum", "kartu"), "Jendela NikahKit", t("kelola", "Jendela") - 0.1, t("kelola", "dengan") - 0.1, { radius: 10, redup: false }],
  [kotak("pin-belum", "id"), "ID undangan", t("kelola", "dengan"), t("normal") - 0.15, { radius: 6, pad: 6 }],
  [kotak("pin-belum", "bizkartu"), "Belum terhubung: normal untuk Kreator", t("normal"), t("normal", "jangan") - 0.1, { radius: 10 }],
  [kotak("pin-belum", "hubungkan"), "Jangan diklik", t("normal", "jangan"), t("status") - 0.15, { radius: 6 }],
  [kotak("pin-belum", "pin"), "PIN dashboard", t("status", "kartu") - 0.1, t("status", "Tulisannya") - 0.1, { radius: 10 }],
  [kotak("pin-belum", "status"), "Belum punya PIN", t("status", "Tulisannya"), t("buat") - 0.1, { radius: 6, pad: 6 }],
  [kotak("pin-belum", "buat"), "Buat PIN", t("buat"), BUAT_KLIK + 0.2, { radius: 6 }],
  [kotak("pin-dibuat", "angka"), "PIN 6 angka", t("buat", "PIN", true) + 0.6, t("aktif") - 0.3, { radius: 6 }],
  [kotak("pin-aktif", "status"), "PIN aktif", t("aktif", "menulis") - 0.1, t("aktif", "Klik") - 0.1, { radius: 6, pad: 6 }],
  [kotak("pin-aktif", "lihat"), "Lihat PIN", t("aktif", "Klik"), LIHAT_KLIK + 0.2, { radius: 6 }],
  [kotak("pin-lihat", "angka"), "Angkanya tetap sama", t("aktif", "angkanya") - 0.1, t("wa") - 0.15, { radius: 6 }],
  [kotak("pin-lihat", "wa"), "Ikon WhatsApp", t("wa"), WA_KLIK + 0.2, { radius: 6 }],
  [kotak("pin-wa", "pesan"), "WhatsApp dibuka", WA_KLIK + 0.4, t("wa", "WhatsApp", false) + 1.9, { radius: 6, pad: 6 }],
  [kotak("wa-awal", "chat"), "Chat pengantin", t("kirim") - 0.05, CHAT_KLIK + 0.2, { radius: 10 }],
  [kotak("wa-draf", "kirim"), "Kirim", t("kirim", "lalu") - 0.1, KIRIM_KLIK + 0.2, { radius: 22 }],
  [kotak("wa-terkirim", "pin"), "PIN membuka semua data tamu", t("rahasia", "PIN") - 0.1, t("rahasia", "Kirim") - 0.1, { radius: 4, pad: 6 }],
];
const SOROT_HP = [
  [kotak("gerbang", "pin"), "PIN = kunci masuk Dashboard", t("pin", "kunci") - 0.1, t("tanpa") - 0.3, { radius: 12 }],
  [kotak("gerbang", "pin"), "Ketik PIN", t("masuk", "mengetik") - 0.4, t("masuk", "lalu"), { radius: 12 }],
  [kotak("gerbang-pin-6", "masuk"), "Masuk", t("masuk", "lalu"), MASUK_TAP + 0.2, { radius: 24 }],
];
// Penunjuk (jendela): [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 800, 420],
  [BARIS_KLIK, ...tengah(kotak("lp", "nama")), true],
  [t("editor", "tab"), ...tengah(kotak("editor", "tab"))],
  [BAGIKAN_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [t("pengantin", "Kirim") + 0.1, ...tengah(kotak("bagikan", "kirim"))],
  [t("pengantin", "Buka") + 0.1, ...tengah(kotak("bagikan", "dashboard"))],
  [KELOLA_KLIK, ...tengah(kotak("bagikan", "kelola")), true],
  [t("normal", "jangan") + 0.3, ...tengah(kotak("pin-belum", "hubungkan"))],
  [BUAT_KLIK, ...tengah(kotak("pin-belum", "buat")), true],
  [LIHAT_KLIK, ...tengah(kotak("pin-aktif", "lihat")), true],
  [WA_KLIK, ...tengah(kotak("pin-lihat", "wa")), true],
  [CHAT_KLIK, ...tengah(kotak("wa-awal", "chat")), true],
  [KIRIM_KLIK, ...tengah(kotak("wa-draf", "kirim")), true],
];
const KLIK = KURSOR.filter((k) => k[3]);
const KETUK_HP = [[MASUK_TAP, ...tengah(kotak("gerbang-pin-6", "masuk"))]];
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
// Pesan serah terima (teks asli, layar.json pesan) dalam gelembung WhatsApp; bagian yang sedang disebut narasi diberi
// latar oranye muda. Tautan biru, `PIN` sebagai kode sebaris, seperti WhatsApp menampilkannya.
const BAGIAN = [t("isi", "menyapa"), t("isi", "tautan"), t("isi", "Kelola"), t("isi", "PIN-nya"), t("video", "video"), t("video", "ajakan")];
const teksWa = (s) => s.split(/(https:\/\/\S+|`[^`]+`)/).map((p, i) => p.startsWith("https://") ? <span key={i} style={{ color: "#027eb5" }}>{p}</span>
  : p.startsWith("`") ? <span key={i} style={{ fontFamily: "Menlo, monospace", fontSize: "0.92em", background: "rgba(11,20,26,.07)", borderRadius: 4, padding: "1px 5px" }}>{p.slice(1, -1)}</span> : p);
function Pesan() {
  const f = useCurrentFrame(), s = f / FPS, bagian = layar.pesan.split("\n\n");
  const aktif = BAGIAN.findLastIndex((b) => s >= b - 0.05);
  return (
    <div style={{ background: "#efeae2", borderRadius: 18, padding: "20px 22px" }}>
      <div style={{ background: "#d9fdd3", borderRadius: 12, padding: "12px 14px", boxShadow: "0 1px 1px rgba(11,20,26,.13)", font: `400 23px/1.36 ${IOS}`, color: "#111b21" }}>
        {bagian.map((b, i) => (
          <div key={i} style={{ margin: i ? "12px 0 0" : 0, padding: "2px 8px", borderRadius: 8, overflowWrap: "anywhere", transition: "none",
            background: i === aktif ? "rgba(255,111,30,.18)" : "transparent", boxShadow: i === aktif ? `inset 3px 0 0 ${WARNA.oranye}` : "none" }}>{teksWa(b)}</div>
        ))}
      </div>
    </div>
  );
}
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
const PIL_Y = L.panggung.y1 - 110, SAMPING = HX + HW * HS + 48;
const BUKA = [t("buka", "tautan") - 0.1, t("buka", null, true) + 0.2], ISI = [t("isi") - 0.1, t("kirim") - 0.25];
// [ikon, teks, dari, sampai, [x, y] bila di samping halaman HP]
const PIL = [
  [CircleCheck, "Setelah undangan disimpan dan diterbitkan", t("kapan") - 0.05, t("dashboard") - 0.25],
  [Send, "Kirim undangan ke tamu", t("dashboard", "mengirim") - 0.1, t("pin") - 0.25, [SAMPING, L.pusat.y - 150]],
  [MessageSquareText, "Lihat konfirmasi hadir dan ucapan", t("dashboard", "melihat"), t("pin") - 0.25, [SAMPING, L.pusat.y - 40]],
  [CalendarCheck, "Catat tamu yang datang di hari acara", t("dashboard", "mencatat"), t("pin") - 0.25, [SAMPING, L.pusat.y + 70]],
  [LayoutGrid, "Bisnis Nikahin sudah punya Dashboard", t("tanpa", "Bisnis") - 0.1, t("editor") - 0.2],
  [Lock, "Kirim hanya ke pengantin, jangan ke grup", t("rahasia", "Kirim") - 0.05, t("hasil") - 0.2],
  [Sparkles, "Pesan sudah terisi, tinggal pilih chat", t("wa", "WhatsApp", false) + 2.1, t("isi") - 0.3],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, a, b, xy], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} x={xy?.[0]} y={xy ? xy[1] : PIL_Y} />)}
    <Kartu dari={BUKA[0]} sampai={BUKA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Satu pesan WhatsApp untuk pengantin:</div>
      <Butir dari={t("buka", "tautan")} teks="Tautan undangan" />
      <Butir dari={t("buka", "Dashboard")} teks="Tautan Dashboard" />
      <Butir dari={t("buka", "PIN")} teks="PIN Dashboard" />
    </Kartu>
    <Kartu dari={ISI[0]} sampai={ISI[1]} atas={366} lebar={940}>
      <div style={{ font: `800 30px/1.25 ${HURUF}`, color: WARNA.coklat, margin: "-12px 0 14px" }}>Pesan untuk pengantin (sudah terisi)</div>
      <Pesan />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Editor", "Bagikan", "PIN", "WhatsApp", "Masuk"];
export const JUDUL = [
  [0, 0, "Serahkan undangan ke pengantin"],
  [t("kapan"), 0, "Kapan dikerjakan?"],
  [t("dashboard"), 0, "Apa itu Dashboard?"],
  [t("pin"), 0, "Apa itu PIN?"],
  [t("tanpa"), 0, "Dashboard sudah tersedia"],
  [t("editor"), 1, "Buka editor undangan"],
  [t("bagikan"), 2, "Klik Bagikan"],
  [t("pengantin"), 2, "Untuk pengantin"],
  [t("kelola"), 3, "Kelola PIN dashboard"],
  [t("normal"), 3, "Belum terhubung itu normal"],
  [t("status"), 3, "Status PIN"],
  [t("buat"), 3, "Buat PIN"],
  [t("aktif"), 3, "Sudah punya PIN?"],
  [t("wa"), 4, "Kirim lewat WhatsApp"],
  [t("isi"), 4, "Isi pesannya"],
  [t("kirim"), 4, "Kirim ke pengantin"],
  [t("masuk"), 5, "Pengantin masuk Dashboard"],
  [t("rahasia"), 5, "PIN itu rahasia"],
  [t("hasil"), 5, "Siap dipakai pengantin"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...[...KLIK, ...KETUK_HP].map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , a]) => [a, "muncul"]), [BUKA[0], "muncul"], [ISI[0], "muncul"],
  [KELOLA_KLIK + 0.12, "menu"], [KIRIM_KLIK + 0.3, "notifikasi"],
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

export const KreatorSerahkan = () => {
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
              <Ponsel o={h}>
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
