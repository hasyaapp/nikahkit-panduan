// Video panduan "Pasangan Nikahin: Penerima tamu masuk dengan kode staff", lanskap 1920x1080 (PasanganKodeStaff; dirender 4K
// dengan --scale=2), untuk pengantin, video terakhir playlist Pasangan. Gaya nk-staff-penerima-tamu: tanpa bingkai perangkat
// dan tanpa zoom, garis langkah dan judul di atas, teks narasi di bawah. Tidak merekam layar sendiri: tangkapan layar asli dari
// public/nk-staff-penerima-tamu/layar dan kotaknya dari src/nk-staff-penerima-tamu/layar.json (hanya dibaca; rekam ulang
// lewat src/nk-staff-penerima-tamu/rekam-layar.mjs); narasi di public/pasangan-kode-staff. Jendela Chrome Buku Tamu hanya
// untuk menunjukkan bagian yang dikerjakan WO (kode dibuat, Cabut); sisi staff = layar Safari iPhone (WhatsApp ui/wa dengan
// pesan tombol Kirim lewat WA, gerbang Dashboard pasangan, Hari-H). Waktu dijangkarkan ke kata narasi (waktu.json dari
// naskah.js); kata jangkar yang hilang langsung jadi galat.
// ponytail: t/kotak/Jendela/WaDewi/SorotTeks/Pil/Kartu/Butir/Selesai/Bunyi disalin dari nk-staff-penerima-tamu/Video.jsx;
// pindahkan ke ui/ saat seri selesai dibuat ulang.
import { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { BriefcaseBusiness, KeyRound, Link2, ListVideo, ScanLine, TicketCheck } from "lucide-react";
import { antara, FPS, halus, HP, HURUF, lepas, TATA, TataLetak, useTata, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import SFX from "../ui/sfx.json";
import { Sorot } from "../ui/Sorot";
import { potong, Teks } from "../ui/Teks";
import { ATAS, Gelembung, Hari, WA, WaKepala, WaLayar, WaTulis } from "../ui/wa/Wa";
import layar from "../nk-staff-penerima-tamu/layar.json";
import waktu from "./waktu.json";

const ASET = "nk-staff-penerima-tamu", NARASI = "pasangan-kode-staff/narasi.mp3";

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
// Kotak dari layar.json. Jendela: px CSS jendela Chrome (y 0 = atas bilah tab); HP: pt layar iPhone (isi web di bawah bilah
// status, WEB_Y).
function kotak(nama, kunci) {
  const l = layar.layar[nama], b = l && l.kotak[kunci];
  if (!b) throw new Error(`kotak ${nama}.${kunci} tidak ada di layar.json`);
  return l.hp ? [b[0], b[1] + WEB_Y, b[2], b[3]] : b;
}
const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];
const gabung = (...bs) => {
  const x0 = Math.min(...bs.map((b) => b[0])), y0 = Math.min(...bs.map((b) => b[1]));
  return [x0, y0, Math.max(...bs.map((b) => b[0] + b[2])) - x0, Math.max(...bs.map((b) => b[1] + b[3])) - y0];
};

// ---- Tata letak: garis langkah dan judul di atas, jendela Chrome atau layar HP di tengah, teks narasi di bawah ----
const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const TINGGI = L.panggung.y1 - L.panggung.y0;
const [JW, JH] = layar.jendela, BILAH = layar.bilah, VIEW = layar.view;
const S = TINGGI / JH, LX = L.pusat.x - (JW * S) / 2, LY = L.panggung.y0;
const SP = TINGGI / HP.h, PX = L.pusat.x - (HP.w * SP) / 2, SUDUT = 56;

// ---- Waktu adegan ----
const MINTA = t("minta") - 0.2, TERIMA = t("terima") - 0.2, CABUT = t("cabut") - 0.2, DICABUT = t("cabut", "Begitu") - 0.1, AKHIR = t("tutup") - 0.2;
const TAUTAN_TAP = t("hp", "tautannya") + 0.2, PIN_KETIK = [t("ketik", "mengetik"), t("ketik", "kodenya", true)], MASUK_TAP = t("ketik", "Masuk") + 0.15;
const HASIL = t("scan", "dan");

// ---- Urutan layar: [detik, gambar, bilah Chrome (null = HP), efek masuk] ----
const ketikan = (dasar, n, [a, b]) => Array.from({ length: n }, (_, i) => [a + ((b - a) * i) / n, `${dasar}-${i + 1}`]);
const LAYAR = [
  [0, "harih", null],
  [MINTA, "bt-kode", "lp"],
  [TERIMA, "wa-hp", null, "pudar"],
  [TAUTAN_TAP + 0.3, "gerbang", null, "pudar"],
  ...ketikan("gerbang", 8, PIN_KETIK).map(([s, g]) => [s, g, null]),
  [MASUK_TAP + 0.3, "harih", null, "pudar"],
  [HASIL, "harih-ok", null, "pudar"],
  [CABUT, "bt-staff-ada", "lp-2"],
  [DICABUT, "bt-dicabut", "lp-2", "pudar"],
  [AKHIR, "harih-ok", null],
];
const LAMA = { pudar: 8 };
function lapis(f, hp) {
  const daftar = LAYAR.filter((l) => (l[2] === null) === hp);
  const i = daftar.findLastIndex(([s]) => fr(s) <= f), cur = daftar[Math.max(0, i)];
  const p = i >= 0 && LAMA[cur[3]] ? antara(f, fr(cur[0]), fr(cur[0]) + LAMA[cur[3]], 0, 1, halus) : 1;
  return { cur, lama: i > 0 && p < 1 ? daftar[i - 1] : null, p };
}
// Seberapa tampak HP (0 = jendela WO, 1 = HP): pudar 10 bingkai di tiap perpindahan.
const PINDAH = [[MINTA, 0], [TERIMA, 1], [CABUT, 0], [AKHIR, 1]];
function keHp(f) {
  let h = 1;
  for (const [s, v] of PINDAH) if (f >= fr(s)) h = antara(f, fr(s), fr(s) + 10, 1 - v, v, halus);
  return h;
}
const Jendela = ({ gambar, bilah }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: BILAH, width: JW, height: VIEW, overflow: "hidden", background: "#fff" }}>
      <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: VIEW }} />
    </div>
    <Img src={staticFile(`${ASET}/layar/bilah-${bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: BILAH }} />
  </>
);
function LayarJendela() {
  const f = useCurrentFrame(), { cur, lama, p } = lapis(f, false);
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><Jendela gambar={lama[1]} bilah={lama[2]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Jendela gambar={cur[1]} bilah={cur[2]} /></div>
    </>
  );
}

// WhatsApp di HP Dewi: pesan dari Rina WO (persis isi tombol Kirim lewat WA di Buku Tamu), tautan dan kode ditandai.
const PESAN = layar.pesan;
const TAUTAN = "https://" + PESAN.split("https://")[1].split(/\s/)[0], KODE = PESAN.match(/kode staff: (\w+)/)[1];
const [P1, sisa] = [PESAN.slice(0, PESAN.indexOf(TAUTAN)), PESAN.slice(PESAN.indexOf(TAUTAN) + TAUTAN.length)];
const [P2, P3] = [sisa.slice(0, sisa.indexOf(KODE)), sisa.slice(sisa.indexOf(KODE) + KODE.length)];
function WaDewi() {
  return (
    <WaLayar>
      <WaKepala nama="Rina WO" sub="online" />
      <div style={{ position: "absolute", left: 0, right: 0, top: ATAS, bottom: 96, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "4px 0 10px" }}>
        <Hari>Jumat</Hari>
        <Gelembung jam="19.44" lebar={340}>
          {P1}<span id="pks-tautan" style={{ color: WA.link, wordBreak: "break-all" }}>{TAUTAN}</span>{P2}<span id="pks-kode">{KODE}</span>{P3}
        </Gelembung>
      </div>
      <WaTulis />
    </WaLayar>
  );
}
// Sorotan teks di gelembung WhatsApp: kotaknya diukur dari DOM yang digambar (getBoundingClientRect span terhadap layar HP,
// dalam pt), jadi tepat apa pun pembungkusan barisnya.
function SorotTeks({ id, label, dari, sampai, ketuk, sisi }) {
  const f = useCurrentFrame(), aktif = f >= fr(dari) && f <= fr(sampai) + 20;
  const [box, setBox] = useState(null), tunda = useRef(null);
  if (aktif && !box && tunda.current === null) tunda.current = delayRender("ukur " + id);
  useLayoutEffect(() => {
    if (!aktif || box) return;
    const el = document.getElementById(id), root = document.getElementById("pks-hp");
    if (el && root) {
      const r = el.getBoundingClientRect(), o = root.getBoundingClientRect(), k = HP.w / o.width;
      setBox([(r.left - o.left) * k, (r.top - o.top) * k, r.width * k, r.height * k]);
    }
    continueRender(tunda.current);
  }, [aktif, box, id]);
  if (!box) return null;
  const [x, y] = tengah(box);
  return (
    <>
      <Sorot kotak={box} label={label} dari={fr(dari)} sampai={fr(sampai)} radius={6} pad={5} sisi={sisi} />
      {ketuk ? <Ketuk x={x} y={y} pada={fr(ketuk)} /> : null}
    </>
  );
}
const HOST = "tokomu.myscalev.com";
const LayarHp = ({ gambar }) => gambar === "wa-hp" ? <><WaDewi /><StatusIOS jam="07.48" /></> : (
  <>
    <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
    <Img src={staticFile(`${ASET}/layar/${gambar}.png`)} style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari }} />
    <Safari url={HOST} />
    <StatusIOS jam="07.48" />
  </>
);
function LayarHpBerganti() {
  const f = useCurrentFrame(), { cur, lama, p } = lapis(f, true);
  return (
    <>
      {lama ? <div style={{ position: "absolute", inset: 0 }}><LayarHp gambar={lama[1]} /></div> : null}
      <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><LayarHp gambar={cur[1]} /></div>
    </>
  );
}

// ---- Sorotan: [kotak, label, dari, sampai, gaya]; SOROT_HP dalam pt layar iPhone ----
const SOROT = [
  [kotak("bt-kode", "baris"), "Kode Dewi, dibuat WO", t("minta", "Jadi") - 0.1, t("sekali") - 0.1, { radius: 6, sisi: "bawah" }],
  [kotak("bt-kode", "sekali"), "Hanya tampil sekali", t("sekali") - 0.05, t("sekali", "minta") - 0.1, { radius: 6, sisi: "bawah" }],
  [kotak("bt-kode", "kirimWa"), "WO mengirimnya lewat WA", t("sekali", "minta") - 0.05, TERIMA + 0.1, { radius: 8, pad: 5 }],
  [kotak("bt-staff-ada", "cabut"), "WO mengklik Cabut", t("cabut", "mencabut") - 0.1, DICABUT, { radius: 8, pad: 5 }],
  [kotak("bt-dicabut", "belum"), "Kode Dewi tidak berlaku lagi", DICABUT + 0.3, t("hilang") - 0.1, { radius: 6, pad: 7 }],
  [kotak("bt-dicabut", "tambah"), "WO membuat kode baru", t("hilang", "Minta") - 0.05, t("tutup") - 0.2, { radius: 8, pad: 5 }],
];
const SOROT_HP = [
  [kotak("harih", "harih"), "Penerima tamu: hanya Hari-H", t("buka", "penerima") - 0.1, t("kenapa") - 0.3, { radius: 18, pad: 4 }],
  [gabung(kotak("gerbang", "label"), kotak("gerbang", "pin")), "PIN atau kode staff", t("ketik") - 0.05, PIN_KETIK[0] - 0.1, { radius: 10 }],
  [kotak("gerbang", "masuk"), "Masuk", t("ketik", "Lalu") - 0.05, MASUK_TAP + 0.2, { radius: 20, pad: 5, sisi: "bawah" }],
  [kotak("harih", "judul"), "Scan tamu", t("harih", "Hari-H") - 0.1, t("harih", "Hanya") - 0.15, { radius: 8, pad: 6 }],
  [kotak("harih", "harih"), "Hanya Hari-H yang terbuka", t("harih", "Hanya") - 0.1, t("scan") - 0.2, { radius: 18, pad: 4 }],
  [kotak("harih", "kamera"), "Buka kamera, arahkan ke QR tamu", t("scan", "memindai") - 0.2, HASIL - 0.1, { radius: 20, pad: 5 }],
  [kotak("harih-ok", "hasil"), "Tamu tercatat hadir", t("scan", "tercatat") - 0.15, CABUT - 0.3, { radius: 14, pad: 4 }],
];
const SOROT_WA = [
  ["pks-tautan", "Tautan halaman check-in", t("terima", "tautan") - 0.1, t("terima", "kode") - 0.1],
  ["pks-kode", "Kode staff Dewi", t("terima", "kode") - 0.05, t("hp") - 0.1, null, "bawah"],
  ["pks-tautan", "Ketuk tautannya", t("hp", "lalu") - 0.1, TAUTAN_TAP + 0.2, TAUTAN_TAP],
];
const TAP_HP = [[MASUK_TAP, tengah(kotak("gerbang", "masuk"))]];

// ---- Sisipan di kanvas ----
const muncul = (f, dari, sampai) => antara(f, fr(dari), fr(dari) + 9, 0, 1, lepas) * (1 - antara(f, fr(sampai), fr(sampai) + 7, 0, 1));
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
// Kartu di atas layar; layar di belakangnya disamarkan supaya isi kartu yang dibaca.
const Kartu = ({ dari, sampai, children }) => {
  const f = useCurrentFrame(), { pusat } = useTata();
  if (f < fr(dari) || f > fr(sampai) + 8) return null;
  const o = muncul(f, dari, sampai);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(251,247,242,${0.8 * o})` }} />
      <div style={{ position: "absolute", left: pusat.x - 460, top: pusat.y - 250, width: 920, opacity: o, transform: `translateY(${(1 - o) * 24}px) scale(${0.97 + 0.03 * o})`,
        borderRadius: 30, background: WARNA.kertas, border: `1.5px solid ${WARNA.garis}`, boxShadow: "0 24px 56px rgba(43,26,7,.16), 0 4px 12px rgba(43,26,7,.08)", padding: "36px 44px" }}>{children}</div>
    </>
  );
};
const Butir = ({ dari, teks, Ikon, warna = WARNA.oranyeTua }) => {
  const f = useCurrentFrame(), o = antara(f, fr(dari), fr(dari) + 8, 0, 1, lepas);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, margin: "16px 0", opacity: o, transform: `translateX(${(1 - o) * 16}px)` }}>
      <Ikon size={40} color={warna} strokeWidth={2.2} style={{ flex: "none" }} /><span style={{ font: `800 34px/1.3 ${HURUF}`, color: WARNA.coklat }}>{teks}</span>
    </div>
  );
};
// Video terakhir playlist: tanda selesai tetap tampil sampai akhir.
function Selesai() {
  const f = useCurrentFrame(), { pusat } = useTata(), a = fr(t("tutup") - 0.05);
  if (f < a) return null;
  const o = antara(f, a, a + 10, 0, 1, lepas);
  return (
    <div style={{ position: "absolute", left: pusat.x - 130, top: pusat.y - 130, width: 260, height: 260, borderRadius: "50%", background: WARNA.hijau, display: "grid", placeItems: "center",
      opacity: o, transform: `scale(${0.6 + 0.4 * o})`, boxShadow: "0 26px 60px rgba(31,122,63,.35)", zIndex: 11 }}>
      <svg width="150" height="150" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22" strokeDashoffset={22 * (1 - antara(f, a + 4, a + 16, 0, 1))} /></svg>
    </div>
  );
}
const PIL_Y = L.panggung.y1 - 110;
const KENAPA = [t("kenapa") - 0.1, t("kode") - 0.35], APA = [t("kode") - 0.1, MINTA - 0.15];
const PIL = [
  [BriefcaseBusiness, "Dibuat WO, bukan dari dashboard kalian", t("minta") + 0.1, t("minta", "Jadi") - 0.15],
  [ListVideo, "Video: Check-in tamu di hari-H", t("cara") - 0.05, CABUT - 0.3],
];
const Sisipan = () => (
  <>
    <Kartu dari={KENAPA[0]} sampai={KENAPA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Penerima tamu: kode staff, bukan PIN</div>
      <Butir dari={t("kenapa", "PIN")} Ikon={KeyRound} warna="#b42318" teks="PIN: semua menu, termasuk hapus data" />
      <Butir dari={t("kenapa", "Penerima")} Ikon={ScanLine} warna={WARNA.hijau} teks="Kode staff: hanya check-in tamu" />
    </Kartu>
    <Kartu dari={APA[0]} sampai={APA[1]}>
      <div style={{ font: `800 40px/1.25 ${HURUF}`, color: WARNA.coklat, marginBottom: 10 }}>Kode staff</div>
      <Butir dari={t("kode", "delapan")} Ikon={TicketCheck} teks="8 huruf dan angka" />
      <Butir dari={t("kode", "check-in")} Ikon={ScanLine} teks="Hanya untuk check-in" />
      <Butir dari={t("kode", "undangan")} Ikon={Link2} teks="Hanya untuk undangan kalian" />
    </Kartu>
    {PIL.map(([Ikon, teks, a, b], i) => <Pil key={i} Ikon={Ikon} teks={teks} dari={a} sampai={b} y={PIL_Y} />)}
    <Selesai />
  </>
);

// ---- Garis waktu langkah dan efek suara (Boombox Studio, src/ui/sfx.json), volume sama dengan nk-staff-penerima-tamu ----
export const LANGKAH = ["Minta ke WO", "Buka tautan", "Ketik kode", "Scan QR", "Cabut"];
export const JUDUL = [
  [0, 0, "Penerima tamu dan kode staff"],
  [t("kenapa"), 0, "Kenapa bukan PIN?"],
  [t("kode"), 0, "Apa itu kode staff?"],
  [t("minta"), 1, "Minta kode staff ke WO"],
  [t("sekali"), 1, "Kode tampil sekali"],
  [t("terima"), 1, "Kode dikirim lewat WhatsApp"],
  [t("hp"), 2, "Buka tautan di HP"],
  [t("ketik"), 3, "Masuk dengan kode staff"],
  [t("harih"), 3, "Langsung ke Hari-H"],
  [t("scan"), 4, "Scan QR tamu"],
  [t("cabut"), 5, "Cabut setelah acara"],
  [t("hilang"), 5, "Kode hilang?"],
  [t("tutup"), 6, "Selesai!"],
];
const HP_WA = [TERIMA, TAUTAN_TAP + 0.3];
const VOLUME = { ketuk: 0.4, langkah: 0.35, layar: 0.3, muncul: 0.35, notifikasi: 0.4, selesai: 0.6 };
const BUNYI = [
  ...JUDUL.slice(1).map(([s]) => [s, "langkah"]),
  ...PINDAH.map(([s]) => [s, "layar"]),
  ...[...TAP_HP, [TAUTAN_TAP]].map(([s]) => [s - 0.02, "ketuk"]),
  ...PIL.map(([, , a]) => [a, "muncul"]), [KENAPA[0], "muncul"], [APA[0], "muncul"],
  [HASIL, "notifikasi"],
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

export const PasanganKodeStaff = () => {
  const f = useCurrentFrame(), awal = antara(f, 0, 16, 0, 1, lepas), h = keHp(f), s = f / FPS;
  return (
    <TataLetak.Provider value={L}>
      <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
        <Audio src={staticFile(NARASI)} />
        <Bunyi />
        <div style={{ position: "absolute", inset: 0, opacity: awal, transform: `translateY(${(1 - awal) * 40}px)` }}>
          {h < 1 ? (
            <div style={{ position: "absolute", left: LX, top: LY, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden", borderRadius: 12,
              background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: 1 - h }}>
              <Kamera.Provider value={{ s: S, lihat: [0, 0, JW, JH], ukuran: [JW, JH] }}>
                <LayarJendela />
                {SOROT.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
              </Kamera.Provider>
            </div>
          ) : null}
          {h > 0 ? (
            <div id="pks-hp" style={{ position: "absolute", left: PX, top: LY, width: HP.w, height: HP.h, transform: `scale(${SP})`, transformOrigin: "0 0", borderRadius: SUDUT, overflow: "hidden",
              background: "#fff", boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)", opacity: h }}>
              <Kamera.Provider value={{ s: SP, lihat: [0, 0, HP.w, HP.h], ukuran: [HP.w, HP.h] }}>
                <LayarHpBerganti />
                {SOROT_HP.map(([k, label, a, b, o], i) => <Sorot key={i} kotak={k} label={label} dari={fr(a)} sampai={fr(b)} {...o} />)}
                {TAP_HP.map(([s0, [x, y]], i) => <Ketuk key={i} x={x} y={y} pada={fr(s0)} />)}
                {SOROT_WA.map(([id, label, a, b, k, sisi], i) => <SorotTeks key={i} id={id} label={label} dari={a} sampai={b} ketuk={k} sisi={sisi} />)}
              </Kamera.Provider>
            </div>
          ) : null}
        </div>
        <Sisipan />
        <Judul daftar={JUDUL} langkah={LANGKAH} wa={(s >= HP_WA[0] && s < HP_WA[1]) || undefined} />
        <Teks potongan={POTONGAN} />
      </AbsoluteFill>
    </TataLetak.Provider>
  );
};
