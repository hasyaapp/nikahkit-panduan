// Video panduan "Kreator Nikahin: Penjualan dan komisi", lanskap 1920x1080 (KreatorKomisi; dirender 4K dengan --scale=2),
// gaya kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh
// di tengah, garis langkah dan judul di atas, teks narasi di bawah. Panel NikahKit di editor, Pesanan masuk dengan kotak
// Penjualan katalog, dan Landing = tangkapan layar asli (rekam-layar.mjs, layar.json); WhatsApp Web = replika data contoh
// (replika.mjs). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/muncul/Pil/Kartu/Butir/Selesai/Bunyi/Kursor disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/
// saat seri Kreator selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BadgeCheck, CalendarClock, CircleX, Contact, Landmark, PackageCheck, ReceiptText } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-komisi";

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
const TAB_KLIK = t("editor", "NikahKit"), INBOX_KLIK = t("ikon", "panel"), SALIN_KLIK = t("salin", "baris"), BUKA_KLIK = t("landing", "Klik") + 0.1;
const TEMPEL = t("tempel", "Tempel");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "landing", "landing-awal"],
  [t("tempat") - 0.3, "pesanan", "studio", "tab"],
  [t("editor") - 0.3, "editor", "studio", "pudar"],
  [TAB_KLIK + 0.12, "panel", "studio"],
  [INBOX_KLIK + 0.15, "pesanan", "studio", "pudar"],
  [SALIN_KLIK + 0.15, "tersalin", "studio", "pudar"],
  [TEMPEL - 0.3, "wa", "wa", "tab"],
  [t("landing") - 0.3, "pesanan", "studio-2", "tab"],
  [BUKA_KLIK + 0.3, "landing", "landing", "tab"],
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
  [kotak("pesanan", "jual"), "Penjualan katalog", t("tempat", "kotak") - 0.1, t("syarat") - 0.2, { radius: 8 }],
  [kotak("pesanan", "buka"), "Landing atas namamu", t("syarat", "Landing-mu") - 0.1, t("editor") - 0.35, { radius: 8 }],
  [kotak("editor", "tabNk"), "Tab NikahKit", t("editor", "klik") - 0.3, TAB_KLIK + 0.2, { radius: 8 }],
  [kotak("panel", "inbox"), "Pesanan masuk", t("ikon") - 0.05, INBOX_KLIK + 0.2, { radius: 10 }],
  [kotak("pesanan", "jual"), "Penjualan katalog", t("kotak") - 0.05, t("total") - 0.25, { radius: 8 }],
  [kotak("pesanan", "total"), "Total komisimu", t("total") - 0.05, t("lunas") - 0.25, { radius: 12 }],
  [kotak("pesanan", "lead"), "Jumlah pesanan lunas", t("lunas") - 0.05, t("baris") - 0.25, { radius: 6 }],
  [kotak("pesanan", "rowRani"), "Klien, paket, tanggal, status data, komisi", t("baris") - 0.05, t("masuk") - 0.25, { radius: 6 }],
  [kotak("pesanan", "masuk"), "Data masuk: klien sudah isi form", t("masuk") - 0.05, t("masuk", "datanya") - 0.15, { radius: 12 }],
  [kotak("pesanan", "rani"), "Datanya ada di Pesanan masuk", t("masuk", "datanya") - 0.05, t("belum") - 0.25, { radius: 6 }],
  [kotak("pesanan", "belum"), "Belum isi data", t("belum") - 0.05, t("cek") - 0.25, { radius: 12 }],
  [kotak("pesanan", "daftar"), "Cek dulu daftar di atas", t("cek") - 0.05, t("cek", "memakai") - 0.4, { radius: 6 }],
  [kotak("pesanan", "daftar"), "Nama pasangan, bukan nama pembayar", t("cek", "memakai") - 0.3, t("salin") - 0.25, { radius: 6 }],
  [kotak("pesanan", "salin"), "Salin link form", t("salin", "Klik") - 0.1, SALIN_KLIK + 0.2, { radius: 10 }],
  [kotak("tersalin", "toast"), "Link form tersalin", t("tempel") - 0.05, TEMPEL - 0.4, { radius: 8 }],
  [kotak("wa", "kolom"), "Tempel di chat klien", TEMPEL + 0.2, t("landing") - 0.4, { radius: 24 }],
  [kotak("pesanan", "buka"), "Buka /rina-wo", t("landing", "tombol") - 0.1, BUKA_KLIK + 0.2, { radius: 8 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 760, 620],
  [t("editor"), 700, 500],
  [TAB_KLIK, ...tengah(kotak("editor", "tabNk")), true],
  [INBOX_KLIK, ...tengah(kotak("panel", "inbox")), true],
  [t("kotak") + 0.6, 560, 560],
  [SALIN_KLIK, ...tengah(kotak("pesanan", "salin")), true],
  [TEMPEL + 0.6, ...tengah(kotak("wa", "kolom"))],
  [BUKA_KLIK, ...tengah(kotak("pesanan", "buka")), true],
  [t("transfer") + 0.4, 900, 560],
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
const KartuJudul = ({ children }) => <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>{children}</div>;
const Butir = ({ dari, teks, Ikon = BadgeCheck, warna = WARNA.hijau }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
// Contoh hitungan: harga paket x 60% = komisi, muncul per bagian saat diucapkan.
function Hitungan() {
  const f = useCurrentFrame(), sel = (dari) => antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  const Blok = ({ dari, atas, bawah, aksen }) => (
    <div style={{ opacity: sel(dari), transform: `translateY(${(1 - sel(dari)) * 12}px)`, textAlign: "center", padding: "18px 22px", borderRadius: 20,
      background: aksen ? "#fdeee3" : WARNA.krem, minWidth: 230 }}>
      <div style={{ font: `700 24px ${HURUF}`, color: WARNA.abu }}>{atas}</div>
      <div style={{ font: `900 40px/1.2 ${HURUF}`, color: aksen ? WARNA.oranyeTua : WARNA.coklat, marginTop: 6 }}>{bawah}</div>
    </div>
  );
  const Tanda = ({ dari, children }) => <div style={{ opacity: sel(dari), font: `900 44px ${HURUF}`, color: WARNA.samar }}>{children}</div>;
  return (
    <>
      <KartuJudul>Komisimu dari setiap klien yang membayar</KartuJudul>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 26 }}>
        <Blok dari={t("dasar", "harga")} atas="Paket Lengkap" bawah="Rp229.000" />
        <Tanda dari={t("dasar", "enam")}>×</Tanda>
        <Blok dari={t("dasar", "enam")} atas="Bagianmu" bawah="60%" />
        <Tanda dari={t("dasar", "setelah")}>=</Tanda>
        <Blok dari={t("dasar", "setelah")} atas="Komisi" bawah="Rp137.400" aksen />
      </div>
      <div style={{ opacity: sel(t("dasar", "setelah")), font: `700 26px/1.4 ${HURUF}`, color: WARNA.abu, marginTop: 24 }}>Harga paket dihitung setelah diskon.</div>
    </>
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
// Pil di bawah jendela; di atas jendela bila yang disorot ada di bawah (labelnya naik ke tempat pil).
const PIL_Y = L.panggung.y1 - 110, PIL_ATAS = L.panggung.y0 + 110;
const DASAR = [t("dasar") - 0.1, t("hitung") - 0.3], HITUNG = [t("hitung") - 0.1, t("tempat") - 0.35], TRANSFER = [t("transfer") - 0.1, t("hasil") - 0.3];
const PIL = [[t("syarat") - 0.1, t("editor") - 0.35], [t("kontak", "Label") - 0.1, t("cek") - 0.25], [t("tempel", "dan") - 0.1, t("landing") - 0.35]];
const Sisipan = () => (
  <>
    <Kartu dari={DASAR[0]} sampai={DASAR[1]}><Hitungan /></Kartu>
    <Kartu dari={HITUNG[0]} sampai={HITUNG[1]}>
      <KartuJudul>Tidak ikut dihitung:</KartuJudul>
      <Butir dari={t("hitung", "Biaya")} teks="Biaya layanan yang dibayar klien" Ikon={CircleX} warna={WARNA.oranyeTua} />
      <Butir dari={t("hitung", "potongan")} teks="Potongan Scalev" Ikon={CircleX} warna={WARNA.oranyeTua} />
      <Butir dari={t("hitung", "Pesanan")} teks="Pesanan yang belum dibayar" Ikon={CircleX} warna={WARNA.oranyeTua} />
    </Kartu>
    <Pil Ikon={BadgeCheck} teks="Tampil setelah Landing-mu dipasang dan disimpan" dari={PIL[0][0]} sampai={PIL[0][1]} y={PIL_ATAS} />
    <Pil Ikon={Contact} teks="Dicocokkan dari nomor WhatsApp atau email klien" dari={PIL[1][0]} sampai={PIL[1][1]} y={PIL_Y} />
    <Pil Ikon={PackageCheck} teks="Paket yang sudah dibayar langsung terpilih di form" dari={PIL[2][0]} sampai={PIL[2][1]} y={PIL_ATAS} />
    <Kartu dari={TRANSFER[0]} sampai={TRANSFER[1]}>
      <KartuJudul>Komisi ditransfer</KartuJudul>
      <Butir dari={t("transfer", "per")} teks="Per pesanan" Ikon={ReceiptText} />
      <Butir dari={t("transfer", "dua")} teks="2 hari kerja setelah klien membayar" Ikon={CalendarClock} />
      <Butir dari={t("transfer", "rekening")} teks="Ke rekening komisi yang kamu daftarkan" Ikon={Landmark} />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Hitungan", "Buka", "Baca", "Tindak lanjut", "Transfer"];
export const JUDUL = [
  [0, 0, "Penjualan dan komisi"],
  [t("dasar"), 1, "Cara komisi dihitung"],
  [t("hitung"), 1, "Yang tidak dihitung"],
  [t("tempat"), 1, "Tercatat di Penjualan katalog"],
  [t("editor"), 2, "Buka panel NikahKit"],
  [t("ikon"), 2, "Buka Pesanan masuk"],
  [t("kotak"), 3, "Kotak Penjualan katalog"],
  [t("baris"), 3, "Isi tiap baris"],
  [t("masuk"), 3, "Status data klien"],
  [t("cek"), 3, "Cek daftar pesanan"],
  [t("salin"), 4, "Salin link form"],
  [t("tempel", "Tempel"), 4, "Kirim ke klien"],
  [t("landing"), 4, "Buka Landing-mu"],
  [t("transfer"), 5, "Kapan komisi ditransfer?"],
  [t("hasil"), 5, "Semua di satu tempat"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [SALIN_KLIK + 0.15, "notifikasi"], [DASAR[0], "muncul"], [HITUNG[0], "muncul"], [TRANSFER[0], "muncul"], ...PIL.map(([s]) => [s, "muncul"]),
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

export const KreatorKomisi = () => {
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
