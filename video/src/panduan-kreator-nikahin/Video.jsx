// Video panduan "Kreator Nikahin: ringkasan dari minta kursi sampai komisi" (PanduanKreatorNikahin), lanskap 1920x1080,
// dirender 4K dengan --scale=2. Gaya sama dengan video Kreator lain (revisi 30 Nov): tanpa bingkai perangkat dan tanpa
// zoom, jendela Chrome 1280 x 800 penuh di tengah, garis tahap dan judul bab di atas, teks narasi di bawah. Tidak merekam
// layar sendiri: tiap bab memakai tangkapan layar video Kreator per langkah (public/kreator-*/layar, kotaknya dari
// src/kreator-*/layar.json, hanya dibaca). Waktu dijangkarkan ke kata narasi (waktu.json dari naskah.js): narasi baru cukup
// `node alat/waktu.mjs panduan-kreator-nikahin` lalu render ulang; kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Ponsel/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-terbitkan/Video.jsx; pindahkan
// ke ui/ bersama video Kreator lain.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BadgePercent, BookOpen, CalendarClock, CircleCheck, Globe, Laptop, ListVideo, ShieldCheck } from "lucide-react";
import { antara, FPS, halus, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import lBG from "../kreator-bergabung/layar.json";
import lBH from "../kreator-buat-halaman/layar.json";
import lBT from "../kreator-buku-tamu/layar.json";
import lIP from "../kreator-isi-pesanan/layar.json";
import lKB from "../kreator-klien-bayar/layar.json";
import lKM from "../kreator-komisi/layar.json";
import lLD from "../kreator-landing/layar.json";
import lMS from "../kreator-masuk/layar.json";
import lMK from "../kreator-minta-kursi/layar.json";
import lPM from "../kreator-profil-merek/layar.json";
import lSR from "../kreator-serahkan/layar.json";
import lTB from "../kreator-terbitkan/layar.json";
import lTP from "../kreator-template/layar.json";
import lTU from "../kreator-terima-undangan/layar.json";
import waktu from "./waktu.json";

const ASET = "panduan-kreator-nikahin";

// ---- Jangkar waktu ----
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

// ---- Sumber layar: "XX:nama" = gambar public/<folder>/layar/<nama>.png dengan kotak dari layar.json video itu ----
const SUMBER = {
  MK: ["kreator-minta-kursi", lMK], TU: ["kreator-terima-undangan", lTU], BG: ["kreator-bergabung", lBG], BH: ["kreator-buat-halaman", lBH],
  MS: ["kreator-masuk", lMS], PM: ["kreator-profil-merek", lPM], LD: ["kreator-landing", lLD], KB: ["kreator-klien-bayar", lKB],
  TP: ["kreator-template", lTP], IP: ["kreator-isi-pesanan", lIP], BT: ["kreator-buku-tamu", lBT], TB: ["kreator-terbitkan", lTB],
  SR: ["kreator-serahkan", lSR], KM: ["kreator-komisi", lKM],
};
function sumber(kunci) {
  const [a, nama] = kunci.split(":"), s = SUMBER[a];
  if (!s || !s[1].layar[nama]) throw new Error(`layar ${kunci} tidak ada`);
  return { folder: s[0], data: s[1], nama, info: s[1].layar[nama] };
}
// Kotak elemen, px CSS jendela Chrome (y 0 = atas bilah tab) atau px isi HP; `gulir` = halaman digulir sejauh itu.
function kotak(kunci, k, gulir = 0) {
  const b = sumber(kunci).info.kotak[k];
  if (!b) throw new Error(`kotak ${kunci}.${k} tidak ada`);
  return [b[0], b[1] - gulir, b[2], b[3]];
}
const gabung = (...bs) => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
const hpKah = (kunci) => !!sumber(kunci).info.hp;
const omni = (kunci) => { const u = kotak(kunci, "url"); return [u[0] - 34, u[1] + u[3] / 2 - 17, u[2] + 52, 34]; };

// ---- Tata letak: garis tahap dan judul di atas, jendela Chrome (atau halaman HP) di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 420, x1: 1500, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = lMK.jendela, BILAH = lMK.bilah, VIEW = lMK.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
// HP: bilah alamat 56 di atas isi 390 x 724, setinggi panggung.
const [HW, HH] = lTB.hp, HB = 56, HS = (L.panggung.y1 - L.panggung.y0) / (HH + HB), HX = L.pusat.x - (HW * HS) / 2;
const URL_HP = { TB: "nikahin.id/rani-dimas", SR: "nikahin.id/dashboard" };
const Bingkai = ({ children, o }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>{children}</div>
);
const Ponsel = ({ children, o, url }) => (
  <div style={{ position: "absolute", left: HX, top: LY, width: HW, height: HH + HB, transform: `scale(${HS})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 28,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: HW, height: HB, background: "#fff", borderBottom: "1px solid #e3e3e3", display: "flex", alignItems: "center", gap: 10, padding: "0 12px" }}>
      <div style={{ flex: 1, height: 38, borderRadius: 19, background: "#f1f3f4", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", font: `400 15px ${IOS}`, color: "#1f1f1f" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#444746" strokeWidth="2.2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{url}
      </div>
      <div style={{ width: 20, height: 20, border: "2px solid #444746", borderRadius: 5, display: "grid", placeItems: "center", font: `600 11px ${IOS}`, color: "#444746" }}>3</div>
      <svg width="4" height="18" viewBox="0 0 4 18"><circle cx="2" cy="2" r="2" fill="#444746" /><circle cx="2" cy="9" r="2" fill="#444746" /><circle cx="2" cy="16" r="2" fill="#444746" /></svg>
    </div>
    <div style={{ position: "absolute", left: 0, top: HB, width: HW, height: HH, overflow: "hidden" }}>{children}</div>
  </div>
);

// ---- Klik (detik) ----
const G_PAPAN = kotak("MK:papan", "stats")[1] - BILAH - 30;
const MINTA_KLIK = t("minta", "Minta") + 0.1, AKUN_KLIK = t("minta", null, true) - 0.3;
// Kabari tim Nikahin: klik saat "WhatsApp" diucapkan, kirim pada "kirim"; papan Undangan terkirim pada "mengundangmu".
const KABARI_KLIK = t("antre", "WhatsApp"), KABARI_KIRIM = t("antre", "kirim", true), KABARI_PAPAN = t("antre", "mengundangmu") - 0.2;
const GMAIL_KLIK = t("terima", null, true) - 0.3, EMAIL_KLIK = t("email", "Scalev"), TERIMA_KLIK = t("email", "Undangan", true) - 0.1;
const LOGIN_KLIK = t("email", "Google") - 0.1, CENTANG_KLIK = t("ketentuan", "persetujuan");
const BIZ_KLIK = t("gabung", "bisnis"), NIKAHIN_KLIK = t("gabung", "kuning", true) - 0.1;
const NOMOR_KLIK = t("nomor", "nomor"), GABUNG_KLIK = t("nomor", "lalu") - 0.15;
const CREATE_KLIK = t("html", "Create") + 0.2, HTML_KLIK = t("html", null, true) - 0.3;
const SETTINGS_KLIK = t("slug", "URL"), SIMPAN_KLIK = t("slug", "Simpan") + 0.1;
const TAB_KLIK = t("masuk", "NikahKit") + 0.1, MASUK_KLIK = t("masuk", "Google") + 0.1;
const MK_KLIK = t("lapak", "Marketing") + 0.1, SP_KLIK = t("profil", "Simpan") + 0.2;
const KLASIK_KLIK = t("landing", "Klasik") + 0.1, PASANG_KLIK = t("landing", "Pasang") + 0.1;
const S1_KLIK = t("terbit-landing", "Simpan") + 0.1, T1_KLIK = t("terbit-landing", "terbitkan") + 0.1;
const TABP_KLIK = t("pasang", "NikahKit") + 0.1, KARTU_KLIK = t("pasang", "dulu") + 0.1, SIMPAN_FOTO = t("foto", "Simpan") + 0.1;
const INBOX_KLIK = t("inbox", null, true) - 0.3, NAMA_KLIK = t("isi", "cocok") + 0.1, KC_KLIK = t("desain", "Kencana") + 0.15;
const BT_KLIK = t("bukutamu", "Tamu") + 0.1;
const TERBIT_KLIK = t("terbitkan", "Terbitkan") + 0.15, BAG_KLIK = t("cek", "Bagikan") + 0.1, SALIN_KLIK = t("cek", "tautan") + 0.1;
const KELOLA_KLIK = t("pin", "dashboard") + 0.1, BUAT_KLIK = t("pin", "Buat") + 0.2, WA_KLIK = t("wa", "WhatsApp") + 0.15, KIRIM_KLIK = t("wa", "pengantin", true);
const BAYAR_KLIK = t("klien", "virtual") + 0.1;
const KELUAR_KLIK = t("lepas", "bisnis") + 0.1;

// ---- Urutan layar: [detik, layar, bilah Chrome (null = HP), efek masuk, gulir (px)] ----
const LAYAR = [
  [0, "MK:papan", "kursi"],
  [t("chrome", "Pasang") - 0.2, "MS:ed-kode", "simpan", "pudar"],
  // Bergabung: minta kursi, terima undangan, bergabung ke bisnis.
  [t("kursi") - 0.2, "MK:papan", "kursi", "tab"],
  [t("kursi", "jumlahnya") - 0.2, "MK:papan", "kursi", "gulir", G_PAPAN],
  [t("minta") - 0.2, "MK:papan", "kursi", "gulir", 0],
  [MINTA_KLIK + 0.3, "MK:google", "google", "pudar"],
  [t("antre") - 0.2, "MK:antre", "kursi", "pudar"],
  [KABARI_KLIK + 0.25, "MK:wa-tulis", "whatsapp", "tab"],
  [KABARI_KIRIM + 0.15, "MK:wa-terkirim", "whatsapp"],
  [KABARI_PAPAN, "MK:diundang-1", "kursi-wa", "tab"],
  [GMAIL_KLIK + 0.25, "MK:gmail-daftar", "gmail", "tab"],
  [EMAIL_KLIK + 0.3, "MK:gmail-email", "gmail", "pudar"],
  [TERIMA_KLIK + 0.3, "TU:scalev-login", "scalev-login", "tab"],
  [LOGIN_KLIK + 0.3, "TU:google", "google", "pudar"],
  [t("ketentuan") - 0.2, "TU:scalev-terms", "scalev-home", "pudar"],
  [CENTANG_KLIK + 0.08, "TU:scalev-terms-on", "scalev-home"],
  [t("gabung") - 0.2, "BG:scalev-home", "scalev", "pudar"],
  [BIZ_KLIK + 0.12, "BG:scalev-pilih", "scalev"],
  [NIKAHIN_KLIK + 0.3, "BG:tawaran-kosong", "scalev", "pudar"],
  [NOMOR_KLIK + 0.3, "BG:tawaran-isi", "scalev", "pudar"],
  [GABUNG_KLIK + 0.3, "BG:verifikasi", "scalev", "pudar"],
  [t("nikahin") - 0.2, "BG:nikahin", "scalev", "pudar"],
  // Siapkan: buat halaman, masuk ke NikahKit.
  [t("halaman") - 0.2, "BH:sv-lp", "lp", "pudar"],
  [CREATE_KLIK + 0.12, "BH:sv-lp-menu", "lp"],
  [HTML_KLIK + 0.3, "BH:ed-kode-baru", "baru", "tab"],
  [SETTINGS_KLIK + 0.15, "BH:ed-settings", "baru"],
  [SETTINGS_KLIK + 0.6, "BH:ed-slug-10", "baru", "pudar"],
  [SIMPAN_KLIK + 0.3, "BH:ed-simpan", "simpan", "pudar"],
  [t("pertama") - 0.2, "LD:lp", "lp", "pudar"],
  [t("masuk") - 0.2, "MS:ed-kode", "simpan", "tab"],
  [TAB_KLIK + 0.15, "MS:nk-gerbang", "simpan"],
  [MASUK_KLIK + 0.2, "MS:nk-jendela", "simpan", "pudar"],
  [t("paket") - 0.2, "MS:nk-akun", "simpan", "pudar"],
  // Buka lapak: Profil merek, Landing.
  [t("lapak") - 0.2, "PM:studio-kode", "studio", "tab"],
  [t("lapak", "Di") - 0.1, "PM:studio-template", "studio", "pudar"],
  [MK_KLIK + 0.2, "PM:mk-kosong", "studio", "pudar"],
  [t("profil", "nama") - 0.1, "PM:mk-nama-4", "studio", "pudar"],
  [t("profil", "nomor") - 0.1, "PM:mk-wa-5", "studio", "pudar"],
  [t("profil", "logo") - 0.1, "PM:mk-logo", "studio", "pudar"],
  [SP_KLIK + 0.25, "PM:mk-terisi", "studio", "pudar"],
  [t("landing") - 0.2, "LD:mk-kartu", "studio", "pudar"],
  [KLASIK_KLIK + 0.2, "LD:mk-dialog", "studio", "pudar"],
  [PASANG_KLIK + 0.25, "LD:mk-dipasang", "studio", "pudar"],
  [t("terbit-landing") - 0.2, "LD:mk-dipakai", "studio", "pudar"],
  [t("terbit-landing", "Alamat") - 0.2, "LD:landing-atas", "studio-terbit", "tab"],
  // Pesanan: klien membayar, template, isi dari pesanan, Buku Tamu.
  [t("klien", "Klien") - 0.1, "KB:landing-atas", "landing", "tab"],
  [t("klien", "memilih") - 0.2, "KB:landing-katalog", "landing", "pudar"],
  [t("klien", "paket") - 0.1, "KB:bayar-form", "landing", "pudar"],
  [t("klien", "kontak") - 0.2, "KB:bayar-email", "landing", "pudar"],
  [BAYAR_KLIK + 0.3, "KB:bayar-qris", "landing", "pudar"],
  [t("form") - 0.2, "KB:bayar-lunas", "landing", "pudar"],
  [t("form", "form") - 0.2, "KB:order", "order", "pudar"],
  [t("form", "Pesanan") - 0.2, "KB:pesanan", "studio-klien", "tab"],
  [t("template") - 0.2, "TP:lp", "lp", "tab"],
  [t("pasang") - 0.2, "TP:kode", "studio", "tab"],
  [TABP_KLIK + 0.25, "TP:tpl", "studio", "pudar"],
  [KARTU_KLIK + 0.3, "TP:kenang", "studio", "pudar"],
  [t("foto") - 0.1, "TP:media", "studio", "pudar"],
  [t("foto", "lalu") - 0.1, "TP:unggah", "studio", "pudar"],
  [t("inbox") - 0.2, "IP:buka", "studio", "pudar"],
  [INBOX_KLIK + 0.25, "IP:inbox", "studio", "pudar"],
  [NAMA_KLIK + 0.15, "IP:memuat", "studio"],
  [t("isi", "undangan") - 0.1, "IP:terisi", "studio", "pudar"],
  [t("desain") - 0.2, "IP:cari", "studio", "pudar"],
  [KC_KLIK + 0.3, "IP:kencana", "studio", "pudar"],
  [t("desain", "foto") - 0.2, "IP:kencana-bersih", "studio", "pudar"],
  [t("bukutamu") - 0.2, "BT:lp", "lp-2", "tab"],
  [BT_KLIK + 0.3, "BT:bt-daftar", "lp-2", "pudar"],
  // Serahkan: terbitkan, PIN dan WhatsApp ke pengantin, lepas kursi.
  [t("terbitkan") - 0.2, "TB:editor", "studio", "tab"],
  [TERBIT_KLIK + 0.25, "TB:proses", "studio", "pudar"],
  [t("terbitkan", "supaya"), "TB:terbit", "studio", "pudar"],
  [BAG_KLIK + 0.3, "TB:bagikan", "studio", "pudar"],
  [SALIN_KLIK + 0.3, "TB:bagikan-tersalin", "studio"],
  [t("cek", "HP") - 0.4, "TB:hp-sampul", null, "pudar"],
  [t("pin") - 0.2, "SR:bagikan", "studio", "pudar"],
  [KELOLA_KLIK + 0.3, "SR:pin-belum", "studio", "pudar"],
  [BUAT_KLIK + 0.3, "SR:pin-dibuat", "studio", "pudar"],
  [WA_KLIK + 0.3, "SR:wa-draf", "wa", "tab"],
  [KIRIM_KLIK + 0.3, "SR:wa-terkirim", "wa", "pudar"],
  [t("dashboard") - 0.2, "SR:gerbang-pin-6", null, "pudar"],
  [t("dashboard", "mengelola") - 0.1, "SR:beranda", null, "pudar"],
  [t("lepas") - 0.2, "MK:milikmu", "kursi-3", "tab"],
  [KELUAR_KLIK + 0.3, "MK:lepas", "kursi-3", "pudar"],
  // Komisi.
  [t("komisi") - 0.2, "KM:landing", "landing", "tab"],
  [t("penjualan") - 0.2, "KM:pesanan", "studio", "tab"],
];
const LAMA = { pudar: 8, tab: 6, gulir: 24 };
const Jendela = ({ layar, bilah, gulir = 0 }) => {
  const { folder, nama, info } = sumber(layar);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: -gulir, width: JW, height: info.tinggi ?? VIEW }} />
      </div>
      <Img src={staticFile(`${folder}/layar/bilah-${bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
    </>
  );
};
const IsiHp = ({ layar }) => { const { folder, nama } = sumber(layar); return <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: 0, width: HW, height: HH }} />; };
// Layar sekarang dan sebelumnya untuk satu jenis (jendela atau HP), dengan pudar di antaranya.
function lapis(f, hp) {
  const daftar = LAYAR.filter(([, k]) => hpKah(k) === hp);
  const i = daftar.findLastIndex(([s]) => fr(s) <= f), cur = daftar[Math.max(0, i)];
  const p = i >= 0 && LAMA[cur[3]] ? antara(f, fr(cur[0]), fr(cur[0]) + LAMA[cur[3]], 0, 1, halus) : 1;
  return { cur, prev: i > 0 ? daftar[i - 1] : null, p };
}
// Seberapa tampak lapis HP (0 = jendela, 1 = HP): pudar 8 bingkai saat jenis layar berganti.
function keHp(f) {
  const i = Math.max(0, LAYAR.findLastIndex(([s]) => fr(s) <= f)), cur = LAYAR[i], prev = LAYAR[i - 1];
  const now = hpKah(cur[1]) ? 1 : 0;
  if (!prev || hpKah(prev[1]) === !!now) return now;
  return antara(f, fr(cur[0]), fr(cur[0]) + 8, 1 - now, now, halus);
}
function LayarJendela() {
  const f = useCurrentFrame(), { cur, prev, p } = lapis(f, false);
  // Gulir: halaman yang sama bergerak; selain itu jendela baru memudar di atas yang lama.
  if (cur[3] === "gulir") { const g0 = prev[4] ?? 0; return <Jendela layar={cur[1]} bilah={cur[2]} gulir={g0 + ((cur[4] ?? 0) - g0) * p} />; }
  const lama = prev && p < 1 ? prev : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela layar={lama[1]} bilah={lama[2]} gulir={lama[4]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela layar={cur[1]} bilah={cur[2]} gulir={cur[4]} /></div>
    </>
  );
}
function LayarHp() {
  const f = useCurrentFrame(), { cur, prev, p } = lapis(f, true), lama = prev && p < 1 ? prev : null;
  return (
    <>
      {lama ? <IsiHp layar={lama[1]} /> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><IsiHp layar={cur[1]} /></div>
    </>
  );
}
const urlHp = (f) => URL_HP[lapis(f, true).cur[1].split(":")[0]];

// ---- Sorotan: [kotak, label, dari, sampai, gaya]; SOROT_HP dalam px isi HP ----
const SOROT = [
  [kotak("MS:ed-kode", "nikahkit"), "Tab NikahKit muncul kalau sudah terpasang", t("chrome", "Pasang"), t("kursi") - 0.3, { radius: 6 }],
  [kotak("MK:papan", "intro"), "Tempat kerja bersama", t("kursi", "tempat") - 0.1, t("kursi", "jumlahnya") - 0.25, { radius: 8 }],
  [kotak("MK:papan", "stats", G_PAPAN), "Kursi terbatas, dipakai bergantian", t("kursi", "jumlahnya") + 0.6, t("minta") - 0.25, { radius: 18 }],
  [omni("MK:bilah-kursi"), "Papan Kursi Kreator", t("minta") - 0.1, t("minta", "klik") - 0.2, { radius: 22, pad: 5 }],
  [kotak("MK:papan", "minta"), "Minta kursi dengan Google", t("minta", "klik") - 0.1, MINTA_KLIK + 0.2, { radius: 20 }],
  [kotak("MK:google", "akun"), "Email yang didaftarkan tim Nikahin", MINTA_KLIK + 0.5, AKUN_KLIK + 0.2, { radius: 10 }],
  [kotak("MK:antre", "teks"), "Nomor antrean", t("antre") + 0.2, t("antre", "Klik") - 0.15, { radius: 8 }],
  [kotak("MK:antre", "wa"), "Kabari tim Nikahin di WhatsApp", t("antre", "Klik") - 0.05, KABARI_KLIK + 0.2, { radius: 20 }],
  [kotak("MK:wa-tulis", "kirim"), "Kirim pesannya", KABARI_KLIK + 0.4, KABARI_KIRIM + 0.2, { radius: 21 }],
  [kotak("MK:diundang-1", "terkirim"), "Undangan terkirim", t("antre", "papan") - 0.1, t("terima") - 0.15, { radius: 8 }],
  [kotak("MK:diundang-1", "gmail"), "Buka Gmail", t("terima") - 0.05, t("terima", "lima") - 0.15, { radius: 20 }],
  [kotak("MK:diundang-1", "sisa"), "Sisa waktu 5 menit", t("terima", "lima") - 0.1, GMAIL_KLIK - 0.5, { radius: 8 }],
  [kotak("MK:gmail-daftar", "email"), "Email dari Scalev", t("email") - 0.05, EMAIL_KLIK + 0.2, { radius: 4 }],
  [kotak("MK:gmail-email", "terima"), "Terima Undangan", EMAIL_KLIK + 0.4, TERIMA_KLIK + 0.2, { radius: 8 }],
  [kotak("TU:scalev-login", "google"), "Login dengan Google", TERIMA_KLIK + 0.5, LOGIN_KLIK + 0.2, { radius: 6 }],
  [kotak("TU:google", "akun"), "Akun Google yang sama", LOGIN_KLIK + 0.5, t("ketentuan") - 0.3, { radius: 10 }],
  [kotak("TU:scalev-terms", "centang"), "Centang persetujuan", t("ketentuan", "Centang") - 0.1, CENTANG_KLIK + 0.2, { radius: 6 }],
  [kotak("TU:scalev-terms-on", "accept"), "Accept", t("ketentuan", "klik") - 0.1, t("ketentuan", "jangan") - 0.1, { radius: 8 }],
  [kotak("TU:scalev-terms-on", "close"), "Jangan klik Close", t("ketentuan", "jangan"), t("gabung") - 0.3, { radius: 8 }],
  [kotak("BG:scalev-home", "biz"), "Kotak bisnis", t("gabung", "Klik") - 0.1, BIZ_KLIK + 0.2, { radius: 10 }],
  [kotak("BG:scalev-pilih", "nikahin"), "Nikahin, bertanda tanya kuning", t("gabung", "pilih") - 0.1, NIKAHIN_KLIK + 0.2, { radius: 8 }],
  [kotak("BG:tawaran-kosong", "tawaran"), "Tawaran Bergabung ke Bisnis", t("nomor") - 0.05, NOMOR_KLIK - 0.15, { radius: 12 }],
  [kotak("BG:tawaran-isi", "nomor"), "Nomor WhatsApp-mu sendiri", NOMOR_KLIK, t("nomor", "klik") - 0.1, { radius: 8 }],
  [kotak("BG:tawaran-isi", "gabung"), "Bergabung ke Bisnis", t("nomor", "klik"), GABUNG_KLIK + 0.2, { radius: 6 }],
  [kotak("BG:verifikasi", "verif"), "Ikuti verifikasinya", t("nomor", "ikuti") - 0.1, t("nikahin") - 0.3, { radius: 12 }],
  [kotak("BG:nikahin", "biz"), "Nikahin", t("nikahin", "kotak") - 0.1, t("nikahin", "menu") - 0.1, { radius: 10 }],
  [gabung(kotak("BG:nikahin", "landing"), kotak("BG:nikahin", "buku")), "Landing Pages dan Buku Tamu", t("nikahin", "menu"), t("halaman") - 0.3, { radius: 8 }],
  [kotak("BH:sv-lp", "landing"), "Landing Pages", t("halaman", "menu") - 0.1, t("html") - 0.2, { radius: 8 }],
  [kotak("BH:sv-lp", "buat"), "Create Landing Page", t("html") - 0.1, CREATE_KLIK + 0.2, { radius: 8 }],
  [kotak("BH:sv-lp-menu", "html"), "HTML Sales Page, wajib untuk NikahKit", t("html", "pilih") - 0.1, HTML_KLIK + 0.2, { radius: 8 }],
  [kotak("BH:ed-kode-baru", "jalur"), "Nama halaman", t("slug") - 0.05, t("slug", "isi") - 0.15, { radius: 6 }],
  [kotak("BH:ed-kode-baru", "settings"), "Settings", t("slug", "isi") - 0.1, SETTINGS_KLIK + 0.2, { radius: 6 }],
  [kotak("BH:ed-slug-10", "slug"), "Slug URL", SETTINGS_KLIK + 0.5, t("slug", "klik") - 0.15, { radius: 6 }],
  [kotak("BH:ed-slug-10", "simpan"), "Simpan", t("slug", "klik") - 0.1, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [kotak("BH:ed-simpan", "slug"), "nikahin.id/rani-dimas", t("slug", "menjadi") - 0.3, t("pertama") - 0.3, { radius: 6 }],
  [kotak("LD:lp", "rina"), "Halaman Landing", t("pertama", "Landing") - 0.1, t("pertama", "Setiap") - 0.15, { radius: 8 }],
  [kotak("LD:lp", "undangan"), "Satu halaman per klien", t("pertama", "Setiap") - 0.05, t("masuk") - 0.3, { radius: 8 }],
  [kotak("MS:ed-kode", "nikahkit"), "Tab NikahKit", t("masuk", "klik") - 0.1, TAB_KLIK + 0.2, { radius: 6 }],
  [kotak("MS:nk-gerbang", "google"), "Masuk dengan Google", t("masuk", "Masuk") - 0.1, MASUK_KLIK + 0.2, { radius: 10 }],
  [kotak("MS:nk-akun", "paket"), "Paket Sekali Bayar sudah aktif", t("paket") - 0.05, t("paket", "dan") - 0.15, { radius: 12 }],
  [kotak("MS:nk-akun", "bisnis"), "Belum terhubung: biarkan saja", t("paket", "dan") - 0.05, t("lapak") - 0.3, { radius: 12 }],
  [kotak("PM:studio-template", "template"), "Template", t("lapak", "klik") - 0.1, t("lapak", "kategori") - 0.15, { radius: 8 }],
  [kotak("PM:studio-template", "marketing"), "Marketing", t("lapak", "kategori") - 0.1, MK_KLIK + 0.2, { radius: 8 }],
  [kotak("PM:mk-kosong", "box"), "Profil merek", MK_KLIK + 0.4, t("profil", "nama") - 0.2, { radius: 12 }],
  [kotak("PM:mk-nama-4", "nama"), "Nama bisnis", t("profil", "nama"), t("profil", "nomor") - 0.2, { radius: 8 }],
  [kotak("PM:mk-wa-5", "wa"), "Nomor WhatsApp-mu", t("profil", "nomor"), t("profil", "logo") - 0.2, { radius: 8 }],
  [kotak("PM:mk-logo", "logo"), "Logo, boleh dilewati", t("profil", "logo"), t("profil", "klik") - 0.15, { radius: 8 }],
  [kotak("PM:mk-logo", "simpanProfil"), "Simpan profil", t("profil", "klik") - 0.1, SP_KLIK + 0.2, { radius: 8 }],
  [kotak("PM:mk-terisi", "badge"), "Terisi", t("profil", "Cukup") - 0.1, t("harga") - 0.2, { radius: 8 }],
  [kotak("LD:mk-kartu", "klasik"), "Landing Klasik", t("landing", "kartu") - 0.1, KLASIK_KLIK + 0.2, { radius: 12 }],
  [kotak("LD:mk-dialog", "pasang"), "Pasang", KLASIK_KLIK + 0.5, PASANG_KLIK + 0.2, { radius: 8 }],
  [kotak("LD:mk-dipasang", "pv"), "Landing atas nama merekmu", t("landing", "Pratinjau") - 0.1, t("terbit-landing") - 0.3, { radius: 8, redup: false }],
  [kotak("LD:mk-dipakai", "simpan"), "Simpan", t("terbit-landing") - 0.05, S1_KLIK + 0.2, { radius: 6 }],
  [kotak("LD:mk-dipakai", "terbitkan"), "Terbitkan", S1_KLIK + 0.3, T1_KLIK + 0.2, { radius: 6 }],
  [omni("LD:bilah-studio-terbit"), "Alamat Landing-mu", t("terbit-landing", "Alamat") + 0.1, t("klien") - 0.25, { radius: 22, pad: 5 }],
  [kotak("KB:landing-katalog", "kencana"), "Pilih desain", t("klien", "memilih"), t("klien", "paket") - 0.25, { radius: 10 }],
  [kotak("KB:bayar-form", "plans"), "Pilih paket", t("klien", "paket") + 0.1, t("klien", "kontak") - 0.25, { radius: 10 }],
  [gabung(kotak("KB:bayar-email", "nama"), kotak("KB:bayar-email", "wa"), kotak("KB:bayar-email", "email"), kotak("KB:bayar-email", "cara")), "Kontak, lalu QRIS atau virtual account",
    t("klien", "kontak") + 0.1, BAYAR_KLIK - 0.5, { radius: 8 }],
  [kotak("KB:bayar-email", "tombol"), "Bayar", BAYAR_KLIK - 0.4, BAYAR_KLIK + 0.2, { radius: 8 }],
  [kotak("KB:order", "form"), "Form Data undangan", t("form", "form"), t("form", "Pesanan") - 0.3, { radius: 10 }],
  [kotak("KB:pesanan", "rani"), "Masuk ke Pesanan masuk", t("form", "Pesanan") + 0.1, t("template") - 0.3, { radius: 8 }],
  [kotak("TP:lp", "baris"), "Undangan Rani & Dimas", t("template", "buat") - 0.1, t("pasang") - 0.3, { radius: 8 }],
  [kotak("TP:kode", "tabNk"), "Tab NikahKit", t("pasang") - 0.05, TABP_KLIK + 0.2, { radius: 6 }],
  [kotak("TP:tpl", "kartu"), "Template apa saja dulu", t("pasang", "pasang") - 0.1, KARTU_KLIK + 0.2, { radius: 10 }],
  [kotak("TP:kenang", "pv"), "Halaman sudah berisi template", t("pasang", "karena"), t("foto") - 0.3, { radius: 8, redup: false }],
  [kotak("TP:media", "unggah"), "Unggah foto", t("foto") + 0.1, t("foto", "lalu") - 0.25, { radius: 8 }],
  [kotak("TP:unggah", "simpan"), "Simpan", t("foto", "klik") - 0.1, SIMPAN_FOTO + 0.4, { radius: 6 }],
  [kotak("IP:buka", "inbox"), "Pesanan masuk", t("inbox", "ikon") - 0.1, t("inbox", "Angka") - 0.15, { radius: 8 }],
  [kotak("IP:buka", "hitung"), "Pesanan yang belum dipakai", t("inbox", "Angka") - 0.05, INBOX_KLIK + 0.2, { radius: 8 }],
  [kotak("IP:inbox", "baris"), "Pasangan yang cocok", INBOX_KLIK + 0.5, NAMA_KLIK + 0.2, { radius: 8 }],
  [kotak("IP:terisi", "toast"), "Undangan terisi", t("isi", "undangan") + 0.1, t("desain") - 0.3, { radius: 10 }],
  [kotak("IP:cari", "kartu"), "Kencana, desain pilihan klien", t("desain", "desain") - 0.1, KC_KLIK + 0.2, { radius: 10 }],
  [kotak("IP:kencana", "toast"), "Isi tetap utuh", t("desain", "Isinya") - 0.1, t("desain", "foto") - 0.3, { radius: 10 }],
  [kotak("IP:kencana-bersih", "rel-media"), "Ganti foto lewat Media", t("desain", "foto"), t("bukutamu") - 0.3, { radius: 8 }],
  [kotak("BT:lp", "menu"), "Buku Tamu", t("bukutamu", "buka") - 0.1, BT_KLIK + 0.2, { radius: 8 }],
  [kotak("BT:bt-daftar", "kartu"), "Undanganmu", t("kartu") - 0.05, t("kartu", "status") - 0.15, { radius: 10 }],
  [kotak("BT:bt-daftar", "status"), "Belum terbit", t("kartu", "status") - 0.05, t("kartu", "beserta") - 0.15, { radius: 8 }],
  [kotak("BT:bt-daftar", "ringkas"), "Ucapan dan kehadiran tamu", t("kartu", "beserta") - 0.05, t("terbitkan") - 0.3, { radius: 8 }],
  [kotak("TB:editor", "terbitkan"), "Simpan & Terbitkan", t("terbitkan", "klik") - 0.1, TERBIT_KLIK + 0.2, { radius: 6 }],
  [kotak("TB:terbit", "bagikan"), "Bagikan", t("cek") - 0.1, BAG_KLIK + 0.2, { radius: 8, pad: 4 }],
  [kotak("TB:bagikan", "salin"), "Salin tautan umum", t("cek", "salin") - 0.1, SALIN_KLIK + 0.2, { radius: 8 }],
  [kotak("TB:bagikan-tersalin", "tersalin"), "Tautan umum tersalin", SALIN_KLIK + 0.4, t("cek", "HP") - 0.5, { radius: 8 }],
  [kotak("SR:bagikan", "pinjudul"), "PIN dashboard", t("pin", "Di") - 0.1, t("pin", "klik") - 0.15, { radius: 8 }],
  [kotak("SR:bagikan", "kelola"), "Kelola PIN dashboard", t("pin", "klik") - 0.1, KELOLA_KLIK + 0.2, { radius: 8 }],
  [kotak("SR:pin-belum", "buat"), "Buat PIN", t("pin", "Buat") - 0.5, BUAT_KLIK + 0.2, { radius: 8 }],
  [kotak("SR:pin-dibuat", "wa"), "Kirim lewat WhatsApp", t("wa") - 0.05, WA_KLIK + 0.2, { radius: 10 }],
  [kotak("SR:wa-draf", "input"), "Tautan undangan, Dashboard, dan PIN", t("wa", "Pesannya") - 0.1, t("wa", "Kirim") - 0.15, { radius: 8 }],
  [kotak("SR:wa-draf", "kirim"), "Kirim ke pengantin", t("wa", "Kirim") - 0.1, KIRIM_KLIK + 0.2, { radius: 20 }],
  [kotak("MK:milikmu", "keluar"), "Keluar dari bisnis", t("lepas", "Lepas") - 0.1, KELUAR_KLIK + 0.2, { radius: 10 }],
  [kotak("MK:lepas", "belum"), "Kursi dilepas", KELUAR_KLIK + 0.5, t("lepas", "Undanganmu") - 0.15, { radius: 8 }],
  [kotak("KM:landing", "nama"), "Landing-mu", t("komisi", "Setiap") - 0.1, t("komisi", "enam") - 0.2, { radius: 8 }],
  [kotak("KM:pesanan", "jual"), "Penjualan katalog", t("penjualan", "kotak") - 0.1, t("penjualan", "total") - 0.15, { radius: 10 }],
  [kotak("KM:pesanan", "total"), "Total komisi", t("penjualan", "total") - 0.05, t("penjualan", "lunas") - 0.6, { radius: 8 }],
  [kotak("KM:pesanan", "lead"), "Pesanan lunas", t("penjualan", "lunas") - 0.5, t("penjualan", "status") - 0.15, { radius: 8 }],
  [gabung(kotak("KM:pesanan", "masuk"), kotak("KM:pesanan", "belum")), "Status data tiap klien", t("penjualan", "status") - 0.05, t("transfer") - 0.3, { radius: 8 }],
];
const SOROT_HP = [
  [kotak("SR:gerbang-pin-6", "pin"), "PIN dari Kreator", t("dashboard") + 0.2, t("dashboard", "mengelola") - 0.3, { radius: 10 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const ke = (s, b, klik) => [s, ...tengah(b), klik];
const KURSOR = [
  [0, 1040, 640],
  ke(MINTA_KLIK, kotak("MK:papan", "minta"), true),
  ke(AKUN_KLIK, kotak("MK:google", "akun"), true),
  ke(KABARI_KLIK, kotak("MK:antre", "wa"), true),
  ke(KABARI_KIRIM, kotak("MK:wa-tulis", "kirim"), true),
  ke(GMAIL_KLIK, kotak("MK:diundang-1", "gmail"), true),
  ke(EMAIL_KLIK, kotak("MK:gmail-daftar", "email"), true),
  ke(TERIMA_KLIK, kotak("MK:gmail-email", "terima"), true),
  ke(LOGIN_KLIK, kotak("TU:scalev-login", "google"), true),
  ke(LOGIN_KLIK + 1, kotak("TU:google", "akun")),
  ke(CENTANG_KLIK, kotak("TU:scalev-terms", "centang"), true),
  ke(t("ketentuan", "Accept"), kotak("TU:scalev-terms-on", "accept")),
  ke(BIZ_KLIK, kotak("BG:scalev-home", "biz"), true),
  ke(NIKAHIN_KLIK, kotak("BG:scalev-pilih", "nikahin"), true),
  ke(NOMOR_KLIK, kotak("BG:tawaran-isi", "nomor"), true),
  ke(GABUNG_KLIK, kotak("BG:tawaran-isi", "gabung"), true),
  ke(CREATE_KLIK, kotak("BH:sv-lp", "buat"), true),
  ke(HTML_KLIK, kotak("BH:sv-lp-menu", "html"), true),
  ke(SETTINGS_KLIK, kotak("BH:ed-kode-baru", "settings"), true),
  ke(SETTINGS_KLIK + 0.5, kotak("BH:ed-settings", "slug"), true),
  ke(SIMPAN_KLIK, kotak("BH:ed-slug-10", "simpan"), true),
  ke(TAB_KLIK, kotak("MS:ed-kode", "nikahkit"), true),
  ke(MASUK_KLIK, kotak("MS:nk-gerbang", "google"), true),
  ke(t("lapak", "Di") - 0.15, kotak("PM:studio-kode", "tabNk"), true),
  ke(t("lapak", "klik") + 0.2, kotak("PM:studio-template", "template")),
  ke(MK_KLIK, kotak("PM:studio-template", "marketing"), true),
  ke(t("profil", "nama") - 0.15, kotak("PM:mk-kosong", "nama"), true),
  ke(t("profil", "nomor") - 0.15, kotak("PM:mk-nama-4", "wa"), true),
  ke(SP_KLIK, kotak("PM:mk-logo", "simpanProfil"), true),
  ke(KLASIK_KLIK, kotak("LD:mk-kartu", "klasik"), true),
  ke(PASANG_KLIK, kotak("LD:mk-dialog", "pasang"), true),
  ke(S1_KLIK, kotak("LD:mk-dipakai", "simpan"), true),
  ke(T1_KLIK, kotak("LD:mk-dipakai", "terbitkan"), true),
  ke(t("klien", "memilih") + 0.3, kotak("KB:landing-katalog", "kencana")),
  ke(t("klien", "paket") + 0.4, kotak("KB:bayar-form", "inti")),
  ke(BAYAR_KLIK, kotak("KB:bayar-email", "tombol"), true),
  ke(TABP_KLIK, kotak("TP:kode", "tabNk"), true),
  ke(KARTU_KLIK, kotak("TP:tpl", "kartu"), true),
  ke(t("foto") - 0.15, kotak("TP:kenang", "rel-media"), true),
  ke(SIMPAN_FOTO, kotak("TP:unggah", "simpan"), true),
  ke(INBOX_KLIK, kotak("IP:buka", "inbox"), true),
  ke(NAMA_KLIK, kotak("IP:inbox", "baris"), true),
  ke(KC_KLIK, kotak("IP:cari", "kartu"), true),
  ke(BT_KLIK, kotak("BT:lp", "menu"), true),
  ke(TERBIT_KLIK, kotak("TB:editor", "terbitkan"), true),
  ke(BAG_KLIK, kotak("TB:terbit", "bagikan"), true),
  ke(SALIN_KLIK, kotak("TB:bagikan", "salin"), true),
  ke(KELOLA_KLIK, kotak("SR:bagikan", "kelola"), true),
  ke(BUAT_KLIK, kotak("SR:pin-belum", "buat"), true),
  ke(WA_KLIK, kotak("SR:pin-dibuat", "wa"), true),
  ke(KIRIM_KLIK, kotak("SR:wa-draf", "kirim"), true),
  ke(KELUAR_KLIK, kotak("MK:milikmu", "keluar"), true),
  [t("komisi") + 0.5, 1080, 620],
  ke(t("penjualan", "kotak"), kotak("KM:pesanan", "jual")),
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
const Butir = ({ dari, teks, Ikon = CircleCheck }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={WARNA.hijau} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup", "Selamat") - 0.05), b = fr(waktu.durasi + 1.2);
  if (f < a) return null;
  const o = antara(f, a, a + 10, 0, 1, lepas) * (1 - antara(f, b - 8, b, 0, 1));
  return (
    <div style={{ position: "absolute", left: pusat.x - 130, top: pusat.y - 130, width: 260, height: 260, borderRadius: "50%", background: WARNA.hijau, display: "grid", placeItems: "center",
      opacity: o, transform: `scale(${0.6 + 0.4 * o})`, boxShadow: "0 26px 60px rgba(31,122,63,.35)", zIndex: 12 }}>
      <svg width="150" height="150" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22" strokeDashoffset={22 * (1 - antara(f, a + 4, a + 16, 0, 1))} /></svg>
    </div>
  );
}
const PIL_Y = L.panggung.y1 - 110, SAMPING = [HX + HW * HS + 48, L.pusat.y - 40];
const ALUR = [t("alur") - 0.1, t("chrome") - 0.3], AKHIR = [t("playlist") - 0.1, t("tutup", "Selamat") - 0.2];
const PIL = [
  [Laptop, "Google Chrome di laptop atau komputer", t("chrome") - 0.05, t("chrome", "Pasang") - 0.25],
  [BadgePercent, "Paket dan harga mengikuti Nikahin pusat", t("harga") - 0.05, t("landing") - 0.3],
  [ShieldCheck, "Hanya ke pengantin, jangan ke grup", t("wa", "jangan") - 0.1, t("dashboard") - 0.3],
  [Globe, "Undangan tetap tayang", t("lepas", "Undanganmu") - 0.05, t("komisi") - 0.3],
  [BadgePercent, "Komisi 60% dari harga paket setelah diskon", t("komisi", "enam") - 0.1, t("penjualan") - 0.3],
  [CalendarClock, "Ditransfer 2 hari kerja setelah klien membayar", t("transfer") - 0.05, AKHIR[0] - 0.3],
];
const PIL_HP = [[ShieldCheck, "Cek sendiri dulu di HP", t("cek", "HP") - 0.2, t("pin") - 0.3], [Globe, "Dashboard pengantin di HP", t("dashboard", "mengelola"), t("lepas") - 0.3]];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, a, b], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} y={PIL_Y} />)}
    {PIL_HP.map(([Ikon, teks, a, b], i) => <Pil key={"hp" + i} Ikon={Ikon} teks={teks} dari={a} sampai={b} x={SAMPING[0]} y={SAMPING[1]} />)}
    <Kartu dari={ALUR[0]} sampai={ALUR[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Garis besarnya:</div>
      <Butir dari={t("alur", "bergabung")} teks="Bergabung ke bisnis Nikahin" />
      <Butir dari={t("alur", "membuka")} teks="Buka lapak: Profil merek dan Landing" />
      <Butir dari={t("alur", "mengerjakan")} teks="Kerjakan tiap pesanan klien" />
      <Butir dari={t("alur", "komisinya")} teks="Terima komisi" />
    </Kartu>
    <Kartu dari={AKHIR[0]} sampai={AKHIR[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Pelajari per langkah:</div>
      <Butir Ikon={ListVideo} dari={t("playlist", "Video")} teks="Playlist Panduan Kreator Nikahin" />
      <Butir Ikon={BookOpen} dari={t("tutup", "docs")} teks="docs.page/hasyaapp/nikahkit-panduan" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu tahap, judul bab, dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Minta kursi ----
export const LANGKAH = ["Bergabung", "Siapkan", "Buka lapak", "Pesanan", "Serahkan", "Komisi"];
export const JUDUL = [
  [0, 0, "Ringkasan Kreator Nikahin"],
  [t("kursi"), 1, "Minta kursi"],
  [t("terima"), 1, "Terima undangan Scalev"],
  [t("gabung"), 1, "Bergabung ke bisnis Nikahin"],
  [t("halaman"), 2, "Buat halaman"],
  [t("masuk"), 2, "Masuk ke NikahKit"],
  [t("lapak"), 3, "Isi Profil merek"],
  [t("landing"), 3, "Pasang Landing"],
  [t("klien"), 4, "Klien memesan dan membayar"],
  [t("template"), 4, "Pasang template"],
  [t("inbox"), 4, "Isi dari Pesanan masuk"],
  [t("bukutamu"), 4, "Cek di Buku Tamu"],
  [t("terbitkan"), 5, "Simpan & Terbitkan"],
  [t("pin"), 5, "Serahkan ke pengantin"],
  [t("lepas"), 5, "Lepas kursi"],
  [t("komisi"), 6, "Penjualan dan komisi"],
  [t("playlist"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab" || e === "gulir").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...[...PIL, ...PIL_HP].map(([, , a]) => [a, "muncul"]), [ALUR[0], "muncul"], [AKHIR[0], "muncul"],
  [KABARI_PAPAN, "notifikasi"],
  [t("tutup", "Selamat") - 0.05, "selesai"],
];
const Bunyi = () => BUNYI.map(([s, jenis], i) => (
  <Sequence key={i} from={Math.max(0, fr(s))} durationInFrames={fr(2)} layout="none">
    <Audio src={staticFile("sounds/" + SFX[jenis])} volume={VOLUME[jenis]} />
  </Sequence>
));

// ---- Komposisi ----
const POTONGAN = potong(waktu.kalimat);
export const DURASI = Math.ceil((waktu.durasi + 1.2) * FPS);

export const PanduanKreatorNikahin = () => {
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
              <Ponsel o={h} url={urlHp(f)}>
                <LayarHp />
                {SOROT_HP.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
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
