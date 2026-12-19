// Klip langkah panduan (docs.page) dari video Remotion. Tiap langkah video (tahap 1..n di JUDUL, namanya di LANGKAH) jadi
// WebP animasi (FPS_KLIP) yang berulang, tanpa suara, tanpa judul, garis langkah, teks narasi, dan peredupan sorotan (inputProps
// klip, KLIP di src/ui/dasar.js). Bingkai klip sama untuk semua langkah satu video: kotak isi termasuk ekor bayangan yang samar
// (bingkai yang pojoknya bukan warna latar, misalnya saat kamera memperbesar, tidak ikut), diberi tepi lega yang sama, lalu
// dilebarkan ke bentuk tetap: jendela 3:2, ponsel 9:16 (tegak), ponsel yang diperbesar kamera 1:1 (persegi). docs.page
// menampilkan gambar seukuran aslinya (paling lebar selebar kolom): jendela dan persegi lebih lebar dari kolom, jadi tampil
// selebar kolom; tegak diberi width={400} di <Image> (ponsel tidak setinggi layar di desktop, di HP tetap selebar kolom). Semua
// tajam di layar retina, dan ponsel di HP tetap besar. Ujung klip berbaur ke bingkai pertamanya, jadi ulangannya tidak
// berkedip. WebP lossy q85 tanpa -mixed: gradien bayangan utuh (-mixed dan q70 dulu membuat pita bayangan bergeser tiap
// bingkai). Bukan AVIF: halaman berisi AVIF animasi gagal dibuka di iPhone founder (6 Des, Chrome iOS: ERR_FAILED), sedangkan
// di laptop normal; WebP animasi didukung Safari sejak iOS 14.
// Hasil di out/klip/; tanpa --kering diunggah ke R2 brand-assets panduan/klip/<video>-<n>-<hash>.webp, dibaca balik lewat
// assets.nikahin.workers.dev, dicatat di klip/<video>.json (satu berkas per video, aman dijalankan beberapa sekaligus), dan
// alamat klip video itu di ../docs/**/*.mdx diganti ke hash terbaru. --cek: tiap alamat klip di mdx ada di klip/*.json, dan
// tiap komponen MDX ada di daftar komponen docs.page (cek docs.page sendiri tidak menangkapnya; komponen lain, misalnya
// <Note> atau <Tip>, tampil sebagai kotak merah "unknown component" di halaman yang tayang).
//
//   node alat/klip.mjs <video...> [--kering] [--tanpa-render]   (dari panduan/video; video = nama folder di src/;
//                                                                --tanpa-render memakai out/klip/<video>.mp4 yang ada)
//   node panduan/video/alat/klip.mjs --cek          (npm run panduan)
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const PANDUAN = path.join(DIR, "..");
const OUT = path.join(DIR, "out", "klip");
const DAFTAR = path.join(DIR, "klip");
export const R2 = "https://assets.nikahin.workers.dev/brand-assets/", KUNCI = "panduan/klip/";
const LATAR = [0xfb, 0xf7, 0xf2]; // WARNA.latar
// AMBANG: rata-rata selisih dari latar per baris/kolom kanvas yang masih dihitung isi; TEPI: jarak isi ke tepi klip (px kanvas);
// BAUR: lama ujung klip berbaur ke bingkai pertamanya (dtk).
// FPS: fps komposisi Remotion; FPS_KLIP: fps klip (durasi bingkai WebP dalam ms bulat: 15 fps = 67 ms).
const FPS = 30, FPS_KLIP = 15, SAMPEL = 4, AMBANG = 0.1, TEPI = 40, BAUR = 0.5;
// Bentuk klip (px keluaran); tampil = atribut width di <Image> (px CSS), tanpa tampil = selebar kolom docs.page. Tiap bentuk
// sekitar 0,65 MP per bingkai, sama dengan klip jendela WebP sebelum AVIF: browser menyimpan bingkai animasi yang sudah
// didekode, jadi bingkai lebih besar atau fps lebih tinggi menambah memori (WebKit Mac, 4 klip, 16 dtk: lama 1000x660 15 fps
// 1,45 GB; 1200x800 25 fps 2,5 GB).
const BENTUK = { jendela: { w: 990, h: 660 }, persegi: { w: 800, h: 800 }, tegak: { w: 600, h: 1066, tampil: 400 } };

// JUDUL, LANGKAH, dan DURASI yang diekspor src/<video>/Video.jsx (dibundel esbuild tanpa huruf Remotion).
export async function data(video) {
  fs.mkdirSync(OUT, { recursive: true });
  const file = path.join(OUT, `.data-${video}-${process.pid}.mjs`);
  const huruf = { name: "huruf", setup(b) {
    b.onResolve({ filter: /^@remotion\/(fonts|google-fonts)/ }, (a) => ({ path: a.path, namespace: "huruf" }));
    b.onLoad({ filter: /.*/, namespace: "huruf" }, () => ({ contents: "export const loadFont = () => ({ fontFamily: 'x', waitUntilDone: async () => {} });" }));
  } };
  await build({ entryPoints: [path.join(DIR, "src", video, "Video.jsx")], bundle: true, platform: "node", format: "esm", outfile: file,
    jsx: "automatic", loader: { ".js": "jsx" }, packages: "external", plugins: [huruf], logLevel: "error" });
  try { return await import(pathToFileURL(file).href + "?" + Date.now()); } finally { fs.rmSync(file); }
}

// Langkah video dari JUDUL ([detik, tahap, judul]): langkah n mulai di judul pertama bertahap n, berakhir di judul pertama
// bertahap lebih tinggi sesudahnya (atau akhir video). Tahap 0 (pembuka) dan n + 1 (penutup) bukan langkah.
export async function langkah(video) {
  const { JUDUL, LANGKAH, DURASI } = await data(video);
  return LANGKAH.map((nama, i) => {
    const n = i + 1, awal = JUDUL.findIndex(([, t]) => t === n);
    if (awal < 0) return null;
    const dari = JUDUL[awal][0], sampai = JUDUL.slice(awal).find(([, t]) => t > n)?.[0] ?? DURASI / FPS;
    return { n, nama, judul: JUDUL.filter(([, t]) => t === n).map(([, , j]) => j), dari, sampai };
  }).filter(Boolean);
}

// Titik masuk Remotion yang hanya mendaftarkan komposisi lanskap satu video (baris import dan <Composition> disalin dari
// src/Root.jsx). src/index.jsx membundel semua Video.jsx: satu video yang sedang diubah (jangkar ke kalimat yang belum ada di
// waktu.json) menggagalkan render semua video lain. Kembalian: { file, id, hapus }.
export function entri(video) {
  const root = fs.readFileSync(path.join(DIR, "src", "Root.jsx"), "utf8"), id = komposisi(video);
  const imp = new RegExp(`^import \\{[^}]*\\} from "\\./${video}/Video";$`, "m").exec(root)?.[0];
  const komp = new RegExp(`<Composition id="${id}"[\\s\\S]*?/>`).exec(root)?.[0];
  if (!imp || !komp) throw new Error(`${video}: import atau <Composition id="${id}"> tidak ditemukan di src/Root.jsx`);
  const file = path.join(DIR, "src", `.entri-${video}-${process.pid}.jsx`);
  fs.writeFileSync(file, `import { Composition, registerRoot } from "remotion";\nimport { FPS, TATA } from "./ui/dasar";\n${imp}\n\nregisterRoot(() => (\n  ${komp}\n));\n`);
  return { file, id, hapus: () => fs.rmSync(file, { force: true }) };
}

export function komposisi(video) {
  const root = fs.readFileSync(path.join(DIR, "src", "Root.jsx"), "utf8");
  const nama = new RegExp(`import \\{([^}]*)\\} from "\\./${video}/Video"`).exec(root)?.[1].split(",").map((s) => s.trim()).filter((s) => !s.includes(" as ")) || [];
  for (const c of nama) {
    const id = new RegExp(`<Composition id="(\\w+)" component=\\{${c}\\}[^>]*width=\\{TATA\\.lanskap\\.W\\}`).exec(root)?.[1];
    if (id) return id;
  }
  throw new Error(`${video}: komposisi lanskap tidak ditemukan di src/Root.jsx`);
}

// Bingkai klip satu video, dari bingkai yang disampel 2 per detik. Latar = warna pojok kiri atas yang paling sering (hasil
// dekode, bukan WARNA.latar persis: H.264 menggesernya 1-2 nilai; latar di luar isi rata sempurna). Bingkai yang pojoknya
// bukan latar atau tidak seragam tidak ikut: kamera memperbesar, atau pudar seluruh kanvas di ujung video. Selisih diukur dari
// pojok bingkai itu sendiri (di beberapa adegan seluruh latar bergeser 1 nilai), dirata-rata per baris dan per kolom (nilai
// terbesar dari semua bingkai): ekor bayangan cuma beda 1-2 nilai per piksel, ambang per piksel memotongnya.
// kotak = [x, y, w, h] di kanvas 1920x1080, boleh lewat tepi kanvas (diisi lanjutan piksel tepi kanvas).
function bingkai(mp4) {
  const W = 1920 / SAMPEL, H = 1080 / SAMPEL, n = W * H * 3;
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", mp4, "-vf", `fps=2,scale=${W}:${H}:flags=area`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 30 });
  const beda = (i, c) => Math.max(Math.abs(raw[i] - c[0]), Math.abs(raw[i + 1] - c[1]), Math.abs(raw[i + 2] - c[2]));
  const hitung = new Map();
  for (let f = 0; f + n <= raw.length; f += n) hitung.set(raw.readUIntBE(f, 3), (hitung.get(raw.readUIntBE(f, 3)) || 0) + 1);
  const sering = [...hitung].sort((a, b) => b[1] - a[1])[0][0], latar = [sering >> 16, (sering >> 8) & 255, sering & 255];
  if (latar.some((v, i) => Math.abs(v - LATAR[i]) > 10)) throw new Error(`${mp4}: pojok paling sering ${latar} bukan warna latar`);
  const baris = new Float64Array(H), kolom = new Float64Array(W);
  for (let f = 0; f + n <= raw.length; f += n) {
    const c = [raw[f], raw[f + 1], raw[f + 2]];
    if (beda(f, latar) > 2 || [f + (W - 1) * 3, f + (H - 1) * W * 3, f + n - 3].some((i) => beda(i, c) > 1)) continue;
    const b = new Float64Array(H), k = new Float64Array(W);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = beda(f + (y * W + x) * 3, c); b[y] += d / W; k[x] += d / H; }
    for (let y = 0; y < H; y++) baris[y] = Math.max(baris[y], b[y]);
    for (let x = 0; x < W; x++) kolom[x] = Math.max(kolom[x], k[x]);
  }
  const y0 = baris.findIndex((v) => v > AMBANG), y1 = baris.findLastIndex((v) => v > AMBANG) + 1;
  const x0 = kolom.findIndex((v) => v > AMBANG), x1 = kolom.findLastIndex((v) => v > AMBANG) + 1;
  if (x0 < 0 || y0 < 0) throw new Error(mp4 + ": isi tidak ditemukan");
  let w = (x1 - x0) * SAMPEL + 2 * TEPI, h = (y1 - y0) * SAMPEL + 2 * TEPI;
  const bentuk = w / h > 1.2 ? "jendela" : w / h < 0.75 ? "tegak" : "persegi", r = BENTUK[bentuk].w / BENTUK[bentuk].h;
  if (w / h > r) h = w / r; else w = h * r;
  const genap = (v) => Math.round(v / 2) * 2, cx = ((x0 + x1) / 2) * SAMPEL, cy = ((y0 + y1) / 2) * SAMPEL;
  return { bentuk, kotak: [genap(cx - w / 2), genap(cy - h / 2), genap(w), genap(h)] };
}

// Langkah [dari, sampai] jadi WebP animasi. Bagian kotak di luar kanvas diisi lanjutan piksel tepi kanvas (fillborders smear),
// bukan warna tetap: konversi warna tiap jalur ffmpeg beda pembulatan 1 nilai, warna tetap meninggalkan garis samar di tepi
// kanvas. Ujung klip berbaur ke bingkai pertama lalu menahannya sebentar, jadi ulangan kembali ke bingkai yang sama. Bingkai
// sama berturut-turut digabung img2webp (durasinya dijumlah), jadi bagian diam tidak menambah ukuran.
function webp(mp4, { bentuk, kotak: [x, y, w, h] }, { dari, sampai }) {
  const { w: ow, h: oh } = BENTUK[bentuk], M = Math.max(0, -x, -y, x + w - 1920, y + h - 1080), dur = sampai - dari, baur = Math.min(BAUR, dur / 4);
  const isi = M ? `pad=${1920 + 2 * M}:${1080 + 2 * M}:${M}:${M},fillborders=left=${M}:right=${M}:top=${M}:bottom=${M}:mode=smear,` : "";
  const siap = `format=gbrp,${isi}crop=${w}:${h}:${x + M}:${y + M},scale=${ow}:${oh}:flags=lanczos,fps=${FPS_KLIP},settb=AVTB`;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "klip-"));
  try {
    execFileSync("ffmpeg", ["-v", "error", "-ss", dari.toFixed(3), "-t", dur.toFixed(3), "-i", mp4, "-ss", dari.toFixed(3), "-t", "0.2", "-i", mp4, "-filter_complex",
      `[0:v]${siap},setpts=PTS-STARTPTS[a];[1:v]${siap},trim=end_frame=1,loop=loop=${Math.round((baur + 0.2) * FPS_KLIP)}:size=1,setpts=N/${FPS_KLIP}/TB[b];` +
      `[a][b]xfade=transition=fade:duration=${baur.toFixed(3)}:offset=${(dur - baur).toFixed(3)},format=rgb24`, path.join(tmp, "%05d.png")]);
    const frames = fs.readdirSync(tmp).sort().map((f) => path.join(tmp, f)), out = path.join(tmp, "klip.webp");
    execFileSync("img2webp", ["-loop", "0", "-d", String(Math.round(1000 / FPS_KLIP)), "-lossy", "-q", "85", "-m", "4", "-sharp_yuv", ...frames, "-o", out], { stdio: "ignore" });
    return { buf: fs.readFileSync(out), ukuran: [ow, oh] };
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

let cf;
async function unggah(kunci, buf) {
  if (!cf) {
    const md = fs.readFileSync(path.join(os.homedir(), ".config", "nikahin", "KONFIGURASI-CLOUDFLARE.md"), "utf8");
    cf = { acc: /Account ID \| `([0-9a-f]{32})`/.exec(md)?.[1], tok: /API token \| `([^`]+)`/.exec(md)?.[1] };
    if (!cf.acc || !cf.tok) throw new Error("Account ID / API token tidak ditemukan di KONFIGURASI-CLOUDFLARE.md");
  }
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${cf.acc}/r2/buckets/brand-assets/objects/${kunci}`,
    { method: "PUT", headers: { Authorization: "Bearer " + cf.tok, "content-type": "image/webp" }, body: buf });
  if (!r.ok) throw new Error(`R2 ${kunci}: HTTP ${r.status}`);
  const live = await fetch(R2 + kunci), got = Buffer.from(await live.arrayBuffer());
  if (live.status !== 200 || live.headers.get("content-type") !== "image/webp" || !got.equals(buf)) throw new Error(`${R2 + kunci} menjawab ${live.status} (${got.length} byte)`);
}

// Paling banyak 2 render sekaligus di mesin ini (beberapa agen bisa menjalankan alat ini bersamaan): slot = berkas kunci
// berisi pid; kunci milik proses yang sudah mati dibuang. jenis "still" = antrean terpisah untuk gambar cek (alat/render.mjs).
export async function slot(jenis = "render") {
  fs.mkdirSync(OUT, { recursive: true });
  for (;;) {
    for (const i of [1, 2]) {
      const f = path.join(OUT, `.${jenis}-${i}.lock`);
      try { fs.writeFileSync(f, String(process.pid), { flag: "wx" }); return () => fs.rmSync(f, { force: true }); } catch {}
      try { process.kill(+fs.readFileSync(f, "utf8"), 0); } catch { fs.rmSync(f, { force: true }); }
    }
    await new Promise((r) => setTimeout(r, 5000));
  }
}

function mdx(dir = path.join(PANDUAN, "docs")) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? mdx(path.join(dir, e.name)) : e.name.endsWith(".mdx") ? [path.join(dir, e.name)] : []));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), kering = args.includes("--kering"), videos = args.filter((a) => !a.startsWith("--"));
  const tanpaRender = args.includes("--tanpa-render");
  if (args.includes("--cek")) {
    // url klip → lebar tampil yang diharapkan di <Image> (undefined = tanpa width; manifest tanpa bingkai = tanpa width).
    const ada = new Map(fs.readdirSync(DAFTAR).filter((f) => f.endsWith(".json")).flatMap((f) => {
      const m = JSON.parse(fs.readFileSync(path.join(DAFTAR, f), "utf8"));
      return m.langkah.map((l) => [l.url, BENTUK[m.bingkai?.bentuk]?.tampil]);
    }));
    // Komponen bawaan docs.page (use.docs.page, Components); komponen di luar daftar ini gagal dirender.
    const KOMPONEN = new Set(["Accordion", "AccordionGroup", "Card", "CardGroup", "CodeGroup", "Error", "Heading", "Icon", "Image", "Info", "Property",
      "Step", "Steps", "Success", "TabItem", "Tabs", "Tweet", "Video", "Vimeo", "Warning", "X", "YouTube"]);
    const salah = mdx().flatMap((f) => {
      const isi = fs.readFileSync(f, "utf8"), rel = path.relative(PANDUAN, f), baris = (i) => isi.slice(0, i).split("\n").length;
      const tanpaKode = isi.replace(/```[\s\S]*?```|`[^`\n]*`/g, (k) => k.replace(/[^\n]/g, " "));
      return [
        ...[...isi.matchAll(/https:\/\/[^\s"')]*\/panduan\/klip\/[^\s"')]+/g)].filter(([u]) => !ada.has(u)).map((m) => `${rel}:${baris(m.index)}: klip tidak ada di panduan/video/klip/*.json: ${m[0]}`),
        ...[...isi.matchAll(/<Image (?:width=\{(\d+)\} )?src="([^"]+)"/g)].filter((m) => ada.has(m[2]) && +(m[1] ?? 0) !== (ada.get(m[2]) ?? 0))
          .map((m) => `${rel}:${baris(m.index)}: <Image> klip ini harus ${ada.get(m[2]) ? `width={${ada.get(m[2])}}` : "tanpa width"} (bentuknya di klip/*.json): ${m[2]}`),
        ...[...tanpaKode.matchAll(/<\/?([A-Z][A-Za-z]*)/g)].filter((m) => !KOMPONEN.has(m[1])).map((m) => `${rel}:${baris(m.index)}: komponen <${m[1]}> tidak dikenal docs.page`),
      ];
    });
    if (salah.length) { console.error(salah.join("\n")); process.exit(1); }
    console.log(`klip: ${ada.size} terdaftar, semua alamat klip di docs ada dengan width sesuai bentuknya; semua komponen dikenal docs.page`);
    process.exit(0);
  }
  if (!videos.length) { console.error("pakai: node alat/klip.mjs <video...> [--kering] [--tanpa-render] | --cek"); process.exit(2); }
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(DAFTAR, { recursive: true });
  for (const video of videos) {
    const langkahnya = await langkah(video), mp4 = path.join(OUT, `${video}.mp4`);
    if (!tanpaRender || !fs.existsSync(mp4)) {
      const lepas = await slot(), e = entri(video);
      try {
        execFileSync("npx", ["remotion", "render", e.file, e.id, mp4, "--props", JSON.stringify({ klip: true }), "--muted", "--crf=12", "--concurrency=4", "--log=warn"], { cwd: DIR, stdio: "inherit" });
      } finally { e.hapus(); lepas(); }
    }
    const bk = bingkai(mp4), hasil = [];
    console.log(`${video}: bingkai ${bk.bentuk} ${bk.kotak.join(",")} (x,y,w,h kanvas)`);
    for (const s of langkahnya) {
      const { buf, ukuran } = webp(mp4, bk, s), nama = `${video}-${s.n}-${crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10)}.webp`;
      fs.writeFileSync(path.join(OUT, nama), buf);
      if (!kering) await unggah(KUNCI + nama, buf);
      hasil.push({ n: s.n, nama: s.nama, judul: s.judul, detik: +(s.sampai - s.dari).toFixed(1), ukuran, kb: Math.ceil(buf.length / 1024), url: R2 + KUNCI + nama });
      console.log(`${video} ${s.n} ${s.nama}: ${ukuran.join("x")}, ${(s.sampai - s.dari).toFixed(1)} dtk, ${Math.ceil(buf.length / 1024)} KB${kering ? " (out/klip/" + nama + ")" : ""}`);
    }
    if (kering) continue;
    fs.writeFileSync(path.join(DAFTAR, `${video}.json`), JSON.stringify({ bingkai: { bentuk: bk.bentuk, kotak: bk.kotak }, langkah: hasil }, null, 1) + "\n");
    const lebar = BENTUK[bk.bentuk].tampil, ganti = new RegExp(`<Image (?:width=\\{\\d+\\} )?src="${R2.replaceAll(".", "\\.")}${KUNCI}${video}-(\\d+)-[0-9a-f]{10}\\.(?:webp|avif)"`, "g");
    for (const f of mdx()) {
      const lama = fs.readFileSync(f, "utf8");
      const baru = lama.replace(ganti, (all, n) => { const h = hasil.find((h) => h.n === +n); return h ? `<Image ${lebar ? `width={${lebar}} ` : ""}src="${h.url}"` : all; });
      if (baru !== lama) fs.writeFileSync(f, baru);
    }
  }
}
