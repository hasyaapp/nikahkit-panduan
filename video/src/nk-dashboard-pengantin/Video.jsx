// Video panduan "NikahKit: Dashboard pasangan untuk pengantin", lanskap 1920x1080 (NkDashboardPengantin; dirender 4K dengan
// --scale=2), gaya kreator-minta-kursi dan kreator-dashboard-hp: tanpa bingkai perangkat dan tanpa zoom, garis langkah dan
// judul di atas, teks narasi di bawah. Layar = layar Safari iPhone 402 x 874 pt di tengah (sudut membulat dan bayangan):
// bilah status dan bilah Safari digambar (ui/ios.jsx, alamat tokomu.myscalev.com), isi webnya tangkapan layar asli
// Dashboard pasangan mode PIN (rekam-layar.mjs, layar.json); WhatsApp = ui/wa dengan pesan serah terima
// (nikahkit/ext/pin.js) dan pesan undangan yang dibuat tombol kirim di tab Kirim. Waktu dijangkarkan ke kata narasi
// (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/muncul/Pil/Kartu/Butir/Selesai/Bunyi/LayarHpBerganti disalin dari kreator-dashboard-hp/Video.jsx;
// pindahkan ke ui/ saat seri selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BriefcaseBusiness, Eye, KeyRound, Lock, MessageCircleHeart, ScanLine, Send, UserRound, Users } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { Tanda } from "../ui/Tanda";
import { potong, Teks } from "../ui/Teks";
import { ATAS, BulatKirim, format, Gelembung, Hari, KartuTautan, WaKepala, WaLayar, WaTulis } from "../ui/wa/Wa";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "nk-dashboard-pengantin";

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
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const TINGGI = L.panggung.y1 - L.panggung.y0;
const SP = TINGGI / HP.h, PX = L.pusat.x - (HP.w * SP) / 2, PY = L.panggung.y0, SUDUT = 56;

// ---- Ketukan ----
const LINK_TAP = t("link", "undangan") + 0.1, PIN_TAP = t("pin", "kolom") + 0.2, KETIK = [t("pin", "ketik"), t("pin", "tadi", true)], MASUK_TAP = t("masuk", "Masuk") + 0.15;
const GULIR = t("angka") - 0.2, BALIK = t("tab") - 0.2;
const KIRIM_TAP = t("kirim", "Kirim") + 0.1, FAB_TAP = t("kirim", "hijau", true) + 0.1, TEMPEL = t("tempel", "Tempel") + 0.4, SIMPAN_TAP = t("simpan", "daftar", true) + 0.05;
const DEWI_TAP = t("chat", "Lestari", true) + 0.1, CHAT_LINK = t("chat", "link") - 0.3, BAWAH = t("tombol") - 0.2, KIRIM_WA_TAP = t("tombol", "hijau", true) + 0.1;
const WA_SEND = t("wa", "kirim") + 0.25, TERKIRIM = t("terkirim") - 0.2;
const TAMU_TAP = t("tamu", "tab") + 0.3, HADIR_TAP = t("saring", "Hadir", true), CARI_TAP = t("cari", "kolom") - 0.15, DETAIL_TAP = t("detail", "namanya", true);
const BACK_TAP = t("ucapan") - 0.3, UCAPAN_TAP = t("ucapan", "Ucapan") + 0.25, HENDRA_TAP = t("balas", "ucapan", true), TULIS_TAP = t("balas", "balasan", true) + 0.05;
const SAVE_TAP = t("ketik", "kirim", true) + 0.05, HARI_BACK = t("hari") - 0.35;

// ---- Urutan layar HP: [detik, gambar ("waRina" dan "waDewi" digambar di sini), efek masuk] ----
const LAYAR = [
  [0, "beranda"],
  [t("pesan") - 0.3, "waRina", "pudar"],
  [LINK_TAP + 0.2, "gerbang", "pudar"],
  ...[1, 2, 3, 4, 5, 6].map((i) => [KETIK[0] + ((i - 0.5) * (KETIK[1] - KETIK[0])) / 6, "gerbang-pin-" + i]),
  [MASUK_TAP + 0.15, "beranda", "pudar"],
  [GULIR, "beranda-gulir"],
  [BALIK, "beranda"],
  [KIRIM_TAP + 0.1, "kirim-kosong"],
  [FAB_TAP + 0.1, "tambah-kosong", "pudar"],
  [TEMPEL, "tambah-isi"],
  [SIMPAN_TAP + 0.1, "daftar-toast"],
  [t("kenapa") - 0.2, "daftar"],
  [DEWI_TAP + 0.1, "chat", "pudar"],
  [CHAT_LINK, "chat-link"],
  [BAWAH, "chat-bawah"],
  [KIRIM_WA_TAP + 0.15, "waDewi", "pudar"],
  [TERKIRIM, "daftar-terkirim", "pudar"],
  [TAMU_TAP + 0.1, "tamu"],
  [HADIR_TAP + 0.1, "tamu-hadir"],
  [CARI_TAP + 0.1, "tamu-cari"],
  [DETAIL_TAP + 0.1, "tamu-detail", "pudar"],
  [BACK_TAP + 0.1, "tamu-cari", "pudar"],
  [UCAPAN_TAP + 0.1, "ucapan"],
  [HENDRA_TAP + 0.1, "ucapan-detail", "pudar"],
  [TULIS_TAP + 0.1, "ucapan-ketik"],
  [SAVE_TAP + 0.1, "ucapan-tersimpan"],
  [HARI_BACK + 0.1, "ucapan-dibalas", "pudar"],
];
const LAMA = { pudar: 8 };
const WA_DARI = [[t("pesan") - 0.3, LINK_TAP + 0.2], [KIRIM_WA_TAP + 0.15, TERKIRIM]];

// WhatsApp dari Rina WO: pesan serah terima (nikahkit/ext/pin.js handover), link Kelola undangan dan PIN ditandai.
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
              <span style={{ color: "#027eb5", wordBreak: "break-all" }}>{layar.kelola}</span>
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

// WhatsApp dengan Dewi Lestari: pesan undangan dari tab Kirim sudah terisi (kartu tautan di atas kolom tulis), lalu dikirim.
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
      <WaTulis teks={terkirim ? "" : layar.pesan} kartu={terkirim ? undefined : <KartuTautan {...KARTU} kecil tutup />}
        tombol={terkirim ? undefined : <Tanda dari={fr(t("wa") - 0.05)} sampai={k} label="Kirim" rata="kanan" ketuk={k} radius={22}><BulatKirim /></Tanda>} />
    </WaLayar>
  );
}

const LayarHp = ({ gambar }) => {
  if (gambar === "waRina") return <><WaRina /><StatusIOS jam="19.38" /></>;
  if (gambar === "waDewi") return <><WaDewi /><StatusIOS jam="19.42" /></>;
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
const TAB = (layarNama, tab) => kotak(layarNama, tab);
const SOROT = [
  [kotak("gerbang", "judul"), "Kelola undangan", LINK_TAP + 0.5, t("pin") - 0.2, { radius: 8 }],
  [kotak("gerbang", "pin"), "PIN atau kode staff", t("pin") - 0.05, KETIK[1] + 0.3, { radius: 10 }],
  [kotak("gerbang", "masuk"), "Masuk", t("masuk") - 0.1, MASUK_TAP + 0.2, { radius: 22 }],
  [kotak("beranda", "mundur"), "Hitung mundur ke acara", t("mundur") - 0.05, t("estimasi") - 0.2, { radius: 10 }],
  [kotak("beranda", "estimasi"), "Estimasi tamu hadir", t("estimasi") - 0.05, GULIR - 0.1, { radius: 18 }],
  [kotak("beranda-gulir", "stats"), "Konfirmasi, sudah datang, ucapan, tamu membuka", GULIR + 0.2, BALIK - 0.1, { radius: 18 }],
  [TAB("beranda", "beranda"), "Beranda", t("tab", "Beranda") - 0.05, t("tab", "Kirim") - 0.08, { radius: 16 }],
  [TAB("beranda", "kirim"), "Kirim", t("tab", "Kirim") - 0.05, t("tab", "Tamu") - 0.08, { radius: 16 }],
  [TAB("beranda", "tamu"), "Tamu", t("tab", "Tamu") - 0.05, t("tab", "Ucapan") - 0.08, { radius: 16 }],
  [TAB("beranda", "ucapan"), "Ucapan", t("tab", "Ucapan") - 0.05, t("tab", "Hari") - 0.08, { radius: 16 }],
  [TAB("beranda", "harih"), "Tab Hari-H", t("tab", "Hari") - 0.05, t("kirim") - 0.2, { radius: 16 }],
  [TAB("beranda", "kirim"), "Kirim", t("kirim", "buka") - 0.05, KIRIM_TAP + 0.2, { radius: 16 }],
  [kotak("kirim-kosong", "fab"), "Tambah tamu", t("kirim", "ketuk") - 0.05, FAB_TAP + 0.2, { radius: 16 }],
  [kotak("tambah-isi", "kolom"), "Satu tamu per baris", TEMPEL + 0.1, t("tempel", "Nomor") - 0.1, { radius: 8 }],
  [kotak("tambah-isi", "kolom"), "Nama - nomor WhatsApp", t("tempel", "Nomor") - 0.05, t("simpan") - 0.2, { radius: 8 }],
  [kotak("tambah-isi", "simpan"), "Simpan daftar", t("simpan") - 0.05, SIMPAN_TAP + 0.2, { radius: 20 }],
  [kotak("daftar-toast", "toast"), layar.layar["daftar-toast"].toast, SIMPAN_TAP + 0.4, t("kenapa") - 0.25, { radius: 8 }],
  [kotak("daftar", "dewi"), "Dewi Lestari", t("chat") - 0.05, DEWI_TAP + 0.2, { radius: 12 }],
  [kotak("chat", "kartu"), "Kartu tautan undangan", t("chat", "Pesannya") - 0.05, CHAT_LINK - 0.05, { radius: 10 }],
  [kotak("chat-link", "link"), "Link pribadi Dewi", CHAT_LINK + 0.2, BAWAH - 0.1, { radius: 6 }],
  [kotak("chat-bawah", "status"), "Siap dikirim ke Dewi Lestari", BAWAH + 0.15, t("tombol", "kirim") - 0.08, { radius: 8 }],
  [kotak("chat-bawah", "kirim"), "Kirim lewat WhatsApp", t("tombol", "kirim") - 0.05, KIRIM_WA_TAP + 0.2, { radius: 22 }],
  [kotak("daftar-terkirim", "dewi"), "Tercatat Terkirim", t("terkirim", "Dewi") - 0.05, t("terkirim", "Ulangi") - 0.1, { radius: 12 }],
  [kotak("daftar-terkirim", "belum"), "Tamu yang belum dikirimi", t("terkirim", "Ulangi") - 0.05, t("tamu") - 0.2, { radius: 16 }],
  [TAB("daftar-terkirim", "tamu"), "Tamu", t("tamu", "buka") - 0.05, TAMU_TAP + 0.2, { radius: 16 }],
  [kotak("tamu", "hadir"), "Hadir", t("saring") - 0.05, HADIR_TAP + 0.2, { radius: 16 }],
  [kotak("tamu", "pills"), "Angka = jumlah tamu", t("saring", "Angka") - 0.05, t("cari") - 0.15, { radius: 16 }],
  [kotak("tamu", "cari"), "Cari nama, ucapan, nomor HP", t("cari") - 0.05, t("detail") - 0.4, { radius: 20 }],
  [kotak("tamu-cari", "dewi"), "Dewi Lestari", t("detail") - 0.05, DETAIL_TAP + 0.2, { radius: 12 }],
  [kotak("tamu-detail", "info"), "Info tamu: kehadiran, jumlah orang", DETAIL_TAP + 0.35, t("detail", "ucapannya") - 0.05, { radius: 14 }],
  [kotak("tamu-detail", "rsvp"), "Ucapan tamu", t("detail", "ucapannya"), BACK_TAP - 0.1, { radius: 12 }],
  [kotak("ucapan", "hendra"), "Belum dibalas", t("ucapan", "Yang") - 0.05, t("balas") - 0.1, { radius: 12 }],
  [kotak("ucapan", "hendra"), "Om Hendra & Tante Lia", t("balas") - 0.05, HENDRA_TAP + 0.2, { radius: 12 }],
  [kotak("ucapan-detail", "tulis"), "Tulis balasan", t("balas", "lalu") - 0.05, TULIS_TAP + 0.2, { radius: 24 }],
  [kotak("ucapan-ketik", "kolom"), "Balasan, maksimal 500 huruf", TULIS_TAP + 0.35, t("ketik", "lalu") - 0.08, { radius: 14 }],
  [kotak("ucapan-ketik", "kirim"), "Simpan balasan", t("ketik", "lalu") - 0.05, SAVE_TAP + 0.2, { radius: 22 }],
  [kotak("ucapan-tersimpan", "toast"), layar.layar["ucapan-tersimpan"].toast, t("ketik", "Muncul") - 0.05, t("tampil") - 0.15, { radius: 8 }],
  [kotak("ucapan-tersimpan", "balasan"), "Tampil di undangan, di bawah ucapan", t("tampil") - 0.05, HARI_BACK - 0.1, { radius: 12 }],
  [kotak("ucapan-dibalas", "hendra"), "Sudah dibalas", HARI_BACK + 0.4, t("hari", "Hari") - 0.1, { radius: 12 }],
  [TAB("ucapan-dibalas", "harih"), "Hari-H: catat tamu yang datang", t("hari", "Hari") - 0.05, t("hasil") - 0.2, { radius: 16 }],
];
const TAP = [[PIN_TAP, kotak("gerbang", "pin")], [MASUK_TAP, kotak("gerbang", "masuk")], [KIRIM_TAP, TAB("beranda", "kirim")], [FAB_TAP, kotak("kirim-kosong", "fab")],
  [SIMPAN_TAP, kotak("tambah-isi", "simpan")], [DEWI_TAP, kotak("daftar", "dewi")], [KIRIM_WA_TAP, kotak("chat-bawah", "kirim")], [TAMU_TAP, TAB("daftar-terkirim", "tamu")],
  [HADIR_TAP, kotak("tamu", "hadir")], [CARI_TAP, kotak("tamu", "cari")], [DETAIL_TAP, kotak("tamu-cari", "dewi")], [BACK_TAP, kotak("tamu-detail", "kembali")],
  [UCAPAN_TAP, TAB("tamu-cari", "ucapan")], [HENDRA_TAP, kotak("ucapan", "hendra")], [TULIS_TAP, kotak("ucapan-detail", "tulis")], [SAVE_TAP, kotak("ucapan-ketik", "kirim")],
  [HARI_BACK, kotak("ucapan-detail", "kembali")]];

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
const PIL_Y = L.panggung.y1 - 110;
const GUNA = [t("guna") - 0.1, t("wo") - 0.2], KENAPA = [t("kenapa") - 0.1, t("chat") - 0.3];
const PIL = [[t("wo") - 0.05, t("pesan") - 0.35], [t("masuk", "PIN") - 0.1, t("ingat") - 0.2], [t("ingat") - 0.05, t("beranda") - 0.2]];
const Sisipan = () => (
  <>
    <Kartu dari={GUNA[0]} sampai={GUNA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Satu tempat untuk pengantin</div>
      <Butir dari={t("guna", "mengirim")} Ikon={Send} teks="Kirim undangan ke tiap tamu" />
      <Butir dari={t("guna", "melihat")} Ikon={Users} teks="Lihat siapa yang datang" />
      <Butir dari={t("guna", "membaca")} Ikon={MessageCircleHeart} teks="Baca dan balas ucapan" />
      <Butir dari={t("guna", "mencatat")} Ikon={ScanLine} teks="Catat tamu di hari acara" />
    </Kartu>
    <Pil Ikon={BriefcaseBusiness} teks="Untuk WO: begini yang dilihat pengantin" dari={PIL[0][0]} sampai={PIL[0][1]} y={PIL_Y} />
    <Pil Ikon={KeyRound} teks="PIN membuka semua data tamu: simpan berdua saja" dari={PIL[1][0]} sampai={PIL[1][1]} y={PIL_Y} />
    <Pil Ikon={Lock} teks="PIN hanya diingat selama tab ini terbuka" dari={PIL[2][0]} sampai={PIL[2][1]} y={PIL_Y} />
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kenapa link pribadi?</div>
      <Butir dari={t("kenapa", "nama")} Ikon={UserRound} teks="Nama tamu tampil di sampul undangan" />
      <Butir dari={t("kenapa", "kamu")} Ikon={Eye} teks="Kamu tahu siapa yang sudah membuka" />
    </Kartu>
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Masuk", "Beranda", "Kirim", "Tamu", "Ucapan"];
export const JUDUL = [
  [0, 0, "Dashboard pasangan"],
  [t("guna"), 0, "Untuk apa?"],
  [t("wo"), 0, "Yang dilihat pengantin"],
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
  [t("simpan"), 3, "Simpan daftar"],
  [t("kenapa"), 3, "Kenapa link pribadi?"],
  [t("chat"), 3, "Pilih tamu"],
  [t("tombol"), 3, "Kirim lewat WhatsApp"],
  [t("terkirim"), 3, "Tercatat Terkirim"],
  [t("tamu"), 4, "Lihat daftar tamu"],
  [t("saring"), 4, "Saring: Hadir"],
  [t("cari"), 4, "Cari tamu"],
  [t("detail"), 4, "Detail tamu"],
  [t("ucapan"), 5, "Balas ucapan"],
  [t("ketik"), 5, "Simpan balasan"],
  [t("hari"), 5, "Hari-H"],
  [t("hasil"), 5, "Semua di satu tempat"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...TAP.map(([s]) => [s - 0.02, "ketuk"]), [LINK_TAP - 0.02, "ketuk"], [WA_SEND - 0.02, "ketuk"],
  [GUNA[0], "muncul"], [KENAPA[0], "muncul"], ...PIL.map(([s]) => [s, "muncul"]),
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

export const NkDashboardPengantin = () => {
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
