// Video panduan "Kreator Nikahin: Isi Profil merek", lanskap 1920x1080 (KreatorProfilMerek; dirender 4K dengan --scale=2), gaya
// Minta kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah,
// garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit dan Landing = tangkapan layar asli
// (../kreator-landing/rekam-layar.mjs, layar.json): panel nikahkit/dist di editor Scalev tiruan dengan data contoh Rina WO.
// Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Selesai/Kursor/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat
// seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ArrowRight, Repeat, Store } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-profil-merek";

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
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);

// ---- Klik ----
const NK_KLIK = t("template", "NikahKit"), TPL_KLIK = t("template", "Template");
const MK_KLIK = t("marketing", "Marketing"), NAMA_KLIK = t("nama", "Isi"), WA_KLIK = t("wa", "Isi");
const FOTO_KLIK = t("logo", "Pilih") + 0.1, LOGO_KLIK = t("logo", "gambarnya"), PAKAI_KLIK = t("logo", "Media", true) - 0.05;
const SIMPAN_KLIK = t("simpan", "Simpan"), BUKA_KLIK = t("ubah", "Buka"), UBAH_KLIK = t("ubah", "ubah"), SIMPAN2_KLIK = t("ubah", "Simpan");
const PERBARUI_KLIK = t("perbarui", "Perbarui") + 0.1;
// Ketik bertahap: gambar mk-<isian>-1..n tersebar rata dari `dari` sampai `sampai`.
const ketik = (isian, n, dari, sampai) => Array.from({ length: n }, (_, i) => [dari + ((sampai - dari) * i) / (n - 1), `mk-${isian}-${i + 1}`, "studio"]);

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "mk-logo", "studio"],
  [t("kenapa") - 0.2, "landing-atas", "landing", "tab"],
  [t("kenapa", "pertanyaannya") - 0.1, "landing-kaki", "landing", "pudar"],
  [t("sebelum") - 0.3, "studio-kode", "studio", "tab"],
  [NK_KLIK + 0.2, "studio-template", "studio", "pudar"],
  [MK_KLIK + 0.2, "mk-kosong", "studio", "pudar"],
  ...ketik("nama", 4, t("nama", "Rina"), t("nama", "WO", true)),
  ...ketik("wa", 5, t("wa", "nomormu"), t("wa", "sendiri", true)),
  [FOTO_KLIK + 0.2, "mk-media", "studio", "pudar"],
  [LOGO_KLIK + 0.15, "mk-media-pilih", "studio"],
  [PAKAI_KLIK + 0.2, "mk-logo", "studio", "pudar"],
  [SIMPAN_KLIK + 0.25, "mk-terisi", "studio", "pudar"],
  [t("kartu", "kartu") - 0.4, "mk-kartu", "studio", "pudar"],
  [BUKA_KLIK + 0.2, "mk-ubah", "studio", "pudar"],
  [UBAH_KLIK + 0.2, "mk-ubah-wa", "studio"],
  [SIMPAN2_KLIK + 0.25, "mk-terisi", "studio", "pudar"],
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
const SOROT = [
  [kotak("mk-logo", "nama"), "Nama bisnis", t("buka", "nama") - 0.1, t("buka", "nomor") - 0.1, { radius: 6 }],
  [kotak("mk-logo", "wa"), "Nomor WhatsApp", t("buka", "nomor"), t("buka", "logo") - 0.1, { radius: 6 }],
  [kotak("mk-logo", "logo"), "Logo", t("buka", "logo"), t("kenapa") - 0.3, { radius: 8 }],
  [kotak("landing-atas", "nama"), "Nama merekmu", t("kenapa", "klien") - 0.1, t("kenapa", "pertanyaannya") - 0.2, { radius: 12 }],
  [kotak("landing-kaki", "wa"), "Pertanyaan masuk ke WhatsApp-mu", t("kenapa", "pertanyaannya") + 0.3, t("sekali") - 0.2, { radius: 8 }],
  [kotak("studio-kode", "judul"), "Halaman HTML khusus Landing", t("sebelum", "buat") - 0.1, t("sebelum", "lalu") - 0.1, { radius: 6 }],
  [kotak("studio-kode", "tabNk"), "NikahKit", t("sebelum", "masuk") - 0.1, NK_KLIK + 0.2, { radius: 6 }],
  [kotak("studio-template", "template"), "Template", t("template", "lalu") - 0.1, t("marketing") - 0.2, { radius: 4 }],
  [kotak("studio-template", "marketing"), "Marketing", t("marketing") - 0.05, MK_KLIK + 0.2, { radius: 4 }],
  [kotak("mk-kosong", "badge"), "Belum diisi", t("marketing", "Kotak"), t("nama") - 0.2, { radius: 8 }],
  [kotak("mk-kosong", "nama"), "Nama bisnis: nama merekmu", t("nama") - 0.05, t("kosong") - 0.15, { radius: 6 }],
  [kotak("mk-nama-1", "nama"), "Awalnya kosong: nama Nikahin tidak dipakai", t("kosong"), t("wa") - 0.2, { radius: 6 }],
  [kotak("mk-wa-1", "wa"), "Nomor WhatsApp milikmu", t("wa") - 0.05, t("wa", "Nomor", false) + 0.6, { radius: 6 }],
  [kotak("mk-wa-5", "waHint"), "Untuk tombol Tanya lewat WhatsApp", t("wa", "ini") - 0.1, t("logo") - 0.2, { radius: 6 }],
  [kotak("mk-wa-5", "logo"), "Logo (opsional)", t("logo") - 0.05, t("logo", "klik") - 0.1, { radius: 8 }],
  [kotak("mk-wa-5", "pilihFoto"), "Pilih foto", t("logo", "klik"), FOTO_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-media", "logoFoto"), "Logo dari Media", t("logo", "lalu"), LOGO_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-media-pilih", "pakai"), "Pakai foto", LOGO_KLIK + 0.25, PAKAI_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-logo", "media"), "Menu Media: unggah logo di sini", t("media", "Unggah") - 0.2, t("paket") - 0.2, { radius: 4 }],
  [kotak("mk-logo", "paket"), "Paket dan harga ikut Nikahin pusat", t("paket", "Di") - 0.1, t("harga") + 0.2, { radius: 6 }],
  [kotak("mk-logo", "simpanProfil"), "Simpan profil", t("simpan") - 0.05, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-terisi", "badge"), "Terisi", t("simpan", "Kotak"), t("kartu") - 0.2, { radius: 8 }],
  [gabung(kotak("mk-kartu", "klasik"), kotak("mk-kartu", "etalase"), kotak("mk-kartu", "langit")), "Tiga pilihan Landing", t("kartu", "kartu") - 0.1, t("ubah") - 0.2, { radius: 10 }],
  [kotak("mk-terisi", "ringkas"), "Profil merek", t("ubah", "Buka") - 0.1, BUKA_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-ubah", "wa"), "Ubah isinya", t("ubah", "ubah") - 0.05, t("ubah", "lalu"), { radius: 6 }],
  [kotak("mk-ubah-wa", "simpanProfil"), "Simpan profil", t("ubah", "klik") - 0.1, SIMPAN2_KLIK + 0.2, { radius: 6 }],
  [kotak("mk-berubah", "berubah"), "Profil merek berubah", t("perbarui", "menulis") - 0.2, t("perbarui", "Klik") - 0.1, { radius: 6 }],
  [kotak("mk-berubah", "perbarui"), "Perbarui halaman ini", t("perbarui", "Klik"), PERBARUI_KLIK + 0.2, { radius: 6 }],
  [gabung(kotak("mk-diperbarui", "simpan"), kotak("mk-diperbarui", "terbitkan")), "Simpan, lalu terbitkan lagi", t("perbarui", "simpan") - 0.1, t("lanjut") - 0.2, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 520],
  [t("sebelum", "masuk") + 0.3, ...tengah(kotak("studio-kode", "tabNk"))],
  [NK_KLIK, ...tengah(kotak("studio-kode", "tabNk")), true],
  [TPL_KLIK, ...tengah(kotak("studio-template", "template"))],
  [MK_KLIK, ...tengah(kotak("studio-template", "marketing")), true],
  [NAMA_KLIK, ...tengah(kotak("mk-kosong", "nama")), true],
  [WA_KLIK, ...tengah(kotak("mk-kosong", "wa")), true],
  [FOTO_KLIK, ...tengah(kotak("mk-wa-5", "pilihFoto")), true],
  [LOGO_KLIK, ...tengah(kotak("mk-media", "logoFoto")), true],
  [PAKAI_KLIK, ...tengah(kotak("mk-media-pilih", "pakai")), true],
  [t("media", "menu"), ...tengah(kotak("mk-logo", "media"))],
  [t("paket", "Paket"), ...tengah(kotak("mk-logo", "paket"))],
  [SIMPAN_KLIK, ...tengah(kotak("mk-logo", "simpanProfil")), true],
  [t("kartu", "Landing"), ...tengah(kotak("mk-kartu", "klasik"))],
  [BUKA_KLIK, ...tengah(kotak("mk-terisi", "ringkas")), true],
  [UBAH_KLIK, ...tengah(kotak("mk-ubah", "wa")), true],
  [SIMPAN2_KLIK, ...tengah(kotak("mk-ubah-wa", "simpanProfil")), true],
  [t("perbarui", "menulis"), ...tengah(kotak("mk-berubah", "berubah"))],
  [PERBARUI_KLIK, ...tengah(kotak("mk-berubah", "perbarui")), true],
  [t("perbarui", "simpan"), ...tengah(kotak("mk-diperbarui", "simpan"))],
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "merekmu") + 0.9);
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
  [Repeat, "Isi sekali, dipakai setiap pasang Landing", t("sekali") - 0.1, t("sebelum") - 0.3],
  [Store, "Harga sama dengan Nikahin, klien bayar ke toko Nikahin", t("harga") - 0.1, t("simpan") - 0.25],
  [ArrowRight, "Berikutnya: video Pasang Landing", t("lanjut") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Buka", "Isi", "Logo", "Simpan", "Ubah"];
export const JUDUL = [
  [0, 0, "Profil merek"],
  [t("kenapa"), 0, "Untuk apa Profil merek?"],
  [t("sekali"), 0, "Cukup sekali per akun"],
  [t("sebelum"), 1, "Buka halaman Landing"],
  [t("template"), 1, "Tab NikahKit, lalu Template"],
  [t("marketing"), 1, "Kategori Marketing"],
  [t("nama"), 2, "Nama bisnis"],
  [t("wa"), 2, "Nomor WhatsApp"],
  [t("logo"), 3, "Logo (opsional)"],
  [t("paket"), 4, "Paket ikut Nikahin pusat"],
  [t("simpan"), 4, "Simpan profil"],
  [t("ubah"), 5, "Ubah profil"],
  [t("perbarui"), 5, "Perbarui Landing"],
  [t("lanjut"), 6, "Berikutnya: Pasang Landing"],
  [t("tutup"), 6, "Selesai!"],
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

export const KreatorProfilMerek = () => {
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
