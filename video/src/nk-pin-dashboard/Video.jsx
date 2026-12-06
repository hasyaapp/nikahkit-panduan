// Video panduan "NikahKit: Buat PIN dashboard", lanskap 1920x1080 (NkPinDashboard; dirender 4K dengan --scale=2), gaya
// kreator-minta-kursi (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit (Bagikan), jendela PIN (pin.html) dan pesan
// serah terima (teks asli dari tombol WhatsApp pin.js) = tangkapan layar asli (nk-bagikan-undangan/rekam-layar.mjs
// pin-dashboard, layar.json); bingkai editor Scalev dan WhatsApp Web = replika dengan data contoh
// (nk-bagikan-undangan/replika.mjs). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-pin-dashboard` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Kursor/Pil/Kartu/Butir/Pesan/Selesai/Bunyi disalin dari kreator-serahkan/Video.jsx; pindahkan ke
// ui/ saat seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, CircleX, Copy, KeyRound, Lock, ShieldAlert, Users } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-pin-dashboard";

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
const BAGIKAN_KLIK = t("editor", "Bagikan") + 0.1, GULIR = t("gulir", "Gulir") + 0.4, KELOLA_KLIK = t("kelola", "dashboard") - 0.05;
const BUAT_KLIK = t("buat", "PIN.") + 0.05, WA_KLIK = t("wa", "samping") + 0.4, KE_WA = t("dibuka", "WhatsApp") + 0.7;
const CHAT_KLIK = t("chat", "pengantin") + 0.1, KIRIM_KLIK = t("kirim", "kirim") + 0.1, KEMBALI = t("salin", "Kembali") + 0.2, SALIN_KLIK = t("salin", "Salin") + 0.4;
const LIHAT_KLIK = t("lupa", "Lihat") + 0.35;

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "editor", "studio"],
  [BAGIKAN_KLIK + 0.3, "bagikan", "studio", "pudar"],
  [GULIR, "bagikan-pin", "studio", "pudar"],
  [KELOLA_KLIK + 0.3, "pin-belum", "studio", "pudar"],
  [BUAT_KLIK + 0.3, "pin-dibuat", "studio", "pudar"],
  [WA_KLIK + 0.3, "pin-wa", "studio"],
  [KE_WA, "wa-awal", "wa", "tab"],
  [CHAT_KLIK + 0.3, "wa-draf", "wa", "pudar"],
  [KIRIM_KLIK + 0.3, "wa-terkirim", "wa", "pudar"],
  [KEMBALI, "pin-wa", "studio", "tab"],
  [SALIN_KLIK + 0.2, "pin-salin", "studio"],
  [t("lupa") - 0.1, "pin-aktif", "studio", "pudar"],
  [LIHAT_KLIK + 0.3, "pin-lihat", "studio", "pudar"],
  [t("rahasia") - 0.1, "wa-terkirim", "wa", "tab"],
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
const PIN_BAGIAN = gabung(kotak("bagikan-pin", "pinjudul"), kotak("bagikan-pin", "pinhint"));
const SOROT = [
  [kotak("editor", "tab"), "Tab NikahKit", t("editor", "tab") - 0.1, t("editor", "klik") - 0.1, { radius: 6, pad: 6 }],
  [kotak("editor", "bagikan"), "Bagikan", t("editor", "klik") - 0.05, BAGIKAN_KLIK + 0.2, { radius: 8, pad: 4 }],
  [PIN_BAGIAN, "PIN dashboard", GULIR + 0.3, t("kelola") - 0.1, { radius: 8, pad: 6 }],
  [kotak("bagikan-pin", "kelola"), "Kelola PIN dashboard", t("kelola") - 0.05, KELOLA_KLIK + 0.2, { radius: 8 }],
  [kotak("pin-belum", "kartu"), "Jendela NikahKit", t("kelola", "Jendela") - 0.1, t("isi") - 0.1, { radius: 10, redup: false }],
  [kotak("pin-belum", "id"), "ID undangan", t("isi", "ID") - 0.1, t("isi", "Paket") - 0.1, { radius: 6, pad: 6 }],
  [kotak("pin-belum", "paket"), "Paket", t("isi", "Paket") - 0.05, t("isi", "PIN") - 0.1, { radius: 6, pad: 6 }],
  [kotak("pin-belum", "pin"), "PIN dashboard", t("isi", "PIN") - 0.05, t("isi", "Bisnis") - 0.1, { radius: 10 }],
  [kotak("pin-belum", "bizkartu"), "Bisnis yang dihubungkan", t("isi", "Bisnis") - 0.05, t("status") - 0.1, { radius: 10 }],
  [kotak("pin-belum", "status"), "Belum punya PIN", t("status", "Tulisannya") - 0.1, t("buat") - 0.1, { radius: 6, pad: 6 }],
  [kotak("pin-belum", "buat"), "Buat PIN", t("buat") - 0.05, BUAT_KLIK + 0.2, { radius: 6 }],
  [kotak("pin-dibuat", "angka"), "PIN 6 angka", BUAT_KLIK + 0.6, t("buat", "pesan") - 0.1, { radius: 6 }],
  [kotak("pin-dibuat", "pesan"), "PIN dibuat", t("buat", "pesan"), t("wa") - 0.1, { radius: 6, pad: 4 }],
  [kotak("pin-dibuat", "wa"), "Ikon WhatsApp", t("wa", "Klik") - 0.1, WA_KLIK + 0.2, { radius: 6 }],
  [kotak("pin-wa", "pesan"), "WhatsApp dibuka", WA_KLIK + 0.5, KE_WA - 0.1, { radius: 6, pad: 4 }],
  [kotak("wa-awal", "chat"), "Chat pengantin", t("chat") - 0.05, CHAT_KLIK + 0.2, { radius: 10 }],
  [kotak("wa-draf", "kirim"), "Kirim", t("kirim", "lalu") - 0.1, KIRIM_KLIK + 0.2, { radius: 22 }],
  [kotak("pin-wa", "salin"), "Salin PIN", t("salin", "klik") - 0.1, SALIN_KLIK + 0.2, { radius: 6, pad: 6 }],
  [kotak("pin-salin", "pesan"), "PIN tersalin.", t("salin", "Muncul") - 0.1, t("lupa") - 0.15, { radius: 6, pad: 4 }],
  [kotak("pin-aktif", "lihat"), "Lihat PIN", t("lupa", "Buka") - 0.1, LIHAT_KLIK + 0.2, { radius: 6 }],
  [kotak("pin-lihat", "angka"), "Angkanya tetap sama", t("lupa", "Angkanya") - 0.1, t("bocor") - 0.1, { radius: 6 }],
  [kotak("pin-lihat", "baru"), "Buat PIN baru", t("bocor", "Klik") - 0.1, t("rahasia") - 0.15, { radius: 6 }],
  [kotak("wa-terkirim", "pin"), "Hanya untuk pengantin", t("rahasia", "PIN") - 0.1, t("rahasia", "Untuk") - 0.1, { radius: 4, pad: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 820, 420],
  [t("editor", "tab") + 0.3, ...tengah(kotak("editor", "tab"))],
  [BAGIKAN_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [GULIR + 0.6, ...tengah(kotak("bagikan-pin", "pinjudul"))],
  [KELOLA_KLIK, ...tengah(kotak("bagikan-pin", "kelola")), true],
  [t("isi", "Bisnis") + 0.4, ...tengah(kotak("pin-belum", "bizkartu"))],
  [BUAT_KLIK, ...tengah(kotak("pin-belum", "buat")), true],
  [WA_KLIK, ...tengah(kotak("pin-dibuat", "wa")), true],
  [CHAT_KLIK, ...tengah(kotak("wa-awal", "chat")), true],
  [KIRIM_KLIK, ...tengah(kotak("wa-draf", "kirim")), true],
  [SALIN_KLIK, ...tengah(kotak("pin-wa", "salin")), true],
  [LIHAT_KLIK, ...tengah(kotak("pin-aktif", "lihat")), true],
  [t("bocor", "Klik") + 0.2, ...tengah(kotak("pin-lihat", "baru"))],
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
const Butir = ({ dari, teks, Ikon = CircleCheck, warna = WARNA.hijau }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
// Pesan serah terima (teks asli, layar.json pesan) dalam gelembung WhatsApp; bagian yang sedang disebut narasi diberi
// latar oranye muda. Tautan biru, `PIN` sebagai kode sebaris, seperti WhatsApp menampilkannya.
const BAGIAN = [t("chat", "sapaan"), t("chat", "tautan"), t("chat", "Kelola"), t("chat", "PIN"), t("chat", "video"), t("chat", "penutup")];
const teksWa = (s) => s.split(/(https:\/\/\S+|`[^`]+`)/).map((p, i) => p.startsWith("https://") ? <span key={i} style={{ color: "#027eb5" }}>{p}</span>
  : p.startsWith("`") ? <span key={i} style={{ fontFamily: "Menlo, monospace", fontSize: "0.92em", background: "rgba(11,20,26,.07)", borderRadius: 4, padding: "1px 5px" }}>{p.slice(1, -1)}</span> : p);
function Pesan() {
  const f = useCurrentFrame(), s = f / FPS, bagian = layar.pesan.split("\n\n");
  const aktif = BAGIAN.findLastIndex((b) => s >= b - 0.05);
  return (
    <div style={{ background: "#efeae2", borderRadius: 18, padding: "20px 22px" }}>
      <div style={{ background: "#d9fdd3", borderRadius: 12, padding: "12px 14px", boxShadow: "0 1px 1px rgba(11,20,26,.13)", font: `400 23px/1.36 ${IOS}`, color: "#111b21" }}>
        {bagian.map((b, i) => (
          <div key={i} style={{ margin: i ? "12px 0 0" : 0, padding: "2px 8px", borderRadius: 8, overflowWrap: "anywhere",
            background: i === aktif ? "rgba(255,111,30,.18)" : "transparent", boxShadow: i === aktif ? `inset 3px 0 0 ${WARNA.oranye}` : "none" }}>{teksWa(b)}</div>
        ))}
      </div>
    </div>
  );
}
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Pengantin") + 0.9);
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
const KENAPA = [t("kenapa") - 0.1, t("syarat") - 0.2], ISI = [t("chat", "Pesannya") - 0.1, t("kirim") - 0.2];
const PIL = [
  [KeyRound, "6 angka, satu PIN untuk tiap undangan", t("apa", "enam") - 0.1, t("kenapa") - 0.25],
  [CircleCheck, "Undangan tersimpan, Dashboard pasangan terpasang", t("syarat", "pastikan") - 0.1, t("editor") - 0.25],
  [Copy, "Pesan yang sama juga tersalin", t("dibuka", "sama") - 0.5, t("chat") - 0.25],
  [ShieldAlert, "PIN lama langsung tidak berlaku", t("bocor", "lama") - 0.4, t("rahasia") - 0.25],
  [Lock, "Kirim hanya ke pengantin", t("rahasia", "Kirim") - 0.1, t("rahasia", "Untuk") - 0.15],
  [Users, "Penerima tamu: pakai kode staff, bukan PIN", t("rahasia", "Untuk") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Tanpa PIN, pengantin tidak bisa:</div>
      <Butir dari={t("kenapa", "mengirim")} teks="Mengirim undangan" Ikon={CircleX} warna={WARNA.oranyeTua} />
      <Butir dari={t("kenapa", "melihat")} teks="Melihat konfirmasi hadir" Ikon={CircleX} warna={WARNA.oranyeTua} />
      <Butir dari={t("kenapa", "membaca")} teks="Membaca ucapan" Ikon={CircleX} warna={WARNA.oranyeTua} />
    </Kartu>
    <Kartu dari={ISI[0]} sampai={ISI[1]} atas={366} lebar={940}>
      <div style={{ font: `800 30px/1.25 ${HURUF}`, color: WARNA.coklat, margin: "-12px 0 14px" }}>Pesan untuk pengantin (sudah terisi)</div>
      <Pesan />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Bagikan", "Kelola PIN", "Buat PIN", "WhatsApp", "Lupa PIN"];
export const JUDUL = [
  [0, 0, "Buat PIN dashboard"],
  [t("apa"), 0, "Apa itu PIN dashboard?"],
  [t("kenapa"), 0, "Kenapa perlu PIN?"],
  [t("syarat"), 0, "Sebelum mulai"],
  [t("editor"), 1, "Buka Bagikan"],
  [t("gulir"), 1, "Bagian PIN dashboard"],
  [t("kelola"), 2, "Kelola PIN dashboard"],
  [t("isi"), 2, "Isi jendela NikahKit"],
  [t("status"), 3, "Status PIN"],
  [t("buat"), 3, "Buat PIN"],
  [t("wa"), 4, "Kirim lewat WhatsApp"],
  [t("chat"), 4, "Isi pesannya"],
  [t("kirim"), 4, "Kirim ke pengantin"],
  [t("salin"), 4, "Salin PIN saja"],
  [t("lupa"), 5, "Pengantin lupa PIN?"],
  [t("bocor"), 5, "PIN bocor?"],
  [t("rahasia"), 5, "PIN itu rahasia"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , a]) => [a, "muncul"]), [KENAPA[0], "muncul"], [ISI[0], "muncul"],
  [KELOLA_KLIK + 0.12, "menu"], [KIRIM_KLIK + 0.3, "notifikasi"],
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

export const NkPinDashboard = () => {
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
