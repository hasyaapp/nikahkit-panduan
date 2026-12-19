// Video panduan "NikahKit: Cek tampilan tamu lewat Bagikan", lanskap 1920x1080 (NkBagikanUndangan; dirender 4K dengan
// --scale=2), gaya kreator-minta-kursi (keputusan founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome
// 1280 x 800 penuh di tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit (Bagikan) dan undangan
// demo Rani & Dimas sebagai tab tamu = tangkapan layar asli (rekam-layar.mjs bagikan-undangan, layar.json); bingkai editor
// Scalev = replika dengan data contoh (replika.mjs). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi
// baru cukup `node alat/waktu.mjs nk-bagikan-undangan` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/Layar/Kursor/Pil/Selesai/Bunyi disalin dari kreator-template/Video.jsx; pindahkan ke ui/ saat
// seri berikutnya memakainya juga.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Link, Lock, MessageCircle, ShieldCheck, Users, Video as IkonVideo } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-bagikan-undangan";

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
const L = { ...TATA.lanskap, langkah: { x0: 460, x1: 1460, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const BAGIKAN_KLIK = t("bagikan", "Bagikan") + 0.1, SIMPAN_KLIK = t("simpan", "Simpan") + 0.1, NAMA_KLIK = t("nama", "Hapus");
const KETIK = [t("nama", "Budi"), t("nama", "Budi", true), t("nama", "Santoso"), t("nama", "Santoso", true)];
const LIHAT_KLIK = t("lihat", "Lihat") + 0.1, KEMBALI = t("kembali", "Kembali") + 0.2, SALIN_KLIK = t("salin", "Salin") + 0.1, UMUM_KLIK = t("umum", "Salin") + 0.1;
const GULIR = t("pengantin", "Gulir") + 0.4;
// Tersalin. tampil 2,2 detik di panel; di video ditahan sampai narasi selesai menyebutnya.
const TERSALIN = Math.max(SALIN_KLIK + 2.35, t("salin", "Tersalin", true) + 0.4);

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "editor", "studio"],
  [BAGIKAN_KLIK + 0.3, "bagikan-belum", "studio", "pudar"],
  [SIMPAN_KLIK + 0.15, "bagikan-menyimpan", "studio"],
  [SIMPAN_KLIK + 1.1, "bagikan", "studio", "pudar"],
  [NAMA_KLIK + 0.2, "nama-0", "studio"],
  ...KETIK.map((s, i) => [s + 0.05, "nama-" + (i + 1), "studio"]),
  [LIHAT_KLIK + 0.4, "tamu", "tamu", "tab"],
  [KEMBALI, "kembali", "studio-tamu", "tab"],
  [SALIN_KLIK + 0.15, "tersalin-tamu", "studio-tamu"],
  [TERSALIN, "kembali", "studio-tamu"],
  [UMUM_KLIK + 0.15, "tersalin-umum", "studio-tamu"],
  [UMUM_KLIK + 2.35, "kembali", "studio-tamu"],
  [GULIR, "pengantin", "studio-tamu", "pudar"],
  [t("belum") - 0.1, "pengantin-belum", "studio-tamu", "pudar"],
  [t("khusus") - 0.1, "pengantin", "studio-tamu", "pudar"],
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
const TAUTAN = gabung(kotak("nama-4", "nama"), kotak("nama-4", "url"));
const SOROT = [
  [kotak("editor", "tab"), "Tab NikahKit", t("editor", "tab") - 0.1, t("bagikan") - 0.15, { radius: 6, pad: 6 }],
  [kotak("editor", "bagikan"), "Bagikan", t("bagikan", "klik") - 0.1, BAGIKAN_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("bagikan-belum", "kuning"), "Perubahan belum disimpan", t("kuning", "tulisan") - 0.1, t("simpan") - 0.1, { radius: 6, pad: 4 }],
  [kotak("bagikan-belum", "terbitkan"), "Simpan & Terbitkan", t("simpan") - 0.05, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [kotak("bagikan", "nama"), "Nama tamu", t("nama", "kolom") - 0.1, NAMA_KLIK + 0.1, { radius: 6 }],
  [TAUTAN, "Nama tamu masuk ke tautan", t("tautan") - 0.05, t("lihat") - 0.15, { radius: 6, pad: 6 }],
  [kotak("nama-4", "lihat"), "Lihat sebagai tamu", t("lihat") - 0.05, LIHAT_KLIK + 0.2, { radius: 6 }],
  [kotak("tamu", "tamu"), "Budi Santoso di sampul", t("lihat", "nama") - 0.1, KEMBALI - 0.2, { radius: 14, pad: 6 }],
  [kotak("kembali", "salin"), "Salin tautan tamu", t("salin") - 0.05, SALIN_KLIK + 0.2, { radius: 6 }],
  [kotak("tersalin-tamu", "tersalin"), "Tersalin.", SALIN_KLIK + 0.4, TERSALIN - 0.1, { radius: 4, pad: 6, sisi: "bawah" }],
  [kotak("kembali", "umum"), "Salin tautan umum", t("umum", "Klik") - 0.1, UMUM_KLIK + 0.6, { radius: 6 }],
  [gabung(kotak("pengantin", "pengantin"), kotak("pengantin", "masuk")), "Untuk pengantin", GULIR + 0.4, t("belum") - 0.15, { radius: 8, pad: 6 }],
  [kotak("pengantin-belum", "pasang"), "Belum ada Dashboard pasangan", t("belum") + 0.1, t("khusus") - 0.15, { radius: 6, pad: 4 }],
  [gabung(kotak("pengantin", "khusus"), kotak("pengantin", "sakelar")), "Undangan khusus", t("khusus", "Undangan") - 0.1, t("hasil") - 0.2, { radius: 8, pad: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 820, 420],
  [t("editor", "tab") + 0.3, ...tengah(kotak("editor", "tab"))],
  [BAGIKAN_KLIK, ...tengah(kotak("editor", "bagikan")), true],
  [t("kuning", "tulisan") + 0.3, ...tengah(kotak("bagikan-belum", "kuning"))],
  [SIMPAN_KLIK, ...tengah(kotak("bagikan-belum", "terbitkan")), true],
  [NAMA_KLIK, ...tengah(kotak("bagikan", "nama")), true],
  [t("tautan") + 0.5, ...tengah(kotak("nama-4", "url"))],
  [LIHAT_KLIK, ...tengah(kotak("nama-4", "lihat")), true],
  [KEMBALI + 0.5, ...tengah(kotak("kembali", "lihat"))],
  [SALIN_KLIK, ...tengah(kotak("kembali", "salin")), true],
  [UMUM_KLIK, ...tengah(kotak("kembali", "umum")), true],
  [GULIR + 0.6, ...tengah(kotak("pengantin", "kirim"))],
  [t("pengantin", "Buka") + 0.1, ...tengah(kotak("pengantin", "dashboard"))],
  [t("khusus", "Undangan") + 0.2, ...tengah(kotak("pengantin", "sakelar"))],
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
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("hasil") - 0.05), b = fr(t("hasil", "Sekarang") + 0.9);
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
const PIL = [
  [ShieldCheck, "Nama tamu benar, isinya versi terbaru", t("kenapa", "pastikan") - 0.1, t("syarat") - 0.25],
  [Link, "Slug terisi dan sudah disimpan di Scalev", t("syarat", "halaman") - 0.1, t("editor") - 0.25],
  [MessageCircle, "Tinggal tempel di chat WhatsApp tamu", t("salin", "tinggal") - 0.3, t("umum") - 0.25],
  [Users, "Tanpa nama tamu, misalnya untuk grup", t("umum", "tanpa") - 0.1, t("umum", "Klik") - 0.15],
  [IkonVideo, "Caranya: video Pasang Dashboard pasangan", t("belum", "Caranya") - 0.1, t("khusus") - 0.25],
  [Lock, "Tautan tamu dibuat pengantin di Dashboard, menu Kirim", t("khusus", "tamunya") - 0.1, t("hasil") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Editor", "Bagikan", "Nama tamu", "Lihat", "Salin", "Pengantin"];
export const JUDUL = [
  [0, 0, "Cek tampilan tamu lewat Bagikan"],
  [t("kenapa"), 0, "Kenapa dicek dulu?"],
  [t("syarat"), 0, "Syaratnya"],
  [t("editor"), 1, "Buka editor undangan"],
  [t("bagikan"), 2, "Klik Bagikan"],
  [t("kuning"), 2, "Ada tulisan kuning?"],
  [t("simpan"), 2, "Terbitkan dulu"],
  [t("nama"), 3, "Ketik nama tamu"],
  [t("tautan"), 3, "Tautan ikut berubah"],
  [t("lihat"), 4, "Lihat sebagai tamu"],
  [t("kembali"), 4, "Kembali ke editor"],
  [t("salin"), 5, "Salin tautan tamu"],
  [t("umum"), 5, "Salin tautan umum"],
  [t("pengantin"), 6, "Untuk pengantin"],
  [t("belum"), 6, "Tombolnya belum ada?"],
  [t("khusus"), 6, "Undangan khusus"],
  [t("hasil"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , dari]) => [dari, "muncul"]),
  [t("hasil") - 0.05, "selesai"],
];
const Bunyi = () => BUNYI.map(([s, jenis], i) => (
  <Sequence key={i} from={Math.max(0, fr(s))} durationInFrames={fr(2)} layout="none">
    <Audio src={staticFile("sounds/" + SFX[jenis])} volume={VOLUME[jenis]} />
  </Sequence>
));

// ---- Komposisi ----
const POTONGAN = potong(waktu.kalimat);
export const DURASI = Math.ceil((waktu.durasi + 1.2) * FPS);

export const NkBagikanUndangan = () => {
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
