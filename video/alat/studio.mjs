// node alat/studio.mjs unggah <mp4> <judul> <deskripsi.txt>  →  unggah video lewat YouTube Studio di Ego (kanal Nikahin,
// officialnikahin = authuser=1; keputusan founder 19 Des: unggah lewat Studio, tanpa kuota API; video hasil unggah API proyek
// yang belum diaudit terkunci Pribadi). Judul dan deskripsi diisi, "tidak dibuat untuk anak-anak", tanpa notifikasi ke
// subscriber, lalu disimpan Pribadi: YouTube menyarankan tetap pribadi sampai pemeriksaan hak cipta selesai (beberapa menit;
// Publikasikan sebelum itu memunculkan "Kami masih memeriksa konten Anda"). Tab Studio ditunggu sampai unggahan selesai
// (menutupnya lebih awal membatalkan unggahan). Baris terakhir keluaran: "VIDEO <id>". Sesudah pemeriksaan selesai:
// alat/youtube.mjs pasang <id> ... --publik (Publik, playlist, kategori, video lama Tidak publik).
// node alat/studio.mjs periksa <id...>  →  kolom Pemberitahuan (pemeriksaan hak cipta) dan Visibilitas di Konten channel:
// "<id> <pemberitahuan> | <visibilitas>"; "—" = pemeriksaan selesai tanpa masalah, "Memeriksa..." = belum selesai.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const UNGGAH = "https://studio.youtube.com/channel/UCggQfJ0HXH7WMXBEwtFvMTw/videos/upload?d=ud&authuser=1";
const [perintah, ...arg] = process.argv.slice(2);

// Satu putaran ego-browser di task space sendiri; ditutup lagi di akhir (finish), juga bila gagal. Tanpa TTY, console.log
// skrip keluar di stderr ego-browser, jadi keduanya diteruskan ke stdout.
function ego(nama, isi) {
  const skrip = `const task = await createTaskSpace(${JSON.stringify(nama)});\ntry {\n  const page = task.page("p1");\n${isi}\n} finally {\n  await task.finish({ keep: [] });\n}\n`;
  const r = spawnSync("ego-browser", ["nodejs"], { input: skrip, encoding: "utf8", maxBuffer: 1 << 26 });
  const keluar = (r.stdout || "") + (r.stderr || "");
  if (r.status) { process.stderr.write(keluar); process.exit(1); }
  process.stdout.write(keluar);
  return keluar;
}

if (perintah === "unggah") {
  const [mp4, judul, deskFile] = arg;
  if (!mp4 || !judul || !deskFile) { console.error("pakai: node alat/studio.mjs unggah <mp4> <judul> <deskripsi.txt>"); process.exit(2); }
  const desk = fs.readFileSync(deskFile, "utf8").trim();
  if (judul.length > 100 || /[<>]/.test(judul + desk) || desk.length > 5000) throw new Error("judul maks 100 huruf, deskripsi maks 5000, tanpa < dan >");
  ego(`unggah ${path.basename(mp4)}`, `
  const MP4 = ${JSON.stringify(path.resolve(mp4))}, JUDUL = ${JSON.stringify(judul)}, DESK = ${JSON.stringify(desk)};
  await page.goto(${JSON.stringify(UNGGAH)}, { timeout: 90000 });
  await page.waitForSelector("#select-files-button", { timeout: 60000 });
  // Input file pemilih Studio sudah ada di halaman: isi langsung (dialog pemilih file kadang tidak terbuka saat tombol diklik).
  await page.setInputFiles('ytcp-uploads-file-picker input[type="file"]', [MP4]);
  await page.waitForSelector("#title-textarea #textbox", { timeout: 120000 });
  for (const [sel, teks] of [["#title-textarea #textbox", JUDUL], ["#description-textarea #textbox", DESK]]) {
    await page.click(sel);
    await page.keyboard.press("ControlOrMeta+A");
    await page.keyboard.paste(teks);
  }
  const isi = await page.evaluate(() => ["#title-textarea #textbox", "#description-textarea #textbox"].map((s) => document.querySelector(s).innerText.trim()));
  if (isi[0] !== JUDUL || isi[1] !== DESK) throw new Error("judul/deskripsi tidak terisi persis: " + JSON.stringify(isi));
  // Klik lewat DOM: kotak dialog yang bergulir menghalangi klik penunjuk ke elemen di bawah lipatan.
  await page.evaluate(() => document.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').click());
  await page.evaluate(() => document.querySelector("#toggle-button").click());
  await page.waitForSelector("#notify-subscribers #checkbox", { timeout: 10000 });
  await page.evaluate(() => { const c = document.querySelector("#notify-subscribers #checkbox"); if (c.getAttribute("aria-checked") === "true") c.click(); });
  await page.waitForFunction(() => document.querySelector("#notify-subscribers #checkbox").getAttribute("aria-checked") === "false"
    && document.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').getAttribute("aria-checked") === "true", undefined, { timeout: 10000 });
  const tautan = () => [...document.querySelectorAll("ytcp-uploads-dialog a")].map((a) => a.href).find((h) => /^https:\\/\\/youtu\\.be\\//.test(h));
  await page.waitForFunction(tautan, undefined, { timeout: 300000 });
  const id = (await page.evaluate(tautan)).split("/").pop();
  for (let i = 0; i < 3; i++) await page.click("#next-button");
  await page.waitForSelector('tp-yt-paper-radio-button[name="PRIVATE"]', { timeout: 30000 });
  await page.evaluate(() => document.querySelector('tp-yt-paper-radio-button[name="PRIVATE"]').click());
  await page.waitForFunction(() => document.querySelector('tp-yt-paper-radio-button[name="PRIVATE"]').getAttribute("aria-checked") === "true", undefined, { timeout: 10000 });
  await page.waitForFunction(() => !/Mengupload|Uploading/i.test(document.querySelector("ytcp-uploads-dialog .progress-label")?.innerText || ""), undefined, { timeout: 1800000 });
  await page.evaluate(() => document.querySelector("ytcp-uploads-dialog #done-button").click());
  // Simpan (Pribadi): dialog unggah berganti "Pemrosesan video ... Video pribadi Anda sedang memproses", atau langsung tertutup.
  const tutup = await page.waitForFunction(() => /Pemrosesan video|Video pribadi Anda sedang memproses/.test(document.body.innerText)
    || !document.querySelector("ytcp-uploads-dialog #done-button")?.offsetParent, undefined, { timeout: 60000 }).then(() => true, () => false);
  if (!tutup) {
    await page.screenshot({ path: ${JSON.stringify(path.join(DIR, "out", "cek", "studio-gagal.png"))} });
    throw new Error("dialog unggah tidak tertutup setelah Simpan (out/cek/studio-gagal.png)");
  }
  console.log("VIDEO " + id);`);
} else if (perintah === "periksa") {
  if (!arg.length) { console.error("pakai: node alat/studio.mjs periksa <id...>"); process.exit(2); }
  ego("periksa unggahan Studio", `
  await page.goto(${JSON.stringify(UNGGAH.replace("?d=ud&", "?"))}, { timeout: 90000 });
  await page.waitForSelector("ytcp-video-row", { timeout: 60000 });
  const baris = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll("ytcp-video-row")].map((r) => [
    (r.querySelector("a[href*='/video/']")?.getAttribute("href") || "").split("/")[2],
    ["restrictions", "visibility"].map((k) => r.querySelector(".tablecell-" + k)?.innerText.replace(/\\s+/g, " ").trim()).join(" | ")])));
  for (const id of ${JSON.stringify(arg)}) console.log(id + " " + (baris[id] || "tidak ada di halaman pertama Konten"));`);
} else {
  console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").filter((l) => l.startsWith("//")).join("\n"));
}
