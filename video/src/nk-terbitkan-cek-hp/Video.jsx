// Video panduan member "NikahKit: Simpan & Terbitkan, lalu cek di HP", lanskap 1920x1080 (NkTerbitkanCekHp; dirender 4K
// dengan --scale=2), gaya kreator-minta-kursi: tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Langkah di HP: halaman HP selebar 390 di tengah, sudut
// membulat dan bayangan, tanpa bingkai HP. Panel NikahKit, undangan terbit (tokomu.myscalev.com, bisnis Scalev member
// sendiri), dan pratinjau = tangkapan layar asli (rekam-layar.mjs, layar.json); bingkai editor Scalev dan WhatsApp Web =
// replika dengan data contoh. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang
// langsung jadi galat.
// ponytail: disalin dari kreator-terbitkan/Video.jsx (t/kotak/Bingkai/Kursor/Pil/Kartu/Butir/Selesai/Bunyi/Ponsel/Layar);
// pindahkan ke ui/ saat seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Globe, Link, MonitorSmartphone, RotateCw, ShieldCheck, Smartphone } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-terbitkan-cek-hp";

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
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
// Kotak yang membungkus dua kotak (keduanya dari layar yang sama).
const gabung = (a, b) => { const x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]); return [x, y, Math.max(a[0] + a[2], b[0] + b[2]) - x, Math.max(a[1] + a[3], b[1] + b[3]) - y]; };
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
const URL_HP = "tokomu.myscalev.com/rani-dimas";
const Ponsel = ({ children, o }) => (
  <div style={{ position: "absolute", left: HX, top: LY, width: HW, height: HH + HB, transform: `scale(${HS})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 28,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: HW, height: HB, background: "#fff", borderBottom: "1px solid #e3e3e3", display: "flex", alignItems: "center", gap: 10, padding: "0 12px" }}>
      <div style={{ flex: 1, height: 38, borderRadius: 19, background: "#f1f3f4", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", font: `400 15px ${IOS}`, color: "#1f1f1f" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#444746" strokeWidth="2.2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{URL_HP}
      </div>
      <div style={{ width: 20, height: 20, border: "2px solid #444746", borderRadius: 5, display: "grid", placeItems: "center", font: `600 11px ${IOS}`, color: "#444746" }}>3</div>
      <svg width="4" height="18" viewBox="0 0 4 18"><circle cx="2" cy="2" r="2" fill="#444746" /><circle cx="2" cy="9" r="2" fill="#444746" /><circle cx="2" cy="16" r="2" fill="#444746" /></svg>
    </div>
    <div style={{ position: "absolute", left: 0, top: HB, width: HW, height: HH, overflow: "hidden" }}>{children}</div>
  </div>
);

// ---- Klik ----
const BAGIKAN_KLIK = t("bagikan", "Bagikan") + 0.1, TUTUP_KLIK = t("klik", "Tutup") + 0.2, TERBIT_KLIK = t("klik", "Terbitkan") + 0.15, LAGI_KLIK = t("lagi", "Bagikan") + 0.1;
const SALIN_KLIK = t("salin", "tautan");
const PUTAR_TAP = t("coba", "Putar") + 0.15, KIRIM_TAP = t("coba", "hadir") + 0.2, SELESAI_PROSES = t("klik", "selesai");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk]; layar HP (layar.json hp) tanpa bilah ----
const LAYAR = [
  [0, "editor", "studio"],
  [BAGIKAN_KLIK + 0.3, "bagikan-belum", "studio", "pudar"],
  [TUTUP_KLIK + 0.25, "editor", "studio", "pudar"],
  [TERBIT_KLIK + 0.25, "proses", "studio", "pudar"],
  [SELESAI_PROSES + 0.3, "terbit", "studio", "pudar"],
  [LAGI_KLIK + 0.3, "bagikan", "studio", "pudar"],
  [SALIN_KLIK + 0.3, "bagikan-tersalin", "studio"],
  [t("sendiri", "kirim") - 0.1, "wa-sendiri", "wa", "tab"],
  [t("hp") - 0.1, "hp-sampul", null, "pudar"],
  [t("coba") - 0.15, "hp-video", null, "pudar"],
  [PUTAR_TAP + 0.3, "hp-putar", null, "pudar"],
  [t("coba", "coba") - 0.1, "hp-isi", null, "pudar"],
  [KIRIM_TAP + 0.3, "hp-terkirim", null, "pudar"],
  [t("pratinjau") - 0.2, "pratinjau", "studio", "pudar"],
  [t("lama") - 0.1, "hp-sampul", null, "pudar"],
  [t("lama", "Pastikan") - 0.2, "terbit", "studio", "pudar"],
  [t("lanjut") - 0.1, "bagikan", "studio", "pudar"],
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
const SOROT = [
  [kotak("editor", "alat"), "Dua tombol", t("dua", "kanan") - 0.1, t("dua", "Simpan,") - 0.1, { radius: 8 }],
  [kotak("editor", "simpan"), "Simpan", t("dua", "Simpan,"), t("dua", "Simpan", true) + 0.9, { radius: 6 }],
  [kotak("editor", "terbitkan"), "Simpan & Terbitkan", t("dua", "Terbitkan") - 0.6, t("simpan") - 0.1, { radius: 6 }],
  [kotak("editor", "simpan"), "Hanya menyimpan isi halaman", t("simpan"), t("simpan", "Tamu") - 0.05, { radius: 6 }],
  [kotak("editor", "simpan"), "Tamu belum bisa melihat", t("simpan", "Tamu"), t("terbit") - 0.2, { radius: 6 }],
  [kotak("editor", "terbitkan"), "Simpan + tayang di alamat publik", t("terbit"), t("terbit", "Ucapan") - 0.2, { radius: 6 }],
  [kotak("editor", "foot"), "Tersimpan", t("tersimpan", "kaki") - 0.1, t("tersimpan", "Artinya") - 0.1, { radius: 4, pad: 4 }],
  [kotak("editor", "foot"), "Sudah ditulis ke editor", t("tersimpan", "Artinya"), t("tersimpan", "tapi") - 0.1, { radius: 4, pad: 4 }],
  [kotak("editor", "foot"), "Belum tentu disimpan Scalev", t("tersimpan", "tapi"), t("bagikan") - 0.2, { radius: 4, pad: 4 }],
  [kotak("editor", "bagikan"), "Bagikan", t("bagikan") - 0.1, BAGIKAN_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("bagikan-belum", "kuning"), "Belum disimpan Scalev", t("bagikan", "Ada") - 0.1, t("bagikan", "Berarti") - 0.1, { radius: 6 }],
  [kotak("bagikan-belum", "kuning"), "Tamu masih melihat versi lama", t("bagikan", "Berarti"), t("klik") - 0.2, { radius: 6 }],
  [kotak("bagikan-belum", "tutup"), "Tutup", t("klik") - 0.05, TUTUP_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("editor", "terbitkan"), "Simpan & Terbitkan", TUTUP_KLIK + 0.3, TERBIT_KLIK + 0.2, { radius: 6 }],
  [kotak("proses", "terbitkan"), "Tunggu sampai selesai", t("klik", "lalu") - 0.1, SELESAI_PROSES + 0.2, { radius: 6 }],
  [kotak("terbit", "bagikan"), "Bagikan", t("lagi") - 0.1, LAGI_KLIK + 0.2, { radius: 8, pad: 4 }],
  // Bagian atas badan dialog (tempat tulisan kuning tadi) sampai kolom Nama tamu, di layar Bagikan sesudah terbit.
  [gabung(kotak("bagikan", "badan").slice(0, 2).concat([kotak("bagikan", "badan")[2], 1]), kotak("bagikan", "field")), "Tulisan kuning sudah hilang", t("lagi", "Tulisan") - 0.1, t("salin") - 0.2, { radius: 6 }],
  [kotak("bagikan", "salin"), "Salin tautan umum", t("salin") - 0.05, SALIN_KLIK + 0.2, { radius: 8 }],
  [kotak("bagikan-tersalin", "tersalin"), "Tersalin", t("salin", "Tersalin") - 0.1, t("salin", "yaitu") - 0.1, { radius: 6, pad: 6 }],
  [kotak("wa-sendiri", "gelembung"), "Tautan di chat sendiri", t("sendiri", "tautannya") - 0.1, t("hp") - 0.25, { radius: 10 }],
  [kotak("pratinjau", "catatan"), "Pratinjau: aktif setelah terbit", t("pratinjau", "Pratinjau") - 0.1, t("pratinjau", "Itu") - 0.1, { radius: 8, pad: 6 }],
  [kotak("terbit", "terbitkan"), "Simpan & Terbitkan", t("lama", "klik") - 0.1, t("lama", "bukan") - 0.1, { radius: 6 }],
  [kotak("terbit", "simpan"), "Bukan hanya Simpan", t("lama", "bukan"), t("lama", "lalu") - 0.05, { radius: 6 }],
  [kotak("terbit", "terbitkan"), "Ubah isi? Klik lagi", t("ubah", "klik") - 0.15, t("lanjut") - 0.3, { radius: 6 }],
  [kotak("bagikan", "tamu"), "Salin tautan tamu", t("lanjut", "Salin") - 0.1, t("lanjut", "nama") - 0.1, { radius: 8 }],
  [kotak("bagikan", "nama"), "Nama tamu masuk ke tautan", t("lanjut", "nama"), t("tutup") - 0.25, { radius: 8 }],
];
const SOROT_HP = [
  [kotak("hp-video", "putar"), "Putar video", t("coba") - 0.05, PUTAR_TAP + 0.2, { radius: 10 }],
  [kotak("hp-isi", "ucapan"), "Ucapan & doa", t("coba", "ucapan") - 0.1, t("coba", "hadir") - 0.1, { radius: 10 }],
  [kotak("hp-isi", "kirim"), "Kirim", t("coba", "hadir"), KIRIM_TAP + 0.2, { radius: 20 }],
  [kotak("hp-terkirim", "terima"), "Berhasil terkirim", t("coba", "Kalau") - 0.1, t("pratinjau") - 0.3, { radius: 12 }],
];
// Penunjuk (jendela): [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 800, 420],
  [t("dua", "Simpan,"), ...tengah(kotak("editor", "simpan"))],
  [t("dua", "Terbitkan"), ...tengah(kotak("editor", "terbitkan"))],
  [t("tersimpan", "kaki") + 0.3, ...tengah(kotak("editor", "foot"))],
  [BAGIKAN_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [TUTUP_KLIK, ...tengah(kotak("bagikan-belum", "tutup")), true],
  [TERBIT_KLIK, ...tengah(kotak("editor", "terbitkan")), true],
  [LAGI_KLIK, ...tengah(kotak("terbit", "bagikan")), true],
  [SALIN_KLIK, ...tengah(kotak("bagikan", "salin")), true],
  [t("sendiri", "tautannya") + 0.4, ...tengah(kotak("wa-sendiri", "gelembung"))],
  [t("pratinjau", "Pratinjau"), ...tengah(kotak("pratinjau", "catatan"))],
  [t("lama", "klik"), ...tengah(kotak("terbit", "terbitkan"))],
  [t("lama", "bukan"), ...tengah(kotak("terbit", "simpan"))],
  [t("ubah", "klik"), ...tengah(kotak("terbit", "terbitkan"))],
  [t("lanjut", "Salin"), ...tengah(kotak("bagikan", "tamu"))],
];
const KLIK = KURSOR.filter((k) => k[3]);
const KETUK_HP = [[PUTAR_TAP, ...tengah(kotak("hp-video", "putar"))], [KIRIM_TAP, ...tengah(kotak("hp-isi", "kirim"))]];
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 240, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Undangan") + 0.9);
  if (f < a || f > b + 8) return null;
  const o = antara(f, a, a + 10, 0, 1, lepas) * (1 - antara(f, b, b + 8, 0, 1));
  return (
    <div style={{ position: "absolute", left: pusat.x - 130, top: pusat.y - 130, width: 260, height: 260, borderRadius: "50%", background: WARNA.hijau, display: "grid", placeItems: "center",
      opacity: o, transform: `scale(${0.6 + 0.4 * o})`, boxShadow: "0 26px 60px rgba(31,122,63,.35)" }}>
      <svg width="150" height="150" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22" strokeDashoffset={22 * (1 - antara(f, a + 4, a + 16, 0, 1))} /></svg>
    </div>
  );
}
const PIL_Y = L.panggung.y1 - 110, SAMPING = [HX + HW * HS + 48, L.pusat.y - 40];
const KAPAN = [t("kapan") - 0.1, t("tersimpan") - 0.3];
const PIL = [
  [Globe, "Ucapan, RSVP, dan video jalan setelah terbit", t("terbit", "Ucapan") - 0.1, t("kapan") - 0.4],
  [Link, "tokomu.myscalev.com/rani-dimas", t("salin", "yaitu") - 0.1, t("sendiri") - 0.2],
  [ShieldCheck, "Cek sendiri dulu sebelum disebar", t("sendiri") - 0.05, t("sendiri", "kirim") - 0.2],
  [Smartphone, "Tampilan yang dilihat tamu", t("hp", "Begini") - 0.1, t("coba") - 0.3, SAMPING],
  [MonitorSmartphone, "Selalu cek di alamat publik", t("pratinjau", "Itu") - 0.05, t("lama") - 0.25],
  [Smartphone, "Di HP masih versi lama?", t("lama") - 0.05, t("lama", "Pastikan") - 0.3, SAMPING],
  [RotateCw, "Lalu muat ulang halaman di HP", t("lama", "lalu") - 0.05, t("ubah") - 0.2],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, a, b, xy], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} x={xy?.[0]} y={xy ? xy[1] : PIL_Y} />)}
    <Kartu dari={KAPAN[0]} sampai={KAPAN[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Terbitkan kalau sudah:</div>
      <Butir dari={t("kapan", "lengkap")} teks="Isi undangan lengkap" />
      <Butir dari={t("kapan", "foto")} teks="Foto sudah benar" />
      <Butir dari={t("kapan", "musik")} teks="Musik sudah benar" />
      <Butir dari={t("kapan", "acaranya")} teks="Acara sudah benar" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Tombol", "Terbitkan", "Salin", "Cek di HP", "Bagikan"];
export const JUDUL = [
  [0, 0, "Simpan & Terbitkan"],
  [t("dua"), 1, "Dua tombol di editor"],
  [t("simpan"), 1, "Simpan"],
  [t("terbit"), 1, "Simpan & Terbitkan"],
  [t("kapan"), 1, "Kapan diterbitkan?"],
  [t("tersimpan"), 2, "Tunggu Tersimpan"],
  [t("bagikan"), 2, "Cek di Bagikan"],
  [t("klik"), 2, "Klik Simpan & Terbitkan"],
  [t("lagi"), 3, "Tulisan kuning hilang"],
  [t("salin"), 3, "Salin tautan umum"],
  [t("sendiri"), 4, "Kirim ke WhatsApp sendiri"],
  [t("hp"), 4, "Buka di HP"],
  [t("coba"), 4, "Coba video, ucapan, dan RSVP"],
  [t("pratinjau"), 4, "Pratinjau editor"],
  [t("lama"), 4, "Masih versi lama?"],
  [t("ubah"), 4, "Mengubah setelah terbit"],
  [t("lanjut"), 5, "Berikutnya: bagikan ke tamu"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...[...KLIK, ...KETUK_HP].map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , a]) => [a, "muncul"]), [KAPAN[0], "muncul"],
  [SELESAI_PROSES, "notifikasi"],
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

export const NkTerbitkanCekHp = () => {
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
