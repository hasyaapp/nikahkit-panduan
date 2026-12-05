// Replika tab Settings Scalev bagian SEO & PAGE IDENTITY untuk video "Thumbnail WhatsApp dan sosmed", di dalam editor
// replika nk-buat-halaman/replika.mjs. Label, urutan, dan ukuran dari ukuran Scalev yang dipakai animasi lama
// (panduan/anim/scenes/02-scalev.mjs seoContent, diukur 14 Okt): Judul Tag, Meta Description, Pratinjau di Google Search,
// Pratinjau di Sosial Media (kartu dengan input#metaThumbnail2 di dalam fieldset, sama dengan selektor
// nikahkit/src/host/scalev.js), Upload Meta Gambar, Favicon, sakelar search engine. Tombol "Buat thumbnail di Canva" TIDAK
// digambar di sini: NikahKit asli (nk-main.js, thumb-canva.js) memasangnya sendiri di bawah kartu lewat
// host.locateSocialPreview, yang di editor replika diganti ke pencarian yang sama dengan host Scalev asli.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";
import { DOMAIN, editor, SLUG } from "../nk-buat-halaman/replika.mjs";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
export const JUDUL_TAG = "Undangan Rani & Dimas", DESKRIPSI = "Minggu, 14 Februari 2027. Mohon doa restu.";
const URL_PUBLIK = `https://${DOMAIN}/${SLUG}`;

// Gambar persegi buatan Canva (contoh): krem, bingkai tipis, nama dan tanggal dengan huruf serif.
const GAMBAR = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="1080" height="1080">
<rect width="300" height="300" fill="#efe4d8"/><rect x="14" y="14" width="272" height="272" fill="none" stroke="#b08968" stroke-width="2"/>
<g font-family="Georgia, 'Times New Roman', serif" fill="#6b4a2f" text-anchor="middle"><text x="150" y="118" font-size="46">RANI</text>
<text x="150" y="160" font-size="30" font-style="italic">&amp;</text><text x="150" y="210" font-size="46">DIMAS</text>
<text x="150" y="252" font-size="17">14 . 02 . 2027</text></g></svg>`);

const css = `<style>
.region > div[style^="position:absolute;inset:0;padding-top:16px"]{display:none}
#seo-wrap{position:absolute;inset:0;padding-top:16px;overflow:auto;scrollbar-width:none}
#seo-wrap::-webkit-scrollbar{display:none}
#seo .isi{padding:0 15px 24px}
#seo label.l{display:block;font-size:12px;font-weight:500;color:#223548;margin:22px 0 10px}
#seo .fld{width:100%;box-sizing:border-box}
#seo textarea.fld{height:126px;padding:10px 12px;resize:none;line-height:20px;font:14px/20px Roboto}
.pv-g,.pv-s{background:#f6f9fc;border-radius:4px;padding:10px 8px;margin-top:24px}
.pv-g small,.pv-s small{display:block;font-size:10px;font-weight:500;color:#5b6675;margin-bottom:8px}
.pv-g .j{min-height:20px;font-size:14px;font-weight:500;color:#1a0dab}.pv-g .u{font-size:12px;font-weight:500;color:#006621;margin:2px 0}
.pv-g .d{min-height:16px;font-size:12px;color:#545454}
.pv-s{margin-top:12px}.pv-s fieldset{border:0;margin:0;padding:0}
.unggah{margin:4px 3px 0;height:142px;border:2px solid #e8ebef;border-radius:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
.unggah b{font-size:14px;font-weight:500;color:#0899cf}.unggah span{font-size:12px;color:#5b6675}
.gbr{position:relative;width:299px;height:299px;display:none}.gbr img{width:100%;height:100%;display:block;border-radius:4px}
.gbr .tutup{position:absolute;inset:0;border-radius:4px;background:rgba(65,64,66,.4);display:none;align-items:center;justify-content:center;gap:12px}
.gbr .tutup span{width:34px;height:34px;border-radius:4px;background:#e8ebef;display:grid;place-items:center}
#seo.ada .unggah{display:none}#seo.ada .gbr{display:block}#seo.arah .gbr .tutup{display:flex}
.pv-s .j{margin-top:10px;min-height:20px;font-size:14px;font-weight:500;color:#0f161e}.pv-s .d{min-height:16px;font-size:12px;color:#545454;margin-top:4px}
.pv-s .u{font-size:12px;color:#8d97a3;margin-top:4px}
.fav{margin-top:16px;background:#f6f9fc;border-radius:4px;padding:11px}.fav .unggah{margin:0;height:142px}
.mesin{display:flex;justify-content:space-between;align-items:flex-start;margin-top:24px;font-size:12px;line-height:18px;color:#5b6675}
.mesin i{width:32px;height:16px;border-radius:8px;background:#b6b6b6;position:relative;flex:none}.mesin i:after{content:"";position:absolute;left:3px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff}
</style>`;

const acc = (ikon, judul, buka, id, isi = "") => `<div class="acc${buka ? " buka" : ""}"${id ? ` id="${id}"` : ""}><div class="k" id="${id ? id + "-k" : ""}"><span class="g">${ik(L[ikon], 16, "#fff")}</span><b>${judul}</b>${ik(buka ? L.ChevronUp : L.ChevronDown, 16, "#7c899b")}</div>${isi}</div>`;
const unggah = (teks, jenis) => `<div class="unggah">${ik(L.Upload, 22, "#0899cf")}<b>${teks}</b><span>${jenis}</span></div>`;
const seoIsi = `<div class="isi">
<label class="l">Judul Tag</label><input class="fld" id="judul" spellcheck="false" autocomplete="off">
<label class="l">Meta Description</label><textarea class="fld" id="desk" spellcheck="false"></textarea>
<div class="pv-g" id="pv-google"><small>Pratinjau di Google Search</small><div class="j" id="g-j"></div><div class="u">${URL_PUBLIK}</div><div class="d" id="g-d"></div></div>
<div class="pv-s" id="pv-sosmed"><small>Pratinjau di Sosial Media</small><fieldset><input type="file" id="metaThumbnail2" hidden>
<div id="unggah">${unggah("Upload Meta Gambar", ".jpg, .jpeg, .png, .webp")}</div>
<div class="gbr" id="gambar"><img src="${GAMBAR}" alt=""><div class="tutup"><span id="pensil">${ik(L.Pencil, 16, "#0899cf")}</span><span>${ik(L.Trash2, 16, "#f14756")}</span><span>${ik(L.Eye, 16, "#5b6675")}</span></div></div></fieldset>
<div class="j" id="s-j"></div><div class="d" id="s-d"></div><div class="u">${URL_PUBLIK}</div></div>
<label class="l">Favicon</label><div class="fav">${unggah("Upload Favicon", ".ico, .png, .jpeg, .jpg, .webp")}</div>
<div class="mesin"><span>Tampilkan halaman ini di search engine<br>(Google, Bing, etc.)</span><i></i></div></div>`;
// SEO tertutup (DOMAIN / URL terbuka seperti saat tab Settings dibuka) atau terbuka; rekam-layar.mjs menukar keduanya.
const tutup = `${acc("Globe", "DOMAIN / URL", false)}`;
const seo = `<div id="seo-wrap">${tutup}${acc("Search", "SEO &amp; PAGE IDENTITY", false, "seo", `<div id="seo-isi" style="display:none">${seoIsi}</div>`)}
${acc("ChartColumn", "ANALYTICS SETTINGS", false)}${acc("Users", "PAGE MANAGEMENT", false)}${acc("CodeXml", "ADVANCED SETTINGS", false)}</div>
<script>(() => {
  const $ = (id) => document.getElementById(id);
  const ikut = () => { $("g-j").textContent = $("s-j").textContent = $("judul").value; $("g-d").textContent = $("s-d").textContent = $("desk").value; };
  $("judul").addEventListener("input", ikut); $("desk").addEventListener("input", ikut);
  window.__seo = { buka() { const a = $("seo"); a.classList.add("buka"); $("seo-isi").style.display = ""; a.querySelector(".k > svg").outerHTML = ${JSON.stringify(ik(L.ChevronUp, 16, "#7c899b"))}; return true; },
    gambar() { $("seo").classList.add("ada"); return true; }, arah(on) { $("seo").classList.toggle("arah", on); return true; },
    gulir(id, y) { const w = $("seo-wrap"); w.scrollTop += $(id).getBoundingClientRect().top - w.getBoundingClientRect().top - y; return true; } };
})();</script>`;

// Editor replika dengan tab Settings berisi SEO & PAGE IDENTITY; o = editor(o) dari nk-buat-halaman (tab: "Settings").
// locateSocialPreview = selektor host Scalev asli (nikahkit/src/host/scalev.js).
export function editorSeo(o) {
  const html = editor({ ...o, tab: "Settings" });
  const asli = "locateSocialPreview: () => null";
  if (!html.includes(asli) || !html.includes('<div class="region">')) throw new Error("editor replika berubah bentuk");
  return html.replace(asli, `locateSocialPreview: () => document.querySelector("#studio-editor-sidebar input#metaThumbnail2")?.closest("fieldset")?.parentElement ?? null`)
    .replace('<div class="region">', '<div class="region">' + css + seo);
}
