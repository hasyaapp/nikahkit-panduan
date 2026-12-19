// Video panduan "Pasangan: kirim undangan dan dashboard" (PanduanPasanganDashboard), lanskap 1920x1080, dirender 4K dengan
// --scale=2, untuk pengantin. Gaya sama dengan nk-dashboard-pengantin: tanpa bingkai perangkat dan tanpa zoom, layar Safari
// iPhone di tengah, garis langkah dan judul di atas, teks narasi di bawah. Tidak merekam layar sendiri: memakai tangkapan
// layar asli Dashboard pasangan dari nk-dashboard-pengantin (DP), nk-hari-h (HH) dan nk-staff-penerima-tamu (ST)
// (public/<folder>/layar, kotak dari src/<folder>/layar.json, hanya dibaca). WhatsApp = ui/wa dengan pesan serah terima dan
// pesan undangan dari tab Kirim; izin kamera = replika iOS dari nk-hari-h. Waktu dijangkarkan ke kata narasi (waktu.json
// dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/WaRina/WaDewi/Izin/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-dashboard-pengantin dan nk-hari-h;
// pindahkan ke ui/ saat seri selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Eye, KeyRound, ListVideo, Lock, MessageCircleHeart, QrCode, ScanLine, Send, ShieldCheck, UserRound, Users } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { Tanda } from "../ui/Tanda";
import { potong, Teks } from "../ui/Teks";
import { ATAS, BulatKirim, format, Gelembung, Hari, KartuTautan, WaKepala, WaLayar, WaTulis } from "../ui/wa/Wa";
import lDP from "../nk-dashboard-pengantin/layar.json";
import lHH from "../nk-hari-h/layar.json";
import lST from "../nk-staff-penerima-tamu/layar.json";
import waktu from "./waktu.json";

const ASET = "panduan-pasangan-dashboard";

// ---- Jangkar waktu ----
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

// ---- Sumber layar: "XX:nama" = public/<folder>/layar/<nama>.png, kotak dari layar.json video itu (px isi web) ----
const SUMBER = { DP: ["nk-dashboard-pengantin", lDP, "19.42"], HH: ["nk-hari-h", lHH, "11.04"], ST: ["nk-staff-penerima-tamu", lST, "11.04"] };
function sumber(kunci) {
  const [a, nama] = kunci.split(":"), s = SUMBER[a];
  if (!s || !s[1].layar[nama]) throw new Error(`layar ${kunci} tidak ada`);
  return { folder: s[0], nama, jam: s[2] };
}
// Kotak dalam pt layar iPhone: isi web mulai di bawah bilah status (WEB_Y).
function kotak(kunci, k) {
  const [a, nama] = kunci.split(":"), b = SUMBER[a] && SUMBER[a][1].layar[nama] && SUMBER[a][1].layar[nama].kotak[k];
  if (!b) throw new Error(`kotak ${kunci}.${k} tidak ada`);
  return [b[0], b[1] + WEB_Y, b[2], b[3]];
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, layar HP di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 450, x1: 1470, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const TINGGI = L.panggung.y1 - L.panggung.y0;
const SP = TINGGI / HP.h, PX = L.pusat.x - (HP.w * SP) / 2, PY = L.panggung.y0, SUDUT = 56;

// ---- Izin kamera Safari (replika iOS 26, dari nk-hari-h) ----
const ALERT = { x: 51, y: 372, w: 300, h: 152 };
const TOMBOL_W = (ALERT.w - 32 - 10) / 2, TOMBOL_Y = ALERT.y + 88;
const IZINKAN = [ALERT.x + 16 + TOMBOL_W + 10, TOMBOL_Y, TOMBOL_W, 48];

// ---- Ketukan (detik) ----
const LINK_TAP = t("link", "undangan") + 0.1, PIN_TAP = t("pin", "kolom") + 0.2, KETIK = [t("pin", "ketik"), t("pin", "WO", true)], MASUK_TAP = t("masuk", "Masuk") + 0.15;
const GULIR = t("angka") - 0.2, BALIK = t("tab") - 0.2;
const KIRIM_TAP = t("kirim", "tab", true) + 0.3, FAB_TAP = t("kirim", "hijau", true) + 0.1, TEMPEL = t("tempel", "Tempel") + 0.4, SIMPAN_TAP = t("simpan", "daftar", true) + 0.05;
const DEWI_TAP = t("chat", "Lestari", true) + 0.1, CHAT_LINK = t("chat", "link") - 0.3, BAWAH = t("tombol") - 0.2, KIRIM_WA_TAP = t("tombol", "hijau", true) + 0.1;
const WA_SEND = t("wa", "kirim") + 0.25, TERKIRIM = t("terkirim") - 0.2;
const TAMU_TAP = t("tamu", "tab") + 0.3, HADIR_TAP = t("saring", "Hadir", true), CARI_TAP = t("cari", "kolom") - 0.15, DETAIL_TAP = t("detail", "namanya", true);
const BACK_TAP = t("ucapan") - 0.3, UCAPAN_TAP = t("ucapan", "Ucapan") + 0.25, HENDRA_TAP = t("balas", "ucapan", true), TULIS_TAP = t("balas", "balasan", true) + 0.05;
const SAVE_TAP = t("ketik", "kirim", true) + 0.05, BALAS_BACK = t("tampil", "jadi") - 0.1;
const HARI_MULAI = t("hari", "pernikahan") - 0.1, HARIH_TAP = t("scan", "Hari-H") + 0.1, KAMERA_TAP = t("scan", "kamera", true) + 0.05, IZIN_TAP = t("scan", null, true) - 0.05;
const SALIN_KIRIM = t("salin", "hijau", true) + 0.05, ME_TAP = t("keluar", "inisial", true) - 0.05, KELUAR_TAP = t("keluar", "Keluar", true) + 0.05;
const KODE_KETIK = [t("kode", "masuk"), t("kode", "sama", true)], STAFF_MASUK = t("kode", "langsung") - 0.25;
const REKAP_TAP = t("rekap", "Tamu") + 0.15, SARING_TAP = t("rekap", "datang", true);

// ---- Urutan layar HP: [detik, layar ("waRina", "waDewi", "izin" digambar di sini), efek masuk] ----
const ketikan = (dasar, n, [a, b]) => Array.from({ length: n }, (_, i) => [a + ((i + 0.5) * (b - a)) / n, `${dasar}-${i + 1}`]);
const LAYAR = [
  [0, "DP:beranda"],
  [t("pesan") - 0.3, "waRina", "pudar"],
  [LINK_TAP + 0.2, "DP:gerbang", "pudar"],
  ...ketikan("DP:gerbang-pin", 6, KETIK),
  [MASUK_TAP + 0.15, "DP:beranda", "pudar"],
  [GULIR, "DP:beranda-gulir"],
  [BALIK, "DP:beranda"],
  [KIRIM_TAP + 0.1, "DP:kirim-kosong"],
  [FAB_TAP + 0.1, "DP:tambah-kosong", "pudar"],
  [TEMPEL, "DP:tambah-isi"],
  [SIMPAN_TAP + 0.1, "DP:daftar-toast"],
  [t("kenapa") - 0.2, "DP:daftar"],
  [DEWI_TAP + 0.1, "DP:chat", "pudar"],
  [CHAT_LINK, "DP:chat-link"],
  [BAWAH, "DP:chat-bawah"],
  [KIRIM_WA_TAP + 0.15, "waDewi", "pudar"],
  [TERKIRIM, "DP:daftar-terkirim", "pudar"],
  [TAMU_TAP + 0.1, "DP:tamu"],
  [HADIR_TAP + 0.1, "DP:tamu-hadir"],
  [CARI_TAP + 0.1, "DP:tamu-cari"],
  [DETAIL_TAP + 0.1, "DP:tamu-detail", "pudar"],
  [BACK_TAP + 0.1, "DP:tamu-cari", "pudar"],
  [UCAPAN_TAP + 0.1, "DP:ucapan"],
  [HENDRA_TAP + 0.1, "DP:ucapan-detail", "pudar"],
  [TULIS_TAP + 0.1, "DP:ucapan-ketik"],
  [SAVE_TAP + 0.1, "DP:ucapan-tersimpan"],
  [BALAS_BACK + 0.1, "DP:ucapan-dibalas", "pudar"],
  // Hari-H (tangkapan nk-hari-h): Beranda di hari acara, scan, tempel link, keluar.
  [HARI_MULAI, "HH:beranda", "pudar"],
  [HARIH_TAP + 0.15, "HH:scan", "pudar"],
  [KAMERA_TAP + 0.15, "izin"],
  [IZIN_TAP + 0.15, "HH:kamera", "pudar"],
  [t("qr", "Arahkan") - 0.1, "HH:kamera-qr", "pudar"],
  [t("hijau") - 0.1, "HH:kamera-ok", "cepat"],
  [t("kuning", "muncul") - 0.2, "HH:kamera-warn", "cepat"],
  [t("salin") - 0.2, "HH:kamera-redup", "pudar"],
  [t("salin", "Tempel"), "HH:tempel", "cepat"],
  [SALIN_KIRIM + 0.2, "HH:tempel-ok", "cepat"],
  [t("keluar") - 0.2, "HH:tutup", "pudar"],
  [ME_TAP + 0.08, "HH:menu"],
  [KELUAR_TAP + 0.15, "HH:keluar", "pudar"],
  // Kode staff (tangkapan nk-staff-penerima-tamu): masuk dengan kode, langsung Hari-H.
  [t("kode") - 0.2, "ST:gerbang", "pudar"],
  ...ketikan("ST:gerbang", 8, KODE_KETIK),
  [STAFF_MASUK, "ST:harih", "pudar"],
  // Hasil di dashboard pengantin.
  [t("datang") - 0.2, "HH:beranda-datang", "pudar"],
  [REKAP_TAP + 0.15, "HH:tamu", "pudar"],
  [t("rekap", "pilih") - 0.3, "HH:tamu-gulir", "pudar"],
  [SARING_TAP + 0.15, "HH:tamu-datang", "pudar"],
];
const LAMA = { pudar: 8, cepat: 4 };
const WA_DARI = [[t("pesan") - 0.3, LINK_TAP + 0.2], [KIRIM_WA_TAP + 0.15, TERKIRIM]];

// WhatsApp dari Rina WO: pesan serah terima (nikahkit/ext/pin.js), link Kelola undangan dan PIN ditandai.
const PIN = "123456", UNDANGAN = "https://tokomu.myscalev.com/rani-dimas";
function WaRina() {
  return (
    <WaLayar>
      <WaKepala nama="Rina WO" sub="online" />
      <div style={{ position: "absolute", left: 0, right: 0, top: ATAS, bottom: 96, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "4px 0 10px" }}>
        <Hari>Hari ini</Hari>
        <Gelembung jam="19.38" lebar={340}>
          {format(`Halo Kak Rani & Dimas 🤍 Undangan digitalnya sudah jadi!\n\nUndangan siap: ${UNDANGAN}\n\nKelola undangan (kirim ke tamu, RSVP, ucapan, check-in):\n`)}
          <Tanda dari={fr(t("link"))} sampai={fr(LINK_TAP + 0.2)} ketuk={fr(LINK_TAP)} label="Ketuk link ini" di="bawah" block>
            <Tanda dari={fr(t("pesan", "link") - 0.1)} sampai={fr(t("pesan", "dan") - 0.1)} label="Link Kelola undangan" di="bawah" block>
              <span style={{ color: "#027eb5", wordBreak: "break-all" }}>{lDP.kelola}</span>
            </Tanda>
          </Tanda>
          {"\n"}PIN: <Tanda dari={fr(t("pesan", "PIN") - 0.1)} sampai={fr(t("link") - 0.2)} label="PIN 6 angka" di="bawah" rata="kiri">
            <span style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 15, background: "rgba(0,0,0,.06)", borderRadius: 4, padding: "0 3px" }}>{PIN}</span>
          </Tanda>
          {format(" (rahasia, cukup untuk kalian berdua)\n\nVideo panduan kirim undangan ke tamu: https://www.instagram.com/reel/DgKjwyMBFnO/\n\nAda yang mau direvisi? Langsung chat di sini ya 🙏")}
        </Gelembung>
      </div>
      <WaTulis teks="" />
    </WaLayar>
  );
}

// WhatsApp dengan Dewi Lestari: pesan undangan dari tab Kirim sudah terisi, lalu dikirim.
const KARTU = { gambar: staticFile("nk-dashboard-pengantin/layar/pratinjau.jpg"), judul: "Undangan Pernikahan Rani & Dimas",
  deskripsi: "Minggu, 14 Februari 2027. Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberi doa restu.", domain: "tokomu.myscalev.com" };
function WaDewi() {
  const f = useCurrentFrame(), k = fr(WA_SEND), o = antara(f, k + 3, k + 11, 0, 1, lepas), terkirim = f >= k + 3;
  return (
    <WaLayar>
      <WaKepala nama="Dewi Lestari" sub="online" />
      <div style={{ position: "absolute", left: 0, right: 0, top: ATAS, bottom: 96, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "4px 0 10px" }}>
        {terkirim ? (
          <div style={{ display: "flex", flexDirection: "column", opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}>
            <Gelembung keluar jam="19.42" centang="abu" lebar={320}><KartuTautan {...KARTU} />{format(lDP.pesan)}</Gelembung>
          </div>
        ) : <Hari>Hari ini</Hari>}
      </div>
      <WaTulis teks={terkirim ? "" : lDP.pesan} kartu={terkirim ? undefined : <KartuTautan {...KARTU} kecil tutup />}
        tombol={terkirim ? undefined : <Tanda dari={fr(t("wa") - 0.05)} sampai={k} label="Kirim" rata="kanan" ketuk={k} radius={22}><BulatKirim /></Tanda>} />
    </WaLayar>
  );
}

function Izin() {
  const f = useCurrentFrame(), a = fr(KAMERA_TAP + 0.3), o = antara(f, a, a + 8, 0, 1, lepas);
  const tombol = (teks, utama) => (
    <div style={{ width: TOMBOL_W, height: 48, borderRadius: 24, display: "grid", placeItems: "center", font: `${utama ? 600 : 500} 17px ${IOS}`,
      background: utama ? "#0088ff" : "rgba(120,120,128,.16)", color: utama ? "#fff" : "#000" }}>{teks}</div>
  );
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.22 * o})` }} />
      <div style={{ position: "absolute", left: ALERT.x, top: ALERT.y, width: ALERT.w, height: ALERT.h, borderRadius: 34, padding: "24px 16px 16px", boxSizing: "border-box",
        background: "rgba(250,250,252,.97)", boxShadow: "0 20px 50px rgba(0,0,0,.25)", opacity: o, transform: `scale(${1.08 - 0.08 * o})` }}>
        <div style={{ height: 44, margin: "0 6px", font: `600 17px/22px ${IOS}`, color: "#000", textAlign: "center", letterSpacing: "-0.01em" }}>“tokomu.myscalev.com” Ingin Mengakses Kamera</div>
        <div style={{ position: "absolute", left: 16, top: TOMBOL_Y - ALERT.y, display: "flex", gap: 10 }}>{tombol("Jangan Izinkan")}{tombol("Izinkan", true)}</div>
      </div>
    </>
  );
}

const LayarHp = ({ gambar }) => {
  if (gambar === "waRina") return <><WaRina /><StatusIOS jam="19.38" /></>;
  if (gambar === "waDewi") return <><WaDewi /><StatusIOS jam="19.42" /></>;
  const { folder, nama, jam } = sumber(gambar === "izin" ? "HH:scan" : gambar);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
      <Img src={staticFile(`${folder}/layar/${nama}.png`)} style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari }} />
      <Safari url="tokomu.myscalev.com" />
      {gambar === "izin" ? <Izin /> : null}
      <StatusIOS jam={jam} />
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
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><LayarHp gambar={gambar} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya] (pt layar) ----
const SOROT = [
  [kotak("DP:gerbang", "judul"), "Kelola undangan", LINK_TAP + 0.5, t("pin") - 0.2, { radius: 8 }],
  [kotak("DP:gerbang", "pin"), "PIN atau kode staff", t("pin") - 0.05, KETIK[1] + 0.3, { radius: 10 }],
  [kotak("DP:gerbang", "masuk"), "Masuk", t("masuk") - 0.1, MASUK_TAP + 0.2, { radius: 22 }],
  [kotak("DP:beranda", "mundur"), "Hitung mundur ke acara", t("mundur") - 0.05, t("estimasi") - 0.2, { radius: 10 }],
  [kotak("DP:beranda", "estimasi"), "Estimasi tamu hadir", t("estimasi") - 0.05, GULIR - 0.1, { radius: 18 }],
  [kotak("DP:beranda-gulir", "stats"), "Konfirmasi, sudah datang, ucapan, tamu membuka", GULIR + 0.2, BALIK - 0.1, { radius: 18 }],
  [kotak("DP:beranda", "beranda"), "Beranda", t("tab", "Beranda") - 0.05, t("tab", "Kirim") - 0.08, { radius: 16 }],
  [kotak("DP:beranda", "kirim"), "Kirim", t("tab", "Kirim") - 0.05, t("tab", "Tamu") - 0.08, { radius: 16 }],
  [kotak("DP:beranda", "tamu"), "Tamu", t("tab", "Tamu") - 0.05, t("tab", "Ucapan") - 0.08, { radius: 16 }],
  [kotak("DP:beranda", "ucapan"), "Ucapan", t("tab", "Ucapan") - 0.05, t("tab", "Hari") - 0.08, { radius: 16 }],
  [kotak("DP:beranda", "harih"), "Hari-H", t("tab", "Hari") - 0.05, t("kirim") - 0.2, { radius: 16 }],
  [kotak("DP:beranda", "kirim"), "Kirim", t("kirim", "Buka") - 0.05, KIRIM_TAP + 0.2, { radius: 16 }],
  [kotak("DP:kirim-kosong", "fab"), "Tambah tamu", t("kirim", "ketuk") - 0.05, FAB_TAP + 0.2, { radius: 16 }],
  [kotak("DP:tambah-isi", "kolom"), "Satu tamu per baris", TEMPEL + 0.1, t("tempel", "Nomor") - 0.1, { radius: 8 }],
  [kotak("DP:tambah-isi", "kolom"), "Nama - nomor WhatsApp", t("tempel", "Nomor") - 0.05, t("simpan") - 0.2, { radius: 8 }],
  [kotak("DP:tambah-isi", "simpan"), "Simpan daftar", t("simpan") - 0.05, SIMPAN_TAP + 0.2, { radius: 20 }],
  [kotak("DP:daftar-toast", "toast"), lDP.layar["daftar-toast"].toast, SIMPAN_TAP + 0.4, t("kenapa") - 0.25, { radius: 8 }],
  [kotak("DP:daftar", "dewi"), "Dewi Lestari", t("chat") - 0.05, DEWI_TAP + 0.2, { radius: 12 }],
  [kotak("DP:chat", "kartu"), "Kartu tautan undangan", t("chat", "Pesannya") - 0.05, CHAT_LINK - 0.05, { radius: 10 }],
  [kotak("DP:chat-link", "link"), "Link pribadi Dewi", CHAT_LINK + 0.2, BAWAH - 0.1, { radius: 6 }],
  [kotak("DP:chat-bawah", "status"), "Siap dikirim ke Dewi Lestari", BAWAH + 0.15, t("tombol", "kirim") - 0.08, { radius: 8 }],
  [kotak("DP:chat-bawah", "kirim"), "Kirim lewat WhatsApp", t("tombol", "kirim") - 0.05, KIRIM_WA_TAP + 0.2, { radius: 22 }],
  [kotak("DP:daftar-terkirim", "dewi"), "Tercatat Terkirim", t("terkirim", "Dewi") - 0.05, t("terkirim", "Ulangi") - 0.1, { radius: 12 }],
  [kotak("DP:daftar-terkirim", "belum"), "Tamu yang belum dikirimi", t("terkirim", "Ulangi") - 0.05, t("tamu") - 0.2, { radius: 16 }],
  [kotak("DP:daftar-terkirim", "tamu"), "Tamu", t("tamu", "buka") - 0.05, TAMU_TAP + 0.2, { radius: 16 }],
  [kotak("DP:tamu", "hadir"), "Hadir", t("saring") - 0.05, HADIR_TAP + 0.2, { radius: 16 }],
  [kotak("DP:tamu", "pills"), "Angka = jumlah tamu", t("saring", "Angka") - 0.05, t("cari") - 0.15, { radius: 16 }],
  [kotak("DP:tamu", "cari"), "Cari nama, ucapan, nomor HP", t("cari") - 0.05, t("detail") - 0.4, { radius: 20 }],
  [kotak("DP:tamu-cari", "dewi"), "Dewi Lestari", t("detail") - 0.05, DETAIL_TAP + 0.2, { radius: 12 }],
  [kotak("DP:tamu-detail", "info"), "Kehadiran dan jumlah orang", DETAIL_TAP + 0.35, t("detail", "ucapannya") - 0.05, { radius: 14 }],
  [kotak("DP:tamu-detail", "rsvp"), "Ucapan tamu", t("detail", "ucapannya"), BACK_TAP - 0.1, { radius: 12 }],
  [kotak("DP:ucapan", "hendra"), "Belum dibalas", t("ucapan", "Yang") - 0.05, t("balas") - 0.1, { radius: 12 }],
  [kotak("DP:ucapan-detail", "tulis"), "Tulis balasan", t("balas", "lalu") - 0.05, TULIS_TAP + 0.2, { radius: 24 }],
  [kotak("DP:ucapan-ketik", "kolom"), "Balasan, maksimal 500 huruf", TULIS_TAP + 0.35, t("ketik", "lalu") - 0.08, { radius: 14 }],
  [kotak("DP:ucapan-ketik", "kirim"), "Simpan balasan", t("ketik", "lalu") - 0.05, SAVE_TAP + 0.2, { radius: 22 }],
  [kotak("DP:ucapan-tersimpan", "toast"), lDP.layar["ucapan-tersimpan"].toast, t("ketik", "Muncul") - 0.05, t("tampil") - 0.15, { radius: 8 }],
  [kotak("DP:ucapan-tersimpan", "balasan"), "Tampil di undangan, di bawah ucapan", t("tampil") - 0.05, BALAS_BACK - 0.1, { radius: 12 }],
  [kotak("DP:ucapan-dibalas", "hendra"), "Sudah dibalas", BALAS_BACK + 0.4, HARI_MULAI - 0.2, { radius: 12 }],
  [kotak("HH:beranda", "harih"), "Hari-H", t("scan") - 0.05, HARIH_TAP + 0.2, { radius: 18 }],
  [kotak("HH:scan", "kamera"), "Buka kamera", HARIH_TAP + 0.4, KAMERA_TAP + 0.2, { radius: 22 }],
  [IZINKAN, "Izinkan", KAMERA_TAP + 0.5, IZIN_TAP + 0.2, { radius: 26 }],
  [kotak("HH:kamera-qr", "aim"), "QR tamu di garis bidik", t("qr", "Arahkan"), t("hijau") - 0.25, { radius: 18 }],
  [kotak("HH:kamera-ok", "hasil"), "Selamat datang: tercatat datang", t("hijau") + 0.1, t("kuning") - 0.25, { radius: 10 }],
  [kotak("HH:kamera-warn", "hasil"), "Sudah check-in, tidak dicatat lagi", t("kuning", "muncul") + 0.1, t("salin") - 0.25, { radius: 10 }],
  [kotak("HH:tempel", "kolom"), "Atau tempel link tamu", t("salin", "Tempel") + 0.1, t("salin", "ketuk") - 0.1, { radius: 28 }],
  [kotak("HH:tempel", "kirim"), "Check-in", t("salin", "ketuk") - 0.05, SALIN_KIRIM + 0.2, { radius: 22 }],
  [kotak("HH:tutup", "me"), "Lingkaran inisial", t("keluar", "lingkaran") - 0.1, ME_TAP + 0.2, { radius: 22 }],
  [kotak("HH:menu", "keluar"), "Keluar", ME_TAP + 0.3, KELUAR_TAP + 0.2, { radius: 10 }],
  [kotak("ST:gerbang", "pin"), "Kode staff 8 karakter", t("kode", "masuk") - 0.1, STAFF_MASUK - 0.1, { radius: 10 }],
  [kotak("ST:harih", "harih"), "Hanya Hari-H yang terbuka", t("kode", "Tab") - 0.1, t("datang") - 0.3, { radius: 18, pad: 4 }],
  [kotak("HH:beranda-datang", "datang"), "Sudah datang", t("datang", "angka") - 0.1, t("datang", "setelah") - 0.15, { radius: 10 }],
  [kotak("HH:beranda-datang", "muat"), "Muat ulang data", t("datang", "setelah") - 0.1, t("rekap") - 0.25, { radius: 22 }],
  [kotak("HH:beranda-datang", "tamu"), "Tamu", t("rekap") - 0.05, REKAP_TAP + 0.2, { radius: 18 }],
  [kotak("HH:tamu-gulir", "saringan"), "Sudah datang", t("rekap", "pilih") - 0.05, SARING_TAP + 0.2, { radius: 18 }],
  [kotak("HH:tamu-datang", "jam"), "Jam datang", t("rekap", "lengkap") - 0.1, t("tutup") - 0.25, { radius: 8 }],
];
const TAP = [[PIN_TAP, kotak("DP:gerbang", "pin")], [MASUK_TAP, kotak("DP:gerbang", "masuk")], [KIRIM_TAP, kotak("DP:beranda", "kirim")], [FAB_TAP, kotak("DP:kirim-kosong", "fab")],
  [SIMPAN_TAP, kotak("DP:tambah-isi", "simpan")], [DEWI_TAP, kotak("DP:daftar", "dewi")], [KIRIM_WA_TAP, kotak("DP:chat-bawah", "kirim")], [TAMU_TAP, kotak("DP:daftar-terkirim", "tamu")],
  [HADIR_TAP, kotak("DP:tamu", "hadir")], [CARI_TAP, kotak("DP:tamu", "cari")], [DETAIL_TAP, kotak("DP:tamu-cari", "dewi")], [BACK_TAP, kotak("DP:tamu-detail", "kembali")],
  [UCAPAN_TAP, kotak("DP:tamu-cari", "ucapan")], [HENDRA_TAP, kotak("DP:ucapan", "hendra")], [TULIS_TAP, kotak("DP:ucapan-detail", "tulis")], [SAVE_TAP, kotak("DP:ucapan-ketik", "kirim")],
  [BALAS_BACK, kotak("DP:ucapan-detail", "kembali")], [HARIH_TAP, kotak("HH:beranda", "harih")], [KAMERA_TAP, kotak("HH:scan", "kamera")], [IZIN_TAP, IZINKAN],
  [SALIN_KIRIM, kotak("HH:tempel", "kirim")], [ME_TAP, kotak("HH:tutup", "me")], [KELUAR_TAP, kotak("HH:menu", "keluar")], [STAFF_MASUK - 0.15, kotak("ST:gerbang", "masuk")],
  [REKAP_TAP, kotak("HH:beranda-datang", "tamu")], [SARING_TAP, kotak("HH:tamu-gulir", "saringan")]];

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
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05), b = fr(t("playlist") - 0.2);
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
const GUNA = [t("guna") - 0.1, t("pesan") - 0.35], KENAPA = [t("kenapa") - 0.1, t("chat") - 0.3], STAFF = [t("staff") - 0.1, t("kode") - 0.3];
const PIL = [
  [KeyRound, "PIN membuka semua data tamu: simpan berdua saja", t("masuk", "PIN") - 0.1, t("ingat") - 0.2],
  [Lock, "PIN hanya diingat selama tab ini terbuka", t("ingat") - 0.05, t("beranda") - 0.2],
  [QrCode, "QR masuk hanya untuk tamu yang menjawab Hadir", t("qr") - 0.05, t("qr", "Arahkan") - 0.2],
  [ListVideo, "Playlist Panduan Pasangan Nikahin", t("playlist", "Video") - 0.1, waktu.durasi + 1.2],
];
const Sisipan = () => (
  <>
    <Kartu dari={GUNA[0]} sampai={GUNA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Satu tempat untuk pengantin</div>
      <Butir dari={t("guna", "mengirim")} Ikon={Send} teks="Kirim undangan ke tiap tamu" />
      <Butir dari={t("guna", "melihat")} Ikon={Users} teks="Lihat siapa yang akan datang" />
      <Butir dari={t("guna", "membaca")} Ikon={MessageCircleHeart} teks="Baca dan balas ucapan" />
      <Butir dari={t("guna", "mencatat")} Ikon={ScanLine} teks="Catat tamu di hari acara" />
    </Kartu>
    {PIL.map(([Ikon, teks, a, b], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} y={PIL_Y} />)}
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kenapa link pribadi?</div>
      <Butir dari={t("kenapa", "Nama")} Ikon={UserRound} teks="Nama tamu tampil di sampul undangan" />
      <Butir dari={t("kenapa", "kalian")} Ikon={Eye} teks="Kalian tahu siapa yang sudah membuka" />
    </Kartu>
    <Kartu dari={STAFF[0]} sampai={STAFF[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kode staff penerima tamu</div>
      <Butir dari={t("staff", "tidak")} Ikon={ShieldCheck} teks="Tanpa PIN pengantin" />
      <Butir dari={t("staff", "Minta")} Ikon={KeyRound} teks="Dibuatkan WO, 8 huruf dan angka" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan nk-dashboard-pengantin ----
export const LANGKAH = ["Masuk", "Beranda", "Kirim", "Tamu", "Ucapan", "Hari-H"];
export const JUDUL = [
  [0, 0, "Dashboard pasangan"],
  [t("guna"), 0, "Untuk apa?"],
  [t("pesan"), 1, "Pesan dari WO"],
  [t("link"), 1, "Buka Kelola undangan"],
  [t("pin"), 1, "Ketik PIN"],
  [t("masuk"), 1, "Masuk"],
  [t("beranda"), 2, "Beranda"],
  [t("estimasi"), 2, "Estimasi tamu hadir"],
  [t("angka"), 2, "Kartu angka"],
  [t("tab"), 2, "Tab di bawah"],
  [t("kirim"), 3, "Kirim undangan"],
  [t("tempel"), 3, "Tempel daftar tamu"],
  [t("kenapa"), 3, "Kenapa link pribadi?"],
  [t("chat"), 3, "Pilih tamu"],
  [t("tombol"), 3, "Kirim lewat WhatsApp"],
  [t("terkirim"), 3, "Tercatat Terkirim"],
  [t("tamu"), 4, "Lihat konfirmasi tamu"],
  [t("cari"), 4, "Cari tamu"],
  [t("ucapan"), 5, "Balas ucapan"],
  [t("hari"), 6, "Hari-H: check-in tamu"],
  [t("qr"), 6, "Scan QR tamu"],
  [t("salin"), 6, "Tempel link tamu"],
  [t("keluar"), 6, "Keluar"],
  [t("staff"), 6, "Kode staff"],
  [t("datang"), 6, "Lihat yang sudah datang"],
  [t("tutup"), 7, "Selesai!"],
  [t("playlist"), 7, "Video per langkah"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, muncul: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...TAP.map(([s]) => [s - 0.02, "ketuk"]), [LINK_TAP - 0.02, "ketuk"], [WA_SEND - 0.02, "ketuk"],
  [GUNA[0], "muncul"], [KENAPA[0], "muncul"], [STAFF[0], "muncul"], ...PIL.map(([, , s]) => [s, "muncul"]),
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

export const PanduanPasanganDashboard = () => {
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
