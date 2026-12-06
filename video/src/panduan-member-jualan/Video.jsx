// Video panduan "Member NikahKit: Landing page dan Pesanan masuk" (PanduanMemberJualan), lanskap 1920x1080, dirender 4K
// dengan --scale=2. Gaya sama dengan ringkasan Kreator (panduan-kreator-nikahin): tanpa bingkai perangkat dan tanpa zoom,
// jendela Chrome 1280 x 800 penuh di tengah, garis tahap dan judul bab di atas, teks narasi di bawah. Tidak merekam layar
// sendiri: tiap bab memakai tangkapan layar video member 28 sampai 32 (Profil merek, Landing page, Form data klien, Pesanan
// masuk, Alur kerja dengan klien) dan beberapa layar video member lain (public/nk-*/layar, kotaknya dari src/nk-*/layar.json,
// hanya dibaca). Layar HP seperti nk-dashboard-pengantin: layar Safari iPhone 402 x 874 pt di tengah, bilah status dan bilah
// Safari digambar (ui/ios.jsx), isi webnya tangkapan layar asli. Waktu dijangkarkan ke kata narasi (waktu.json dari
// naskah.js): narasi baru cukup `node alat/waktu.mjs panduan-member-jualan` lalu render ulang; kata jangkar yang hilang
// langsung jadi galat.
// ponytail: kerangka (t/kotak/Bingkai/Ponsel/Kursor/Pil/Kartu/Butir/Selesai/Bunyi) sama dengan panduan-member-nikahkit/Video.jsx;
// pindahkan ke ui/ bersama video ringkasan lain.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BookOpen, CircleCheck, ListChecks, ListVideo, PenLine, ShieldCheck, TriangleAlert } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Safari, StatusIOS } from "../ui/ios";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import lAL from "../nk-alur-kerja-klien/layar.json";
import lDP from "../nk-dashboard-pengantin/layar.json";
import lFK from "../nk-form-data-klien/layar.json";
import lHH from "../nk-hari-h/layar.json";
import lLD from "../nk-landing-page/layar.json";
import lPM from "../nk-profil-merek/layar.json";
import lPN from "../nk-pin-dashboard/layar.json";
import lPS from "../nk-pesanan-masuk/layar.json";
import lRH from "../nk-isi-rsvp-hadiah/layar.json";
import waktu from "./waktu.json";

const ASET = "panduan-member-jualan";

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
  PM: ["nk-profil-merek", lPM], LD: ["nk-landing-page", lLD], FK: ["nk-form-data-klien", lFK], PS: ["nk-pesanan-masuk", lPS],
  AL: ["nk-alur-kerja-klien", lAL], RH: ["nk-isi-rsvp-hadiah", lRH], PN: ["nk-pin-dashboard", lPN], DP: ["nk-dashboard-pengantin", lDP],
  HH: ["nk-hari-h", lHH],
};
function sumber(kunci) {
  const [a, nama] = kunci.split(":"), s = SUMBER[a];
  if (!s || !s[1].layar[nama]) throw new Error(`layar ${kunci} tidak ada`);
  return { folder: s[0], data: s[1], nama, info: s[1].layar[nama] };
}
// Layar HP: ditandai hp di layar.json, atau semua layar video HP saja (tanpa jendela: nk-dashboard-pengantin, nk-hari-h).
const hpKah = (kunci) => { const s = sumber(kunci); return !!s.info.hp || !s.data.jendela; };
// Isi web HP selebar layar iPhone (402 pt); tangkapan 390 px diskalakan ke lebar itu.
const skalaHp = (kunci) => HP.w / sumber(kunci).data.hp[0];
// Kotak elemen: px CSS jendela Chrome (y 0 = atas bilah tab), atau pt layar iPhone.
function kotak(kunci, k) {
  const b = sumber(kunci).info.kotak[k];
  if (!b) throw new Error(`kotak ${kunci}.${k} tidak ada`);
  if (hpKah(kunci)) { const s = skalaHp(kunci); return [b[0] * s, b[1] * s + WEB_Y, b[2] * s, b[3] * s]; }
  return b;
}
const gabung = (...bs) => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis tahap dan judul di atas, jendela Chrome (atau layar HP) di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 460, x1: 1460, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const [JW, JH] = lPM.jendela, BILAH = lPM.bilah, VIEW = lPM.view;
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
const MK_KLIK = t("buka-profil", "Marketing") + 0.1;
const SP_KLIK = t("simpan-profil", "Simpan") + 0.2;
const KLASIK_KLIK = t("kartu", "lalu") - 0.3, PASANG_KLIK = t("kartu", "Pasang") + 0.15, TERBIT_KLIK = t("hasil", "Terbitkan") + 0.15;
const INBOX_KLIK = t("link", "kotak") + 0.2, LINK_KLIK = t("link", "Link") + 0.2, SALIN_KLIK = t("link", "Salin") + 0.2;
const KIRIM_KLIK = t("kirim", "klien", true);
const INBOX2_KLIK = t("inbox", "ikonnya") + 0.1, NAMA_KLIK = t("inbox", "Dimas", true);
const TERBIT2_KLIK = t("foto", "Terbitkan") + 0.15;
const ISI_KLIK = t("wa", "Hasilnya") - 0.3;

// ---- Urutan layar: [detik, layar, bilah Chrome ("XX:nama" = public/<folder>/layar/bilah-<nama>.png) atau alamat HP, efek masuk] ----
const URL_LP = "tokomu.myscalev.com", URL_F = "nikahin.id", URL_D = "tokomu.myscalev.com";
const LAYAR = [
  [0, "PM:landing-atas", "PM:landing"],
  // Profil merek: dipakai di Landing page dan kaki undangan, lalu diisi di Template, Marketing.
  [t("profil", "paket") - 0.2, "PM:landing-harga", "PM:landing", "pudar"],
  [t("profil", "tombol") - 0.2, "PM:landing-tanya", "PM:landing", "pudar"],
  [t("kaki") - 0.2, "RH:kaki-2", "RH:studio", "tab"],
  [t("buka-profil") - 0.2, "PM:studio-template", "PM:studio", "tab"],
  [MK_KLIK + 0.25, "PM:mk-awal", "PM:studio", "pudar"],
  [t("isi-profil", "logo") - 0.2, "PM:mk-logo", "PM:studio", "pudar"],
  [t("paket") - 0.2, "PM:mk-paket", "PM:studio", "pudar"],
  [t("paket", "Undangan") - 0.2, "PM:p1harga-3", "PM:studio", "pudar"],
  [t("paket", "Paling") - 0.2, "PM:mk-siap", "PM:studio", "pudar"],
  [SP_KLIK + 0.25, "PM:mk-terisi", "PM:studio", "pudar"],
  [t("ubah", "Landing") - 0.2, "PM:mk-berubah", "PM:studio", "pudar"],
  // Landing page: yang dilihat klien, halaman baru, pasang, terbitkan, di HP.
  [t("landing") - 0.2, "LD:landing-atas", "LD:landing", "tab"],
  [t("landing", "Klien") - 0.2, "LD:landing-katalog", "LD:landing", "pudar"],
  [t("landing", "paket") - 0.2, "LD:landing-paket", "LD:landing", "pudar"],
  [t("landing", "form") - 0.2, "LD:landing-form", "LD:landing", "pudar"],
  [t("halaman") - 0.2, "LD:lp", "LD:lp", "tab"],
  [t("kartu") - 0.2, "LD:mk-kartu", "LD:studio", "tab"],
  [KLASIK_KLIK + 0.3, "LD:mk-dialog", "LD:studio", "pudar"],
  [PASANG_KLIK + 0.3, "LD:mk-dipasang", "LD:studio", "pudar"],
  [t("hasil", "Klik") - 0.2, "LD:mk-dipakai", "LD:studio", "pudar"],
  [t("hp") - 0.2, "LD:hp-atas", URL_LP, "pudar"],
  [t("hp", "memilih") - 0.2, "LD:hp-katalog", URL_LP, "pudar"],
  [t("hp", "paket") - 0.2, "LD:hp-paket", URL_LP, "pudar"],
  [t("hp", "form") - 0.2, "LD:hp-form", URL_LP, "pudar"],
  // Form data klien: salin link, kirim, klien mengisi di HP, masuk ke Pesanan masuk.
  [t("form") - 0.2, "FK:fk-panel", "FK:fk-studio", "pudar"],
  [INBOX_KLIK + 0.3, "FK:fk-inbox", "FK:fk-studio", "pudar"],
  [LINK_KLIK + 0.3, "FK:fk-link", "FK:fk-studio", "pudar"],
  [SALIN_KLIK + 0.2, "FK:fk-tersalin", "FK:fk-studio"],
  [t("kirim") - 0.2, "FK:wa-draf", "FK:fk-wa", "tab"],
  [KIRIM_KLIK + 0.3, "FK:wa-terkirim", "FK:fk-wa", "pudar"],
  [t("isi-form") - 0.2, "FK:form-1-isi", URL_F, "pudar"],
  [t("isi-form", "pemesan") - 0.2, "FK:form-2-isi", URL_F, "pudar"],
  [t("isi-form", "sampai") - 0.2, "FK:form-10", URL_F, "pudar"],
  [t("terkirim") - 0.2, "FK:form-terkirim", URL_F, "pudar"],
  [t("terkirim", "Pesanan") - 0.2, "FK:fk-baru", "FK:fk-studio-2", "pudar"],
  // Pesanan masuk: halaman klien, klik nama, undangan terisi, foto, dari WhatsApp.
  [t("pesanan") - 0.2, "AL:lp-undangan", "AL:al-lp", "tab"],
  [t("pesanan", "pasang") - 0.2, "PS:pm-kode", "PS:pm-studio", "tab"],
  [t("inbox") - 0.2, "PS:pm-buka", "PS:pm-studio", "pudar"],
  [INBOX2_KLIK + 0.3, "PS:pm-inbox", "PS:pm-studio", "pudar"],
  [NAMA_KLIK + 0.15, "PS:pm-memuat", "PS:pm-studio"],
  [t("terisi") - 0.2, "PS:pm-terisi", "PS:pm-studio", "pudar"],
  [t("foto") - 0.2, "PS:pm-media", "PS:pm-studio", "pudar"],
  [t("foto", "klik") - 0.2, "PS:pm-konten", "PS:pm-studio", "pudar"],
  [t("wa") - 0.2, "PS:wa-salin", "PS:pm-wa", "tab"],
  [t("wa", "klik") - 0.2, "PS:pm-tempel-isi", "PS:pm-studio-2", "tab"],
  [ISI_KLIK + 0.3, "PS:pm-tempel-hasil", "PS:pm-studio-2", "pudar"],
  // Alur kerja: persiapan sekali, lalu tiap klien sampai hari pernikahan.
  [t("alur-kerja", "Profil") - 0.2, "LD:mk-terisi", "LD:studio", "tab"],
  [t("alur-kerja", "Dashboard") - 0.2, "LD:mk-kartu", "LD:studio", "pudar"],
  [t("alur-kerja", "Landing") - 0.2, "LD:mk-dipakai", "LD:studio", "pudar"],
  [t("alur-kerja", "masing") - 0.2, "AL:lp-undangan", "AL:al-lp", "tab"],
  [t("klien") - 0.2, "LD:hp-atas", URL_LP, "pudar"],
  [t("klien", "mengisi") - 0.2, "FK:form-1-isi", URL_F, "pudar"],
  [t("klien", "Kamu") - 0.2, "AL:wa-bayar", "AL:al-wa", "pudar"],
  [t("kerjakan") - 0.2, "AL:lp-undangan", "AL:al-lp", "tab"],
  [t("kerjakan", "isi") - 0.2, "PS:pm-terisi", "PS:pm-studio", "tab"],
  [t("kerjakan", "ganti") - 0.2, "PS:pm-media", "PS:pm-studio", "pudar"],
  [t("kerjakan", "terbitkan") - 0.2, "PS:pm-konten", "PS:pm-studio", "pudar"],
  [t("serahkan") - 0.2, "PN:pin-dibuat", "PN:studio", "tab"],
  [t("serahkan", "kirim") - 0.2, "PN:wa-draf", "PN:wa", "tab"],
  [t("serahkan", "Pengantin") - 0.2, "DP:beranda", URL_D, "pudar"],
  [t("serahkan", "hari") - 0.2, "HH:kamera-ok", URL_D, "pudar"],
];
const LAMA = { pudar: 8, tab: 6 };
const Jendela = ({ layar, bilah }) => {
  const { folder, nama } = sumber(layar), [ab, nb] = bilah.split(":");
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
      </div>
      <Img src={staticFile(`${SUMBER[ab][0]}/layar/bilah-${nb}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
    </>
  );
};
const IsiHp = ({ layar, url }) => {
  const { folder, nama, data } = sumber(layar), s = skalaHp(layar);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
      <div style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari, overflow: "hidden" }}>
        <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: 0, width: HP.w, height: data.hp[1] * s }} />
      </div>
      <Safari url={url} />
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
      {lama ? <div style={{ position: "absolute", inset: 0 }}><IsiHp layar={lama[1]} url={lama[2]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><IsiHp layar={cur[1]} url={cur[2]} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya]; SOROT_HP dalam pt layar iPhone ----
const SOROT = [
  [kotak("PM:landing-atas", "nama"), "Landing page atas nama bisnismu", t("buka", "Profil") - 0.1, t("alur") - 0.3, { radius: 10 }],
  [gabung(kotak("PM:landing-atas", "logo"), kotak("PM:landing-atas", "nama")), "Nama bisnis dan logo", t("profil", "nama") - 0.1, t("profil", "paket") - 0.3, { radius: 10 }],
  [kotak("PM:landing-harga", "kartuPaket"), "Paket dan harga", t("profil", "paket") + 0.1, t("profil", "tombol") - 0.3, { radius: 12 }],
  [kotak("PM:landing-tanya", "tanya"), "Tanya lewat WhatsApp: ke nomormu", t("profil", "tombol") + 0.1, t("kaki") - 0.3, { radius: 8 }],
  [kotak("RH:kaki-2", "pvKaki"), "Kaki Halaman undangan", t("kaki") + 0.1, t("buka-profil") - 0.3, { radius: 10 }],
  [kotak("PM:studio-template", "template"), "Template", t("buka-profil", "klik") - 0.1, t("buka-profil", "kategori") - 0.15, { radius: 8 }],
  [kotak("PM:studio-template", "marketing"), "Marketing", t("buka-profil", "kategori") - 0.1, MK_KLIK + 0.2, { radius: 8 }],
  [gabung(kotak("PM:mk-awal", "ringkas"), kotak("PM:mk-awal", "badge")), "Profil merek", MK_KLIK + 0.4, t("isi-profil") - 0.15, { radius: 8 }],
  [kotak("PM:mk-awal", "nama"), "Nama bisnis", t("isi-profil") - 0.05, t("isi-profil", "nomor") - 0.1, { radius: 8 }],
  [kotak("PM:mk-awal", "wa"), "Nomor WhatsApp", t("isi-profil", "nomor") - 0.05, t("isi-profil", "logo") - 0.3, { radius: 8 }],
  [kotak("PM:mk-logo", "logo"), "Logo, boleh dilewati", t("isi-profil", "logo") + 0.1, t("paket") - 0.3, { radius: 8 }],
  [kotak("PM:mk-paket", "paket1"), "Paket: wajib", t("paket") + 0.1, t("paket", "Undangan") - 0.3, { radius: 10 }],
  [gabung(kotak("PM:p1harga-3", "p1nama"), kotak("PM:p1harga-3", "p1harga")), "Undangan Digital, Rp150.000", t("paket", "Undangan") + 0.1, t("paket", "Paling") - 0.3, { radius: 8 }],
  [kotak("PM:mk-siap", "tambah"), "Paling banyak 3 paket", t("paket", "Paling") + 0.1, t("simpan-profil") - 0.2, { radius: 8 }],
  [kotak("PM:mk-siap", "simpanProfil"), "Simpan profil", t("simpan-profil") - 0.05, SP_KLIK + 0.2, { radius: 8 }],
  [kotak("PM:mk-terisi", "badge"), "Terisi", SP_KLIK + 0.5, t("ubah") - 0.3, { radius: 6, pad: 6 }],
  [kotak("PM:mk-berubah", "berubah"), "Profil merek berubah", t("ubah", "Landing") + 0.1, t("ubah", "Perbarui") - 0.15, { radius: 8 }],
  [kotak("PM:mk-berubah", "perbarui"), "Perbarui halaman ini", t("ubah", "Perbarui") - 0.1, t("landing") - 0.3, { radius: 8 }],
  [kotak("LD:landing-atas", "nama"), "Halaman jualan atas nama bisnismu", t("landing", "halaman") - 0.1, t("landing", "Klien") - 0.3, { radius: 10 }],
  [kotak("LD:landing-katalog", "grid"), "Desain undangan", t("landing", "Klien") + 0.1, t("landing", "paket") - 0.3, { radius: 12 }],
  [gabung(kotak("LD:landing-paket", "paket1"), kotak("LD:landing-paket", "paket2")), "Paket dan harga", t("landing", "paket") + 0.1, t("landing", "form") - 0.3, { radius: 12 }],
  [kotak("LD:landing-form", "kartu"), "Form pesanan", t("landing", "form") + 0.1, t("halaman") - 0.3, { radius: 12 }],
  [kotak("LD:lp", "rina"), "Landing Rina WO: halaman baru", t("halaman", "Landing") - 0.1, t("kartu") - 0.3, { radius: 8 }],
  [kotak("LD:mk-kartu", "klasik"), "Landing Klasik", t("kartu", "Landing") - 0.1, t("kartu", "Etalase") - 0.4, { radius: 10 }],
  [kotak("LD:mk-kartu", "etalase"), "Landing Etalase", t("kartu", "Etalase") - 0.05, t("kartu", "Langit") - 0.4, { radius: 10 }],
  [kotak("LD:mk-kartu", "langit"), "Landing Langit", t("kartu", "Langit") - 0.05, t("kartu", "Klik") - 0.15, { radius: 10 }],
  [kotak("LD:mk-kartu", "klasik"), "Landing Klasik", t("kartu", "Klik") - 0.1, KLASIK_KLIK + 0.2, { radius: 10 }],
  [kotak("LD:mk-dialog", "pasang"), "Pasang", KLASIK_KLIK + 0.5, PASANG_KLIK + 0.2, { radius: 8 }],
  [kotak("LD:mk-dipasang", "pvNama"), "Nama bisnismu", PASANG_KLIK + 0.5, t("hasil", "Klik") - 0.3, { radius: 8 }],
  [kotak("LD:mk-dipakai", "terbitkan"), "Simpan & Terbitkan", t("hasil", "Klik") - 0.05, TERBIT_KLIK + 0.3, { radius: 6 }],
  [kotak("FK:fk-panel", "inbox"), "Ikon kotak masuk", t("link") - 0.05, INBOX_KLIK + 0.2, { radius: 8 }],
  [kotak("FK:fk-inbox", "link"), "Link form klien", INBOX_KLIK + 0.5, LINK_KLIK + 0.2, { radius: 8 }],
  [kotak("FK:fk-link", "salin"), "Salin link form", LINK_KLIK + 0.5, SALIN_KLIK + 0.15, { radius: 8 }],
  [kotak("FK:fk-tersalin", "tersalin"), "Tersalin", SALIN_KLIK + 0.3, t("kirim") - 0.3, { radius: 6 }],
  [kotak("FK:wa-draf", "input"), "Link form di chat klien", t("kirim") + 0.1, KIRIM_KLIK - 0.1, { radius: 10 }],
  [kotak("FK:fk-baru", "rani"), "Baru: Rani & Dimas", t("terkirim", "Pesanan") + 0.1, t("pesanan") - 0.3, { radius: 8 }],
  [kotak("AL:lp-undangan", "undangan"), "Halaman undangan klien", t("pesanan", "Buat") - 0.1, t("pesanan", "pasang") - 0.3, { radius: 6 }],
  [kotak("PS:pm-kode", "pv"), "Template terpasang dulu", t("pesanan", "pasang") + 0.1, t("inbox") - 0.3, { radius: 10, pad: 4, redup: false }],
  [kotak("PS:pm-buka", "hitung"), "Pesanan yang belum diisi", t("inbox") + 0.1, t("inbox", "Klik") - 0.15, { radius: 8 }],
  [kotak("PS:pm-buka", "inbox"), "Pesanan masuk", t("inbox", "Klik") - 0.1, INBOX2_KLIK + 0.2, { radius: 8 }],
  [kotak("PS:pm-inbox", "rani"), "Rani & Dimas", INBOX2_KLIK + 0.5, NAMA_KLIK + 0.2, { radius: 8 }],
  [kotak("PS:pm-terisi", "toast"), "Undangan terisi", t("terisi") + 0.1, t("terisi", "Nama") - 0.1, { radius: 8 }],
  [kotak("PS:pm-terisi", "pv"), "Data klien sudah terisi", t("terisi", "Nama"), t("terisi", "Salah") - 0.15, { radius: 10, pad: 4, redup: false }],
  [kotak("PS:pm-terisi", "urungkan"), "Urungkan", t("terisi", "Salah") - 0.1, t("foto") - 0.3, { radius: 6 }],
  [kotak("PS:pm-media", "unggah"), "Foto klien lewat Media", t("foto", "Media") - 0.3, t("foto", "klik") - 0.3, { radius: 8 }],
  [kotak("PS:pm-konten", "terbitkan"), "Simpan & Terbitkan", t("foto", "klik") - 0.05, TERBIT2_KLIK + 0.3, { radius: 6 }],
  [kotak("PS:wa-salin", "salin"), "Salin seluruh pesannya", t("wa", "Salin") - 0.1, t("wa", "klik") - 0.3, { radius: 8 }],
  [kotak("PS:pm-tempel-isi", "kotak"), "Tempel data pesanan", t("wa", "klik") + 0.1, t("wa", "Isi") - 0.1, { radius: 8 }],
  [kotak("PS:pm-tempel-isi", "isi"), "Isi undangan", t("wa", "Isi") - 0.05, ISI_KLIK + 0.2, { radius: 8 }],
  [kotak("PS:pm-tempel-hasil", "toast"), "Hasilnya sama", ISI_KLIK + 0.5, t("alur-kerja") - 0.3, { radius: 8 }],
  [kotak("LD:mk-terisi", "box"), "1. Profil merek", t("alur-kerja", "Profil") - 0.05, t("alur-kerja", "Dashboard") - 0.3, { radius: 6 }],
  [kotak("LD:mk-kartu", "dashboard"), "2. Dashboard pasangan", t("alur-kerja", "Dashboard") - 0.05, t("alur-kerja", "Landing") - 0.3, { radius: 10 }],
  [kotak("LD:mk-dipakai", "dipakai"), "3. Landing page", t("alur-kerja", "Landing") - 0.05, t("alur-kerja", "masing") - 0.3, { radius: 8 }],
  [kotak("AL:lp-undangan", "lp"), "Masing-masing halamannya sendiri", t("alur-kerja", "masing") + 0.1, t("klien") - 0.3, { radius: 6 }],
  [kotak("AL:wa-bayar", "gelembung"), "Pembayaran lewat WhatsApp", t("klien", "Kamu") + 0.1, t("kerjakan") - 0.3, { radius: 10 }],
  [kotak("AL:lp-undangan", "undangan"), "Halaman undangan baru", t("kerjakan") + 0.1, t("kerjakan", "isi") - 0.3, { radius: 6 }],
  [kotak("PS:pm-terisi", "toast"), "Isi dari Pesanan masuk", t("kerjakan", "isi") + 0.1, t("kerjakan", "ganti") - 0.3, { radius: 8 }],
  [kotak("PS:pm-media", "unggah"), "Ganti foto", t("kerjakan", "ganti") + 0.1, t("kerjakan", "terbitkan") - 0.3, { radius: 8 }],
  [kotak("PS:pm-konten", "terbitkan"), "Simpan & Terbitkan", t("kerjakan", "terbitkan") + 0.1, t("serahkan") - 0.3, { radius: 6 }],
  [kotak("PN:pin-dibuat", "angka"), "PIN dashboard", t("serahkan", "PIN") - 0.1, t("serahkan", "kirim") - 0.3, { radius: 8 }],
  [kotak("PN:wa-draf", "input"), "Pesan untuk pengantin", t("serahkan", "kirim") + 0.1, t("serahkan", "Pengantin") - 0.3, { radius: 8 }],
];
const SOROT_HP = [
  [kotak("LD:hp-atas", "nama"), "Nama bisnismu", t("hp", "nama") - 0.1, t("hp", "memilih") - 0.3, { radius: 10 }],
  [kotak("LD:hp-katalog", "grid"), "Pilih desain", t("hp", "memilih") + 0.1, t("hp", "paket") - 0.3, { radius: 12 }],
  [kotak("LD:hp-paket", "paket1"), "Pilih paket", t("hp", "paket") + 0.1, t("hp", "form") - 0.3, { radius: 14 }],
  [kotak("LD:hp-form", "kartu"), "Isi data pesanan", t("hp", "form") + 0.1, t("form") - 0.3, { radius: 12 }],
  [kotak("FK:form-1-isi", "fitur"), "Pesanan", t("isi-form", "pesanan") - 0.1, t("isi-form", "pemesan") - 0.3, { radius: 10 }],
  [gabung(kotak("FK:form-2-isi", "nama"), kotak("FK:form-2-isi", "wa")), "Pemesan", t("isi-form", "pemesan") + 0.1, t("isi-form", "sampai") - 0.3, { radius: 10 }],
  [kotak("FK:form-10", "kirim"), "kirim data", t("isi-form", "kirim") - 0.2, t("terkirim") - 0.3, { radius: 12 }],
  [kotak("FK:form-terkirim", "kartu"), "Data terkirim", t("terkirim") + 0.1, t("terkirim", "Pesanan") - 0.3, { radius: 12 }],
  [kotak("LD:hp-atas", "pesan"), "Pesan undangan", t("klien", "membuka") - 0.1, t("klien", "mengisi") - 0.3, { radius: 12 }],
  [kotak("DP:beranda", "kirim"), "Pengantin kirim undangan", t("serahkan", "Pengantin") + 0.1, t("serahkan", "hari") - 0.3, { radius: 16 }],
  [kotak("HH:kamera-ok", "hasil"), "Check-in tamu", t("serahkan", "memindai") - 0.1, t("checklist") - 0.3, { radius: 12 }],
];
// Penunjuk: [detik tiba, x, y, klik]; bergerak 0,6 detik ke titik berikutnya, klik di titik bertanda.
const ke = (s, b, klik) => [s, ...tengah(b), klik];
const KURSOR = [
  [0, 760, 520],
  ke(t("buka-profil", "klik"), kotak("PM:studio-template", "template"), true),
  ke(MK_KLIK, kotak("PM:studio-template", "marketing"), true),
  ke(SP_KLIK, kotak("PM:mk-siap", "simpanProfil"), true),
  ke(KLASIK_KLIK, kotak("LD:mk-kartu", "klasik"), true),
  ke(PASANG_KLIK, kotak("LD:mk-dialog", "pasang"), true),
  ke(TERBIT_KLIK, kotak("LD:mk-dipakai", "terbitkan"), true),
  ke(INBOX_KLIK, kotak("FK:fk-panel", "inbox"), true),
  ke(LINK_KLIK, kotak("FK:fk-inbox", "link"), true),
  ke(SALIN_KLIK, kotak("FK:fk-link", "salin"), true),
  ke(KIRIM_KLIK, kotak("FK:wa-draf", "kirim"), true),
  ke(INBOX2_KLIK, kotak("PS:pm-buka", "inbox"), true),
  ke(NAMA_KLIK, kotak("PS:pm-inbox", "rani"), true),
  ke(TERBIT2_KLIK, kotak("PS:pm-konten", "terbitkan"), true),
  ke(t("wa", "klik") + 0.4, kotak("PS:pm-tempel-isi", "kotak")),
  ke(ISI_KLIK, kotak("PS:pm-tempel-isi", "isi"), true),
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
const PIL_Y = L.panggung.y1 - 110, SAMPING = [PX + HP.w * SP + 48, L.pusat.y - 40];
const CEKLIS = [t("checklist") - 0.05, t("playlist") - 0.3];
const ALUR = [t("alur") - 0.1, t("profil") - 0.3], AKHIR = [t("playlist") - 0.1, t("tutup", "Selamat") - 0.2];
const PIL = [
  [ListChecks, "Cukup diisi sekali", t("simpan-profil", "Cukup") - 0.1, t("ubah") - 0.3],
  [TriangleAlert, "Jangan di halaman undangan klien", t("halaman", "karena") - 0.1, t("kartu") - 0.3],
  [PenLine, "Klien menulis sendiri datanya", t("form", "supaya") - 0.1, t("link") - 0.3],
  [ShieldCheck, "Bagikan hanya ke klien", t("kirim", "Bagikan") - 0.1, t("isi-form") - 0.3],
];
const Sisipan = () => (
  <>
    {PIL.map(([Ikon, teks, a, b], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} y={PIL_Y} />)}
    <Pil Ikon={ListChecks} teks="Checklist serah di panduan" dari={CEKLIS[0]} sampai={CEKLIS[1]} x={SAMPING[0]} y={SAMPING[1]} />
    <Kartu dari={ALUR[0]} sampai={ALUR[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Garis besarnya:</div>
      <Butir dari={t("alur", "isi")} teks="Isi Profil merek" />
      <Butir dari={t("alur", "pasang")} teks="Pasang Landing page" />
      <Butir dari={t("alur", "terima")} teks="Terima data klien lewat form" />
      <Butir dari={t("alur", "ubah")} teks="Pesanan jadi undangan, satu klik" />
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
export const LANGKAH = ["Profil merek", "Landing page", "Form klien", "Pesanan masuk", "Alur kerja"];
export const JUDUL = [
  [0, 0, "Ringkasan jualan Member NikahKit"],
  [t("profil"), 1, "Untuk apa Profil merek?"],
  [t("buka-profil"), 1, "Template, lalu Marketing"],
  [t("isi-profil"), 1, "Nama bisnis, WhatsApp, logo"],
  [t("paket"), 1, "Isi paket dan harga"],
  [t("simpan-profil"), 1, "Simpan profil"],
  [t("ubah"), 1, "Mengubah profil nanti"],
  [t("landing"), 2, "Apa itu Landing page?"],
  [t("halaman"), 2, "Halaman HTML baru"],
  [t("kartu"), 2, "Pasang Landing Klasik"],
  [t("hasil"), 2, "Simpan & Terbitkan"],
  [t("hp"), 2, "Yang dilihat klien di HP"],
  [t("form"), 3, "Link form data klien"],
  [t("kirim"), 3, "Kirim ke klien"],
  [t("isi-form"), 3, "Klien mengisi form"],
  [t("terkirim"), 3, "Masuk ke Pesanan masuk"],
  [t("pesanan"), 4, "Siapkan halaman undangan"],
  [t("inbox"), 4, "Buka Pesanan masuk"],
  [t("terisi"), 4, "Undangan terisi"],
  [t("foto"), 4, "Foto, lalu Simpan & Terbitkan"],
  [t("wa"), 4, "Pesanan dari WhatsApp"],
  [t("alur-kerja"), 5, "Persiapan sekali saja"],
  [t("klien"), 5, "Klien memesan dan membayar"],
  [t("kerjakan"), 5, "Buat dan isi undangan"],
  [t("serahkan"), 5, "Serahkan ke pengantin"],
  [t("checklist"), 5, "Checklist serah"],
  [t("playlist"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...LAYAR.filter(([, , , e]) => e === "tab").map(([s]) => [s, "layar"]),
  ...KLIK.map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , a]) => [a, "muncul"]), [CEKLIS[0], "muncul"], [ALUR[0], "muncul"], [AKHIR[0], "muncul"],
  [t("terkirim", "Pesanan") - 0.2, "notifikasi"],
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

export const PanduanMemberJualan = () => {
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
