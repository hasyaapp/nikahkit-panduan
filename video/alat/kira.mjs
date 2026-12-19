// node alat/kira.mjs <video...> [--ulang N]  →  narasi suara Kira untuk src/<video>/naskah.js lewat Google AI Studio
// (Generate speech, akun hasyaapp@gmail.com di Ego = aistudio.google.com/u/3, Speaker 1 = Kira; keputusan founder 29 Nov: tanpa
// billing API, dibuat lewat layar AI Studio di Ego). Hasil: public/<video>/narasi-asli.wav (yang lama disimpan sebagai
// narasi-asli-lama.wav), narasi.mp3 (-16 LUFS), lalu src/<video>/waktu.json (alat/waktu.mjs). Narasi dibuat ulang (paling
// banyak N kali, bawaan 2) bila Kira melewatkan kalimat atau menambah kalimat karangan. Naskah dan transkrip whisper dibandingkan
// per huruf (huruf kecil, tanpa spasi dan tanda baca), bukan per kata: whisper menulis NikahKit sebagai "nikah kit" dan salah
// dengar nama atau angka, jadi perbandingan per kata menolak narasi yang benar. Ditolak bila lebih dari 40 huruf naskah
// berurutan tidak terdengar (kalimat terlewat), lebih dari 40 huruf terdengar berurutan tidak ada di naskah (kalimat
// karangan), atau kurang dari 90% huruf naskah cocok.
// --cek: tanpa membuat narasi; whisper mendengar narasi.mp3 yang ada (waktu.json tidak ditulis) lalu hasil bandingnya dicetak.
// Kuota AI Studio habis ("Quota limit reached"): berhenti tanpa mencoba lagi.
// Paling banyak 2 pembuatan sekaligus (kunci out/kira/.kunci-1 dan -2 berisi pid): Ego dan batas AI Studio dipakai bersama agen
// lain; satu pembuatan menunggu Google 2 sampai 3 menit untuk narasi 2 menit.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const KIRA = path.join(DIR, "out", "kira");

// Angka diabaikan: naskah menulis "dua ratus dua puluh sembilan ribu", whisper menulis "229.000"; kata dan tanda bilangan dibuang
// dari keduanya (deret huruf bilangan yang panjang terbaca sebagai kalimat hilang).
const BILANGAN = new Set(("nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas seratus seribu sejuta belas puluh ratus ribu " +
  "juta miliar koma persen rupiah rp").split(" "));
export const huruf = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " dan ").split(/[^a-z0-9]+/)
  .filter((w) => w && !/\d/.test(w) && !BILANGAN.has(w)).join("");
// Urutan huruf bersama terpanjang (LCS) naskah dan transkrip; hilang/tambah = deret terpanjang huruf naskah/transkrip di luarnya.
export function banding(naskah, dengar) {
  const a = huruf(naskah), b = huruf(dengar), n = a.length, m = b.length, w = m + 1, D = new Uint16Array((n + 1) * w);
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const k = i * w + j;
    D[k] = a[i - 1] === b[j - 1] ? D[k - w - 1] + 1 : Math.max(D[k - w], D[k - 1]);
  }
  const ca = new Uint8Array(n), cb = new Uint8Array(m);
  for (let i = n, j = m; i > 0 && j > 0;) {
    const k = i * w + j;
    if (a[i - 1] === b[j - 1] && D[k] === D[k - w - 1] + 1) { ca[--i] = 1; cb[--j] = 1; } else if (D[k - w] >= D[k - 1]) i--; else j--;
  }
  const deret = (c) => { let maks = 0, kini = 0; for (const x of c) { kini = x ? 0 : kini + 1; maks = Math.max(maks, kini); } return maks; };
  return { sama: n ? D[(n + 1) * w - 1] / n : 0, hilang: deret(ca), tambah: deret(cb) };
}
export function nilai(video, NASKAH) {
  const t = JSON.parse(fs.readFileSync(path.join(DIR, "out", "waktu", `${video}-narasi.json`), "utf8")).transcription.map((s) => s.text).join(" ");
  const b = banding(NASKAH.map((k) => k.text).join(" "), t);
  return { ...b, ok: b.sama >= 0.9 && b.hilang <= 40 && b.tambah <= 40,
    teks: `${(b.sama * 100).toFixed(1)}% huruf naskah cocok, terpanjang hilang ${b.hilang} huruf, tambahan ${b.tambah} huruf` };
}

async function kunci() {
  fs.mkdirSync(KIRA, { recursive: true });
  for (;;) {
    for (const i of [1, 2]) {
      const f = path.join(KIRA, `.kunci-${i}`);
      try { fs.writeFileSync(f, String(process.pid), { flag: "wx" }); return () => fs.rmSync(f, { force: true }); } catch {}
      try { process.kill(+fs.readFileSync(f, "utf8"), 0); } catch { fs.rmSync(f, { force: true }); }
    }
    await new Promise((r) => setTimeout(r, 5000));
  }
}

// Skrip ego-browser: dialog baru, Speaker 1 = Kira, satu blok teks berisi seluruh naskah (satu kalimat per baris), Run, lalu
// audio data: URL disimpan sebagai WAV (24 kHz mono). Gagal = potongan teks halaman di sekitar kata galat ikut dicetak.
const skrip = (teks, keluar, nama) => `
const fs = await import("node:fs/promises");
const TEKS = ${JSON.stringify(teks)}, KELUAR = ${JSON.stringify(keluar)};
const task = await createTaskSpace(${JSON.stringify(nama)});
try {
  const page = task.page("p1");
  await page.goto("https://aistudio.google.com/u/3/generate-speech", { timeout: 90000 });
  await page.waitForSelector("text=Create new dialog", { timeout: 90000 });
  await page.click("text=Create new dialog");
  await page.waitForSelector('button:has-text("Speaker 1")', { timeout: 20000 });
  await page.click('button:has-text("Speaker 1")');
  await page.waitForSelector('.cdk-overlay-container input[placeholder="Search 2,000+ voices"]', { timeout: 20000 });
  await page.fill('.cdk-overlay-container input[placeholder="Search 2,000+ voices"]', "Kira");
  await page.waitForFunction(() => [...document.querySelectorAll(".voice-card-content *")].some((n) => n.children.length === 0 && n.textContent.trim() === "Kira"), undefined, { timeout: 15000 });
  await page.evaluate(() => [...document.querySelectorAll(".voice-card-content *")].find((n) => n.children.length === 0 && n.textContent.trim() === "Kira").click());
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => [...document.querySelectorAll("button")].some((b) => /Speaker 1\\s*-\\s*Kira/.test(b.textContent.replace(/\\s+/g, " "))), undefined, { timeout: 10000 });
  await page.fill('textarea[aria-label="Speech block text"]', TEKS);
  const jalan = await page.evaluate(() => { const b = [...document.querySelectorAll("button")].find((b) => b.textContent.trim().startsWith("Run")); if (!b) return false; b.click(); return true; });
  if (!jalan) throw new Error("tombol Run tidak ada");
  try {
    await page.waitForFunction(() => [...document.querySelectorAll("audio")].some((a) => a.duration > 3 && (a.src || "").startsWith("data:audio"))
      || /quota limit reached/i.test(document.body.innerText), undefined, { timeout: 900000 });
    const habis = await page.evaluate(() => [...document.querySelectorAll("audio")].some((a) => a.duration > 3 && (a.src || "").startsWith("data:audio"))
      ? "" : (document.body.innerText.match(/.{0,80}quota limit reached.{0,120}/i) || [""])[0]);
    if (habis) throw new Error("audio tidak muncul: " + habis);
  } catch (e) {
    if (/quota limit/i.test(e.message)) throw e;
    const sekitar = await page.evaluate(() => { const t = document.body.innerText; return (t.match(/.{0,80}quota limit.{0,120}/i) || t.match(/.{0,120}(error|failed|try again).{0,120}/i) || [""])[0]; });
    throw new Error("audio tidak muncul: " + (sekitar || e.message));
  }
  const src = await page.evaluate(() => [...document.querySelectorAll("audio")].find((a) => a.duration > 3 && (a.src || "").startsWith("data:audio")).src);
  await fs.writeFile(KELUAR, Buffer.from(src.split(",")[1], "base64"));
  console.log("tersimpan " + KELUAR);
} finally {
  await task.finish({ keep: [] });
}
`;

// Satu narasi Kira untuk `teks` ke berkas WAV `keluar` (antre slot). Kembalian: null bila berhasil, selain itu galatnya.
// Kuota AI Studio habis: melempar galat ber-`kuota` (pemanggil berhenti, tanpa percobaan lain).
export async function buat(teks, keluar, nama) {
  const lepas = await kunci(), f = path.join(KIRA, `${nama.replace(/[^\w-]+/g, "-")}-${process.pid}.mjs`);
  try {
    fs.writeFileSync(f, skrip(teks, keluar, nama));
    const r = spawnSync("ego-browser", ["nodejs"], { input: fs.readFileSync(f), encoding: "utf8" });
    process.stdout.write(r.stdout || "");
    if (!r.status) return null;
    // Pesan galat ada di baris "Error: ...", sebelum jejak tumpukan; baris terakhir = kode keluar ego-browser.
    const baris = ((r.stderr || "") + (r.stdout || "")).trim().split("\n").filter(Boolean);
    const galat = [baris.find((l) => /Error/.test(l)), baris.at(-1)].filter(Boolean).join(" | ");
    if (/quota limit|change access method/i.test(baris.join("\n"))) throw Object.assign(new Error(`${nama}: kuota AI Studio habis (${galat})`), { kuota: true });
    return galat;
  } finally { fs.rmSync(f, { force: true }); lepas(); }
}

const utama = import.meta.url === pathToFileURL(process.argv[1]).href;
const args = utama ? process.argv.slice(2) : [], iu = args.indexOf("--ulang"), ULANG = iu < 0 ? 2 : +args[iu + 1], CEK = args.includes("--cek");
const videos = args.filter((a, j) => !a.startsWith("--") && (iu < 0 || j !== iu + 1));
if (utama && !videos.length) { console.error("pakai: node alat/kira.mjs <video...> [--ulang N] | --cek <video...>"); process.exit(2); }

for (const video of videos) {
  const { NASKAH } = await import(pathToFileURL(path.join(DIR, "src", video, "naskah.js")).href);
  const pub = path.join(DIR, "public", video), asli = path.join(pub, "narasi-asli.wav");
  if (CEK) {
    const w = spawnSync(process.execPath, [path.join(DIR, "alat", "waktu.mjs"), video, "--cek"], { cwd: DIR, encoding: "utf8" });
    if (w.status) { console.log(`${video}: whisper gagal: ${(w.stderr || "").trim().split("\n").at(-1)}`); process.exitCode = 1; continue; }
    const h = nilai(video, NASKAH);
    console.log(`${video}: ${h.teks}${h.ok ? "" : " → TIDAK LOLOS"}`);
    if (!h.ok) process.exitCode = 1;
    continue;
  }
  fs.mkdirSync(pub, { recursive: true });
  if (fs.existsSync(asli)) fs.copyFileSync(asli, path.join(pub, "narasi-asli-lama.wav"));
  let ok = false;
  for (let coba = 0; coba <= ULANG && !ok; coba++) {
    const galat = await buat(NASKAH.map((k) => k.text).join("\n"), asli, `Kira ${video}`).catch((e) => { if (e.kuota) { console.error(e.message); process.exit(3); } throw e; });
    if (galat) { console.log(`${video} percobaan ${coba + 1}: ego-browser gagal: ${galat}`); continue; }
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", asli, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "192k", path.join(pub, "narasi.mp3")]);
    const w = spawnSync(process.execPath, [path.join(DIR, "alat", "waktu.mjs"), video], { cwd: DIR, encoding: "utf8" });
    if (w.status) { console.log(`${video} percobaan ${coba + 1}: waktu.mjs gagal: ${(w.stderr || "").trim().split("\n").at(-1)}`); continue; }
    const h = nilai(video, NASKAH);
    ok = h.ok;
    console.log(`${video} percobaan ${coba + 1}: ${h.teks}${ok ? "" : " → ditolak"}`);
  }
  if (!ok) { console.error(`${video}: narasi tidak lolos setelah ${ULANG + 1} percobaan; cek public/${video}/narasi-asli.wav dan out/waktu/`); process.exitCode = 1; }
}
