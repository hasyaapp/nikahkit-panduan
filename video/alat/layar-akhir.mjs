// node alat/layar-akhir.mjs pasang <id> video <idTujuan> <mulai-detik>
// node alat/layar-akhir.mjs pasang <id> playlist "<judul playlist>" <mulai-detik>
//   → satu elemen layar akhir di YouTube Studio (Ego, kanal Nikahin authuser=1; Data API tidak punya layar akhir): Video
//   "Pilih video tertentu" atau Playlist, tampil dari <mulai-detik> sampai akhir video. Mulai digeser agar elemen tampil
//   6 sampai 20 detik (Studio: paling lama 20 detik terakhir; tepat 5 detik ditolak "Elemen harus terlihat selama minimal
//   5 detik"). Video yang sudah punya elemen layar akhir dilewati, kecuali dengan --ganti (elemen lama dihapus dulu, misalnya
//   karena video tujuannya diganti).
// node alat/layar-akhir.mjs cek <id...>  →  elemen layar akhir yang tayang (halaman tonton publik): jenis, video tujuan
//   atau playlist, detik mulai-akhir.
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const [perintah, ...arg] = process.argv.slice(2);

function ego(nama, isi) {
  const skrip = `const task = await createTaskSpace(${JSON.stringify(nama)});\ntry {\n  const page = task.page("p1");\n  await (async () => {\n${isi}\n  })();\n} finally {\n  await task.finish({ keep: [] });\n}\n`;
  const r = spawnSync("ego-browser", ["nodejs"], { input: skrip, encoding: "utf8", maxBuffer: 1 << 26 });
  const keluar = (r.stdout || "") + (r.stderr || "");
  if (r.status) { process.stderr.write(keluar); process.exit(1); }
  process.stdout.write(keluar);
}

if (perintah === "pasang") {
  const [id, jenis, tujuan, mulai] = arg.filter((a) => a !== "--ganti");
  if (!id || !["video", "playlist"].includes(jenis) || !tujuan || isNaN(+mulai)) {
    console.error('pakai: node alat/layar-akhir.mjs pasang <id> video <idTujuan>|playlist "<judul>" <mulai-detik> [--ganti]'); process.exit(2);
  }
  ego(`layar akhir ${id}`, `
  const JENIS = ${JSON.stringify(jenis)}, TUJUAN = ${JSON.stringify(tujuan)}, MULAI = ${+mulai}, GANTI = ${arg.includes("--ganti")};
  await page.goto("https://studio.youtube.com/video/${id}/edit?authuser=1", { timeout: 90000 });
  await page.waitForSelector("#endscreen-editor-link", { timeout: 60000 });
  await page.evaluate(() => document.querySelector("#endscreen-editor-link").click());
  // Siap: kosong ("Impor dari video" hanya tampil tanpa elemen) atau elemen yang sudah ada tergambar di pratinjau.
  await page.waitForFunction(() => /Impor dari video/.test(document.querySelector("ytve-endscreen-editor-options-panel")?.innerText || "")
    || document.querySelectorAll("ytve-endscreen-editor-preview-overlay .ytp-ce-element").length > 0, undefined, { timeout: 90000 });
  const kosong = () => /Impor dari video/.test(document.querySelector("ytve-endscreen-editor-options-panel")?.innerText || "");
  const ada = await page.evaluate(() => !/Impor dari video/.test(document.querySelector("ytve-endscreen-editor-options-panel")?.innerText || "")
    && document.querySelectorAll("ytve-endscreen-editor-preview-overlay .ytp-ce-element").length);
  if (ada && !GANTI) { console.log("LEWAT sudah ada " + ada + " elemen"); return; }
  // Hapus elemen lama satu per satu: pilih di pratinjau, lalu "Hapus elemen". Node elemen yang dihapus bisa tertinggal di
  // pratinjau, jadi tanda kosong = panel kembali menawarkan "Impor dari video".
  for (let i = 0; i < 4 && !(await page.evaluate(kosong)); i++) {
    await page.evaluate(() => document.querySelector("ytve-endscreen-editor-preview-overlay .ytp-ce-element").click());
    await page.evaluate(() => document.querySelector("ytve-endscreen-modal ytcp-icon-button#delete").click());
    await page.waitForFunction(kosong, undefined, { timeout: 5000 }).catch(() => {});
  }
  if (!(await page.evaluate(kosong))) throw new Error("elemen lama tidak terhapus");
  await page.evaluate(() => document.querySelector("#add-element-menu-button").click());
  const item = JENIS === "video" ? "VIDEO" : "PLAYLIST";
  await page.waitForFunction((t) => [...document.querySelectorAll("tp-yt-paper-item")].some((i) => i.offsetParent && i.getAttribute("test-id") === t), item, { timeout: 15000 });
  await page.evaluate((t) => [...document.querySelectorAll("tp-yt-paper-item")].find((i) => i.offsetParent && i.getAttribute("test-id") === t).click(), item);
  if (JENIS === "video") {
    await page.waitForSelector('ytve-endscreen-modal tp-yt-paper-radio-button[name="VIDEO_TYPE_FIXED"]', { timeout: 20000 });
    await page.evaluate(() => document.querySelector('ytve-endscreen-modal tp-yt-paper-radio-button[name="VIDEO_TYPE_FIXED"]').click());
    const kartu = (id) => [...document.querySelectorAll("ytcp-video-pick-dialog-contents ytcp-entity-card")].some((k) => k.offsetParent && k.outerHTML.includes("vi/" + id + "/"));
    await page.waitForFunction(() => [...document.querySelectorAll("ytcp-video-pick-dialog-contents ytcp-entity-card")].some((k) => k.offsetParent), undefined, { timeout: 30000 });
    if (!(await page.evaluate(kartu, TUJUAN))) {
      // Tidak di 50 video terbaru: cari dengan id videonya di kotak "Telusuri video Anda" (input#search-yours, di luar
      // ytcp-video-pick-dialog-contents); pencarian dengan id mengembalikan tepat video itu.
      await page.evaluate(() => { const i = document.querySelector("input#search-yours"); i.focus(); i.select(); });
      await page.keyboard.type(TUJUAN);
      await page.keyboard.press("Enter");
      await page.waitForFunction(kartu, TUJUAN, { timeout: 30000 });
    }
    await page.evaluate((id) => [...document.querySelectorAll("ytcp-video-pick-dialog-contents ytcp-entity-card")].find((k) => k.offsetParent && k.outerHTML.includes("vi/" + id + "/")).click(), TUJUAN);
  } else {
    // Kartu playlist tidak berada di dalam elemen ytcp-playlist-pick-dialog; baris pertama kartu = judul playlist.
    await page.waitForFunction((j) => [...document.querySelectorAll("ytcp-entity-card")].some((k) => k.offsetParent && k.innerText.split("\\n")[0].trim() === j), TUJUAN, { timeout: 30000 });
    await page.evaluate((j) => [...document.querySelectorAll("ytcp-entity-card")].find((k) => k.offsetParent && k.innerText.split("\\n")[0].trim() === j).click(), TUJUAN);
  }
  await page.waitForFunction(() => /(Video|Playlist): /.test(document.querySelector("ytve-endscreen-editor-options-panel")?.innerText || "")
    && ![...document.querySelectorAll("ytcp-video-pick-dialog-contents, ytcp-entity-card")].some((e) => e.offsetParent), undefined, { timeout: 30000 });
  // Waktu "M:SS:FF" (30 bingkai per detik). Akhir bawaan = akhir video.
  const MASUK = 'ytve-endscreen-editor-options-panel #start-input input', AKHIR = 'ytve-endscreen-editor-options-panel #end-input input';
  const ke = (s) => { const f = Math.round(s * 30); return Math.floor(f / 1800) + ":" + String(Math.floor(f / 30) % 60).padStart(2, "0") + ":" + String(f % 30).padStart(2, "0"); };
  const dari = (t) => { const [m, s, f] = t.split(":").map(Number); return m * 60 + s + f / 30; };
  const akhir = dari(await page.evaluate((s) => document.querySelector(s).value, AKHIR));
  const mulai = Math.min(Math.max(MULAI, akhir - 20), akhir - 6), teks = ke(Math.ceil(mulai * 30) / 30);
  await page.evaluate((s) => { const i = document.querySelector(s); i.focus(); i.select(); }, MASUK);
  await page.keyboard.type(teks);
  await page.keyboard.press("Tab");
  await page.waitForFunction(([s, t]) => document.querySelector(s).value === t, [MASUK, teks], { timeout: 5000 });
  const nama = await page.evaluate(() => document.querySelector("ytve-endscreen-editor-options-panel")?.innerText.match(/(Video|Playlist): .+/)?.[0]);
  // --ganti dengan elemen yang sama persis (tujuan dan waktu): Studio tidak melihat perubahan, Simpan tetap nonaktif.
  if (await page.evaluate(() => document.querySelector("ytve-endscreen-modal #save-button")?.getAttribute("aria-disabled") === "true")) {
    console.log("TERPASANG " + JENIS + " " + TUJUAN + " " + teks + "-" + ke(akhir) + " (sudah sama, tidak disimpan ulang) | " + nama); return;
  }
  await page.evaluate(() => document.querySelector("ytve-endscreen-modal #save-button").click());
  // Simpan langsung nonaktif selama menyimpan (menutup tab saat itu membatalkannya); tersimpan = isi jendela Layar Akhir
  // (termasuk tombol Simpan) hilang, sekitar 3 detik kemudian.
  const tersimpan = await page.waitForFunction(() => !document.querySelector("ytve-endscreen-modal #save-button"), undefined, { timeout: 90000 }).then(() => true, () => false);
  if (!tersimpan) {
    const pesan = await page.evaluate(() => document.querySelector("ytve-endscreen-modal")?.innerText.replace(/\\s+/g, " ").slice(0, 600));
    await page.screenshot({ path: ${JSON.stringify(new URL("../out/cek/layar-akhir-gagal.png", import.meta.url).pathname)} }).catch(() => {});
    throw new Error("Simpan layar akhir tidak selesai (out/cek/layar-akhir-gagal.png): " + pesan);
  }
  console.log("TERPASANG " + JENIS + " " + TUJUAN + " " + teks + "-" + ke(akhir) + " | " + nama);`);
} else if (perintah === "cek") {
  for (const id of arg) {
    const h = await (await fetch(`https://www.youtube.com/watch?v=${id}&hl=id`, { headers: { "user-agent": "Mozilla/5.0", "accept-language": "id" } })).text();
    const j = JSON.parse(h.match(/ytInitialPlayerResponse\s*=\s*(\{.+?\});(?:var|<\/script>)/)[1]);
    const el = j.endscreen?.endscreenRenderer?.elements || [];
    console.log(id, el.length ? el.map(({ endscreenElementRenderer: r }) => `${r.style} ${r.endpoint?.watchEndpoint?.videoId || r.playlistLength?.simpleText || ""}`
      + `${r.endpoint?.watchEndpoint?.playlistId || r.endpoint?.browseEndpoint?.browseId || ""} ${r.startMs / 1e3}-${r.endMs / 1e3}`).join("; ") : "tanpa layar akhir");
  }
} else {
  console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").filter((l) => l.startsWith("//")).join("\n"));
}
