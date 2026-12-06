// Video panduan "Kirim undangan dari dashboard" untuk pengantin, lanskap 1920x1080 (NkKirimUndangan; dirender 4K dengan
// --scale=2), gaya nk-dashboard-pengantin: tanpa bingkai perangkat dan tanpa zoom, garis langkah dan judul di atas, teks
// narasi di bawah. Layar = layar Safari iPhone 402 x 874 pt di tengah: bilah status dan bilah Safari digambar (ui/ios.jsx,
// alamat tokomu.myscalev.com), isi webnya tangkapan layar asli tab Kirim Dashboard pasangan mode PIN (rekam-layar.mjs,
// layar.json); WhatsApp = ui/wa (chat Dewi dengan pesan dari tombol kirim, lembar Kirim ke untuk tamu tanpa nomor). Alur =
// panduan/docs/pasangan/kirim-undangan.mdx. Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js).
// ponytail: t/kotak/muncul/Pil/Kartu/Butir/Selesai/Bunyi/LayarHpBerganti disalin dari nk-dashboard-pengantin/Video.jsx;
// pindahkan ke ui/ saat seri selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Eye, KeyRound, NotebookPen, Phone, Smartphone, TriangleAlert, UserRound, Users, UsersRound } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { Tanda } from "../ui/Tanda";
import { potong, Teks } from "../ui/Teks";
import { ATAS, Avatar, Baris, BulatKirim, format, Gelembung, Hari, KartuTautan, Kelompok, LembarKirim, WaKepala, WaLayar, WaTulis } from "../ui/wa/Wa";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-kirim-undangan";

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
// Kotak dari layar.json (px CSS isi web) dalam pt layar iPhone: isi web mulai di bawah bilah status (WEB_Y).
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

// ---- Ketukan ----
const TAB_TAP = t("tab", "Kirim") + 0.1, FAB_TAP = t("tambah", "hijau", true) + 0.1, TEMPEL = t("tambah", "tempel", true) + 0.1, BUDI = t("betulkan", "Budi") - 0.1;
const SIMPAN_TAP = t("simpan", "daftar", true) + 0.05, CARI_TAP = t("daftar", "Cari") + 0.1, DEWI_TAP = t("chat", "Lestari", true) + 0.1;
const GULIR = t("teks") + 0.1, FORMAL_TAP = t("teks", "formal", true) + 0.05, HAPUS = t("hapus", "terhapus") - 0.1;
const GESER = t("sisip", "Geser") + 0.4, SISIP_TAP = t("sisip", "undangan", true) + 0.05, KIRIM_TAP = t("kirim", "hijau", true) + 0.1, WA_SEND = t("kirim", "tekan", true) + 0.1;
const MENU_TAP = t("batal", "titik") + 0.1, BACK_TAP = t("saringan", "Kembali") + 0.1, BELUM_TAP = t("saringan", "Belum", true), SURYA_TAP = t("berikut", "Surya", true) + 0.05;
const SURYA_BAWAH = t("berikut", "nomor", true) + 0.05, KIRIM2_TAP = t("berikut", "WhatsApp") - 0.1, GRUP_TAP = t("berikut", "grup", true) + 0.1;

// ---- Urutan layar HP: [detik, gambar ("waDewi" dan "waSurya" digambar di sini), efek masuk] ----
const LAYAR = [
  [0, "beranda"],
  [TAB_TAP + 0.1, "kirim-kosong"],
  [FAB_TAP + 0.1, "tambah-kosong", "pudar"],
  [TEMPEL, "tambah-salah"],
  [BUDI, "tambah-isi"],
  [SIMPAN_TAP + 0.1, "daftar-toast"],
  [t("daftar") - 0.2, "daftar"],
  [CARI_TAP + 0.1, "daftar-cari"],
  [DEWI_TAP + 0.1, "chat", "pudar"],
  [GULIR, "chat-bawah", "pudar"],
  [FORMAL_TAP + 0.1, "chat-formal", "pudar"],
  [t("ubah") - 0.1, "chat-formal-bawah", "pudar"],
  [HAPUS, "chat-hapus", "pudar"],
  [GESER, "chat-geser"],
  [SISIP_TAP + 0.1, "chat-sisip"],
  [KIRIM_TAP + 0.15, "waDewi", "pudar"],
  [t("terkirim") - 0.2, "chat-terkirim-bersih", "pudar"],
  [MENU_TAP + 0.1, "chat-menu"],
  [BACK_TAP + 0.1, "daftar-terkirim", "pudar"],
  [BELUM_TAP + 0.1, "daftar-belum"],
  [SURYA_TAP + 0.1, "surya", "pudar"],
  [SURYA_BAWAH, "surya-bawah", "pudar"],
  [KIRIM2_TAP + 0.15, "waSurya", "pudar"],
  [t("sisa") - 0.2, "daftar-belum-2", "pudar"],
];
const LAMA = { pudar: 8 };
const WA_DARI = [[KIRIM_TAP + 0.15, t("terkirim") - 0.2], [KIRIM2_TAP + 0.15, t("sisa") - 0.2]];

// WhatsApp dengan Dewi Lestari: pesan dari tab Kirim sudah terisi (kartu tautan di atas kolom tulis), lalu dikirim.
const KARTU = { gambar: staticFile(`${ASET}/layar/pratinjau.jpg`), judul: "Undangan Pernikahan Rani & Dimas",
  deskripsi: "Minggu, 14 Februari 2027. Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberi doa restu.", domain: "tokomu.myscalev.com" };
function WaDewi() {
  const f = useCurrentFrame(), k = fr(WA_SEND), o = antara(f, k + 3, k + 11, 0, 1, lepas), terkirim = f >= k + 3;
  return (
    <WaLayar>
      <WaKepala nama="Dewi Lestari" sub="online" />
      <div style={{ position: "absolute", left: 0, right: 0, top: ATAS, bottom: 96, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "4px 0 10px" }}>
        {terkirim ? (
          <div style={{ display: "flex", flexDirection: "column", opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}>
            <Gelembung keluar jam="19.42" centang="abu" lebar={320}><KartuTautan {...KARTU} />{format(layar.pesan)}</Gelembung>
          </div>
        ) : <Hari>Hari ini</Hari>}
      </div>
      <WaTulis teks={terkirim ? "" : layar.pesan} baris={9} kartu={terkirim ? undefined : (
        <Tanda dari={fr(t("kirim", "WhatsApp") + 0.3)} sampai={fr(t("kirim", "Tinggal") - 0.15)} label="Pesan sudah terisi" radius={14} block><KartuTautan {...KARTU} kecil tutup /></Tanda>)}
        tombol={terkirim ? undefined : <Tanda dari={fr(t("kirim", "Tinggal") - 0.05)} sampai={k} label="Kirim" rata="kanan" ketuk={k} radius={22}><BulatKirim /></Tanda>} />
    </WaLayar>
  );
}

// Lembar "Kirim ke" WhatsApp untuk tamu tanpa nomor: pilih grup Keluarga Besar Surya (semua nama contoh).
const KONTAK = [["Keluarga Besar Surya", "Om Surya, Tante Ani, Anda", true], ["Dewi Lestari", "Sahabat"], ["Rina WO", "Wedding organizer"], ["Om Hendra & Tante Lia", ""]];
function WaSurya() {
  const f = useCurrentFrame(), a = fr(t("berikut", "meminta") - 0.1), pilih = fr(GRUP_TAP);
  return (
    <LembarKirim judul={(n) => <Tanda dari={a} sampai={fr(t("berikut", "misalnya") - 0.1)} label="Pilih kontaknya sendiri" di="bawah" radius={8}>{n}</Tanda>}>
      <Kelompok judul="Sering dihubungi">
        {KONTAK.map(([nama, sub, grup], i) => {
          const baris = <Baris nama={nama} sub={sub} avatar={<Avatar s={39} nama={nama} grup={grup} />} akhir={i === KONTAK.length - 1} dipilih={i === 0 && f >= pilih} />;
          return i === 0
            ? <Tanda key={nama} dari={fr(t("berikut", "misalnya") - 0.05)} sampai={pilih + 20} label="Grup keluarganya" di="bawah" ketuk={pilih} radius={10} pad={0} block>{baris}</Tanda>
            : <div key={nama}>{baris}</div>;
        })}
      </Kelompok>
    </LembarKirim>
  );
}

const LayarHp = ({ gambar }) => {
  if (gambar === "waDewi") return <><WaDewi /><StatusIOS balik="Safari" /></>;
  if (gambar === "waSurya") return <><WaSurya /><StatusIOS balik="Safari" warna="#fff" /></>;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari }} />
      <Safari url="tokomu.myscalev.com" />
      <StatusIOS jam="19.42" />
    </>
  );
};
function LayarHpBerganti() {
  const f = useCurrentFrame();
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f));
  const [s, gambar, efek] = LAYAR[i];
  const p = LAMA[efek] ? antara(f, fr(s), fr(s) + LAMA[efek], 0, 1, halus) : 1;
  const lama = i > 0 && p < 1 ? LAYAR[i - 1] : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><LayarHp gambar={lama[1]} /></div> : null}
      {lama ? <div style={{ position: "absolute", inset: 0, opacity: p }}><LayarHp gambar={gambar} /></div> : <LayarHp gambar={gambar} />}
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] (pt layar) ----
const SOROT = [
  [kotak("beranda", "kirim"), "Kirim", t("tab") - 0.05, TAB_TAP + 0.2, { radius: 16 }],
  [kotak("kirim-kosong", "kosong"), "Belum ada tamu", t("tab", "Daftarnya") - 0.05, t("tambah") - 0.1, { radius: 12 }],
  [kotak("kirim-kosong", "fab"), "Tambah tamu", t("tambah") - 0.05, FAB_TAP + 0.2, { radius: 16 }],
  [kotak("tambah-salah", "kolom"), "Satu tamu per baris", TEMPEL + 0.2, t("format") - 0.1, { radius: 8 }],
  [kotak("tambah-salah", "petunjuk"), "nama - nomor WA - kategori - jumlah orang", t("format") - 0.05, t("format", "Hanya") - 0.1, { radius: 8 }],
  [kotak("tambah-salah", "kolom"), "Hanya nama yang wajib", t("format", "Hanya") - 0.05, t("nomor") - 0.2, { radius: 8 }],
  [kotak("tambah-salah", "kuning"), "Baris tanpa nama dilewati", t("kuning", "Kotak") - 0.05, BUDI - 0.1, { radius: 8 }],
  [kotak("tambah-isi", "kolom"), "Budi - 081277778888 - Kantor", BUDI + 0.2, t("kembar") - 0.2, { radius: 8 }],
  [kotak("tambah-isi", "simpan"), "Simpan daftar", t("simpan") - 0.05, SIMPAN_TAP + 0.2, { radius: 20 }],
  [kotak("daftar-toast", "toast"), layar.layar["daftar-toast"].toast, SIMPAN_TAP + 0.4, t("daftar") - 0.25, { radius: 8 }],
  [kotak("daftar", "surya"), "Belum dikirim", t("daftar") - 0.05, t("daftar", "bisa") - 0.1, { radius: 12 }],
  [kotak("daftar", "cari"), "Cari nama, kategori, atau nomor", t("daftar", "bisa") - 0.05, CARI_TAP + 0.05, { radius: 20 }],
  [kotak("daftar-cari", "dewi"), "Dewi Lestari", t("chat") - 0.05, DEWI_TAP + 0.2, { radius: 12 }],
  [kotak("chat", "gelembung"), "Pratinjau pesan", t("chat", "Pratinjau") - 0.05, t("kartu") - 0.1, { radius: 14 }],
  [kotak("chat", "kartu"), "Kartu tautan, seperti di WhatsApp", t("kartu") - 0.05, t("scalev") - 0.1, { radius: 10 }],
  [kotak("chat-bawah", "tpls"), "Teks pengantar", GULIR + 0.3, t("teks", "bawaannya") - 0.08, { radius: 16 }],
  [kotak("chat-bawah", "muslim"), "Bawaan: muslim", t("teks", "bawaannya") - 0.05, t("teks", "Ketuk") - 0.1, { radius: 16 }],
  [kotak("chat-bawah", "formal"), "formal", t("teks", "Ketuk") - 0.05, FORMAL_TAP + 0.2, { radius: 16 }],
  [kotak("chat-formal", "gelembung"), "Pesan berganti ke teks formal", FORMAL_TAP + 0.4, t("ubah") - 0.15, { radius: 14 }],
  [kotak("chat-formal-bawah", "kotak"), "Pesan untuk semua tamu", t("ubah") + 0.2, t("status") - 0.1, { radius: 20 }],
  [kotak("chat-formal-bawah", "status"), layar.layar["chat-bawah"].status, t("status") - 0.05, t("periksa") - 0.1, { radius: 8 }],
  [kotak("chat-formal-bawah", "periksa"), "[nama] [link-undangan] [pasangan] diisi otomatis", t("periksa") - 0.05, t("periksa", "jadi") - 0.1, { radius: 10 }],
  [kotak("chat-formal-bawah", "periksa"), "Jangan isi nama/tautan manual", t("periksa", "jadi") - 0.05, HAPUS - 0.1, { radius: 10 }],
  [kotak("chat-hapus", "status"), "Belum bisa dikirim: [link-undangan] terhapus", HAPUS + 0.3, t("hapus", "tombol") - 0.1, { radius: 8 }],
  [kotak("chat-hapus", "kirim"), "Tombol kirim mati", t("hapus", "tombol") - 0.05, GESER - 0.5, { radius: 22 }],
  [kotak("chat-geser", "tpls"), "Geser ke kiri", t("sisip", "Geser") - 0.05, t("sisip", "ketuk") - 0.1, { radius: 16 }],
  [kotak("chat-geser", "sisip"), "+ [link-undangan]", t("sisip", "ketuk") - 0.05, SISIP_TAP + 0.2, { radius: 16 }],
  [kotak("chat-sisip", "status"), layar.layar["chat-sisip"].status, t("sisip", "status") - 0.05, t("kirim") - 0.1, { radius: 8 }],
  [kotak("chat-sisip", "kirim"), "Kirim lewat WhatsApp", t("kirim") - 0.05, KIRIM_TAP + 0.2, { radius: 22 }],
  [kotak("chat-terkirim-bersih", "hari"), "Terkirim, lengkap dengan jam", t("terkirim", "Dewi") - 0.05, t("batal") - 0.1, { radius: 10 }],
  [kotak("chat-terkirim-bersih", "menu"), "Menu tamu", t("batal", "buka") - 0.05, MENU_TAP + 0.2, { radius: 18 }],
  [kotak("chat-menu", "tandai"), layar.layar["chat-menu"].tandai, MENU_TAP + 0.4, t("saringan") - 0.1, { radius: 8 }],
  [kotak("daftar-terkirim", "dewi"), "Dewi: Terkirim", BACK_TAP + 0.3, t("saringan", "pakai") - 0.1, { radius: 12 }],
  [kotak("daftar-terkirim", "belum"), "Belum dikirim", t("saringan", "pakai") - 0.05, BELUM_TAP + 0.2, { radius: 16 }],
  [kotak("daftar-belum", "daftar"), "Tinggal yang belum dikirimi", t("saringan", "supaya") - 0.05, t("berikut") - 0.1, { radius: 12 }],
  [kotak("daftar-belum", "surya"), "Keluarga Besar Surya", t("berikut") - 0.05, SURYA_TAP + 0.2, { radius: 12 }],
  [kotak("surya", "sub"), "Tanpa nomor WhatsApp", SURYA_TAP + 0.4, SURYA_BAWAH - 0.1, { radius: 8 }],
  [kotak("surya-bawah", "kirim"), "Kirim lewat WhatsApp", SURYA_BAWAH + 0.2, KIRIM2_TAP + 0.2, { radius: 22 }],
  [kotak("daftar-belum-2", "daftar"), "Yang sudah dikirimi hilang dari saringan", t("sisa") + 0.2, t("penting") - 0.2, { radius: 12 }],
];
const TAP = [[TAB_TAP, kotak("beranda", "kirim")], [FAB_TAP, kotak("kirim-kosong", "fab")], [SIMPAN_TAP, kotak("tambah-isi", "simpan")], [CARI_TAP, kotak("daftar", "cari")],
  [DEWI_TAP, kotak("daftar-cari", "dewi")], [FORMAL_TAP, kotak("chat-bawah", "formal")], [SISIP_TAP, kotak("chat-geser", "sisip")], [KIRIM_TAP, kotak("chat-sisip", "kirim")],
  [MENU_TAP, kotak("chat-terkirim-bersih", "menu")], [BACK_TAP, kotak("chat-terkirim-bersih", "kembali")], [BELUM_TAP, kotak("daftar-terkirim", "belum")],
  [SURYA_TAP, kotak("daftar-belum", "surya")], [KIRIM2_TAP, kotak("surya-bawah", "kirim")]];

const Hp = () => (
  <div style={{ position: "absolute", left: PX, top: PY, width: HP.w, height: HP.h, transform: `scale(${SP})`, transformOrigin: "0 0", borderRadius: SUDUT, overflow: "hidden",
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>
    <Kamera.Provider value={{ s: SP, lihat: [0, 0, HP.w, HP.h], ukuran: [HP.w, HP.h] }}>
      <LayarHpBerganti />
      {SOROT.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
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
      <div style={{ position: "absolute", left: pusat.x - 450, top: pusat.y - 230, width: 900, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("tutup", null, true) + 0.6);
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
const KENAPA = [t("kenapa") - 0.1, t("masuk") - 0.3], NOMOR = [t("nomor") - 0.1, t("kuning") - 0.3], PENTING = [t("penting") - 0.1, t("tutup") - 0.3];
const PIL = [[t("masuk", "Link") - 0.05, t("tab") - 0.3], [t("kembar") - 0.05, t("simpan") - 0.3], [t("scalev") - 0.05, t("teks") - 0.3]];
const Sisipan = () => (
  <>
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kenapa link pribadi?</div>
      <Butir dari={t("kenapa", "tampil")} Ikon={UserRound} teks="Nama tamu tampil di sampul undangan" />
      <Butir dari={t("kenapa", "kamu")} Ikon={Eye} teks="Kamu tahu siapa yang sudah membuka" />
    </Kartu>
    <Pil Ikon={KeyRound} teks="Link undangan dan PIN sudah terisi otomatis" dari={PIL[0][0]} sampai={PIL[0][1]} y={PIL_Y} />
    <Kartu dari={NOMOR[0]} sampai={NOMOR[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kenapa perlu nomor?</div>
      <Butir dari={t("nomor", "Dengan")} Ikon={Phone} teks="Ada nomor: chat tamu langsung terbuka" />
      <Butir dari={t("nomor", "Tanpa")} Ikon={UsersRound} teks="Tanpa nomor: pilih kontaknya sendiri" />
    </Kartu>
    <Pil Ikon={Users} teks="Nama persis sama = link sama: bedakan namanya" dari={PIL[1][0]} sampai={PIL[1][1]} y={PIL_Y} />
    <Pil Ikon={TriangleAlert} teks="Belum diterbitkan? Terbitkan dulu di Scalev" dari={PIL[2][0]} sampai={PIL[2][1]} y={PIL_Y} />
    <Kartu dari={PENTING[0]} sampai={PENTING[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Tersimpan di browser HP ini saja</div>
      <Butir dari={t("penting", "jadi")} Ikon={Smartphone} teks="Kirim dari satu HP" />
      <Butir dari={t("penting", "simpan")} Ikon={NotebookPen} teks="Simpan daftar tamu di catatan" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan nk-dashboard-pengantin ----
export const LANGKAH = ["Buka Kirim", "Tambah tamu", "Simpan", "Cek pesan", "Kirim", "Ulangi"];
export const JUDUL = [
  [0, 0, "Kirim undangan lewat WhatsApp"],
  [t("kenapa"), 0, "Kenapa link pribadi?"],
  [t("masuk"), 0, "Sudah masuk dengan PIN"],
  [t("tab"), 1, "Buka tab Kirim"],
  [t("tambah"), 2, "Tambah tamu"],
  [t("tambah", "tempel"), 2, "Tempel daftar tamu"],
  [t("format"), 2, "Isi tiap baris"],
  [t("nomor"), 2, "Kenapa perlu nomor?"],
  [t("kuning"), 2, "Kotak kuning"],
  [t("kembar"), 2, "Nama sama, link sama"],
  [t("simpan"), 3, "Simpan daftar"],
  [t("daftar"), 3, "Daftar tamu"],
  [t("daftar", "bisa"), 3, "Cari tamu"],
  [t("chat"), 4, "Pratinjau pesan"],
  [t("kartu"), 4, "Kartu tautan"],
  [t("teks"), 4, "Teks pengantar"],
  [t("status"), 4, "Status pesan"],
  [t("periksa"), 4, "Daftar periksa"],
  [t("hapus"), 4, "Penanda terhapus"],
  [t("kirim"), 5, "Kirim lewat WhatsApp"],
  [t("terkirim"), 5, "Tercatat Terkirim"],
  [t("batal"), 5, "Batal mengirim?"],
  [t("saringan"), 6, "Saringan Belum dikirim"],
  [t("berikut", "Keluarga"), 6, "Tamu tanpa nomor"],
  [t("penting"), 6, "Kirim dari satu HP"],
  [t("tutup"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, tempel: 0.35, ketik: 0.35, muncul: 0.35, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...TAP.map(([s]) => [s - 0.02, "ketuk"]), [WA_SEND - 0.02, "ketuk"], [GRUP_TAP - 0.02, "ketuk"],
  [TEMPEL - 0.02, "tempel"], [BUDI - 0.02, "ketik"], [MENU_TAP + 0.08, "menu"],
  [KENAPA[0], "muncul"], [NOMOR[0], "muncul"], [PENTING[0], "muncul"], ...PIL.map(([s]) => [s, "muncul"]),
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

export const NkKirimUndangan = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas), s = f / FPS;
  const wa = WA_DARI.some(([a, b]) => s >= a && s < b);
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(`${ASET}/narasi.mp3`)} />
        <Bunyi />
        <div style={{ position: "absolute", inset: 0, opacity: awal, transform: `translateY(${(1 - awal) * 40}px)` }}>
          <Hp />
        </div>
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} wa={wa} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
