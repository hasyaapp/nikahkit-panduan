// node alat/render.mjs <video...> [--bab] [--still <detik,...>]  →  out/<video>.mp4: video YouTube 4K (komposisi lanskap video
// itu di src/Root.jsx, --scale=2, crf 16), lalu durasi, kenyaringan (LUFS terintegrasi), dan bab untuk deskripsi YouTube.
// Hanya video itu yang dibundel (entri() di alat/klip.mjs), jadi video lain yang sedang diubah tidak menggagalkannya. Render
// memakai slot yang sama dengan alat/klip.mjs: paling banyak 2 render sekaligus di mesin ini, juga bila beberapa agen
// menjalankannya bersamaan.
// --bab: hanya cetak bab, tanpa render. --still 12,85.5: hanya gambar 1920x1080 di detik itu → out/cek/<video>-<detik>.png
// (antrean terpisah, juga paling banyak 2 sekaligus).
// Bab: 0:00 Pembuka, tiap langkah (LANGKAH di Video.jsx) di judul pertama tahapnya, lalu Penutup di judul bertahap sesudah
// langkah terakhir. Bab di bawah 10 detik digabung ke bab sebelumnya (syarat YouTube); kurang dari 3 bab = tanpa bab.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { data, entri, slot } from "./klip.mjs";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const FPS = 30;
const args = process.argv.slice(2), is = args.indexOf("--still"), babSaja = args.includes("--bab");
const still = is < 0 ? null : args[is + 1].split(",").map(Number);
const videos = args.filter((a, j) => !a.startsWith("--") && (is < 0 || j !== is + 1));
if (!videos.length || still?.some(isNaN)) { console.error("pakai: node alat/render.mjs <video...> [--bab] [--still <detik,...>]"); process.exit(2); }

const jam = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
async function bab(video) {
  const { JUDUL, LANGKAH } = await data(video);
  const titik = [[0, "Pembuka"]];
  LANGKAH.forEach((nama, i) => { const j = JUDUL.find(([, t]) => t === i + 1); if (j) titik.push([j[0], nama]); });
  const tutup = JUDUL.find(([, t]) => t > LANGKAH.length);
  if (tutup) titik.push([tutup[0], "Penutup"]);
  const hasil = [];
  for (const [s, nama] of titik) {
    if (hasil.length && s - hasil.at(-1)[0] < 10) continue;
    hasil.push([s, nama]);
  }
  return hasil.length < 3 ? [] : hasil.map(([s, nama]) => `${jam(s)} ${nama}`);
}

for (const video of videos) {
  if (still) {
    const lepas = await slot("still"), e = entri(video);
    try {
      fs.mkdirSync(path.join(DIR, "out", "cek"), { recursive: true });
      for (const s of still) {
        const png = path.join(DIR, "out", "cek", `${video}-${s}.png`);
        execFileSync("npx", ["remotion", "still", e.file, e.id, png, `--frame=${Math.round(s * FPS)}`, "--log=warn"], { cwd: DIR, stdio: "inherit" });
        console.log(path.relative(DIR, png));
      }
    } finally { e.hapus(); lepas(); }
    continue;
  }
  const mp4 = path.join(DIR, "out", `${video}.mp4`);
  if (!babSaja) {
    const lepas = await slot(), e = entri(video);
    try {
      execFileSync("npx", ["remotion", "render", e.file, e.id, mp4, "--scale=2", "--crf=16", "--log=warn"], { cwd: DIR, stdio: "inherit" });
    } finally { e.hapus(); lepas(); }
    const durasi = +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4]).toString();
    // Baris terakhir "I: ... LUFS" = ringkasan (baris sebelumnya nilai berjalan per bingkai).
    const lufs = [...spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", mp4, "-af", "ebur128", "-f", "null", "-"], { maxBuffer: 1 << 26 }).stderr.toString().matchAll(/I:\s+(-?[\d.]+) LUFS/g)].at(-1)?.[1];
    console.log(`${video}: ${path.relative(DIR, mp4)}, ${durasi.toFixed(1)} dtk, ${lufs ?? "?"} LUFS`);
  }
  console.log(`${video} bab:\n${(await bab(video)).join("\n") || "(tanpa bab)"}`);
}
