// Pemutar klip panduan tanpa narasi (tanpa Audio dan waktu.json, waktu dalam detik): urutan adegan tangkapan layar asli
// (layar.json dari rekam-layar.mjs) di layar Safari iPhone 402 x 874 pt atau jendela Chrome 1280 x 800, dengan sorotan
// berurutan dan ketukan (HP) atau penunjuk yang mengklik (jendela). Dipakai Video.jsx nk-pelacakan, nk-pengaturan,
// nk-beranda, nk-buku-tamu, nk-impor-csv, dan nk-bingkai-story. Tata letak = nk-dashboard-pengantin (panggung di tengah,
// garis langkah dan judul di atas; klip memotong ke panggung).
// Adegan: { tahap, judul?, layar, lama (detik), bilah? (jendela), sorot?: [[kunci | [x,y,w,h], label, gaya?]], ketuk?: kunci | [x,y,w,h] }.
// Sorotan satu adegan tampil bergantian; ketukan di ujung adegan, layar berikutnya memudar masuk.
// ponytail: Kursor disalin dari nk-staff-penerima-tamu/Video.jsx; pindahkan ke ui/ saat seri NikahKit selesai dibuat ulang.
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { antara, FPS, halus, HP, HURUF, KLIP, lepas, TATA, TataLetak, WARNA, WEB_Y } from "../ui/dasar";
import { Judul } from "../ui/Judul";
import { Kamera } from "../ui/kamera";
import { Ketuk } from "../ui/Ketuk";
import { Safari, StatusIOS } from "../ui/ios";
import { Sorot } from "../ui/Sorot";

const L = { ...TATA.lanskap, langkah: { x0: 510, x1: 1410, y: 18 }, judul: { y: 98, huruf: 38 }, teks: { x0: 140, x1: 1780, y0: 950, y1: 1070, huruf: 38 },
  panggung: { x0: 60, x1: 1860, y0: 152, y1: 932 }, pusat: { x: 960, y: 542 } };
const TINGGI = L.panggung.y1 - L.panggung.y0;
const fr = (s) => Math.round(s * FPS);
const PUDAR = 7, KETUK_SEBELUM = 0.45;

export function videoDiam({ aset, layar, langkah, adegan, url = "tokomu.myscalev.com", jam = "19.42" }) {
  const hp = !layar.jendela;
  const [JW, JH] = hp ? [HP.w, HP.h] : layar.jendela;
  const S = TINGGI / JH, X0 = L.pusat.x - (JW * S) / 2, Y0 = L.panggung.y0;
  const kotak = (nama, k) => {
    if (Array.isArray(k)) return k;
    const b = layar.layar[nama] && layar.layar[nama].kotak[k];
    if (!b) throw new Error(`${aset}: kotak ${nama}.${k} tidak ada di layar.json`);
    return hp ? [b[0], b[1] + WEB_Y, b[2], b[3]] : b;
  };
  const tengah = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

  // Garis waktu: tiap adegan mulai di `dari`; sorotan membagi rata waktunya, ketukan sesaat sebelum adegan berakhir.
  let s = 0;
  const A = adegan.map((a) => {
    const dari = s, sampai = s + a.lama;
    s = sampai;
    const ketuk = a.ketuk ? { pada: sampai - KETUK_SEBELUM, kotak: kotak(a.layar, a.ketuk) } : null;
    const ujung = (ketuk ? ketuk.pada + 0.25 : sampai - 0.15), mulai = dari + 0.35, n = (a.sorot || []).length;
    const sorot = (a.sorot || []).map(([k, label, gaya], i) => ({ kotak: kotak(a.layar, k), label, gaya: gaya || {},
      dari: mulai + ((ujung - mulai) * i) / n, sampai: mulai + ((ujung - mulai) * (i + 1)) / n - (i < n - 1 ? 0.1 : 0) }));
    return { ...a, dari, sampai, ketuk, sorot };
  });
  const DURASI = fr(s);
  const JUDUL = A.filter((a) => a.judul).map((a) => [a.dari, a.tahap, a.judul]);

  const Layar = ({ a }) => hp ? (
    <>
      <div style={{ position: "absolute", inset: 0, background: "#fff" }} />
      <Img src={staticFile(`${aset}/layar/${a.layar}.png`)} style={{ position: "absolute", left: 0, top: WEB_Y, width: HP.w, height: HP.h - WEB_Y - HP.safari }} />
      <Safari url={url} />
      <StatusIOS jam={jam} />
    </>
  ) : (
    <>
      <div style={{ position: "absolute", left: 0, top: layar.bilah, width: JW, height: layar.view, overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(`${aset}/layar/${a.layar}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: layar.view }} />
      </div>
      <Img src={staticFile(`${aset}/layar/bilah-${a.bilah}.png`)} style={{ position: "absolute", left: 0, top: 0, width: JW, height: layar.bilah }} />
    </>
  );
  function LayarBerganti() {
    const f = useCurrentFrame(), i = Math.max(0, A.findLastIndex((a) => fr(a.dari) <= f));
    const p = i > 0 ? antara(f, fr(A[i].dari), fr(A[i].dari) + PUDAR, 0, 1, halus) : 1;
    const lama = i > 0 && p < 1 && A[i - 1].layar !== A[i].layar ? A[i - 1] : null;
    return (
      <>
        {lama ? <div style={{ position: "absolute", inset: 0 }}><Layar a={lama} /></div> : null}
        <div style={{ position: "absolute", inset: 0, opacity: lama ? p : 1 }}><Layar a={A[i]} /></div>
      </>
    );
  }
  // Penunjuk (jendela): diam di titik terakhir, bergerak 0,6 detik menuju titik klik berikutnya.
  const TITIK = [[0, JW * 0.6, JH * 0.62], ...A.filter((a) => a.ketuk).map((a) => [a.ketuk.pada, ...tengah(a.ketuk.kotak)])];
  function Kursor() {
    const f = useCurrentFrame(), u = 1 / S;
    const i = Math.max(0, TITIK.findLastIndex(([t]) => fr(t) <= f)), a = TITIK[i], b = TITIK[i + 1];
    let [x, y] = [a[1], a[2]];
    if (b) { const p = antara(f, Math.max(fr(a[0]), fr(b[0] - 0.6)), fr(b[0]), 0, 1, halus); x += (b[1] - x) * p; y += (b[2] - y) * p; }
    const k = 1.35 * u;
    return (
      <svg viewBox="0 0 16 24" style={{ position: "absolute", left: x - 1.5 * k, top: y - 1.5 * k, width: 16 * k, height: 24 * k, zIndex: 9, overflow: "visible",
        filter: `drop-shadow(0 ${u}px ${2 * u}px rgba(0,0,0,.35))` }}>
        <path d="M1.5 1.5V19.2l4.2-3.9 2.9 6.6 2.9-1.3-2.8-6.3h5.5z" fill="#000" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  const Komponen = () => {
    // Klip langkah berulang: layar langsung tampil, tanpa memudar masuk di awal langkah pertama.
    const f = useCurrentFrame(), awal = KLIP ? 1 : antara(f, 0, 12, 0, 1, lepas);
    return (
      <TataLetak.Provider value={L}>
        <AbsoluteFill style={{ background: WARNA.latar, fontFamily: HURUF }}>
          <div style={{ position: "absolute", left: X0, top: Y0, width: JW, height: JH, transform: `scale(${S})`, transformOrigin: "0 0", overflow: "hidden",
            borderRadius: hp ? 56 : 12, background: "#fff", opacity: awal, boxShadow: "0 0 0 1px rgba(43,26,7,.10), 0 1px 3px rgba(43,26,7,.08), 0 8px 20px rgba(43,26,7,.08), 0 24px 60px rgba(43,26,7,.12)" }}>
            <Kamera.Provider value={{ s: S, lihat: [0, 0, JW, JH], ukuran: [JW, JH] }}>
              <LayarBerganti />
              {A.flatMap((a, i) => a.sorot.map((o, j) => <Sorot key={`${i}-${j}`} kotak={o.kotak} label={o.label} dari={fr(o.dari)} sampai={fr(o.sampai)} radius={10} {...o.gaya} />))}
              {A.filter((a) => a.ketuk).map((a, i) => <Ketuk key={i} x={tengah(a.ketuk.kotak)[0]} y={tengah(a.ketuk.kotak)[1]} pada={fr(a.ketuk.pada)} />)}
              {hp ? null : <Kursor />}
            </Kamera.Provider>
          </div>
          <Judul daftar={JUDUL} langkah={langkah} />
        </AbsoluteFill>
      </TataLetak.Provider>
    );
  };
  return { JUDUL, DURASI, Komponen };
}
