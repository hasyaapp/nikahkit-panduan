// Video panduan "Kreator Nikahin: Kelola undangan dari HP", lanskap 1920x1080 (KreatorDashboardHp; dirender 4K dengan
// --scale=2), gaya kreator-minta-kursi (revisi founder 30 Nov): tanpa bingkai perangkat dan tanpa zoom, garis langkah dan
// judul di atas, teks narasi di bawah. Layar HP = layar Safari iPhone 402 x 874 pt di tengah (sudut membulat dan bayangan,
// tanpa bingkai ponsel): bilah status dan bilah Safari digambar (ui/ios.jsx), isi webnya tangkapan layar asli
// konsol.nikahin.id/?kreator dan papan Kursi Kreator (rekam-layar.mjs, layar.json); Pilih akun Google = replika (replika.mjs);
// WhatsApp = ui/wa. Bagian laptop: jendela Chrome 1280 x 800 penuh di tengah seperti video Kreator lain. Waktu dijangkarkan
// ke kata narasi (waktu.json dari naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/muncul/Pil/Kartu/Butir/Selesai/Bunyi disalin dari kreator-minta-kursi/Video.jsx; pindahkan ke ui/ saat
// seri Kreator selesai dibuat ulang.
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { CirclePlay, KeyRound, Laptop, Send, Smartphone } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, IOS, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { Tanda } from "../ui/Tanda";
import { potong, Teks } from "../ui/Teks";
import { ATAS, BulatKirim, Gelembung, Hari, WaKepala, WaLayar, WaTulis } from "../ui/wa/Wa";
import layar from "./layar.json";
import waktu from "./waktu.json";

const ASET = "kreator-dashboard-hp";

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
// Kotak dari layar.json. HP: pt layar iPhone (isi web mulai di bawah bilah status, WEB_Y); laptop: px CSS jendela Chrome.
function kotak(nama, kunci) {
  const b = layar.layar[nama] && layar.layar[nama].kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return nama === "laptop" ? b : [b[0], b[1] + WEB_Y, b[2], b[3]];
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

// ---- Tata letak: garis langkah dan judul di atas, layar di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const TINGGI = L.panggung.y1 - L.panggung.y0;
// HP: layar 402 x 874 pt setinggi panggung, sudut layar iPhone, tanpa bingkai.
const SP = TINGGI / HP.h, PX = L.pusat.x - (HP.w * SP) / 2, PY = L.panggung.y0, SUDUT = 56;
// Laptop: jendela Chrome 1280 x 800.
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const SL = TINGGI / JH, LX = L.pusat.x - (JW * SL) / 2;

// ---- Ketukan ----
const KELOLA_TAP = t("papan", "Kreator") - 0.1, GOOGLE_TAP = t("google", "Google") + 0.15, AKUN_TAP = t("akun", "supaya"), RANI_TAP = t("ketuk", "Dimas") + 0.2;
const TAMU_TAP = t("tamu", "Tamu"), UCAPAN_TAP = t("tamu", "apa") - 0.4, ME_TAP = t("inisial", "bawah") + 0.2, PIN_TAP = t("pin", "pasangan") + 0.3;
const KIRIM_TAP = t("kirim", "pengantin", true) + 0.15, LAPTOP = t("laptop") - 0.3;
// Bulatan kirim WhatsApp (pt layar): kanan bawah kolom tulis.
const KIRIM = [HP.w - 12 - 19, HP.h - 38 - 19];

// ---- Urutan layar HP: [detik, gambar ("ketik" dan "wa" digambar di sini), efek masuk] ----
const LAYAR = [
  [0, "daftar"],
  [t("alamat") - 0.3, "ketik", "pudar"],
  [t("papan") - 0.3, "papan", "pudar"],
  [KELOLA_TAP + 0.2, "gerbang", "pudar"],
  [GOOGLE_TAP + 0.15, "google", "pudar"],
  [AKUN_TAP + 0.15, "daftar", "pudar"],
  [RANI_TAP + 0.15, "beranda", "pudar"],
  [TAMU_TAP + 0.1, "tamu"],
  [UCAPAN_TAP + 0.1, "ucapan"],
  [ME_TAP + 0.08, "menu"],
  [PIN_TAP + 0.08, "pin"],
  [t("kirim") - 0.3, "wa", "pudar"],
];
const HOST = { google: "accounts.google.com", papan: "nikahin.id" };
const LAMA = { pudar: 8 };

// Safari sedang mengetik alamat: halaman kosong, kapsul alamat di atas papan ketik (iOS 26), huruf muncul saat diucapkan.
const DIKETIK = [["konsol.nikahin.id", t("alamat", "konsol"), 1.2], ["/", t("alamat", "garis"), 0.1], ["?", t("alamat", "tanya"), 0.1], ["kreator", t("alamat", "kreator"), 0.6]];
const ALAMAT = DIKETIK.map((d) => d[0]).join("");
const PAPAN_KETIK = 291, KAPSUL = { x: 14, y: HP.h - PAPAN_KETIK - 60, w: HP.w - 28, h: 48 };
const BARIS_KETIK = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
function Ketik() {
  const f = useCurrentFrame(), s = f / FPS;
  const teks = DIKETIK.map(([x, a, d]) => x.slice(0, Math.max(0, Math.min(x.length, Math.round(((s - a) / d) * x.length))))).join("");
  const kursor = Math.floor(f / 15) % 2 === 0;
  const Tombol = ({ c, w = 33 }) => <div style={{ width: w, height: 42, borderRadius: 8, background: "#fff", boxShadow: "0 1px 0 rgba(0,0,0,.3)", display: "grid", placeItems: "center", font: `400 22px ${IOS}`, color: "#000" }}>{c}</div>;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#f2f2f7" }}>
      <div style={{ position: "absolute", left: 20, top: WEB_Y + 24, font: `700 22px ${IOS}`, color: "#000" }}>Favorit</div>
      <div style={{ position: "absolute", left: 20, right: 20, top: WEB_Y + 64, display: "flex", gap: 22 }}>
        {["Google", "YouTube", "Wikipedia", "Scalev"].map((n) => (
          <div key={n} style={{ width: 70, textAlign: "center", font: `400 12px ${IOS}`, color: "#3c3c43" }}>
            <div style={{ width: 62, height: 62, margin: "0 auto 6px", borderRadius: 14, background: "#fff", display: "grid", placeItems: "center", font: `600 26px ${IOS}`, color: "#8e8e93" }}>{n[0]}</div>{n}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: KAPSUL.x, top: KAPSUL.y, width: KAPSUL.w, height: KAPSUL.h, borderRadius: 24, background: "#fff",
        boxShadow: "0 0 0 .5px rgba(0,0,0,.08), 0 6px 18px rgba(0,0,0,.12)", display: "flex", alignItems: "center", padding: "0 16px", font: `400 17px ${IOS}`, color: "#000" }}>
        <span>{teks || <span style={{ color: "#8e8e93" }}>Cari atau masukkan situs web</span>}</span>
        <span style={{ width: 2, height: 22, marginLeft: 1, background: "#0a84ff", opacity: kursor ? 1 : 0 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: PAPAN_KETIK, background: "#d1d3d9", padding: "8px 3px 0", display: "flex", flexDirection: "column", gap: 11, alignItems: "center" }}>
        {BARIS_KETIK.map((b, i) => (
          <div key={b} style={{ display: "flex", gap: 6 }}>
            {i === 2 ? <Tombol c="⇧" w={44} /> : null}
            {b.split("").map((c) => <Tombol key={c} c={c} />)}
            {i === 2 ? <Tombol c="⌫" w={44} /> : null}
          </div>
        ))}
        <div style={{ display: "flex", gap: 6 }}><Tombol c="123" w={44} /><Tombol c="." w={40} /><Tombol c="/" w={40} /><Tombol c=".com" w={64} /><Tombol c="buka" w={92} /></div>
      </div>
    </div>
  );
}

// WhatsApp dengan pengantin: PIN ditempel di kolom tulis, lalu dikirim.
const PESAN_PIN = "PIN dashboard undangan kalian: 123456";
function WaPin() {
  const f = useCurrentFrame(), k = fr(KIRIM_TAP), o = antara(f, k + 3, k + 11, 0, 1, lepas);
  const tempel = fr(t("kirim", "Tempel") + 0.4);
  return (
    <WaLayar>
      <WaKepala nama="Rani Ayu" sub="online" />
      <div style={{ position: "absolute", left: 0, right: 0, top: ATAS, bottom: 96, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "4px 0 10px" }}>
        <Hari>Hari ini</Hari>
        <Gelembung jam="19.40">Kak Rina, undangannya sudah jadi? 🥰 PIN dashboard-nya boleh minta?</Gelembung>
        {f >= k + 3 ? (
          <div style={{ display: "flex", flexDirection: "column", opacity: o, transform: `translateY(${(1 - o) * 24}px)` }}>
            <Gelembung keluar jam="19.43" centang="abu">{PESAN_PIN}</Gelembung>
          </div>
        ) : null}
      </div>
      <WaTulis teks={f >= tempel && f < k + 3 ? PESAN_PIN : ""}
        tombol={f >= tempel && f < k + 3 ? <Tanda dari={tempel} sampai={k} label="Kirim PIN" rata="kanan" ketuk={k} radius={22}><BulatKirim /></Tanda> : undefined} />
    </WaLayar>
  );
}

const LayarHp = ({ gambar }) => {
  if (gambar === "wa") return <><WaPin /><StatusIOS jam="19.43" /></>;
  return (
    <>
      {gambar === "ketik" ? <Ketik /> : (
        <>
          <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
          <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari }} />
          <Safari url={HOST[gambar] || "konsol.nikahin.id"} />
        </>
      )}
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
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><LayarHp gambar={gambar} /></div>
    </>
  );
}

// ---- Sorotan HP: [kotak, label, dari, sampai, gaya] (pt layar) ----
const SOROT_HP = [
  [[KAPSUL.x, KAPSUL.y, KAPSUL.w, KAPSUL.h], ALAMAT, t("alamat", "ketik") - 0.1, t("papan") - 0.35, { radius: 24, pad: 4 }],
  [kotak("papan", "kelola"), "Kelola undangan", t("papan", "ketuk") - 0.1, KELOLA_TAP + 0.2, { radius: 8 }],
  [kotak("gerbang", "judul"), "Masuk sebagai Kreator", t("gerbang", "menulis") - 0.1, t("gerbang", "hanya") - 0.4, { radius: 8 }],
  [kotak("gerbang", "kartu"), "Hanya undangan buatanmu", t("gerbang", "hanya") - 0.3, t("google") - 0.25, { radius: 24 }],
  [kotak("gerbang", "masuk"), "Masuk dengan Google", t("google") - 0.05, GOOGLE_TAP + 0.2, { radius: 22 }],
  [kotak("google", "akun"), "Akun yang sama dengan undangan Scalev", t("akun") - 0.05, AKUN_TAP + 0.2, { radius: 6 }],
  [kotak("daftar", "judul"), "Daftar Undangan", t("daftar") - 0.05, t("daftar", "Isinya") - 0.2, { radius: 8 }],
  [kotak("daftar", "daftar"), "Hanya undangan buatanmu", t("daftar", "Isinya") - 0.1, t("ringkas") - 0.25, { radius: 8 }],
  [kotak("daftar", "raniNama"), "Nama undangan", t("ringkas", "nama") - 0.1, t("ringkas", "waktu") - 0.15, { radius: 6 }],
  [kotak("daftar", "raniJam"), "Aktivitas terakhir", t("ringkas", "waktu") - 0.1, t("ringkas", "ringkasan") - 0.2, { radius: 6 }],
  [kotak("daftar", "raniRingkas"), "Konfirmasi hadir, ucapan, tamu membuka", t("ringkas", "ringkasan") - 0.1, t("baru") - 0.25, { radius: 6 }],
  [kotak("daftar", "ayuRingkas"), "Belum ada aktivitas", t("baru") - 0.05, t("baru", "Tulisan") - 0.15, { radius: 6 }],
  [kotak("daftar", "ayuPin"), "PIN pasangan belum dibuat", t("baru", "Tulisan") - 0.1, t("ketuk") - 0.25, { radius: 6 }],
  [kotak("daftar", "rani"), "Undangan Rani & Dimas", t("ketuk") - 0.05, RANI_TAP + 0.2, { radius: 12 }],
  [kotak("beranda", "undangan"), "Kembali ke daftar", t("tab", "tab") - 0.1, t("tab", "lalu") - 0.15, { radius: 16 }],
  [kotak("beranda", "beranda"), "Beranda", t("tab", "lalu") - 0.05, t("tab", "Tamu") - 0.1, { radius: 16 }],
  [kotak("beranda", "tamu"), "Tamu", t("tab", "Tamu") - 0.05, t("tab", "Ucapan") - 0.1, { radius: 16 }],
  [kotak("beranda", "ucapan"), "Ucapan", t("tab", "Ucapan") - 0.05, t("tamu") - 0.25, { radius: 16 }],
  [kotak("ucapan", "me"), "Lingkaran inisial", t("inisial", "ketuk") - 0.1, ME_TAP + 0.2, { radius: 22 }],
  [kotak("menu", "who"), "Nama undangan", t("menu", "nama") - 0.1, t("menu", "Pelacakan") - 0.1, { radius: 10 }],
  [kotak("menu", "pelacakan"), "Pelacakan", t("menu", "Pelacakan") - 0.05, t("menu", "Pengaturan") - 0.1, { radius: 10 }],
  [kotak("menu", "pengaturan"), "Pengaturan undangan", t("menu", "Pengaturan") - 0.05, t("menu", "Lihat") - 0.1, { radius: 10 }],
  [kotak("menu", "pin"), "Lihat PIN pasangan", t("menu", "Lihat") - 0.05, t("menu", "Keluar") - 0.1, { radius: 10 }],
  [kotak("menu", "keluar"), "Keluar", t("menu", "Keluar") - 0.05, t("pin") - 0.25, { radius: 10 }],
  [kotak("menu", "pin"), "Lihat PIN pasangan", t("pin") - 0.05, PIN_TAP + 0.2, { radius: 10 }],
  [kotak("pin", "pin"), "PIN 6 angka, langsung tersalin", t("pin", "Tulisannya") - 0.1, t("otomatis") - 0.25, { radius: 10 }],
];
const TAP = [[KELOLA_TAP, kotak("papan", "kelola")], [GOOGLE_TAP, kotak("gerbang", "masuk")], [AKUN_TAP, kotak("google", "akun")], [RANI_TAP, kotak("daftar", "rani")],
  [TAMU_TAP, kotak("beranda", "tamu")], [UCAPAN_TAP, kotak("tamu", "ucapan")], [ME_TAP, kotak("ucapan", "me")], [PIN_TAP, kotak("menu", "pin")]];
// Laptop (px CSS jendela Chrome).
const SOROT_LAPTOP = [
  [kotak("laptop", "daftar"), "Daftar undanganmu", t("laptop", "daftar") - 0.1, t("laptop", "undangan") - 0.2, { radius: 4, pad: 0 }],
  [kotak("laptop", "frames"), "Undangan yang dibuka", t("laptop", "undangan") - 0.1, t("laptop", "Pelacakan") - 0.2, { radius: 4, pad: 0 }],
  [kotak("laptop", "pelacakan"), "Pelacakan", t("laptop", "Pelacakan") - 0.1, t("hasil") - 0.25, { radius: 20 }],
];

const Hp = () => (
  <div style={{ position: "absolute", left: PX, top: PY, width: HP.w, height: HP.h, transform: `scale(${SP})`, transformOrigin: "0 0", borderRadius: SUDUT, overflow: "hidden",
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>
    <Kamera.Provider value={{ s: SP, lihat: [0, 0, HP.w, HP.h], ukuran: [HP.w, HP.h] }}>
      <LayarHpBerganti />
      {SOROT_HP.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
      {TAP.map(([s, b], i) => <Ketuk key={i} x={tengah(b)[0]} y={tengah(b)[1]} pada={fr(s)} />)}
    </Kamera.Provider>
  </div>
);
const Laptop_ = () => (
  <div style={{ position: "absolute", left: LX, top: PY, width: JW, height: JH, transform: `scale(${SL})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
    background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>
    <Kamera.Provider value={{ s: SL, lihat: [0, 0, JW, JH], ukuran: [JW, JH] }}>
      <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: JH - BILAH, overflow: "hidden" }}>
        <Img src={staticFile(`${ASET}/layar/laptop.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
      </div>
      <Img src={staticFile(`${ASET}/layar/bilah-laptop.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
      {SOROT_LAPTOP.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
    </Kamera.Provider>
  </div>
);
// HP lalu laptop: HP memudar keluar, jendela Chrome memudar masuk.
function Panggung() {
  const f = useCurrentFrame(), p = antara(f, fr(LAPTOP), fr(LAPTOP) + 10, 0, 1, halus);
  return (
    <>
      {p < 1 ? <div style={{ position: "absolute", inset: 0, opacity: 1 - p }}><Hp /></div> : null}
      {p > 0 ? <div style={{ position: "absolute", inset: 0, opacity: p }}><Laptop_ /></div> : null}
    </>
  );
}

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
      <div style={{ position: "absolute", left: pusat.x - 450, top: pusat.y - 200, width: 900, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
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
const KENAPA = [t("kenapa") - 0.1, t("alamat") - 0.35];
const PIL = [[t("otomatis") - 0.1, t("kirim") - 0.35], [t("kirim", "Dengan") - 0.1, t("lengkap") - 0.3], [t("lengkap") - 0.1, LAPTOP - 0.1]];
const Sisipan = () => (
  <>
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Dua tempat, dua keperluan</div>
      <Butir dari={t("kenapa", "Buku")} Ikon={Laptop} teks="Laptop: Buku Tamu di Scalev, kerja lengkap" />
      <Butir dari={t("kenapa", "Tapi")} Ikon={Smartphone} teks="HP: cek cepat saat di luar" />
    </Kartu>
    <Pil Ikon={KeyRound} teks="PIN dibuat otomatis saat undangan dibuka" dari={PIL[0][0]} sampai={PIL[0][1]} y={PIL_Y} />
    <Pil Ikon={Send} teks="Dengan PIN: kirim undangan dan catat tamu di hari acara" dari={PIL[1][0]} sampai={PIL[1][1]} y={L.panggung.y0 + 110} />
    <Pil Ikon={CirclePlay} teks="Pesan lengkap: video Serahkan undangan ke pengantin" dari={PIL[2][0]} sampai={PIL[2][1]} y={L.panggung.y0 + 110} />
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan Kirim undangan ----
export const LANGKAH = ["Buka", "Masuk", "Daftar", "PIN", "Kirim"];
export const JUDUL = [
  [0, 0, "Kelola undangan dari HP"],
  [t("kenapa"), 0, "Kenapa dari HP?"],
  [t("alamat"), 1, "Buka konsol.nikahin.id/?kreator"],
  [t("papan"), 1, "Atau dari papan Kursi Kreator"],
  [t("gerbang"), 2, "Masuk sebagai Kreator"],
  [t("daftar"), 3, "Daftar Undangan"],
  [t("ringkas"), 3, "Isi tiap baris"],
  [t("ketuk"), 3, "Buka undanganmu"],
  [t("tab"), 3, "Tab di bawah"],
  [t("inisial"), 4, "Ambil PIN pasangan"],
  [t("pin"), 4, "Lihat PIN pasangan"],
  [t("kirim"), 5, "Kirim PIN ke pengantin"],
  [t("laptop"), 5, "Di laptop"],
  [t("hasil"), 5, "Cek dari HP kapan saja"],
  [t("lanjut"), 6, "Selesai!"],
];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, menu: 0.35, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...TAP.map(([s]) => [s - 0.02, "ketuk"]), [KIRIM_TAP - 0.02, "ketuk"],
  [ME_TAP + 0.08, "menu"], [LAPTOP, "layar"], [KENAPA[0], "muncul"], ...PIL.map(([s]) => [s, "muncul"]),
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

export const KreatorDashboardHp = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas);
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(`${ASET}/narasi.mp3`)} />
        <Bunyi />
        <div style={{ position: "absolute", inset: 0, opacity: awal, transform: `translateY(${(1 - awal) * 40}px)` }}>
          <Panggung />
        </div>
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
