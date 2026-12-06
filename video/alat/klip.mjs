// Klip langkah panduan (docs.page) dari video Remotion. Tiap langkah video (tahap 1..n di JUDUL, namanya di LANGKAH) jadi
// WebP animasi yang berulang, tanpa suara, tanpa judul, garis langkah, dan teks narasi (inputProps klip, KLIP di
// src/ui/dasar.js), dipotong ke panggung: kotak semua isi selain latar, sama untuk semua langkah satu video. Bingkai yang
// diredupkan sorotan (pojoknya bukan warna latar) tidak ikut menentukan kotak itu.
// Hasil di out/klip/; tanpa --kering diunggah ke R2 brand-assets panduan/klip/<video>-<n>-<hash>.webp, dibaca balik lewat
// assets.nikahin.workers.dev, dicatat di klip/<video>.json (satu berkas per video, aman dijalankan beberapa sekaligus), dan
// alamat klip video itu di ../docs/**/*.mdx diganti ke hash terbaru. --cek: tiap alamat klip di mdx ada di klip/*.json, dan
// tiap komponen MDX ada di daftar komponen docs.page (cek docs.page sendiri tidak menangkapnya; komponen lain, misalnya
// <Note> atau <Tip>, tampil sebagai kotak merah "unknown component" di halaman yang tayang).
//
//   node alat/klip.mjs <video...> [--kering]      (dari panduan/video; video = nama folder di src/)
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
const FPS = 30, FPS_KLIP = 15, MAKS_W = 1000, MAKS_H = 760, TEPI = 24, SAMPEL = 4;

// Langkah video dari JUDUL ([detik, tahap, judul]): langkah n mulai di judul pertama bertahap n, berakhir di judul pertama
// bertahap lebih tinggi sesudahnya (atau akhir video). Tahap 0 (pembuka) dan n + 1 (penutup) bukan langkah.
async function langkah(video) {
  const file = path.join(OUT, `.data-${video}.mjs`);
  const huruf = { name: "huruf", setup(b) {
    b.onResolve({ filter: /^@remotion\/(fonts|google-fonts)/ }, (a) => ({ path: a.path, namespace: "huruf" }));
    b.onLoad({ filter: /.*/, namespace: "huruf" }, () => ({ contents: "export const loadFont = () => ({ fontFamily: 'x', waitUntilDone: async () => {} });" }));
  } };
  await build({ entryPoints: [path.join(DIR, "src", video, "Video.jsx")], bundle: true, platform: "node", format: "esm", outfile: file,
    jsx: "automatic", loader: { ".js": "jsx" }, packages: "external", plugins: [huruf], logLevel: "error" });
  const { JUDUL, LANGKAH, DURASI } = await import(pathToFileURL(file).href + "?" + Date.now());
  fs.rmSync(file);
  return LANGKAH.map((nama, i) => {
    const n = i + 1, awal = JUDUL.findIndex(([, t]) => t === n);
    if (awal < 0) return null;
    const dari = JUDUL[awal][0], sampai = JUDUL.slice(awal).find(([, t]) => t > n)?.[0] ?? DURASI / FPS;
    return { n, nama, judul: JUDUL.filter(([, t]) => t === n).map(([, , j]) => j), dari, sampai };
  }).filter(Boolean);
}

function komposisi(video) {
  const root = fs.readFileSync(path.join(DIR, "src", "Root.jsx"), "utf8");
  const nama = new RegExp(`import \\{([^}]*)\\} from "\\./${video}/Video"`).exec(root)?.[1].split(",").map((s) => s.trim()).filter((s) => !s.includes(" as ")) || [];
  for (const c of nama) {
    const id = new RegExp(`<Composition id="(\\w+)" component=\\{${c}\\}[^>]*width=\\{TATA\\.lanskap\\.W\\}`).exec(root)?.[1];
    if (id) return id;
  }
  throw new Error(`${video}: komposisi lanskap tidak ditemukan di src/Root.jsx`);
}

// Kotak panggung [x, y, w, h] di kanvas 1920x1080: gabungan semua piksel bukan latar, disampel 2 bingkai per detik.
function panggung(mp4) {
  const W = 1920 / SAMPEL, H = 1080 / SAMPEL, n = W * H * 3;
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", mp4, "-vf", `fps=2,scale=${W}:${H}:flags=area`, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 30 });
  const latar = (i) => Math.abs(raw[i] - LATAR[0]) <= 10 && Math.abs(raw[i + 1] - LATAR[1]) <= 10 && Math.abs(raw[i + 2] - LATAR[2]) <= 10;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let f = 0; f + n <= raw.length; f += n) {
    if (!latar(f) || !latar(f + (W - 1) * 3) || !latar(f + (H - 1) * W * 3) || !latar(f + n - 3)) continue;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (latar(f + (y * W + x) * 3)) continue;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) throw new Error(mp4 + ": panggung tidak ditemukan");
  const a = Math.max(0, x0 * SAMPEL - TEPI), b = Math.max(0, y0 * SAMPEL - TEPI);
  const c = Math.min(1920, (x1 + 1) * SAMPEL + TEPI), d = Math.min(1080, (y1 + 1) * SAMPEL + TEPI);
  const genap = (v) => v - (v % 2);
  return [genap(a), genap(b), genap(c - a), genap(d - b)];
}

function webp(mp4, [x, y, w, h], { dari, sampai }) {
  const k = Math.min(1, MAKS_W / w, MAKS_H / h), ow = Math.round((w * k) / 2) * 2, oh = Math.round((h * k) / 2) * 2, dur = sampai - dari;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "klip-"));
  try {
    const warna = "0xfbf7f2";
    execFileSync("ffmpeg", ["-v", "error", "-ss", dari.toFixed(3), "-t", dur.toFixed(3), "-i", mp4, "-vf",
      `crop=${w}:${h}:${x}:${y},scale=${ow}:${oh}:flags=lanczos,fps=${FPS_KLIP},fade=t=in:st=0:d=0.3:color=${warna},fade=t=out:st=${(dur - 0.4).toFixed(3)}:d=0.4:color=${warna}`,
      path.join(tmp, "%04d.png")]);
    const frames = fs.readdirSync(tmp).sort().map((f) => path.join(tmp, f)), out = path.join(tmp, "klip.webp");
    execFileSync("img2webp", ["-loop", "0", "-mixed", "-d", String(Math.round(1000 / FPS_KLIP)), "-lossy", "-q", "70", "-m", "4", ...frames, "-o", out], { stdio: "ignore" });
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
// berisi pid; kunci milik proses yang sudah mati dibuang.
async function slot() {
  for (;;) {
    for (const i of [1, 2]) {
      const f = path.join(OUT, `.render-${i}.lock`);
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
  if (args.includes("--cek")) {
    const ada = new Set(fs.readdirSync(DAFTAR).filter((f) => f.endsWith(".json")).flatMap((f) => JSON.parse(fs.readFileSync(path.join(DAFTAR, f), "utf8")).langkah.map((l) => l.url)));
    // Komponen bawaan docs.page (use.docs.page, Components); komponen di luar daftar ini gagal dirender.
    const KOMPONEN = new Set(["Accordion", "AccordionGroup", "Card", "CardGroup", "CodeGroup", "Error", "Heading", "Icon", "Image", "Info", "Property",
      "Step", "Steps", "Success", "TabItem", "Tabs", "Tweet", "Video", "Vimeo", "Warning", "X", "YouTube"]);
    const salah = mdx().flatMap((f) => {
      const isi = fs.readFileSync(f, "utf8"), rel = path.relative(PANDUAN, f), baris = (i) => isi.slice(0, i).split("\n").length;
      const tanpaKode = isi.replace(/```[\s\S]*?```|`[^`\n]*`/g, (k) => k.replace(/[^\n]/g, " "));
      return [
        ...[...isi.matchAll(/https:\/\/[^\s"')]*\/panduan\/klip\/[^\s"')]+/g)].filter(([u]) => !ada.has(u)).map((m) => `${rel}:${baris(m.index)}: klip tidak ada di panduan/video/klip/*.json: ${m[0]}`),
        ...[...tanpaKode.matchAll(/<\/?([A-Z][A-Za-z]*)/g)].filter((m) => !KOMPONEN.has(m[1])).map((m) => `${rel}:${baris(m.index)}: komponen <${m[1]}> tidak dikenal docs.page`),
      ];
    });
    if (salah.length) { console.error(salah.join("\n")); process.exit(1); }
    console.log(`klip: ${ada.size} terdaftar, semua alamat klip di docs ada; semua komponen dikenal docs.page`);
    process.exit(0);
  }
  if (!videos.length) { console.error("pakai: node alat/klip.mjs <video...> [--kering] | --cek"); process.exit(2); }
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(DAFTAR, { recursive: true });
  for (const video of videos) {
    const id = komposisi(video), langkahnya = await langkah(video), mp4 = path.join(OUT, `${video}.mp4`);
    const lepas = await slot();
    try {
      execFileSync("npx", ["remotion", "render", "src/index.jsx", id, mp4, "--props", JSON.stringify({ klip: true }), "--muted", "--crf=12", "--concurrency=4", "--log=warn"], { cwd: DIR, stdio: "inherit" });
    } finally { lepas(); }
    const kotak = panggung(mp4), hasil = [];
    for (const s of langkahnya) {
      const { buf, ukuran } = webp(mp4, kotak, s), nama = `${video}-${s.n}-${crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10)}.webp`;
      fs.writeFileSync(path.join(OUT, nama), buf);
      if (!kering) await unggah(KUNCI + nama, buf);
      hasil.push({ n: s.n, nama: s.nama, judul: s.judul, detik: +(s.sampai - s.dari).toFixed(1), ukuran, kb: Math.ceil(buf.length / 1024), url: R2 + KUNCI + nama });
      console.log(`${video} ${s.n} ${s.nama}: ${ukuran.join("x")}, ${(s.sampai - s.dari).toFixed(1)} dtk, ${Math.ceil(buf.length / 1024)} KB${kering ? " (out/klip/" + nama + ")" : ""}`);
    }
    if (kering) continue;
    fs.writeFileSync(path.join(DAFTAR, `${video}.json`), JSON.stringify({ panggung: kotak, langkah: hasil }, null, 1) + "\n");
    const ganti = new RegExp(`${KUNCI}${video}-(\\d+)-[0-9a-f]{10}\\.webp`, "g");
    for (const f of mdx()) {
      const lama = fs.readFileSync(f, "utf8"), baru = lama.replace(ganti, (all, n) => hasil.find((h) => h.n === +n)?.url.slice(R2.length) ?? all);
      if (baru !== lama) fs.writeFileSync(f, baru);
    }
  }
}
