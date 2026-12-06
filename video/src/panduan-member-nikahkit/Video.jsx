// Video panduan "Member NikahKit: dari masuk sampai undangan pertama terbit" (PanduanMemberNikahkit), lanskap 1920x1080,
// dirender 4K dengan --scale=2. Gaya sama dengan ringkasan Kreator (panduan-kreator-nikahin): tanpa bingkai perangkat dan
// tanpa zoom, jendela Chrome 1280 x 800 penuh di tengah, garis tahap dan judul bab di atas, teks narasi di bawah. Tidak
// merekam layar sendiri: tiap bab memakai tangkapan layar video member 01 sampai 24 (public/nk-*/layar, kotaknya dari
// src/nk-*/layar.json, hanya dibaca). Layar HP seperti nk-dashboard-pengantin: layar Safari iPhone 402 x 874 pt di tengah,
// bilah status dan bilah Safari digambar (ui/ios.jsx), isi webnya tangkapan layar asli. Waktu dijangkarkan ke kata narasi
// (waktu.json dari naskah.js): narasi baru cukup `node alat/waktu.mjs panduan-member-nikahkit` lalu render ulang; kata
// jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Bingkai/Kursor/Pil/Kartu/Butir/Selesai/Bunyi disalin dari panduan-kreator-nikahin/Video.jsx dan Hp dari
// nk-dashboard-pengantin; pindahkan ke ui/ bersama video ringkasan lain.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BookOpen, CircleCheck, Globe, Infinity as TanpaBatas, Laptop, ListVideo, ShieldCheck, Smartphone, TriangleAlert } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Safari, StatusIOS } from "../ui/ios";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import lBH from "../nk-buat-halaman/layar.json";
import lBM from "../nk-bayar-membership/layar.json";
import lBU from "../nk-bagikan-undangan/layar.json";
import lCG from "../nk-isi-cerita-galeri/layar.json";
import lDP from "../nk-dashboard-pengantin/layar.json";
import lDS from "../nk-domain-sendiri/layar.json";
import lFM from "../nk-foto-dan-media/layar.json";
import lGY from "../nk-gaya/layar.json";
import lHS from "../nk-hubungkan-scalev/layar.json";
import lID from "../nk-izin-domain/layar.json";
import lKE from "../nk-kenali-editor/layar.json";
import lLP from "../nk-lapisan/layar.json";
import lMA from "../nk-isi-mempelai-acara/layar.json";
import lMG from "../nk-masuk-google/layar.json";
import lMU from "../nk-musik/layar.json";
import lPD from "../nk-pasang-dashboard/layar.json";
import lPE from "../nk-pasang-ekstensi/layar.json";
import lPN from "../nk-pin-dashboard/layar.json";
import lPP from "../nk-pilih-paket/layar.json";
import lPT from "../nk-pilih-template/layar.json";
import lRH from "../nk-isi-rsvp-hadiah/layar.json";
import lST from "../nk-simpan-terbitkan/layar.json";
import lTC from "../nk-terbitkan-cek-hp/layar.json";
import lUS from "../nk-ubah-slug/layar.json";
import waktu from "./waktu.json";

const ASET = "panduan-member-nikahkit";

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
  PE: ["nk-pasang-ekstensi", lPE], MG: ["nk-masuk-google", lMG], PP: ["nk-pilih-paket", lPP], BM: ["nk-bayar-membership", lBM],
  HS: ["nk-hubungkan-scalev", lHS], BH: ["nk-buat-halaman", lBH], ST: ["nk-simpan-terbitkan", lST], US: ["nk-ubah-slug", lUS],
  DS: ["nk-domain-sendiri", lDS], ID: ["nk-izin-domain", lID], KE: ["nk-kenali-editor", lKE], PT: ["nk-pilih-template", lPT],
  MA: ["nk-isi-mempelai-acara", lMA], CG: ["nk-isi-cerita-galeri", lCG], RH: ["nk-isi-rsvp-hadiah", lRH], FM: ["nk-foto-dan-media", lFM],
  MU: ["nk-musik", lMU], GY: ["nk-gaya", lGY], LP: ["nk-lapisan", lLP], TC: ["nk-terbitkan-cek-hp", lTC], BU: ["nk-bagikan-undangan", lBU],
  PD: ["nk-pasang-dashboard", lPD], PN: ["nk-pin-dashboard", lPN], DP: ["nk-dashboard-pengantin", lDP],
};
function sumber(kunci) {
  const [a, nama] = kunci.split(":"), s = SUMBER[a];
  if (!s || !s[1].layar[nama]) throw new Error(`layar ${kunci} tidak ada`);
  return { folder: s[0], data: s[1], nama, info: s[1].layar[nama] };
}
// Layar HP: ditandai hp di layar.json, atau semua layar video HP saja (tanpa jendela, nk-dashboard-pengantin).
const hpKah = (kunci) => { const s = sumber(kunci); return !!s.info.hp || !s.data.jendela; };
// Isi web HP selebar layar iPhone (402 pt); tangkapan 390 px diskalakan ke lebar itu.
const skalaHp = (kunci) => HP.w / sumber(kunci).data.hp[0];
// Kotak elemen: px CSS jendela Chrome (y 0 = atas bilah tab, `gulir` = halaman digulir sejauh itu), atau pt layar iPhone.
function kotak(kunci, k, gulir = 0) {
  const b = sumber(kunci).info.kotak[k];
  if (!b) throw new Error(`kotak ${kunci}.${k} tidak ada`);
  if (hpKah(kunci)) { const s = skalaHp(kunci); return [b[0] * s, b[1] * s + WEB_Y, b[2] * s, b[3] * s]; }
  return [b[0], b[1] - gulir, b[2], b[3]];
}
const gabung = (...bs) => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
const omni = (kunci) => { const u = kotak(kunci, "url"); return [u[0] - 34, u[1] + u[3] / 2 - 17, u[2] + 52, 34]; };

// ---- Tata letak: garis tahap dan judul di atas, jendela Chrome (atau layar HP) di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 420, x1: 1500, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = lPE.jendela, BILAH = lPE.bilah, VIEW = lPE.view;
const S = (L.panggung.y1 - L.panggung.y0) / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
// HP: layar iPhone 402 x 874 pt setinggi panggung, seperti nk-dashboard-pengantin.
const SP = (L.panggung.y1 - L.panggung.y0) / HP.h, PX = L.pusat.x - (HP.w * SP) / 2, SUDUT = 56;
const Bingkai = ({ children, o }) => (
  <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>{children}</div>
);
const Ponsel = ({ children, o }) => (
  <div style={{ position: "absolute", left: PX, top: LY, width: HP.w, height: HP.h, transform: `scale(${SP})`, transformOrigin: "0 0", borderRadius: SUDUT, overflow: "hidden",
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: o }}>{children}</div>
);

// ---- Klik (detik) ----
const UNDUH_KLIK = t("pasang", "Unduh") + 0.2;
const DEV_KLIK = t("load", "Developer") + 0.3, LOAD_KLIK = t("load", "Load") + 0.2, SELECT_KLIK = t("load", "Kartu") - 0.5;
const TAB_KLIK = t("masuk", "NikahKit") + 0.1, MASUK_KLIK = t("masuk", "Google") + 0.1;
const PILIH_KLIK = t("bayar", "Pilih") + 0.15, QRIS_KLIK = t("bayar", "QRIS") + 0.1, CEK_KLIK = t("bayar", "Cek") + 0.15;
const HUB_KLIK = t("hubungkan", "hubungkan") + 0.2;
const CREATE_KLIK = t("halaman", "Create") + 0.2, HTML_KLIK = t("halaman", "HTML") + 0.3;
const SETTINGS_KLIK = t("slug", "Settings") + 0.1, KETIK = [t("slug", "dengan"), t("slug", "mempelai", true)], SIMPAN_KLIK = t("slug", "Simpan") + 0.1;
const BANTUAN_KLIK = t("izin", "Bantuan") + 0.1;
const KARTU_KLIK = t("template", "Kenang") + 0.15;
const GANTI_KLIK = t("foto", "Ganti") + 0.15, PAKAI_KLIK = t("foto", "fotonya", true) - 0.1;
const SALIN_YT = t("musik", "salin") + 0.2;
const SIMPAN_ED = t("tersimpan", "Simpan") + 0.1;
const TERBIT_KLIK = t("terbit", "Terbitkan") + 0.15;
const LIHAT_KLIK = t("bagikan", "Lihat") + 0.15;
const DASH_KLIK = t("pasang-dash", "Dashboard") + 0.2, PASANG_KLIK = t("pasang-dash", "lalu", true) + 0.1, TERBIT_DASH = t("pasang-dash", "terbitkan") + 0.2;
const KELOLA_KLIK = t("pin", "Kelola") + 0.15, BUAT_KLIK = t("pin", "dashboard", true) + 0.45;
const WA_KLIK = t("serahkan", "WhatsApp") + 0.15, KIRIM_KLIK = t("serahkan", "pengantin", true);

// ---- Urutan layar: [detik, layar, bilah Chrome ("XX:nama" = public/<folder>/layar/bilah-<nama>.png; null = HP), efek masuk] ----
const LAYAR = [
  [0, "KE:kenang", "KE:studio"],
  // Pasang: unduh, ekstrak, simpan di Dokumen, Load unpacked.
  [t("pasang") - 0.2, "PE:pasang", "PE:pasang", "tab"],
  [t("pasang", "ekstrak") - 0.2, "PE:finder-isi", "PE:pasang", "pudar"],
  [t("pasang", "simpan") - 0.2, "PE:finder-dokumen", "PE:pasang", "pudar"],
  [t("load") - 0.2, "PE:ext", "PE:ext", "tab"],
  [DEV_KLIK + 0.12, "PE:ext-dev", "PE:ext"],
  [LOAD_KLIK + 0.3, "PE:ext-pilih", "PE:ext", "pudar"],
  [SELECT_KLIK + 0.3, "PE:ext-nk", "PE:ext", "pudar"],
  // Akun: masuk, paket, bayar, hubungkan bisnis.
  [t("masuk") - 0.2, "MG:ed-kode", "MG:editor", "tab"],
  [TAB_KLIK + 0.15, "MG:nk-gerbang", "MG:editor"],
  [MASUK_KLIK + 0.3, "MG:nk-masuk", "MG:editor", "pudar"],
  [t("paket") - 0.2, "PP:nk-belum", "PP:editor", "pudar"],
  [t("paket", "Ada") - 0.2, "PP:nk-tabel", "PP:editor", "pudar"],
  [PILIH_KLIK + 0.3, "BM:bayar", "BM:bayar", "tab"],
  [QRIS_KLIK + 0.12, "BM:bayar-qris", "BM:bayar"],
  [t("bayar", "kembali") - 0.2, "BM:nk-tunggu", "BM:editor-2", "tab"],
  [CEK_KLIK + 0.3, "BM:nk-aktif", "BM:editor-2", "pudar"],
  [t("hubungkan") - 0.2, "HS:nk-gerbang", "HS:simpan", "pudar"],
  [HUB_KLIK + 0.3, "HS:pin-belum", "HS:simpan", "pudar"],
  [t("hubungkan", "Ini") - 0.1, "HS:pin-terhubung", "HS:simpan", "pudar"],
  // Halaman: Landing Pages, HTML Sales Page, slug, Simpan, alamat dan izin domain.
  [t("halaman") - 0.2, "BH:sv-lp", "BH:lp", "tab"],
  [CREATE_KLIK + 0.12, "BH:sv-lp-menu", "BH:lp"],
  [HTML_KLIK + 0.3, "BH:ed-kode-baru", "BH:baru", "tab"],
  [SETTINGS_KLIK + 0.15, "BH:ed-settings", "BH:baru"],
  ...Array.from({ length: 10 }, (_, i) => [KETIK[0] + ((KETIK[1] - KETIK[0]) * (i + 1)) / 10, "BH:ed-slug-" + (i + 1), "BH:baru"]),
  [SIMPAN_KLIK + 0.3, "BH:ed-simpan", "BH:simpan", "pudar"],
  [t("tombol") - 0.2, "ST:editor-2", "ST:simpan", "pudar"],
  [t("ganti-slug") - 0.2, "US:set-slug-10", "US:simpan", "pudar"],
  [t("domain") - 0.2, "DS:sv-aktif", "DS:sv-set", "pudar"],
  [t("domain", "Cloudflare") - 0.2, "DS:cf-form-dnsonly", "DS:cf-dns", "tab"],
  [t("domain", "menu") - 0.2, "DS:sv-domain", "DS:sv-set", "tab"],
  [t("izin") - 0.2, "ID:panel", "ID:studio", "tab"],
  [BANTUAN_KLIK + 0.3, "ID:csp", "ID:studio", "pudar"],
  [t("izin", "Security") - 0.3, "ID:security", "ID:studio", "pudar"],
  // Isi undangan: editor, template, Konten, foto, musik, gaya, lapisan, Simpan.
  [t("editor") - 0.2, "KE:alat", "KE:studio", "pudar"],
  [t("template") - 0.2, "PT:tpl", "PT:studio", "pudar"],
  [KARTU_KLIK + 0.3, "PT:kenang", "PT:studio", "pudar"],
  [t("konten") - 0.2, "MA:konten", "MA:studio", "pudar"],
  [t("konten", "Isi") - 0.2, "MA:wanita", "MA:studio", "pudar"],
  [t("konten", "rangkaian") - 0.2, "MA:acara-isi", "MA:studio", "pudar"],
  [t("galeri") - 0.2, "CG:galeri-isi", "CG:studio", "pudar"],
  [t("galeri", "Kisah") - 0.2, "CG:kisah-1", "CG:studio", "pudar"],
  [t("galeri", "Video") - 0.2, "CG:video-1", "CG:studio", "pudar"],
  [t("rsvp") - 0.2, "RH:rsvp", "RH:studio", "pudar"],
  [t("rsvp", "Amplop") - 0.2, "RH:amplop-1", "RH:studio", "pudar"],
  [t("foto") - 0.2, "FM:selesai", "FM:studio", "pudar"],
  [t("foto", "Lalu") - 0.2, "FM:foto-0", "FM:studio", "pudar"],
  [GANTI_KLIK + 0.3, "FM:dialog-1", "FM:studio", "pudar"],
  [PAKAI_KLIK + 0.3, "FM:foto-1", "FM:studio", "pudar"],
  [t("musik") - 0.2, "MU:yt-bagi", "MU:yt", "tab"],
  [t("musik", "tempel") - 0.2, "MU:musik-baru", "MU:studio-yt", "tab"],
  [t("gaya") - 0.2, "GY:warna", "GY:studio", "pudar"],
  [t("gaya", "Isi") - 0.2, "GY:terakota", "GY:studio", "pudar"],
  [t("lapisan") - 0.2, "LP:lap", "LP:studio", "pudar"],
  [t("lapisan", "sembunyikan") - 0.1, "LP:lap-sembunyi", "LP:studio", "pudar"],
  [t("tersimpan") - 0.2, "KE:tersimpan", "KE:studio", "pudar"],
  // Terbitkan: Simpan & Terbitkan, cek di HP, lihat sebagai tamu.
  [t("terbit") - 0.2, "TC:editor", "TC:studio", "pudar"],
  [TERBIT_KLIK + 0.25, "TC:proses", "TC:studio", "pudar"],
  [t("terbit", "supaya"), "TC:terbit", "TC:studio", "pudar"],
  [t("cek-hp") - 0.2, "TC:bagikan-tersalin", "TC:studio", "pudar"],
  [t("cek-hp", "kirim") - 0.2, "TC:wa-sendiri", "TC:wa", "tab"],
  [t("cek-hp", "cek") - 0.3, "TC:hp-sampul", null, "pudar"],
  [t("bagikan") - 0.2, "BU:nama-4", "BU:studio", "pudar"],
  [LIHAT_KLIK + 0.3, "BU:tamu", "BU:tamu", "tab"],
  [t("bagikan", "tautan") - 0.2, "BU:tersalin-tamu", "BU:studio-tamu", "tab"],
  // Serahkan: Dashboard pasangan, PIN, WhatsApp, HP pengantin.
  [t("dashboard") - 0.2, "PD:kelola", "PD:kelola", "tab"],
  [t("dashboard", "halaman") - 0.2, "PD:lp", "PD:lp", "tab"],
  [t("pasang-dash") - 0.2, "PD:kartu", "PD:studio-dash", "tab"],
  [DASH_KLIK + 0.3, "PD:dialog", "PD:studio-dash", "pudar"],
  [PASANG_KLIK + 0.3, "PD:dipakai", "PD:studio-dash", "pudar"],
  [TERBIT_DASH + 0.3, "PD:terbit", "PD:studio-dash", "pudar"],
  [t("pin") - 0.2, "PN:bagikan-pin", "PN:studio", "tab"],
  [KELOLA_KLIK + 0.3, "PN:pin-belum", "PN:studio", "pudar"],
  [BUAT_KLIK + 0.3, "PN:pin-dibuat", "PN:studio", "pudar"],
  [WA_KLIK + 0.3, "PN:wa-draf", "PN:wa", "tab"],
  [KIRIM_KLIK + 0.3, "PN:wa-terkirim", "PN:wa", "pudar"],
  [t("hp-pengantin") - 0.2, "DP:gerbang-pin-6", null, "pudar"],
  [t("hp-pengantin", "mengirim") - 0.2, "DP:beranda", null, "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ layar, bilah }) => {
  const { folder, nama, info } = sumber(layar);
  if (info.penuh) return <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: JH }} />;
  const [ab, nb] = bilah.split(":");
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
      </div>
      <Img src={staticFile(`${SUMBER[ab][0]}/layar/bilah-${nb}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
    </>
  );
};
const IsiHp = ({ layar }) => {
  const { folder, nama, data } = sumber(layar), s = skalaHp(layar);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
      <div style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari, overflow: "hidden" }}>
        <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: 0, width: HP.w, height: data.hp[1] * s }} />
      </div>
      <Safari url="tokomu.myscalev.com" />
      <StatusIOS jam="19.42" />
    </>
  );
};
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
  const f = useCurrentFrame(), { cur, prev, p } = lapis(f, false), lama = prev && p < 1 ? prev : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela layar={lama[1]} bilah={lama[2]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela layar={cur[1]} bilah={cur[2]} /></div>
    </>
  );
}
function LayarHp() {
  const f = useCurrentFrame(), { cur, prev, p } = lapis(f, true), lama = prev && p < 1 ? prev : null;
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><IsiHp layar={lama[1]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><IsiHp layar={cur[1]} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya]; SOROT_HP dalam pt layar iPhone ----
const SOROT = [
  [kotak("KE:kenang", "rel-template"), "Editor NikahKit di Scalev", t("buka", "memasang") - 0.1, t("alur") - 0.3, { radius: 8 }],
  [kotak("PE:pasang", "unduh"), "Unduh NikahKit", t("pasang", "Unduh") - 0.3, UNDUH_KLIK + 0.3, { radius: 10 }],
  [kotak("PE:finder-isi", "nama"), "Hasil ekstrak: folder NikahKit", t("pasang", "ekstrak") + 0.1, t("pasang", "simpan") - 0.3, { radius: 8 }],
  [kotak("PE:finder-dokumen", "nama"), "Simpan di Dokumen", t("pasang", "simpan") + 0.1, t("load") - 0.3, { radius: 8 }],
  [omni("PE:bilah-ext"), "chrome://extensions", t("load") - 0.05, t("load", "nyalakan") - 0.1, { radius: 22, pad: 5 }],
  [kotak("PE:ext", "dev"), "Developer mode", t("load", "nyalakan") - 0.05, DEV_KLIK + 0.2, { radius: 14, pad: 6 }],
  [kotak("PE:ext-dev", "load"), "Load unpacked", t("load", "klik") - 0.1, LOAD_KLIK + 0.2, { radius: 8 }],
  [kotak("PE:ext-pilih", "nk"), "Folder NikahKit", t("load", "pilih") - 0.1, SELECT_KLIK - 0.15, { radius: 6 }],
  [kotak("PE:ext-nk", "kartu"), "NikahKit terpasang", t("load", "Kartu") + 0.1, t("masuk") - 0.3, { radius: 12 }],
  [kotak("MG:ed-kode", "nikahkit"), "Tab NikahKit", t("masuk", "klik") - 0.1, TAB_KLIK + 0.2, { radius: 6 }],
  [kotak("MG:nk-gerbang", "google"), "Masuk dengan Google", t("masuk", "Masuk") - 0.1, MASUK_KLIK + 0.2, { radius: 6 }],
  [kotak("MG:nk-masuk", "email"), "Email Google-mu", t("masuk", "Paket") - 0.1, t("paket") - 0.3, { radius: 6 }],
  [kotak("PP:nk-belum", "note"), "Belum berlangganan: panel terkunci", t("paket", "tanpa") - 0.1, t("paket", "Ada") - 0.3, { radius: 8, pad: 4 }],
  [kotak("PP:nk-tabel", "bulanan"), "Bulanan", t("paket", "Bulanan") - 0.1, t("paket", "Tahunan") - 0.1, { radius: 8 }],
  [kotak("PP:nk-tabel", "tahunan"), "Tahunan", t("paket", "Tahunan") - 0.05, t("paket", "Sekali") - 0.1, { radius: 8 }],
  [kotak("PP:nk-tabel", "sekali"), "Sekali Bayar", t("paket", "Sekali") - 0.05, t("paket", "semuanya") - 0.1, { radius: 8 }],
  [kotak("PP:nk-tabel", "baris1"), "Undangan tanpa batas di semua paket", t("paket", "semuanya") - 0.05, t("bayar") - 0.2, { radius: 6 }],
  [gabung(kotak("PP:nk-tabel", "btnBulanan"), kotak("PP:nk-tabel", "btnSekali")), "Tombol Pilih", t("bayar") - 0.05, PILIH_KLIK + 0.2, { radius: 8, pad: 6 }],
  [kotak("BM:bayar", "tagihan"), "Tagihan Scalev", PILIH_KLIK + 0.5, t("bayar", "QRIS") - 0.15, { radius: 10, pad: 4 }],
  [kotak("BM:bayar", "metode"), "QRIS atau virtual account", t("bayar", "QRIS") - 0.1, t("bayar", "kembali") - 0.3, { radius: 8, pad: 6 }],
  [kotak("BM:nk-tunggu", "paid"), "Cek pembayaran", t("bayar", "kembali") + 0.1, CEK_KLIK + 0.2, { radius: 6, pad: 4 }],
  [kotak("BM:nk-aktif", "license"), "Paket aktif", CEK_KLIK + 0.5, t("hubungkan") - 0.3, { radius: 6, pad: 6 }],
  [kotak("HS:nk-gerbang", "hubungkan"), "Hubungkan bisnis Scalev", t("hubungkan") - 0.05, HUB_KLIK + 0.2, { radius: 6 }],
  [kotak("HS:pin-belum", "bizkartu"), "Bisnis yang dihubungkan", HUB_KLIK + 0.5, t("hubungkan", "Ini") - 0.3, { radius: 8, pad: 4 }],
  [kotak("HS:pin-terhubung", "biz"), "Bisnismu terhubung", t("hubungkan", "Ini") + 0.1, t("halaman") - 0.3, { radius: 6 }],
  [kotak("BH:sv-lp", "daftar"), "Satu undangan, satu halaman", t("halaman", "Setiap") - 0.1, t("halaman", "Klik") - 0.2, { radius: 8 }],
  [kotak("BH:sv-lp", "buat"), "Create Landing Page", t("halaman", "Klik") - 0.1, CREATE_KLIK + 0.2, { radius: 8 }],
  [kotak("BH:sv-lp-menu", "html"), "HTML Sales Page, wajib untuk NikahKit", t("halaman", "pilih") - 0.1, HTML_KLIK + 0.2, { radius: 8 }],
  [kotak("BH:ed-kode-baru", "settings"), "Settings", t("slug") - 0.05, SETTINGS_KLIK + 0.2, { radius: 6 }],
  [kotak("BH:ed-slug-10", "slug"), "Slug URL", KETIK[0] - 0.1, t("slug", "klik") - 0.15, { radius: 6 }],
  [kotak("BH:ed-slug-10", "simpan"), "Simpan", t("slug", "klik") - 0.1, SIMPAN_KLIK + 0.2, { radius: 6 }],
  [omni("BH:bilah-simpan"), "Alamat diakhiri ID halaman", t("slug", "Halaman") - 0.1, t("tombol") - 0.3, { radius: 22, pad: 5 }],
  [kotak("ST:editor-2", "simpan"), "Simpan: hanya menyimpan", t("tombol", "Simpan") - 0.1, t("tombol", "sedangkan") - 0.1, { radius: 6 }],
  [kotak("ST:editor-2", "terbit"), "Simpan & Terbitkan: juga tayang", t("tombol", "sedangkan"), t("ganti-slug") - 0.3, { radius: 6 }],
  [kotak("US:set-slug-10", "slug"), "Slug: ujung alamat undangan", t("ganti-slug") - 0.05, t("ganti-slug", "tapi") - 0.15, { radius: 6 }],
  [kotak("US:set-slug-10", "kini"), "Alamat yang berlaku", t("ganti-slug", "tapi") - 0.05, t("domain") - 0.3, { radius: 6 }],
  [kotak("DS:sv-aktif", "baru"), "Domain merekmu", t("domain", "nama") - 0.1, t("domain", "Cloudflare") - 0.3, { radius: 8 }],
  [kotak("DS:cf-form-dnsonly", "form"), "Record DNS di Cloudflare", t("domain", "Cloudflare") + 0.1, t("domain", "menu") - 0.3, { radius: 8 }],
  [kotak("DS:sv-domain", "tambah"), "Tambah Domain", t("domain", "Domain") + 0.1, t("izin") - 0.3, { radius: 8 }],
  [kotak("ID:panel", "catatan"), "Izinkan di tab Security", t("izin") - 0.05, t("izin", "Cek") - 0.15, { radius: 8 }],
  [kotak("ID:panel", "bantuan"), "Bantuan", t("izin", "Cek") - 0.1, BANTUAN_KLIK + 0.2, { radius: 8 }],
  [kotak("ID:csp", "status"), "Perlu ditambah manual", BANTUAN_KLIK + 0.5, t("izin", "Security") - 0.4, { radius: 6 }],
  [kotak("ID:security", "tabSecurity"), "Tab Security", t("izin", "Security") - 0.1, t("editor") - 0.3, { radius: 6 }],
  [kotak("KE:alat", "menu"), "Enam menu", t("editor", "Kolom") - 0.1, t("editor", "bawahnya") - 0.2, { radius: 8 }],
  [kotak("KE:alat", "alat"), "Alat: Bagikan, Urungkan, dan lainnya", t("editor", "bawahnya") - 0.1, t("template") - 0.3, { radius: 8 }],
  [gabung(kotak("PT:tpl", "rel-gaya"), kotak("PT:tpl", "rel-konten")), "Masih abu-abu", t("template", "tanpa") - 0.1, t("template", "Klik") - 0.2, { radius: 8 }],
  [kotak("PT:tpl", "kartu"), "Kenang Krisan", t("template", "Klik") - 0.1, KARTU_KLIK + 0.2, { radius: 10 }],
  [kotak("PT:kenang", "pv"), "Berisi data contoh", t("template", "undangan") - 0.1, t("konten") - 0.3, { radius: 8, redup: false }],
  [kotak("MA:konten", "rel-konten"), "Konten", t("konten") - 0.05, t("konten", "Isi") - 0.3, { radius: 8 }],
  [gabung(kotak("MA:wanita", "lengkap"), kotak("MA:wanita", "ibu")), "Nama lengkap dan orang tua", t("konten", "Isi"), t("konten", "rangkaian") - 0.3, { radius: 8 }],
  [gabung(kotak("MA:acara-isi", "mulai"), kotak("MA:acara-isi", "peta")), "Rangkaian acara", t("konten", "rangkaian"), t("konten", "pratinjau") - 0.15, { radius: 8 }],
  [kotak("MA:acara-isi", "pv"), "Pratinjau ikut berubah", t("konten", "pratinjau") - 0.05, t("galeri") - 0.3, { radius: 8, redup: false }],
  [kotak("CG:galeri-isi", "pvGaleri"), "Galeri Foto", t("galeri") + 0.1, t("galeri", "Kisah") - 0.3, { radius: 8 }],
  [gabung(kotak("CG:kisah-1", "waktu"), kotak("CG:kisah-1", "cerita")), "Kisah Cinta", t("galeri", "Kisah") + 0.1, t("galeri", "Video") - 0.3, { radius: 8 }],
  [kotak("CG:video-1", "pvVideo"), "Video klien", t("galeri", "Video") + 0.1, t("rsvp") - 0.3, { radius: 8 }],
  [kotak("RH:rsvp", "pv"), "Form untuk tamu", t("rsvp") + 0.1, t("rsvp", "atur") - 0.1, { radius: 8, redup: false }],
  [kotak("RH:rsvp", "isiForm"), "Yang ditanyakan ke tamu", t("rsvp", "atur"), t("rsvp", "Amplop") - 0.3, { radius: 8 }],
  [gabung(kotak("RH:amplop-1", "bank"), kotak("RH:amplop-1", "pemilik")), "Rekening klien", t("rsvp", "Amplop") + 0.1, t("rsvp", "periksa") - 0.15, { radius: 8 }],
  [kotak("RH:amplop-1", "nomor"), "Periksa dua kali", t("rsvp", "periksa") - 0.1, t("foto") - 0.3, { radius: 8 }],
  [kotak("FM:selesai", "grid"), "Foto di Media", t("foto") + 0.1, t("foto", "Lalu") - 0.3, { radius: 8 }],
  [kotak("FM:foto-0", "ganti"), "Ganti foto", t("foto", "Lalu") + 0.1, GANTI_KLIK + 0.2, { radius: 8 }],
  [kotak("FM:dialog-1", "pakai"), "Pakai foto", t("foto", "pilih") - 0.1, PAKAI_KLIK + 0.2, { radius: 8 }],
  [kotak("FM:foto-1", "pvMempelai"), "Foto klien di pratinjau", PAKAI_KLIK + 0.5, t("musik") - 0.3, { radius: 8 }],
  [kotak("MU:yt-bagi", "salin"), "Salin tautan", t("musik", "salin") - 0.1, SALIN_YT + 0.3, { radius: 8 }],
  [kotak("MU:musik-baru", "tautan"), "Tautan lagu", t("musik", "tempel") + 0.1, t("musik", "Media") - 0.15, { radius: 8 }],
  [kotak("MU:musik-baru", "pemutar"), "Lagu dari YouTube, bukan file", t("musik", "Media") - 0.05, t("gaya") - 0.3, { radius: 8 }],
  [kotak("GY:warna", "subtabs"), "Warna, Huruf, Bentuk", t("gaya", "atur") - 0.1, t("gaya", "Isi") - 0.3, { radius: 8 }],
  [kotak("GY:terakota", "pv"), "Isi tetap, hanya tampilan", t("gaya", "Isi") + 0.1, t("lapisan") - 0.3, { radius: 8, redup: false }],
  [gabung(kotak("LP:lap", "baris-sampul"), kotak("LP:lap", "baris-acara")), "Urutan bagian", t("lapisan", "urutan") - 0.1, t("lapisan", "sembunyikan") - 0.2, { radius: 8 }],
  [kotak("LP:lap-sembunyi", "disembunyikan"), "Disembunyikan, isinya tetap", t("lapisan", "sembunyikan") + 0.2, t("tersimpan") - 0.3, { radius: 8 }],
  [kotak("KE:tersimpan", "foot"), "Tersimpan", t("tersimpan", "Tunggu") - 0.1, t("tersimpan", "klik") - 0.15, { radius: 6 }],
  [kotak("KE:tersimpan", "simpan"), "Simpan di Scalev", t("tersimpan", "klik") - 0.1, t("terbit") - 0.3, { radius: 6 }],
  [kotak("TC:editor", "terbitkan"), "Simpan & Terbitkan", t("terbit", "Klik") - 0.1, TERBIT_KLIK + 0.2, { radius: 6 }],
  [kotak("TC:bagikan-tersalin", "tersalin"), "Tautan umum tersalin", t("cek-hp") - 0.05, t("cek-hp", "kirim") - 0.3, { radius: 8 }],
  [kotak("TC:wa-sendiri", "gelembung"), "Ke WhatsApp-mu sendiri", t("cek-hp", "kirim") + 0.1, t("cek-hp", "cek") - 0.4, { radius: 10 }],
  [kotak("BU:nama-4", "nama"), "Nama tamu", t("bagikan", "ketik") - 0.1, t("bagikan", "klik") - 0.15, { radius: 6 }],
  [kotak("BU:nama-4", "lihat"), "Lihat sebagai tamu", t("bagikan", "klik") - 0.1, LIHAT_KLIK + 0.2, { radius: 6 }],
  [kotak("BU:tamu", "tamu"), "Nama tamu di sampul", LIHAT_KLIK + 0.5, t("bagikan", "tautan") - 0.3, { radius: 10 }],
  [kotak("BU:tersalin-tamu", "tersalin"), "Tautan tamu tersalin", t("bagikan", "tautan") + 0.1, t("dashboard") - 0.3, { radius: 6 }],
  [kotak("PD:kelola", "kartu"), "Kelola undangan untuk pengantin", t("dashboard") + 0.1, t("dashboard", "halaman") - 0.3, { radius: 12 }],
  [kotak("PD:lp", "baris"), "Halaman baru, slug kelola", t("dashboard", "halaman") + 0.1, t("pasang-dash") - 0.3, { radius: 8 }],
  [kotak("PD:kartu", "marketing"), "Marketing", t("pasang-dash", "kategori") - 0.1, t("pasang-dash", "klik") - 0.15, { radius: 8 }],
  [kotak("PD:kartu", "kartu"), "Dashboard pasangan", t("pasang-dash", "klik") - 0.1, DASH_KLIK + 0.2, { radius: 10 }],
  [kotak("PD:dialog", "pasang"), "Pasang", DASH_KLIK + 0.5, PASANG_KLIK + 0.2, { radius: 8 }],
  [kotak("PD:dipakai", "terbitkan"), "Simpan & Terbitkan", PASANG_KLIK + 0.5, TERBIT_DASH + 0.2, { radius: 6 }],
  [kotak("PN:bagikan-pin", "kelola"), "Kelola PIN dashboard", t("pin", "Di") - 0.1, KELOLA_KLIK + 0.2, { radius: 8 }],
  [kotak("PN:pin-belum", "buat"), "Buat PIN", KELOLA_KLIK + 0.5, BUAT_KLIK + 0.2, { radius: 8 }],
  [kotak("PN:pin-dibuat", "angka"), "PIN 6 angka", t("pin", "Enam") - 0.1, t("serahkan") - 0.2, { radius: 8 }],
  [kotak("PN:pin-dibuat", "wa"), "Ikon WhatsApp", t("serahkan") - 0.05, WA_KLIK + 0.2, { radius: 8 }],
  [kotak("PN:wa-draf", "input"), "Tautan undangan, Dashboard, dan PIN", t("serahkan", "Pesannya") - 0.1, t("serahkan", "Kirim") - 0.15, { radius: 8 }],
  [kotak("PN:wa-draf", "kirim"), "Kirim ke pengantin", t("serahkan", "Kirim") - 0.1, KIRIM_KLIK + 0.2, { radius: 20 }],
];
const SOROT_HP = [
  [kotak("DP:gerbang-pin-6", "pin"), "PIN dari kamu", t("hp-pengantin", "PIN") - 0.2, t("hp-pengantin", "mengirim") - 0.3, { radius: 10 }],
  [kotak("DP:beranda", "kirim"), "Kirim undangan", t("hp-pengantin", "mengirim") + 0.1, t("hp-pengantin", "melihat") - 0.1, { radius: 16 }],
  [kotak("DP:beranda", "estimasi"), "Konfirmasi hadir", t("hp-pengantin", "melihat"), t("playlist") - 0.3, { radius: 18 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const ke = (s, b, klik) => [s, ...tengah(b), klik];
const KURSOR = [
  [0, 760, 520],
  ke(UNDUH_KLIK, kotak("PE:pasang", "unduh"), true),
  ke(DEV_KLIK, kotak("PE:ext", "tog"), true),
  ke(LOAD_KLIK, kotak("PE:ext-dev", "load"), true),
  ke(t("load", "pilih") + 0.3, kotak("PE:ext-pilih", "nk"), true),
  ke(SELECT_KLIK, kotak("PE:ext-pilih", "select"), true),
  ke(TAB_KLIK, kotak("MG:ed-kode", "nikahkit"), true),
  ke(MASUK_KLIK, kotak("MG:nk-gerbang", "google"), true),
  ke(PILIH_KLIK, kotak("PP:nk-tabel", "btnTahunan"), true),
  ke(QRIS_KLIK, kotak("BM:bayar", "qris"), true),
  ke(CEK_KLIK, kotak("BM:nk-tunggu", "paid"), true),
  ke(HUB_KLIK, kotak("HS:nk-gerbang", "hubungkan"), true),
  ke(CREATE_KLIK, kotak("BH:sv-lp", "buat"), true),
  ke(HTML_KLIK, kotak("BH:sv-lp-menu", "html"), true),
  ke(SETTINGS_KLIK, kotak("BH:ed-kode-baru", "settings"), true),
  ke(KETIK[0] - 0.1, kotak("BH:ed-settings", "slug"), true),
  ke(SIMPAN_KLIK, kotak("BH:ed-slug-10", "simpan"), true),
  ke(BANTUAN_KLIK, kotak("ID:panel", "bantuan"), true),
  ke(KARTU_KLIK, kotak("PT:tpl", "kartu"), true),
  ke(GANTI_KLIK, kotak("FM:foto-0", "ganti"), true),
  ke(PAKAI_KLIK, kotak("FM:dialog-1", "pakai"), true),
  ke(SALIN_YT, kotak("MU:yt-bagi", "salin"), true),
  ke(SIMPAN_ED, kotak("KE:tersimpan", "simpan"), true),
  ke(TERBIT_KLIK, kotak("TC:editor", "terbitkan"), true),
  ke(LIHAT_KLIK, kotak("BU:nama-4", "lihat"), true),
  ke(DASH_KLIK, kotak("PD:kartu", "kartu"), true),
  ke(PASANG_KLIK, kotak("PD:dialog", "pasang"), true),
  ke(TERBIT_DASH, kotak("PD:dipakai", "terbitkan"), true),
  ke(KELOLA_KLIK, kotak("PN:bagikan-pin", "kelola"), true),
  ke(BUAT_KLIK, kotak("PN:pin-belum", "buat"), true),
  ke(WA_KLIK, kotak("PN:pin-dibuat", "wa"), true),
  ke(KIRIM_KLIK, kotak("PN:wa-draf", "kirim"), true),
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
// Pil keterangan (ikon Lucide) di bawah jendela; `x` = ditambatkan di kiri pada x itu (di samping layar HP).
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
      <div style={{ position: "absolute", left: pusat.x - 430, top: pusat.y - 270, width: 860, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
const PIL_Y = L.panggung.y1 - 110, SAMPING = [PX + HP.w * SP + 48, L.pusat.y - 40];
const ALUR = [t("alur") - 0.1, t("pasang") - 0.3], AKHIR = [t("playlist") - 0.1, t("tutup", "Selamat") - 0.2];
const PIL = [
  [Laptop, "Google Chrome di laptop atau komputer", t("pasang", "Google") - 0.05, t("pasang", "Unduh") - 0.35],
  [ShieldCheck, "Selalu pakai akun Google yang sama", t("masuk", "jadi") - 0.1, t("paket") - 0.3],
  [TanpaBatas, "Undangan tanpa batas", t("paket", "bebas") - 0.1, t("bayar") - 0.3],
  [TriangleAlert, "Ganti slug sebelum tautannya dibagikan", t("ganti-slug", "tapi") - 0.05, t("domain") - 0.3],
  [Globe, "Ucapan, RSVP, dan video aktif setelah terbit", t("terbit", "Ucapan") - 0.1, t("cek-hp") - 0.3],
  [ShieldCheck, "Hanya ke pengantin, jangan ke grup", t("serahkan", "jangan") - 0.1, t("hp-pengantin") - 0.3],
];
const PIL_HP = [[Smartphone, "Cek dulu di HP", t("cek-hp", "cek") - 0.2, t("bagikan") - 0.3], [Globe, "Dashboard pasangan di HP", t("hp-pengantin") + 0.1, t("playlist") - 0.3]];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, a, b], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} y={PIL_Y} />)}
    {PIL_HP.map(([Ikon, teks, a, b], i) => <Pil key={"hp" + i} Ikon={Ikon} teks={teks} dari={a} sampai={b} x={SAMPING[0]} y={SAMPING[1]} />)}
    <Kartu dari={ALUR[0]} sampai={ALUR[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Garis besarnya:</div>
      <Butir dari={t("alur", "pasang")} teks="Pasang NikahKit dan siapkan akun" />
      <Butir dari={t("alur", "buat")} teks="Buat halaman di Scalev" />
      <Butir dari={t("alur", "isi")} teks="Isi undangannya" />
      <Butir dari={t("alur", "terbitkan")} teks="Simpan & Terbitkan" />
      <Butir dari={t("alur", "serahkan")} teks="Serahkan ke pengantin" />
    </Kartu>
    <Kartu dari={AKHIR[0]} sampai={AKHIR[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Pelajari per langkah:</div>
      <Butir Ikon={ListVideo} dari={t("playlist", "Video")} teks="Playlist Panduan Member NikahKit" />
      <Butir Ikon={BookOpen} dari={t("tutup", "docs")} teks="docs.page/hasyaapp/nikahkit-panduan" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu tahap, judul bab, dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan ringkasan Kreator ----
export const LANGKAH = ["Pasang", "Akun", "Halaman", "Isi undangan", "Terbitkan", "Serahkan"];
export const JUDUL = [
  [0, 0, "Ringkasan Member NikahKit"],
  [t("pasang"), 1, "Pasang NikahKit di Chrome"],
  [t("masuk"), 2, "Masuk dengan Google"],
  [t("paket"), 2, "Pilih paket"],
  [t("bayar"), 2, "Bayar membership"],
  [t("hubungkan"), 2, "Hubungkan bisnis Scalev"],
  [t("halaman"), 3, "Buat halaman HTML"],
  [t("slug"), 3, "Isi slug, lalu Simpan"],
  [t("tombol"), 3, "Simpan atau Simpan & Terbitkan"],
  [t("ganti-slug"), 3, "Atur alamat undangan"],
  [t("domain"), 3, "Pakai domain sendiri"],
  [t("izin"), 3, "Izin domain di tab Security"],
  [t("editor"), 4, "Kenali editor"],
  [t("template"), 4, "Pilih template"],
  [t("konten"), 4, "Isi mempelai dan acara"],
  [t("galeri"), 4, "Galeri, kisah cinta, dan video"],
  [t("rsvp"), 4, "RSVP dan Amplop Digital"],
  [t("foto"), 4, "Unggah dan pasang foto"],
  [t("musik"), 4, "Musik dari YouTube"],
  [t("gaya"), 4, "Warna, huruf, dan bentuk"],
  [t("lapisan"), 4, "Atur Lapisan"],
  [t("tersimpan"), 4, "Tersimpan, lalu Simpan"],
  [t("terbit"), 5, "Simpan & Terbitkan"],
  [t("cek-hp"), 5, "Cek sendiri di HP"],
  [t("bagikan"), 5, "Lihat sebagai tamu"],
  [t("dashboard"), 6, "Pasang Dashboard pasangan"],
  [t("pin"), 6, "Buat PIN dashboard"],
  [t("serahkan"), 6, "Kirim ke pengantin"],
  [t("hp-pengantin"), 6, "Pengantin masuk dengan PIN"],
  [t("playlist"), 7, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...[...PIL, ...PIL_HP].map(([, , a]) => [a, "muncul"]), [ALUR[0], "muncul"], [AKHIR[0], "muncul"],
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

export const PanduanMemberNikahkit = () => {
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
            <Kamera.Provider value={{ s: SP, lihat: [0, 0, HP.w, HP.h], ukuran: [HP.w, HP.h] }}>
              <Ponsel o={h}>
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
