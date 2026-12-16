// node src/kreator-terima-undangan/rekam-layar.mjs  →  public/kreator-terima-undangan/layar/*.png (3x) dan layar.json.
// Papan Kursi Kreator asli (server/pages/kreator-nikahin/scalev_kreator-nikahin.html, hasil build) dalam keadaan Kursimu
// siap (tim Nikahin sudah mengundang manual; anggota baru di tabel belum tersambung), dengan API worker diganti tiruan lokal
// (bentuk jawaban = server/kursi-kreator.mjs, data contoh Rina WO; sama dengan kreator-minta-kursi/rekam-layar.mjs) dan
// jam beku 25 Nov 2026 19.42 WIB; hitung mundur undangan di tabel satu gambar per detik.
// Google, Gmail, Scalev = replika.mjs. CHROME=<path> untuk browser lain (bawaan: Chrome dari cache Playwright).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { favScalev } from "../../../anim/ui/kit.mjs";
import { rekam } from "./rekam.mjs";
import { KOTAK_REPLIKA, REPLIKA } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.join(here, "..", "..", "..", "..");
const PAPAN = path.join(REPO, "server", "pages", "kreator-nikahin", "scalev_kreator-nikahin.html");
const WORKER = "https://wedding-guestbook.nikahin.workers.dev";
const SEKARANG = Date.parse("2026-11-25T19:42:00+07:00");
export const DETIK_PAPAN = 32; // gambar hitung mundur di papan (video membuka Gmail sekitar detik 30)

// ---- Papan tiruan: kursi Sari kosong, tim Nikahin mengundang Rina WO di Scalev, 5 menit untuk diterima ----
const masked = (e) => { const [u, d] = e.split("@"); return u.slice(0, 2) + "***@" + d; }; // = server/shared.mjs masked
const iso = (menit) => new Date(SEKARANG + menit * 6e4).toISOString();
const pemegang = ([name, email, aktif]) => ({ name, email: masked(email), you: false, state: "active", since: iso(-180), lastActive: iso(aktif), replaceableAt: iso(aktif + 30) });
const SAMPAI = SEKARANG + 5 * 6e4;
const PAPAN_DATA = { capacity: 4, others: 1, free: 0, idleMinutes: 30, inviteMinutes: 5, rejected: [], lastRun: new Date(SEKARANG - 20e3).toISOString(), paused: false, admin: false,
  holders: [pemegang(["Dewi Lestari", "dewi.lestari@gmail.com", -12]), pemegang(["Nadia Putri", "nadia.putri@gmail.com", -3]),
    { name: "Rina WO", email: "#120777", you: false, since: iso(0), state: "invited", lastActive: null, replaceableAt: new Date(SAMPAI).toISOString() }],
  queue: [{ name: "Rina WO", email: masked("rina.wo@gmail.com"), you: true, position: 1, queuedAt: iso(0), ready: true }] };
const api = (jalur) => jalur === "/kreator/status" ? { ok: true, ...PAPAN_DATA }
  : jalur === "/kreator/me" ? { ok: true, email: "rina.wo@gmail.com", allowed: true, kreator: { state: "queued", position: 1 }, ...PAPAN_DATA } : { ok: false, error: "tiruan" };

// ---- Bilah atas Chrome per urutan tab ----
const TAB = { kursi: { title: "Kursi Kreator · Nikahin", fav: favScalev }, gmail: { title: "Gmail" }, scalev: { title: "Scalev", fav: favScalev }, google: { title: "Login - Akun Google" } };
const aktif = (t) => ({ ...t, active: true });
const BILAH = {
  kursi: { tabs: [aktif(TAB.kursi)], url: "nikahin.id/kreator-nikahin" }, // domain contoh video = nikahin.id (keputusan founder 30 Nov)
  gmail: { tabs: [TAB.kursi, aktif(TAB.gmail)], url: "mail.google.com" },
  "scalev-login": { tabs: [TAB.kursi, TAB.gmail, aktif(TAB.scalev)], url: "app.scalev.com/login" },
  google: { tabs: [TAB.kursi, TAB.gmail, aktif(TAB.google)], url: "accounts.google.com" },
  "scalev-home": { tabs: [TAB.kursi, TAB.gmail, aktif(TAB.scalev)], url: "app.scalev.com/dashboard" },
};

if (import.meta.url === `file://${process.argv[1]}`) await rekam({
  out: path.join(here, "..", "..", "public", "kreator-terima-undangan", "layar"), manifestPath: path.join(here, "layar.json"),
  bilah: BILAH, replika: REPLIKA, kotak: KOTAK_REPLIKA,
  rute: (url, port) => url.pathname.startsWith("/api/") ? { json: api(url.pathname.slice(4)) }
    : url.pathname === "/kreator-nikahin" ? { html: fs.readFileSync(PAPAN, "utf8").split(WORKER).join(`http://127.0.0.1:${port}/api`) } : null,
  lanjut: async ({ send, js, until, foto, kotakDari, PORT, ISI }) => {
    // Jam beku (globalThis.__jam) dan sesi papan (sudah masuk dengan Google).
    await send("Page.addScriptToEvaluateOnNewDocument", { source: `(() => { const D = Date; globalThis.__jam = ${SEKARANG};
      class F extends D { constructor(...a) { if (a.length) super(...a); else super(globalThis.__jam); } static now() { return globalThis.__jam; } }
      globalThis.Date = F; try { sessionStorage.setItem("nikahin:kreator-session", "contoh"); } catch {} })();` });
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}/kreator-nikahin?sesi=1` });
    await until(`document.getElementById("sUsed").textContent !== "-" && !!document.querySelector("#me .actions .btn")`, "papan siap");
    await js(`globalThis.__jam = ${SAMPAI - 280e3}; new Promise((r) => setTimeout(r, 1200))`);
    const k = await kotakDari({ kartu: "#me", siap: "#meText", gmail: "#me .actions .btn|Buka Gmail", baris: ".queue tr.you" });
    for (let i = 1; i <= DETIK_PAPAN; i++) {
      if (i > 1) await js(`globalThis.__jam += 1000; new Promise((r) => setTimeout(r, 1100))`);
      await foto("papan-" + i, ISI, k);
    }
    console.log("  sisa waktu terakhir", await js(`document.querySelector(".holders .count").textContent`));
  },
});
