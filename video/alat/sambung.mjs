// node alat/sambung.mjs <video...> [--fragmen]  →  narasi untuk naskah.js yang baru, disambung dari narasi lama tanpa membuat
// ulang seluruh narasi (kuota harian AI Studio). Kalimat naskah baru yang sama persis dengan kalimat naskah lama (git HEAD),
// atau deret kata di dalamnya (mis. tanpa "Selesai." di depannya), dipotong dari public/<video>/narasi.mp3 lama dengan waktu
// kata waktu.json lama (git HEAD; durasinya harus sama dengan narasi.mp3). Kalimat yang benar-benar baru diambil dari bank
// fragmen out/kira/fragmen/<sha1 kalimat>.wav.
// --fragmen: dulu isi bank untuk kalimat baru semua video yang disebut: kalimat yang sama persis sudah dibacakan Kira di video
// lain (src/*/waktu.json) dipotong dari narasi video itu; sisanya dibuat dalam SATU narasi Kira (alat/kira.mjs), disejajarkan
// dengan alat/waktu.mjs, lalu dipotong per kalimat. Tiap potongan didengar ulang whisper dan dibandingkan per huruf dengan
// kalimatnya sebelum masuk bank (waktu.json yang sedang ditambal sementara tidak lolos). Tanpa --fragmen, kalimat yang belum
// ada di bank = galat.
// Hasil per video: public/<video>/narasi-asli.wav (sambungan; yang lama disimpan sebagai narasi-asli-lama.wav), narasi.mp3
// (-16 LUFS), src/<video>/waktu.json (alat/waktu.mjs), lalu cek huruf seperti alat/kira.mjs. Jeda antarkalimat = jeda aslinya
// bila dua potongan berurutan di narasi lama, selain itu median jeda narasi lama.
import { execFileSync, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { banding, buat, nilai } from "./kira.mjs";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const BANK = path.join(DIR, "out", "kira", "fragmen"), KERJA = path.join(DIR, "out", "kira", `sambung-${process.pid}`);
const args = process.argv.slice(2), videos = args.filter((a) => !a.startsWith("--"));
if (!videos.length) { console.error("pakai: node alat/sambung.mjs <video...> [--fragmen]"); process.exit(2); }
fs.mkdirSync(BANK, { recursive: true });
fs.mkdirSync(KERJA, { recursive: true });

const ff = (a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a]);
const durasi = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString();
const bank = (teks) => path.join(BANK, crypto.createHash("sha1").update(teks).digest("hex").slice(0, 16) + ".wav");
const kata = (teks) => teks.split(/\s+/).filter((w) => w.toLowerCase().normalize("NFD").replace(/[^a-z0-9&]/g, ""));
const git = (f) => spawnSync("git", ["show", `HEAD:panduan/video/${f}`], { cwd: DIR, encoding: "utf8", maxBuffer: 1 << 26 }).stdout;
const impor = async (src, nama) => { const f = path.join(KERJA, nama); fs.writeFileSync(f, src); return import(pathToFileURL(f).href); };
// Potongan [mulai, selesai] audio `sumber` ke WAV 48 kHz mono, ujungnya dihaluskan 5 ms (tanpa bunyi klik).
let nomor = 0;
function potong(sumber, a, b) {
  const f = path.join(KERJA, `p${nomor++}.wav`);
  ff(["-ss", a.toFixed(3), "-to", b.toFixed(3), "-i", sumber, "-af", "afade=t=in:d=0.005,areverse,afade=t=in:d=0.005,areverse", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", f]);
  return f;
}
// Kalimat yang terdengar whisper di WAV `f` cocok dengan `teks` (hampir semua huruf, tanpa kata yang hilang atau lebih)?
// Ambang 90%: whisper menulis "Scalev" sebagai "Skalev"/"Scale up", jadi kalimat pendek yang dua kali menyebut Scalev
// turun di bawah 95% walau utuh; kata yang hilang atau tambahan tetap ditolak lewat batas 4 huruf berurutan.
const MODEL = process.env.WHISPER_MODEL || path.join(os.homedir(), "Library/Caches/whisper.cpp/ggml-large-v3-turbo-q5_0.bin");
function terdengar(f, teks) {
  const w16 = path.join(KERJA, `d${nomor++}.wav`);
  ff(["-i", f, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", w16]);
  const t = execFileSync("whisper-cli", ["-m", MODEL, "-f", w16, "-l", "id", "-np", "-nt"], { stdio: ["ignore", "pipe", "ignore"] }).toString();
  const b = banding(teks, t);
  return b.sama >= 0.9 && b.hilang <= 4 && b.tambah <= 4;
}
function sunyi(dtk) {
  const f = path.join(KERJA, `s${nomor++}.wav`);
  ff(["-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", Math.max(0.05, dtk).toFixed(3), "-c:a", "pcm_s16le", f]);
  return f;
}

// Rencana satu video: tiap kalimat baru = { lama: i, a, b } (kata a..b-1 kalimat lama ke-i) atau { baru: teks }.
async function rencana(video) {
  const baru = (await import(pathToFileURL(path.join(DIR, "src", video, "naskah.js")).href)).NASKAH;
  const lama = (await impor(git(`src/${video}/naskah.js`), `${video}-naskah-lama.mjs`)).NASKAH;
  const w = JSON.parse(git(`src/${video}/waktu.json`) || "null");
  const sumber = path.join(DIR, "public", video, "narasi.mp3");
  if (!w || !fs.existsSync(sumber)) throw new Error(`${video}: naskah/waktu.json lama di HEAD atau narasi.mp3 tidak ada`);
  if (Math.abs(durasi(sumber) - w.durasi) > 0.25) throw new Error(`${video}: narasi.mp3 (${durasi(sumber).toFixed(2)} dtk) bukan narasi waktu.json lama (${w.durasi} dtk)`);
  const kal = w.kalimat;
  const langkah = baru.map(({ text }) => {
    const t = kata(text);
    for (const [i, k] of kal.entries()) {
      const ks = k.kata.map(([x]) => x);
      for (let a = 0; a + t.length <= ks.length; a++) if (t.every((x, j) => ks[a + j] === x)) return { lama: i, a, b: a + t.length };
    }
    return { baru: text };
  });
  return { baru, lama, kal, sumber, langkah };
}

const r = {};
for (const video of videos) r[video] = await rencana(video);

if (args.includes("--fragmen")) {
  let perlu = [...new Set(Object.values(r).flatMap((x) => x.langkah.filter((l) => l.baru && !fs.existsSync(bank(l.baru))).map((l) => l.baru)))];
  for (const v of fs.readdirSync(path.join(DIR, "src"))) {
    const wf = path.join(DIR, "src", v, "waktu.json"), mp3 = path.join(DIR, "public", v, "narasi.mp3");
    if (!perlu.length || !fs.existsSync(wf) || !fs.existsSync(mp3)) continue;
    const w = JSON.parse(fs.readFileSync(wf, "utf8"));
    if (Math.abs(durasi(mp3) - w.durasi) > 0.25) continue;
    for (const k of w.kalimat.filter((k) => perlu.includes(k.text))) {
      const f = potong(mp3, Math.max(0, k.mulai - 0.02), Math.min(w.durasi, k.selesai + 0.08));
      if (!terdengar(f, k.text)) continue;
      fs.copyFileSync(f, bank(k.text));
      perlu = perlu.filter((s) => s !== k.text);
      console.log(`bank: "${k.text}" dari narasi ${v}`);
    }
  }
  if (perlu.length) {
    console.log(`fragmen baru: ${perlu.length} kalimat, ${perlu.join("").length} huruf`);
    const id = `.fragmen-${process.pid}`, src = path.join(DIR, "src", id), wav = path.join(KERJA, "gabungan.wav"), norm = path.join(KERJA, "gabungan-16.wav");
    // Gagal membuat (mis. kuota habis): video yang semua kalimatnya sudah ada di bank tetap disambung di bawah.
    const galat = await buat(perlu.join("\n"), wav, `Kira fragmen ${process.pid}`).catch((e) => e.message);
    if (galat) console.error("fragmen tidak dibuat: " + galat);
    else try {
      ff(["-i", wav, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", norm]);
      fs.mkdirSync(src, { recursive: true });
      fs.writeFileSync(path.join(src, "naskah.js"), `export const NASKAH = ${JSON.stringify(perlu.map((text, i) => ({ id: "f" + i, text })))};\n`);
      execFileSync(process.execPath, [path.join(DIR, "alat", "waktu.mjs"), id, norm], { cwd: DIR, stdio: ["ignore", "ignore", "inherit"] });
      const fw = JSON.parse(fs.readFileSync(path.join(src, "waktu.json"), "utf8")).kalimat;
      const dengar = JSON.parse(fs.readFileSync(path.join(DIR, "out", "waktu", `${id}-gabungan-16.json`), "utf8")).transcription.map((s) => s.text).join(" ");
      const b = banding(perlu.join(" "), dengar);
      console.log(`fragmen: ${(b.sama * 100).toFixed(1)}% huruf cocok, terpanjang hilang ${b.hilang}, tambahan ${b.tambah}`);
      if (b.sama < 0.9 || b.hilang > 40 || b.tambah > 40) throw new Error("fragmen ditolak: Kira melewatkan atau menambah kalimat");
      const total = durasi(norm);
      fw.forEach((k, i) => {
        const f = potong(norm, Math.max(0, k.mulai - 0.02), Math.min(total, k.selesai + 0.08));
        if (!terdengar(f, perlu[i])) { console.error(`fragmen tidak terdengar utuh: "${perlu[i]}"`); return; }
        fs.copyFileSync(f, bank(perlu[i]));
      });
    } finally { fs.rmSync(src, { recursive: true, force: true }); }
  }
}

for (const video of videos) {
  const { baru, kal, sumber, langkah } = r[video], pub = path.join(DIR, "public", video);
  const kosong = langkah.filter((l) => l.baru && !fs.existsSync(bank(l.baru)));
  if (kosong.length) { console.error(`${video}: kalimat baru belum ada di bank (jalankan dengan --fragmen): ${kosong.map((l) => l.baru).join(" | ")}`); process.exitCode = 1; continue; }
  // Potongan narasi lama diberi tepi 0,02 dtk sebelum kata pertama dan 0,08 dtk sesudah kata terakhir; jeda dikurangi tepi itu.
  const awal = (l) => kal[l.lama].kata[l.a][1], akhir = (l) => kal[l.lama].kata[l.b - 1][2];
  const jeda = kal.slice(1).map((k, i) => k.mulai - kal[i].selesai).sort((x, y) => x - y), median = jeda[Math.floor(jeda.length / 2)] ?? 0.5;
  const potongan = [sunyi(kal[0].mulai - 0.02)];
  langkah.forEach((l, j) => {
    const p = langkah[j - 1];
    if (p) {
      // Berurutan di narasi lama (kata berikutnya di kalimat yang sama, atau awal kalimat berikutnya): jeda aslinya.
      const urut = p.lama !== undefined && l.lama !== undefined && ((l.lama === p.lama && l.a === p.b)
        || (l.lama === p.lama + 1 && p.b === kal[p.lama].kata.length && l.a === 0));
      potongan.push(sunyi((urut ? awal(l) - akhir(p) : median) - 0.1));
    }
    potongan.push(l.baru ? bank(l.baru) : potong(sumber, Math.max(0, awal(l) - 0.02), akhir(l) + 0.08));
  });
  potongan.push(sunyi(0.5));
  const daftar = path.join(KERJA, `${video}.txt`), asli = path.join(pub, "narasi-asli.wav");
  fs.writeFileSync(daftar, potongan.map((f) => `file '${f}'`).join("\n"));
  if (fs.existsSync(asli) && !fs.existsSync(path.join(pub, "narasi-asli-lama.wav"))) fs.copyFileSync(asli, path.join(pub, "narasi-asli-lama.wav"));
  ff(["-f", "concat", "-safe", "0", "-i", daftar, "-c:a", "pcm_s16le", asli]);
  ff(["-i", asli, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "192k", path.join(pub, "narasi.mp3")]);
  const w = spawnSync(process.execPath, [path.join(DIR, "alat", "waktu.mjs"), video], { cwd: DIR, encoding: "utf8" });
  if (w.status) { console.error(`${video}: waktu.mjs gagal: ${(w.stderr || "").trim().split("\n").at(-1)}`); process.exitCode = 1; continue; }
  const h = nilai(video, baru), dipakai = langkah.filter((l) => l.baru).length;
  console.log(`${video}: ${langkah.length - dipakai} kalimat dari narasi lama, ${dipakai} dari bank fragmen, ${durasi(asli).toFixed(1)} dtk; ${h.teks}${h.ok ? "" : " → TIDAK LOLOS"}`);
  if (!h.ok) process.exitCode = 1;
}
fs.rmSync(KERJA, { recursive: true, force: true });
