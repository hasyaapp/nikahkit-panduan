// node alat/youtube.mjs <perintah>  →  kelola kanal YouTube Nikahin (officialnikahin@gmail.com) lewat YouTube Data API v3,
// proyek Google Cloud "nikahin-youtube" (keputusan founder 30 Nov: unggah dan kelola lewat API).
//   masuk                                   izin OAuth sekali (buka tautan yang dicetak di browser akun officialnikahin)
//   unggah <mp4> <judul> <deskripsi.txt> [--status public|unlisted|private] [--playlist ID] [--posisi N]
//   status <videoId> <public|unlisted|private>
//   playlist <playlistId> <videoId> <posisi>   pasang / pindahkan video ke posisi (0 = pertama)
//   keluarkan <playlistId> <videoId>           keluarkan video dari playlist
//   subtitle-hapus <videoId>                    hapus semua jalur subtitle (teks sudah ada di dalam video)
//   ganti <mp4> <videoLama> [--judul "..."] [--deskripsi f.txt]  unggah video baru dengan judul, deskripsi (kecuali --deskripsi),
//                                               kategori, dan tag video lama, taruh di posisi video lama di setiap playlist kanal,
//                                               keluarkan yang lama, lalu lama → Tidak publik
//   pasang <baru> <lama|-> --playlist ID --posisi N [--judul "..."] [--deskripsi f.txt] [--publik]
//                                               video yang diunggah lewat YouTube Studio (alat/studio.mjs): judul dan deskripsi
//                                               (bawaan: milik video lama), kategori dan tag video lama, bahasa id, --publik:
//                                               Pribadi → Publik (dalam panggilan yang sama); taruh di posisi N playlist itu,
//                                               keluarkan video lama dari playlist itu, lalu lama → Tidak publik bila tidak ada
//                                               lagi di playlist kanal mana pun (sekitar 210 unit)
//   teks <lama> <baru> [--terapkan]             cari <lama> di deskripsi semua video dan playlist kanal; --terapkan menggantinya
// Klien OAuth: ~/.config/nikahin/youtube-oauth-client.json (600). Token: Keychain, layanan "nikahin-youtube".
// Batas: proyek API yang belum diaudit YouTube, video hasil `unggah` terkunci Pribadi sampai audit lolos; aplikasi OAuth
// masih mode Testing, jadi izin perlu `masuk` ulang tiap 7 hari. Kuota 10.000 unit/hari, unggah = 1.600.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const KLIEN = JSON.parse(fs.readFileSync(path.join(os.homedir(), ".config/nikahin/youtube-oauth-client.json"), "utf8")).installed;
const LINGKUP = "https://www.googleapis.com/auth/youtube https://www.googleapis.com/auth/youtube.force-ssl https://www.googleapis.com/auth/youtube.upload";
const KC = ["-s", "nikahin-youtube", "-a", "officialnikahin"];
const simpan = (t) => execFileSync("security", ["add-generic-password", "-U", ...KC, "-w", JSON.stringify(t)]);
const muat = () => JSON.parse(execFileSync("security", ["find-generic-password", ...KC, "-w"]).toString());

async function token(body) {
  const r = await fetch(KLIEN.token_uri, { method: "POST", body: new URLSearchParams({ client_id: KLIEN.client_id, client_secret: KLIEN.client_secret, ...body }) });
  const j = await r.json();
  if (!r.ok) throw new Error(`token ${r.status}: ${j.error} ${j.error_description || ""}`);
  return j;
}
async function akses() {
  const t = muat();
  if (t.kedaluwarsa > Date.now() + 60e3) return t.access_token;
  const j = await token({ grant_type: "refresh_token", refresh_token: t.refresh_token });
  simpan({ ...t, access_token: j.access_token, kedaluwarsa: Date.now() + j.expires_in * 1e3 });
  return j.access_token;
}
async function api(method, jalur, { query = {}, body } = {}) {
  const r = await fetch(`https://www.googleapis.com/youtube/v3/${jalur}?${new URLSearchParams(query)}`, { method,
    headers: { authorization: `Bearer ${await akses()}`, ...(body ? { "content-type": "application/json" } : {}) }, body: body && JSON.stringify(body) });
  const teks = await r.text();
  if (!r.ok) throw new Error(`${method} ${jalur} ${r.status}: ${teks.slice(0, 400)}`);
  return teks ? JSON.parse(teks) : {};
}

const [perintah, ...arg] = process.argv.slice(2);
const opsi = (n, b) => { const i = arg.indexOf("--" + n); return i < 0 ? b : arg[i + 1]; };

if (perintah === "masuk") {
  const server = http.createServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const redirect = `http://127.0.0.1:${server.address().port}`;
  console.log("Buka di browser akun officialnikahin:\n" + `${KLIEN.auth_uri}?${new URLSearchParams({ client_id: KLIEN.client_id, redirect_uri: redirect,
    response_type: "code", scope: LINGKUP, access_type: "offline", prompt: "consent", login_hint: "officialnikahin@gmail.com" })}`);
  const code = await new Promise((r) => server.on("request", (req, res) => {
    const c = new URL(req.url, redirect).searchParams.get("code");
    res.end(c ? "Izin YouTube tersimpan. Tab ini boleh ditutup." : "Tidak ada kode izin.");
    if (c) r(c);
  }));
  server.close();
  const j = await token({ grant_type: "authorization_code", code, redirect_uri: redirect });
  simpan({ refresh_token: j.refresh_token, access_token: j.access_token, kedaluwarsa: Date.now() + j.expires_in * 1e3 });
  const kanal = await api("GET", "channels", { query: { part: "snippet", mine: "true" } });
  console.log("masuk sebagai kanal:", kanal.items?.[0]?.snippet?.title);
} else if (perintah === "unggah" || perintah === "ganti") {
  const [file, b, deskFile] = arg;
  const lama = perintah === "ganti" ? (await api("GET", "videos", { query: { part: "snippet", id: b } })).items[0] : null;
  if (perintah === "ganti" && !lama) throw new Error(`video lama ${b} tidak ada`);
  const ukuran = fs.statSync(file).size;
  const meta = { snippet: lama ? { title: opsi("judul", lama.snippet.title), description: opsi("deskripsi") ? fs.readFileSync(opsi("deskripsi"), "utf8") : lama.snippet.description,
      categoryId: lama.snippet.categoryId, tags: lama.snippet.tags,
      defaultLanguage: "id", defaultAudioLanguage: "id" } : { title: b, description: fs.readFileSync(deskFile, "utf8"), categoryId: "22", defaultLanguage: "id", defaultAudioLanguage: "id" },
    status: { privacyStatus: opsi("status", "public"), selfDeclaredMadeForKids: false, embeddable: true } };
  const awal = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", { method: "POST",
    headers: { authorization: `Bearer ${await akses()}`, "content-type": "application/json", "x-upload-content-type": "video/mp4", "x-upload-content-length": String(ukuran) }, body: JSON.stringify(meta) });
  if (!awal.ok) throw new Error(`unggah ${awal.status}: ${await awal.text()}`);
  const r = await fetch(awal.headers.get("location"), { method: "PUT", headers: { "content-type": "video/mp4", "content-length": String(ukuran) }, body: fs.readFileSync(file) });
  const v = await r.json();
  if (!r.ok) throw new Error(`unggah ${r.status}: ${JSON.stringify(v).slice(0, 400)}`);
  console.log("video:", v.id, "https://youtu.be/" + v.id, "status:", v.status?.privacyStatus, v.status?.uploadStatus);
  const pl = opsi("playlist");
  if (pl) await api("POST", "playlistItems", { query: { part: "snippet" }, body: { snippet: { playlistId: pl, position: +opsi("posisi", 0), resourceId: { kind: "youtube#video", videoId: v.id } } } });
  if (lama) {
    const daftar = (await api("GET", "playlists", { query: { part: "snippet", mine: "true", maxResults: "50" } })).items || [];
    for (const p of daftar) {
      const ada = (await api("GET", "playlistItems", { query: { part: "snippet", playlistId: p.id, videoId: b, maxResults: "5" } })).items || [];
      for (const it of ada) {
        await api("POST", "playlistItems", { query: { part: "snippet" }, body: { snippet: { playlistId: p.id, position: it.snippet.position, resourceId: { kind: "youtube#video", videoId: v.id } } } });
        await api("DELETE", "playlistItems", { query: { id: it.id } });
        console.log("playlist:", p.snippet.title, "posisi", it.snippet.position);
      }
    }
    const s = (await api("GET", "videos", { query: { part: "status", id: b } })).items[0].status;
    await api("PUT", "videos", { query: { part: "status" }, body: { id: b, status: { ...s, privacyStatus: "unlisted" } } });
    console.log("lama:", b, "→ unlisted");
  }
} else if (perintah === "pasang") {
  const [baru, idLama] = arg, pl = opsi("playlist"), posisi = opsi("posisi");
  if (!baru || !idLama || !pl || posisi === undefined) throw new Error("pakai: pasang <baru> <lama|-> --playlist ID --posisi N [--judul ...] [--deskripsi f.txt]");
  const lama = idLama === "-" ? null : (await api("GET", "videos", { query: { part: "snippet", id: idLama } })).items?.[0];
  if (idLama !== "-" && !lama) throw new Error(`video lama ${idLama} tidak ada`);
  const title = opsi("judul", lama?.snippet.title), description = opsi("deskripsi") ? fs.readFileSync(opsi("deskripsi"), "utf8") : lama?.snippet.description;
  if (!title || description === undefined) throw new Error("tanpa video lama, --judul dan --deskripsi wajib");
  const publik = arg.includes("--publik"), s = publik && (await api("GET", "videos", { query: { part: "status", id: baru } })).items[0].status;
  await api("PUT", "videos", { query: { part: publik ? "snippet,status" : "snippet" }, body: { id: baru, snippet: { title, description,
    categoryId: lama?.snippet.categoryId || "22", tags: lama?.snippet.tags, defaultLanguage: "id", defaultAudioLanguage: "id" },
    ...(publik ? { status: { ...s, privacyStatus: "public" } } : {}) } });
  const di = async (id) => (await api("GET", "playlistItems", { query: { part: "snippet", playlistId: pl, videoId: id, maxResults: "5" } })).items || [];
  const snippet = { playlistId: pl, position: +posisi, resourceId: { kind: "youtube#video", videoId: baru } }, ada = await di(baru);
  if (ada[0]) await api("PUT", "playlistItems", { query: { part: "snippet" }, body: { id: ada[0].id, snippet } });
  else await api("POST", "playlistItems", { query: { part: "snippet" }, body: { snippet } });
  console.log(`${baru}: "${title}", playlist ${pl} posisi ${posisi}`);
  if (lama) {
    for (const it of await di(idLama)) await api("DELETE", "playlistItems", { query: { id: it.id } });
    const lain = [];
    for (const p of (await api("GET", "playlists", { query: { part: "snippet", mine: "true", maxResults: "50" } })).items || [])
      if (((await api("GET", "playlistItems", { query: { part: "id", playlistId: p.id, videoId: idLama, maxResults: "1" } })).items || []).length) lain.push(p.snippet.title);
    if (lain.length) console.log(`lama ${idLama} dikeluarkan dari playlist ini, masih di: ${lain.join(", ")} (tetap publik)`);
    else {
      const s = (await api("GET", "videos", { query: { part: "status", id: idLama } })).items[0].status;
      await api("PUT", "videos", { query: { part: "status" }, body: { id: idLama, status: { ...s, privacyStatus: "unlisted" } } });
      console.log(`lama ${idLama} → Tidak publik`);
    }
  }
} else if (perintah === "info") {
  // info <id...>: status unggah, pemrosesan, privasi, durasi, dan resolusi (1 unit per 50 video).
  const it = [];
  for (let i = 0; i < arg.length; i += 50)
    it.push(...((await api("GET", "videos", { query: { part: "status,processingDetails,contentDetails", id: arg.slice(i, i + 50).join(",") } })).items || []));
  for (const v of it) console.log(v.id, v.status.uploadStatus, v.processingDetails?.processingStatus ?? "?", v.status.privacyStatus,
    v.contentDetails.duration, v.contentDetails.definition, v.status.failureReason || v.status.rejectionReason || "");
} else if (perintah === "status") {
  const [id, status] = arg;
  const v = (await api("GET", "videos", { query: { part: "status", id } })).items[0];
  await api("PUT", "videos", { query: { part: "status" }, body: { id, status: { ...v.status, privacyStatus: status } } });
  console.log(id, "→", status);
} else if (perintah === "playlist" || perintah === "keluarkan") {
  const [pl, id, posisi] = arg;
  // Filter videoId menolak video yang sudah dihapus (404 videoNotFound): cari di seluruh isi playlist.
  const ada = (await api("GET", "playlistItems", { query: { part: "snippet", playlistId: pl, videoId: id, maxResults: "5" } }).catch(async (e) => {
    if (!/videoNotFound/.test(e.message)) throw e;
    let out = [], page;
    do { const j = await api("GET", "playlistItems", { query: { part: "snippet", playlistId: pl, maxResults: "50", ...(page ? { pageToken: page } : {}) } }); out = out.concat(j.items || []); page = j.nextPageToken; } while (page);
    return { items: out.filter((it) => it.snippet.resourceId.videoId === id) };
  })).items || [];
  if (perintah === "keluarkan") { for (const it of ada) await api("DELETE", "playlistItems", { query: { id: it.id } }); console.log("dikeluarkan:", ada.length); }
  else {
    const snippet = { playlistId: pl, position: +posisi, resourceId: { kind: "youtube#video", videoId: id } };
    if (ada[0]) await api("PUT", "playlistItems", { query: { part: "snippet" }, body: { id: ada[0].id, snippet } });
    else await api("POST", "playlistItems", { query: { part: "snippet" }, body: { snippet } });
    console.log(id, "di", pl, "posisi", posisi);
  }
} else if (perintah === "subtitle-hapus") {
  const items = (await api("GET", "captions", { query: { part: "snippet", videoId: arg[0] } })).items || [];
  for (const c of items) await api("DELETE", "captions", { query: { id: c.id } }).catch((e) => console.log("lewat", c.snippet.trackKind, e.message.slice(0, 120)));
  console.log("jalur subtitle:", items.map((c) => `${c.snippet.language}/${c.snippet.trackKind}`).join(", ") || "tidak ada");
} else if (perintah === "judul") {
  // judul <videoId> <judul baru>: ganti judul saja (kategori wajib ikut dikirim API).
  const [id, judul] = arg;
  const v = (await api("GET", "videos", { query: { part: "snippet", id } })).items[0];
  await api("PUT", "videos", { query: { part: "snippet" }, body: { id, snippet: { ...v.snippet, title: judul } } });
  console.log(id, "→", judul);
} else if (perintah === "daftar") {
  // Unggahan terbaru kanal (paling baru dulu): id, status, judul; untuk mencari unggahan ganda.
  const up = (await api("GET", "channels", { query: { part: "contentDetails", mine: "true" } })).items[0].contentDetails.relatedPlaylists.uploads;
  const it = (await api("GET", "playlistItems", { query: { part: "snippet,status", playlistId: up, maxResults: arg[0] || "30" } })).items || [];
  for (const v of it) console.log(v.snippet.resourceId.videoId, v.status.privacyStatus.padEnd(8), v.snippet.publishedAt.slice(0, 16), v.snippet.title);
} else if (perintah === "isi-playlist") {
  // Semua playlist kanal beserta isinya: posisi, id, status video, judul; untuk merapikan urutan dan mencari video Tidak publik.
  const semua = async (jalur, query) => { let out = [], page; do { const j = await api("GET", jalur, { query: { ...query, maxResults: "50", ...(page ? { pageToken: page } : {}) } }); out = out.concat(j.items || []); page = j.nextPageToken; } while (page); return out; };
  for (const p of await semua("playlists", { part: "snippet,status", mine: "true" })) {
    console.log(`\n# ${p.snippet.title} (${p.id}, ${p.status.privacyStatus})`);
    for (const v of await semua("playlistItems", { part: "snippet,status", playlistId: p.id }))
      console.log(String(v.snippet.position).padStart(3), v.snippet.resourceId.videoId, (v.status?.privacyStatus || "?").padEnd(8), v.snippet.title);
  }
} else if (perintah === "playlist-baru") {
  // playlist-baru <judul> <deskripsi> <videoId...>: buat playlist Publik lalu isi berurutan.
  const [judul, deskripsi, ...ids] = arg;
  const p = await api("POST", "playlists", { query: { part: "snippet,status" }, body: { snippet: { title: judul, description: deskripsi, defaultLanguage: "id" }, status: { privacyStatus: "public" } } });
  for (const [i, id] of ids.entries()) await api("POST", "playlistItems", { query: { part: "snippet" }, body: { snippet: { playlistId: p.id, position: i, resourceId: { kind: "youtube#video", videoId: id } } } });
  console.log("playlist:", p.id, judul, ids.length, "video");
} else if (perintah === "teks") {
  // teks <lama> <baru> [--terapkan]: tanpa --terapkan hanya mendaftar (aman); judul dan isi lain tidak disentuh.
  const [lama, baru] = arg, terapkan = arg.includes("--terapkan");
  if (!lama || baru === undefined) throw new Error("pakai: teks <lama> <baru> [--terapkan]");
  const semua = async (jalur, query) => { let out = [], page; do { const j = await api("GET", jalur, { query: { ...query, maxResults: "50", ...(page ? { pageToken: page } : {}) } }); out = out.concat(j.items || []); page = j.nextPageToken; } while (page); return out; };
  const up = (await api("GET", "channels", { query: { part: "contentDetails", mine: "true" } })).items[0].contentDetails.relatedPlaylists.uploads;
  const ids = (await semua("playlistItems", { part: "contentDetails", playlistId: up })).map((v) => v.contentDetails.videoId);
  const videos = [];
  for (let i = 0; i < ids.length; i += 50) videos.push(...((await api("GET", "videos", { query: { part: "snippet", id: ids.slice(i, i + 50).join(",") } })).items || []));
  const kena = (s) => String(s || "").split(lama).length - 1;
  for (const v of videos.filter((x) => kena(x.snippet.description))) {
    console.log("video", v.id, kena(v.snippet.description) + "x", v.snippet.title);
    if (terapkan) await api("PUT", "videos", { query: { part: "snippet" }, body: { id: v.id, snippet: { ...v.snippet, description: v.snippet.description.split(lama).join(baru) } } });
  }
  for (const p of (await semua("playlists", { part: "snippet", mine: "true" })).filter((x) => kena(x.snippet.description))) {
    console.log("playlist", p.id, kena(p.snippet.description) + "x", p.snippet.title);
    if (terapkan) await api("PUT", "playlists", { query: { part: "snippet" }, body: { id: p.id, snippet: { ...p.snippet, description: p.snippet.description.split(lama).join(baru) } } });
  }
  console.log(`${videos.length} video diperiksa${terapkan ? ", yang tercantum sudah diganti" : " (belum diganti; tambah --terapkan)"}`);
} else {
  console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").filter((l) => l.startsWith("//")).join("\n"));
}
