// Layar replika untuk video member "NikahKit: Update ekstensi ke versi baru" (rekam-layar.mjs). Dipakai ulang, bukan
// digambar ulang: Finder, File Explorer, gelembung unduhan, dan halaman Extensions Chrome dari ../nk-pasang-ekstensi/replika.mjs;
// editor Scalev dengan panel NikahKit asli dari ../nk-bagikan-undangan/replika.mjs (jawaban getUpdate/openUpdate diambil dari
// cfg.update / cfg.openUpdate di window.boot dan window.atur). Tambahan di sini: isi folder NikahKit terpilih semua, folder
// lama di Dokumen dengan dialog ganti file Finder (label macOS bahasa Indonesia, tidak dilihat langsung), kartu NikahKit
// dengan nomor versi yang disamarkan, dan halaman New Tab Chrome. Nomor versi tidak pernah terbaca (aturan video).
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";
import { EKSTENSI, EXPLORER, FINDER, GELEMBUNG, KOTAK_EKSTENSI, KOTAK_EXPLORER, KOTAK_FINDER, NK_ISI, ZIP } from "../nk-pasang-ekstensi/replika.mjs";
import { studio as studioBagikan } from "../nk-bagikan-undangan/replika.mjs";

export { EXPLORER, GELEMBUNG, KOTAK_EXPLORER, ZIP };
const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const ganti = (s, dari, ke) => { if (!s.includes(dari)) throw new Error(`replika berubah: "${dari.slice(0, 60)}" tidak ada`); return s.replace(dari, ke); };
const SF = `-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif`;

// ---- Editor Scalev dengan panel NikahKit asli: jawaban update dari cfg ----
export const studio = (judul) => {
  let s = studioBagikan(judul);
  s = ganti(s, `if (op === "getUpdate") return { current: "1.0.0", latest: "1.0.0", available: false, store: true };`,
    `if (op === "getUpdate") return cfg.update; if (op === "openUpdate") return cfg.openUpdate || null;`);
  // cfg.ent (lewat window.atur): jawaban getEntitlements lain, mis. langganan habis (license "expired").
  s = ganti(s, `if (op === "getEntitlements") return {`, `if (op === "getEntitlements" && cfg.ent) return cfg.ent; if (op === "getEntitlements") return {`);
  // Pratinjau memuat jembatan kanvas asli (dist/nk-canvas.js, seperti nk-pasang-ekstensi) dan editor melaporkan build Scalev
  // yang sudah diuji (help.jsx VERIFIED_BUILDS), supaya daftar Bantuan semuanya berjalan.
  s = ganti(s, `pv.srcdoc = doc; }`,
    `pv.srcdoc = doc.replace("</body>", '<script>window.__NK_CANVAS_EDITOR__ = parent.location.origin<\\/script><script src="/nk/nk-canvas.js"><\\/script></body>'); }`);
  s = ganti(s, `<script>window.__NK_TEST__ = true;`, `<script>window.$nuxt = { $config: { buildNumber: "e5cbe30-37178432877-1" } }; window.__NK_TEST__ = true;`);
  // nk-bg.js menjawab galat sebagai { ok: false, data: { error } } (openUpdate: not_licensed, rate_limited, ...).
  return ganti(s, `ok: true, status: 200, data }`, `ok: !(data && data.error), status: 200, data }`);
};
// ---- Finder: isi folder NikahKit (baru di Unduhan, lama di Dokumen) ----
const F = FINDER(NK_ISI(new URL("../../../../nikahkit/dist", import.meta.url).pathname));
const N = NK_ISI(new URL("../../../../nikahkit/dist", import.meta.url).pathname).length;
const tanpaPilih = (html) => ganti(ganti(html, `class="f pilih"`, `class="f"`), `1 dari ${N} dipilih`, `${N} item`);
const SEMUA = `<style>.f .g{background:#e3e3e6}.f .n{background:#0a64d8;color:#fff}</style>`;
const semua = (html) => ganti(tanpaPilih(html), `${N} item`, `${N} dari ${N} dipilih`).replace("</body>", SEMUA + "</body>");
// Dialog ganti file Finder (lembar di bawah bilah alat). Label macOS bahasa Indonesia, tidak dilihat langsung.
const DIALOG_MAC = (cek) => `<style>.selubung{position:absolute;left:210px;right:0;top:52px;bottom:0;background:rgba(0,0,0,.08)}
#dialog{position:absolute;left:465px;top:60px;width:560px;background:#ececec;border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.18);padding:22px 22px 18px;font:13px ${SF};color:#1d1d1f;z-index:5}
#dialog .bar{display:flex;gap:16px}#dialog p{margin:0 0 8px;line-height:18px}#dialog b{font-weight:700}
#semua{display:inline-flex;align-items:center;gap:8px;margin-top:6px}#semua i{width:14px;height:14px;border-radius:4px;display:grid;place-items:center;background:${cek ? "#0a64d8" : "#fff"};box-shadow:${cek ? "none" : "inset 0 0 0 1px #b5b5b8"}}
#dialog .tb{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}#dialog .tb span{height:24px;padding:0 14px;border-radius:6px;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.25),0 1px 1px rgba(0,0,0,.08);display:flex;align-items:center}
#dialog .tb #ganti{background:#0a64d8;color:#fff;box-shadow:none}</style><div class="selubung"></div>
<div id="dialog"><div class="bar"><svg width="56" height="56" viewBox="0 0 80 64"><path d="M4 10a6 6 0 0 1 6-6h18l6 6h36a6 6 0 0 1 6 6v4H4z" fill="#3d8ee0"/><rect x="4" y="16" width="72" height="44" rx="6" fill="#5fa8f0"/></svg>
<div><p><b>Item bernama “manifest.json” sudah ada di lokasi ini.</b></p><p>Apakah Anda ingin menggantinya dengan item yang Anda salin?</p>
<span id="semua"><i>${cek ? ik(L.Check, 11, "#fff", 3.5) : ""}</i>Terapkan ke semua</span></div></div>
<div class="tb"><span>Simpan Keduanya</span><span>Hentikan</span><span id="ganti">Ganti</span></div></div>`;
const lama = tanpaPilih(F["finder-isi"]);
export const FINDER_UPDATE = {
  "finder-zip": F["finder-zip"],
  "finder-folder": F["finder-folder"],
  "finder-isi": tanpaPilih(F["finder-isi"]),
  "finder-semua": semua(F["finder-isi"]),
  "finder-dokumen": F["finder-dokumen"],
  "finder-lama": lama,
  "finder-ganti": lama.replace("</body>", DIALOG_MAC(false) + "</body>"),
  "finder-ganti-cek": lama.replace("</body>", DIALOG_MAC(true) + "</body>"),
  "finder-lama-baru": semua(F["finder-isi"]),
};
export const KOTAK_FINDER_UPDATE = { ...KOTAK_FINDER, nk: "#f-1", semua: "#semua", ganti: "#ganti", dialog: "#dialog" };

// ---- chrome://extensions: kartu NikahKit dengan nomor versi (disamarkan) di samping nama ----
const versi = (v) => ganti(EKSTENSI["ext-nk"], `<b>NikahKit</b>`,
  `<b>NikahKit <span id="versi" style="display:inline-block;margin-left:6px;font-weight:400;color:#444746;filter:blur(4px)">${v}</span></b>`);
export const EKSTENSI_UPDATE = { "ext-lama": versi("2.4.1"), "ext-baru": versi("2.7.0") };
export const KOTAK_EKSTENSI_UPDATE = { ...KOTAK_EKSTENSI, versi: "#versi" };

// ---- Chrome New Tab (bahasa Inggris seperti halaman Extensions di replika) ----
const WARNA_G = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853", "#ea4335"];
export const TAB_BARU = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;background:#fff;font-family:"Google Sans Flex",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.g{position:absolute;left:0;right:0;top:170px;text-align:center;font-size:92px;font-weight:500;letter-spacing:-3px}
.cari{position:absolute;left:50%;top:310px;transform:translateX(-50%);width:584px;height:48px;border-radius:24px;background:#f1f3f4;display:flex;align-items:center;gap:14px;padding:0 20px;font-size:16px;color:#5f6368}
svg{display:block;flex:none}</style></head><body>
<div class="g">${[..."Google"].map((c, i) => `<span style="color:${WARNA_G[i]}">${c}</span>`).join("")}</div>
<div class="cari">${ik(L.Search, 20, "#5f6368")}Search Google or type a URL</div></body></html>`;
