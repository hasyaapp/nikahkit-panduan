// Video panduan "NikahKit: Pakai domain sendiri", lanskap 1920x1080 (NkDomainSendiri; dirender 4K dengan --scale=2). Gaya
// kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, jendela Chrome 1280 x 800 penuh di
// tengah, garis langkah dan judul di atas, teks narasi di bawah. Semua layar = replika HTML dengan data contoh (replika.mjs,
// rekam-layar.mjs, layar.json). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs nk-domain-sendiri` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/gabung/muncul/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/
// saat seri lain dibuat ulang dengan Remotion.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CircleCheck, Globe, ShieldCheck, Timer, Video } from "lucide-react";
import { antara, FPS, halus, HURUF, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-domain-sendiri";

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
const [JW, JH] = layar.jendela, BILAH = layar.bilah;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const Bingkai = ({ children }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>{children}</div>
);
// Omnibox: dari ikon cari sampai sesudah alamat.
const omni = (bilah) => { const u = kotak("bilah-" + bilah, "url"); return [u[0] - 34, u[1] + u[3] / 2 - 17, u[2] + 52, 34]; };

// ---- Klik ----
const BELI_KLIK = t("hosting", null, true) - 0.45, DAFTAR_KLIK = t("daftar", "lalu"), SIMPAN_KLIK = t("ns", "simpan");
const SETTINGS_KLIK = t("scalev", "Settings"), DOMAIN_KLIK = t("scalev", "Domain");
const TAMBAH_KLIK = t("tambah", "Tambah"), KETIK_KLIK = t("tambah", "Ketik"), SAVE_KLIK = t("tambah", "Save");
const ADD_KLIK = t("record", "Add"), DNSONLY_KLIK = t("salin", "DNS"), CFSAVE_KLIK = t("salin", "Save"), VERIF_KLIK = t("verifikasi", "Verifikasi");

// ---- Urutan layar: [detik, gambar, bilah Chrome, efek masuk] ----
const LAYAR = [
  [0, "undangan", "lama"],
  [t("sendiri") - 0.2, "undangan", "baru", "pudar"],
  [t("beli") - 0.3, "reg-cari", "reg", "tab"],
  [t("cloudflare") - 0.3, "cf-daftar", "cf-daftar", "tab"],
  [t("ns") - 0.2, "cf-ns", "cf-ns", "pudar"],
  [t("ns", "Salin") - 0.1, "reg-ns", "reg-ns", "tab"],
  [SIMPAN_KLIK + 0.25, "reg-ns-ok", "reg-ns", "pudar"],
  [t("scalev") - 0.3, "sv-home", "sv", "tab"],
  [SETTINGS_KLIK + 0.25, "sv-bisnis", "sv-set", "pudar"],
  [DOMAIN_KLIK + 0.25, "sv-domain", "sv-set", "pudar"],
  [TAMBAH_KLIK + 0.2, "sv-dialog", "sv-set", "pudar"],
  [t("tambah", "undangan") - 0.1, "sv-dialog-isi", "sv-set"],
  [SAVE_KLIK + 0.25, "sv-dns", "sv-set", "pudar"],
  [t("record") - 0.3, "cf-dns", "cf-dns", "tab"],
  [ADD_KLIK + 0.2, "cf-form", "cf-dns", "pudar"],
  [t("salin", "Type") - 0.1, "cf-form-isi", "cf-dns", "pudar"],
  [DNSONLY_KLIK + 0.15, "cf-form-dnsonly", "cf-dns"],
  [CFSAVE_KLIK + 0.25, "cf-dns-baru", "cf-dns", "pudar"],
  [t("verifikasi") - 0.3, "sv-dns", "sv-set", "tab"],
  [VERIF_KLIK + 0.3, "sv-aktif", "sv-set", "pudar"],
  [t("tutup") - 0.3, "undangan", "baru", "tab"],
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

// ---- Sorotan: [kotak, label, dari, sampai, gaya] ----
const FORM = gabung(kotak("cf-form-isi", "type"), kotak("cf-form-isi", "name"), kotak("cf-form-isi", "ip"));
const SOROT = [
  [omni("lama"), "Alamat bawaan Scalev", t("bawaan", "misalnya") - 0.1, t("sendiri") - 0.3, { radius: 22, pad: 5 }],
  [omni("baru"), "Alamat dengan domain sendiri", t("sendiri", "alamatnya") - 0.1, t("syarat") - 0.3, { radius: 22, pad: 5 }],
  [kotak("reg-cari", "hasil"), "namabrand.com tersedia", t("beli", "misalnya") - 0.1, t("hosting") - 0.2, { radius: 12 }],
  [kotak("reg-cari", "beli"), "Beli domainnya saja", t("hosting") - 0.05, t("hosting", "Jangan") - 0.15, { radius: 10 }],
  [kotak("reg-cari", "hosting"), "Hosting: jangan dicentang", t("hosting", "Jangan") - 0.05, BELI_KLIK - 0.25, { radius: 8 }],
  [kotak("reg-cari", "beli"), "Beli", BELI_KLIK - 0.2, BELI_KLIK + 0.3, { radius: 10 }],
  [omni("cf-daftar"), "dash.cloudflare.com", t("daftar", "dash") - 0.1, DAFTAR_KLIK - 0.2, { radius: 22, pad: 5 }],
  [kotak("cf-daftar", "daftar"), "Sign up", DAFTAR_KLIK - 0.15, t("ns") - 0.3, { radius: 8 }],
  [kotak("cf-ns", "ns"), "2 nameserver dari Cloudflare", t("ns", "dua") - 0.1, t("ns", "Salin") - 0.25, { radius: 8 }],
  [kotak("reg-ns", "isian"), "Tempel di penyedia domain", t("ns", "Salin") + 0.3, SIMPAN_KLIK - 0.2, { radius: 8 }],
  [kotak("reg-ns", "simpan"), "Simpan", SIMPAN_KLIK - 0.15, SIMPAN_KLIK + 0.3, { radius: 8 }],
  [kotak("reg-ns-ok", "sukses"), "Nameserver tersimpan", SIMPAN_KLIK + 0.5, t("video") - 0.1, { radius: 10 }],
  [kotak("sv-home", "settings"), "Settings", SETTINGS_KLIK - 0.5, SETTINGS_KLIK + 0.3, { radius: 8 }],
  [kotak("sv-bisnis", "domain"), "Domain", DOMAIN_KLIK - 0.5, DOMAIN_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-domain", "tambah"), "+ Tambah Domain", TAMBAH_KLIK - 0.5, TAMBAH_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-dialog", "isian"), "Domain atau subdomain", KETIK_KLIK + 0.1, SAVE_KLIK - 0.3, { radius: 6 }],
  [kotak("sv-dialog-isi", "save"), "Save", SAVE_KLIK - 0.25, SAVE_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-dns", "dns"), "Kode DNS: Type, Name, Target", t("dns") - 0.05, t("record") - 0.3, { radius: 8 }],
  [kotak("cf-dns", "records"), "DNS", t("record", "DNS") - 0.1, ADD_KLIK - 0.25, { radius: 6 }],
  [kotak("cf-dns", "add"), "Add record", ADD_KLIK - 0.2, ADD_KLIK + 0.3, { radius: 8 }],
  [FORM, "Sama persis dengan Scalev", t("salin", "Type") + 0.2, t("salin", "Ubah") - 0.15, { radius: 8 }],
  [kotak("cf-form-isi", "proxy"), "Ubah ke DNS only", t("salin", "Ubah") - 0.05, CFSAVE_KLIK - 0.3, { radius: 8 }],
  [kotak("cf-form-dnsonly", "save"), "Save", CFSAVE_KLIK - 0.25, CFSAVE_KLIK + 0.3, { radius: 8 }],
  [kotak("cf-dns-baru", "baru"), "Record lain: ulangi Add record", t("satu") - 0.05, t("verifikasi") - 0.35, { radius: 4 }],
  [kotak("sv-dns", "verifikasi"), "Verifikasi", t("verifikasi", "klik") - 0.1, VERIF_KLIK + 0.3, { radius: 6 }],
  [kotak("sv-aktif", "baru"), "Aktif", t("verifikasi", "Kalau"), t("pakai") - 0.25, { radius: 6 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const KURSOR = [
  [0, 900, 560],
  [t("hosting", "Jangan") + 0.2, ...tengah(kotak("reg-cari", "hosting"))],
  [BELI_KLIK, ...tengah(kotak("reg-cari", "beli")), true],
  [DAFTAR_KLIK, ...tengah(kotak("cf-daftar", "daftar")), true],
  [t("ns", "dua"), ...tengah(kotak("cf-ns", "ns"))],
  [SIMPAN_KLIK, ...tengah(kotak("reg-ns", "simpan")), true],
  [SETTINGS_KLIK, ...tengah(kotak("sv-home", "settings")), true],
  [DOMAIN_KLIK, ...tengah(kotak("sv-bisnis", "domain")), true],
  [TAMBAH_KLIK, ...tengah(kotak("sv-domain", "tambah")), true],
  [KETIK_KLIK, ...tengah(kotak("sv-dialog", "isian")), true],
  [SAVE_KLIK, ...tengah(kotak("sv-dialog-isi", "save")), true],
  [t("record", "DNS"), ...tengah(kotak("cf-dns", "records"))],
  [ADD_KLIK, ...tengah(kotak("cf-dns", "add")), true],
  [DNSONLY_KLIK, ...tengah(kotak("cf-form-isi", "toggle")), true],
  [CFSAVE_KLIK, ...tengah(kotak("cf-form-dnsonly", "save")), true],
  [VERIF_KLIK, ...tengah(kotak("sv-dns", "verifikasi")), true],
  [t("pakai") + 0.5, 1000, 560],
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
const Butir = ({ dari, teks }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <CircleCheck size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", "Sekarang") + 0.9);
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
const SYARAT = [t("syarat") - 0.1, t("beli") - 0.35];
const PIL = [
  [ShieldCheck, "Scalev mewajibkan Cloudflare", t("cloudflare", "Scalev") - 0.1, t("daftar") - 0.25],
  [Video, "Video Scalev: Cara Memindahkan Pengaturan DNS ke Cloudflare", t("video") - 0.1, t("scalev") - 0.4],
  [Timer, "Bisa sampai 2x24 jam", t("sabar") - 0.1, t("pakai") - 0.25],
  [Globe, "Ganti domain halaman: video Scalev Cara buka LP lewat custom domain", t("pakai") - 0.1, t("tutup") - 0.25],
];
const Sisipan = () => (
  <>
    <Kartu dari={SYARAT[0]} sampai={SYARAT[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Yang kamu perlukan:</div>
      <Butir dari={t("syarat", "paket")} teks="Paket Scalev minimal Lite" />
      <Butir dari={t("syarat", "akun")} teks="Akun Cloudflare" />
      <Butir dari={t("syarat", "Ikuti")} teks="Ikuti urutan langkahnya" />
    </Kartu>
    {PIL.map(([Ikon, teks, dari, sampai], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={dari} sampai={sampai} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Beli", "Cloudflare", "Scalev", "DNS", "Verifikasi"];
export const JUDUL = [
  [0, 0, "Pakai domain sendiri"],
  [t("bawaan"), 0, "Alamat bawaan"],
  [t("sendiri"), 0, "Alamat dengan domain sendiri"],
  [t("syarat"), 0, "Yang kamu perlukan"],
  [t("beli"), 1, "Beli domain"],
  [t("hosting"), 1, "Domain saja, tanpa hosting"],
  [t("cloudflare"), 2, "Pindah ke Cloudflare"],
  [t("daftar"), 2, "Daftar Cloudflare"],
  [t("ns"), 2, "Ganti nameserver"],
  [t("scalev"), 3, "Tambah domain di Scalev"],
  [t("dns"), 3, "Kode DNS dari Scalev"],
  [t("record"), 4, "Add record di Cloudflare"],
  [t("verifikasi"), 5, "Verifikasi di Scalev"],
  [t("pakai"), 5, "Pakai domain baru"],
  [t("tutup"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  [VERIF_KLIK + 0.3, "notifikasi"], [SYARAT[0], "muncul"], ...PIL.map(([, , s]) => [s, "muncul"]),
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

export const NkDomainSendiri = () => {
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
