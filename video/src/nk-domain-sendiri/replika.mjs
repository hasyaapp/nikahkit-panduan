// Replika HTML semua layar video Pakai domain sendiri (keputusan founder 30 Nov: replika dengan data contoh, tanpa akun asli),
// isi jendela Chrome 1280 x 715. Undangan contoh di alamat bawaan dan alamat domain sendiri; penyedia domain umum (hasil cari
// namabrand.com, halaman Nameserver), seperti adegan scalev-domain-beli / scalev-domain-cloudflare (panduan/anim/scenes/
// 02-scalev.mjs); Cloudflare (Sign up, petunjuk nameserver, DNS Records, Add record) dengan label Cloudflare, tata letak
// umum, bukan diukur. Dasbor Scalev bisnis pemilik Rina WO: sidebar dan bilah atas dari kreator-buat-halaman/replika.mjs;
// Settings dan Domain (submenu, tabel, dialog Tambah Domain) dari ukuran 14 Okt di panduan/anim/ui/scalev.mjs, kolom digeser
// ke lebar 1280. Sesudah Save (baris Verifikasi dan kode DNS) dan sesudah Verifikasi tidak diamati: umum.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as L from "lucide-react";

const ik = (Ikon, size = 20, color = "currentColor", sw = 2) => renderToStaticMarkup(createElement(Ikon, { size, color, strokeWidth: sw }));
const halaman = (css, body) => `<!doctype html><html lang="id"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Roboto+Mono:wght@400;500&family=Inter:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}html,body{margin:0;width:1280px;height:715px;overflow:hidden;font-family:Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.row{display:flex;align-items:center}svg{display:block;flex:none}${css}</style></head><body>${body}</body></html>`;
export const NS = ["ana.ns.cloudflare.com", "bob.ns.cloudflare.com"];
export const IP = "203.0.113.10";

// ---- Undangan contoh (alamat bawaan lalu domain sendiri; isinya sama) ----
const undangan = halaman(`body{background:#f7f1e8;color:#5a4632;text-align:center}
.k{position:absolute;left:340px;top:40px;width:600px;height:635px;border:1px solid #e2d3bd;border-radius:300px 300px 16px 16px;background:#fffaf3}
.k small{display:block;margin-top:150px;font:500 15px Inter;letter-spacing:.3em;color:#a08a6c}
.k h1{margin:22px 0 0;font:600 76px/1 "Cormorant Garamond",serif;color:#5a4632}.k .d{margin-top:26px;font:italic 500 24px "Cormorant Garamond",serif;color:#8a7356}
.k .b{display:inline-block;margin-top:44px;padding:14px 34px;border-radius:999px;background:#8a6a45;color:#fff;font:600 15px Inter}
.k .t{margin-top:40px;font:400 14px Inter;color:#a08a6c}`,
`<div class="k"><small>THE WEDDING OF</small><h1>Rani &amp; Dimas</h1><div class="d">Sabtu, 12 Desember 2026</div><div class="b">Buka Undangan</div>
<div class="t">Kepada Yth. Bapak/Ibu/Saudara/i</div></div>`);

// ---- Penyedia domain (umum): hasil cari domain, Nameserver ----
const regCss = `body{background:#f4f6f9;color:#1d2433;font-family:Inter,Roboto,sans-serif}
.top{height:60px;background:#fff;border-bottom:1px solid #e3e7ee;display:flex;align-items:center;padding:0 40px;gap:10px;font-weight:700;font-size:17px;color:#2f6fde}
.top nav{margin-left:auto;display:flex;gap:30px;font-weight:500;font-size:14px;color:#4b5565}
.w{position:absolute;left:240px;width:800px}.kartu{background:#fff;border:1px solid #e3e7ee;border-radius:10px}
.btn{background:#2f6fde;color:#fff;font-weight:600;font-size:15px;border-radius:8px;display:grid;place-items:center}`;
const regTop = `<div class="top">${ik(L.Globe, 22, "#2f6fde")}Penyedia domain<nav><span>Domain</span><span>Hosting</span><span>Email</span><span>Akun saya</span></nav></div>`;
const regCari = halaman(regCss + `.cari{top:96px;height:52px;display:flex;gap:10px}.cari .in{flex:1;background:#fff;border:1px solid #c9ced6;border-radius:8px;display:flex;align-items:center;gap:10px;padding:0 16px;font-size:16px}
.cari .btn{width:110px}.has{top:176px;height:104px;padding:0 24px;display:flex;align-items:center}.has b{font-size:21px}.has .ok{font-size:13px;color:#15803d;font-weight:600;display:flex;gap:6px;align-items:center;margin-top:6px}
.has .h{margin-left:auto;text-align:right;margin-right:22px}.has .h b{font-size:18px}.has .h small{display:block;font-size:12px;color:#8a93a3}.has .btn{width:116px;height:46px}
.add{top:300px;padding:18px 24px}.add h3{margin:0 0 12px;font-size:14px;color:#4b5565;font-weight:600}.op{display:flex;align-items:center;gap:14px;padding:12px 0}.op+.op{border-top:1px solid #eef1f5}
.cb{width:20px;height:20px;border:2px solid #9aa3b2;border-radius:4px}.op b{font-size:15px;font-weight:600}.op span{font-size:13px;color:#6b7485}.op i{margin-left:auto;font-style:normal;font-size:14px;color:#4b5565}
.lain{top:476px;padding:16px 24px}.lain div{display:flex;justify-content:space-between;font-size:15px;padding:9px 0;color:#4b5565}`,
regTop + `<div class="w cari"><div class="in">${ik(L.Search, 18, "#6b7485")}namabrand.com</div><div class="btn">Cari</div></div>
<div class="w kartu has" id="hasil"><div><b>namabrand.com</b><div class="ok">${ik(L.CircleCheck, 15, "#15803d")}Tersedia</div></div><div class="h"><b>Rp150.000</b><small>per tahun</small></div><div class="btn" id="beli">Beli</div></div>
<div class="w kartu add" id="tambahan"><h3>Tambahan (opsional)</h3>
<div class="op" id="hosting"><span class="cb"></span><div><b>Hosting</b><br><span>Ruang server untuk website</span></div><i>Rp25.000/bulan</i></div>
<div class="op"><span class="cb"></span><div><b>Email bisnis</b><br><span>Email dengan nama domainmu</span></div><i>Rp15.000/bulan</i></div></div>
<div class="w kartu lain"><div><span>namabrand.id</span><span>Rp230.000</span></div><div><span>namabrand.net</span><span>Rp185.000</span></div></div>`);
const regNs = (ok) => halaman(regCss + `.sb{position:absolute;left:40px;top:96px;width:180px;font-size:14px;color:#4b5565}.sb div{padding:10px 14px;border-radius:8px}.sb .on{background:#e8f0fd;color:#2f6fde;font-weight:600}
.w{left:250px;width:760px}h2{position:absolute;left:250px;top:84px;margin:0;font-size:24px}.ns{top:136px;padding:24px}.ns h3{margin:0 0 6px;font-size:18px}.ns p{margin:0 0 18px;font-size:13px;color:#6b7485}
.rd{display:flex;gap:26px;font-size:14px;margin-bottom:20px}.rd span{display:flex;align-items:center;gap:8px}.rd i{width:18px;height:18px;border-radius:50%;border:2px solid #9aa3b2}.rd i.on{border:5px solid #2f6fde}
.f{margin-bottom:14px}.f label{display:block;font-size:13px;font-weight:600;color:#4b5565;margin-bottom:6px}.f div{width:520px;height:46px;border:1px solid #c9ced6;border-radius:8px;display:flex;align-items:center;padding:0 14px;font:16px "Roboto Mono",monospace}
.btn{width:120px;height:44px;margin-top:10px}.sukses{top:${ok ? 516 : 0}px;display:${ok ? "flex" : "none"};align-items:center;gap:10px;padding:14px 18px;background:#ecfdf3;border:1px solid #abefc6;border-radius:10px;color:#067647;font-size:15px;font-weight:600}`,
regTop + `<div class="sb"><div>Ringkasan</div><div class="on">Nameserver</div><div>DNS</div><div>Perpanjang</div></div><h2>namabrand.com</h2>
<div class="w kartu ns" id="kartu"><h3>Nameserver</h3><p>Nameserver menentukan tempat pengaturan DNS domain ini.</p>
<div class="rd"><span><i></i>Nameserver bawaan</span><span><i class="on"></i>Nameserver lain</span></div>
<div id="isian">${NS.map((v, k) => `<div class="f"><label>Nameserver ${k + 1}</label><div>${v}</div></div>`).join("")}</div><div class="btn" id="simpan">Simpan</div></div>
<div class="w sukses" id="sukses">${ik(L.CircleCheck, 20, "#067647")}Nameserver berhasil disimpan.</div>`);

// ---- Cloudflare: Sign up, petunjuk nameserver, DNS Records, Add record ----
const CFO = "#f38020", CFB = "#0051c3";
const awan = (w) => `<svg width="${w}" height="${w * 0.45}" viewBox="0 0 40 18"><path d="M8 17 a7 7 0 0 1 2-13 a10 10 0 0 1 19 3 a5 5 0 0 1 4 10 z" fill="${CFO}"/></svg>`;
const cfSign = halaman(`body{background:#fff;color:#1d1d1d;font-family:Inter,sans-serif}
.l{position:absolute;left:0;top:0;bottom:0;width:560px;background:#fbf3ec;padding:150px 64px}.l h2{font-size:30px;margin:0 0 18px;line-height:1.25}.l p{font-size:15px;color:#555;line-height:1.6;margin:0}
.f{position:absolute;left:700px;top:96px;width:420px}.logo{display:flex;align-items:center;gap:10px;font-size:22px;font-weight:700}.f h1{font-size:26px;margin:30px 0 22px}
.f label{display:block;font-size:14px;font-weight:600;margin:16px 0 6px}.in{height:44px;border:1px solid #b6b6b6;border-radius:6px;display:flex;align-items:center;padding:0 12px;font-size:15px}
.b{margin-top:26px;height:46px;border-radius:6px;background:${CFB};color:#fff;font-weight:600;display:grid;place-items:center}.s{margin-top:20px;font-size:14px;color:#555}.s b{color:${CFB};font-weight:500}`,
`<div class="l"><h2>Get started with Cloudflare</h2><p>Make your websites faster and more secure.</p></div>
<div class="f"><div class="logo">${awan(48)}CLOUDFLARE</div><h1>Create an account</h1>
<label>Email</label><div class="in" id="email">rina.wo@example.com</div><label>Password</label><div class="in">••••••••••••</div>
<div class="b" id="daftar">Sign up</div><div class="s">Already have an account? <b>Log in</b></div></div>`);
const cfCss = `body{background:#f2f2f2;color:#1d1d1d;font-family:Inter,sans-serif}
.top{position:absolute;left:0;right:0;top:0;height:52px;background:#fff;border-bottom:1px solid #e1e1e1;display:flex;align-items:center;padding:0 18px;gap:10px;font-weight:700;font-size:15px}
.top .r{margin-left:auto;display:flex;gap:22px;font-weight:400;font-size:13px;color:#444;align-items:center}.top .av{width:28px;height:28px;border-radius:50%;background:#e1e1e1}
.sb{position:absolute;left:0;top:52px;bottom:0;width:232px;background:#fff;border-right:1px solid #e1e1e1;padding:14px 10px;font-size:14px;color:#363636}
.sb .z{display:flex;align-items:center;gap:8px;font-weight:600;padding:8px 10px 14px;border-bottom:1px solid #eee;margin-bottom:8px}
.sb .m{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:6px}.sb .s{padding:7px 10px 7px 38px;border-radius:6px}.sb .on{background:#e8eefa;color:${CFB};font-weight:600}
.isi{position:absolute;left:232px;right:0;top:52px;bottom:0;padding:24px 32px}h1{font-size:24px;margin:0;font-weight:600}.sub{font-size:14px;color:#555;margin:6px 0 20px}
.card{background:#fff;border:1px solid #dcdcdc;border-radius:6px}`;
const cfSide = (dns) => `<div class="top">${awan(40)}<span>namabrand.com</span><div class="r"><span>Support</span><span>English</span><span class="av"></span></div></div>
<div class="sb"><div class="z">${ik(L.Globe, 16, "#555")}namabrand.com</div>${[["House", "Overview"], ["ChartLine", "Analytics &amp; logs"], ["Network", "DNS"]].map(([i, t]) =>
  `<div class="m"${t === "DNS" ? ' id="m-dns"' : ""}>${ik(L[i], 16, "#555")}${t}</div>`).join("")}
${dns ? `<div class="s on" id="m-records">Records</div><div class="s">Settings</div>` : ""}
${[["Mail", "Email"], ["Lock", "SSL/TLS"], ["Shield", "Security"], ["Zap", "Speed"], ["Database", "Caching"], ["Code", "Workers Routes"], ["ListFilter", "Rules"]].map(([i, t]) =>
  `<div class="m">${ik(L[i], 16, "#555")}${t}</div>`).join("")}</div>`;
const cfNs = halaman(cfCss + `.st{display:inline-flex;align-items:center;gap:6px;font-size:13px;background:#fff4e5;color:#a15c00;border-radius:12px;padding:3px 10px;margin-top:10px}
.lk{padding:22px 24px;margin-top:18px}.lk h3{margin:0 0 4px;font-size:16px}.lk p{margin:0 0 14px;font-size:14px;color:#555}.n{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid #eee}
.n .k{width:26px;height:26px;border-radius:50%;background:#e8eefa;color:${CFB};display:grid;place-items:center;font-weight:600;font-size:13px;flex:none}.n b{font-size:15px;font-weight:600}.n span{font-size:13px;color:#555}
.ns{display:flex;align-items:center;gap:12px;margin-top:10px;width:470px;height:42px;border:1px solid #dcdcdc;border-radius:6px;padding:0 12px;font:15px "Roboto Mono",monospace}.ns i{margin-left:auto;font:500 13px Inter;color:${CFB};font-style:normal;display:flex;gap:5px;align-items:center}`,
cfSide(false) + `<div class="isi"><h1>namabrand.com</h1><div class="st">${ik(L.Clock, 14, "#a15c00")}Pending nameserver update</div>
<div class="card lk"><h3>Update your nameservers to activate Cloudflare</h3><p>Follow these steps at your registrar.</p>
<div class="n"><span class="k">1</span><div><b>Log in to your registrar account</b><br><span>Find the nameserver settings for namabrand.com.</span></div></div>
<div class="n"><span class="k">2</span><div><b>Remove your current nameservers</b></div></div>
<div class="n" id="langkah3"><span class="k">3</span><div><b>Add Cloudflare's nameservers</b><div id="ns">${NS.map((v) => `<div class="ns">${v}<i>${ik(L.Copy, 14, CFB)}Click to copy</i></div>`).join("")}</div></div></div></div></div>`);
// Tabel DNS Records; form: null | { isi, dnsOnly }; baru = record undangan sudah tersimpan.
const REC = [["A", "namabrand.com", "203.0.113.20", true], ["CNAME", "www", "namabrand.com", true]];
const proxy = (on) => `<span style="display:inline-flex;align-items:center;gap:6px">${awan(22).replace(CFO, on ? CFO : "#9e9e9e")}${on ? "Proxied" : "DNS only"}</span>`;
const cfDns = (o = {}) => halaman(cfCss + `.bar{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #e5e5e5}.cari{width:320px;height:36px;border:1px solid #b6b6b6;border-radius:6px;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:14px;color:#777}
.add{margin-left:auto;height:36px;padding:0 16px;border-radius:6px;background:${CFB};color:#fff;font-weight:600;font-size:14px;display:flex;align-items:center;gap:6px}
.form{margin:14px 16px;border:1px solid #cdd8ee;background:#f6f9fe;border-radius:6px;padding:14px 16px}.fr{display:flex;gap:14px;align-items:flex-start}.fr label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
.fr .in{height:38px;border:1px solid #b6b6b6;border-radius:6px;background:#fff;display:flex;align-items:center;padding:0 10px;font-size:14px}.fr .ph{color:#8a8a8a}
.tg{display:flex;align-items:center;gap:10px;height:38px;font-size:14px}.sw{width:40px;height:22px;border-radius:11px;position:relative}.sw::after{content:"";position:absolute;top:3px;width:16px;height:16px;border-radius:50%;background:#fff}
.sw.on{background:${CFO}}.sw.on::after{left:21px}.sw.off{background:#9e9e9e}.sw.off::after{left:3px}.fb{display:flex;justify-content:flex-end;gap:10px;margin-top:12px}.fb span{height:36px;padding:0 18px;border-radius:6px;display:grid;place-items:center;font-size:14px;font-weight:600}
table{width:100%;border-collapse:collapse;font-size:14px}th{text-align:left;font-weight:600;font-size:13px;color:#444;background:#fafafa;padding:10px 16px;border-bottom:1px solid #e5e5e5}td{padding:12px 16px;border-bottom:1px solid #eee}
tr.baru td{background:#f1f8ee}td.e{color:${CFB};font-weight:500}`,
cfSide(true) + `<div class="isi"><h1>DNS Records</h1><div class="sub">DNS management for <b>namabrand.com</b></div><div class="card">
<div class="bar"><div class="cari">${ik(L.Search, 16, "#777")}Search DNS Records</div><div class="add" id="add">${ik(L.Plus, 16, "#fff")}Add record</div></div>
${o.form ? `<div class="form" id="form"><div class="fr"><div id="f-type"><label>Type</label><div class="in" style="width:110px;justify-content:space-between">A${ik(L.ChevronDown, 16, "#555")}</div></div>
<div id="f-name"><label>Name (required)</label><div class="in${o.form.isi ? "" : " ph"}" style="width:220px">${o.form.isi ? "undangan" : "Use @ for root"}</div></div>
<div id="f-ip"><label>IPv4 address (required)</label><div class="in${o.form.isi ? "" : " ph"}" style="width:220px;font-family:${o.form.isi ? "'Roboto Mono',monospace" : "inherit"}">${o.form.isi ? IP : "Enter IPv4 address"}</div></div>
<div id="f-proxy"><label>Proxy status</label><div class="tg"><span class="sw ${o.form.dnsOnly ? "off" : "on"}" id="toggle"></span>${o.form.dnsOnly ? "DNS only" : "Proxied"}</div></div>
<div><label>TTL</label><div class="in" style="width:96px;justify-content:space-between">Auto${ik(L.ChevronDown, 16, "#555")}</div></div></div>
<div class="fb"><span style="color:${CFB}">Cancel</span><span id="save" style="background:${CFB};color:#fff">Save</span></div></div>` : ""}
<table><tr><th>Type</th><th>Name</th><th>Content</th><th>Proxy status</th><th>TTL</th><th>Actions</th></tr>
${(o.baru ? [["A", "undangan", IP, false, true], ...REC] : REC).map(([ty, n, c, p, b]) => `<tr${b ? ' class="baru" id="baru"' : ""}><td>${ty}</td><td>${n}</td><td>${c}</td><td>${proxy(p)}</td><td>Auto</td><td class="e">Edit ${ik(L.ChevronDown, 14, CFB).replace("<svg", '<svg style="display:inline;vertical-align:-2px"')}</td></tr>`).join("")}
</table></div></div>`);

// ---- Scalev: dasbor bisnis pemilik Rina WO (sidebar, bilah atas), Settings, Domain ----
const SV = { line: "#e6e6e6", text: "#5b6675", ink: "#1a1a1a", on: "#008ecb", onBg: "#f0faff", grey: "#656565", dark: "#3d3d3d", page: "#f3f5f9", blue: "#048bc5",
  field: "#dbdfe5", fieldBg: "#f8f9fb", mute: "#8d8b8f", off: "#b3b2b4", sky: "#0899cf", sub: "#5b6675", tx: "#414042", title: "#0f161e" };
const MENU = [["House", "Home"], ["ShoppingCart", "Orders"], ["Package", "Products"], ["Users", "Customers"], ["FileText", "Landing Pages"], ["Route", "Checkout Flows"], ["Store", "Stores"], ["ChartColumn", "Analytics"]];
const merek = (bg, isi) => `<span style="width:16px;height:16px;border-radius:50%;background:${bg};display:grid;place-items:center">${isi}</span>`;
const svCss = `body{background:${SV.page};color:${SV.ink}}
.sb{position:absolute;left:0;top:0;bottom:0;width:256px;background:#fff;border-right:1px solid ${SV.line}}
.biz{position:absolute;left:0;top:0;width:255px;height:60px;border-bottom:1px solid ${SV.line}}
.biz .a{position:absolute;left:16px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SV.dark};color:#fff;display:grid;place-items:center;font-size:14px;font-weight:600}
.biz b{position:absolute;left:62px;top:12px;font-size:14px;font-weight:600;color:${SV.dark}}.biz small{position:absolute;left:62px;top:31px;font-size:12px;color:${SV.grey};display:flex;align-items:center;gap:4px}
.biz small i{font-style:normal;font-weight:500;color:#464646}.biz .ud{position:absolute;left:221px;top:19.5px}
.cari{position:absolute;left:12.5px;top:72.5px;width:230px;height:39px;border:1px solid ${SV.line};border-radius:6px;background:#f7f8f8;display:flex;align-items:center;gap:9px;padding:0 12px;font-size:13px;color:#989898}
.m{position:absolute;left:8px;width:239px;height:37px;border-radius:6px;display:flex;align-items:center;gap:12px;padding-left:10px;font-size:14px;color:${SV.text}}.m.on{background:${SV.onBg};color:${SV.on}}
.tb{position:absolute;left:256px;right:0;top:0;height:60px;background:#fff;border-bottom:1px solid ${SV.line}}
.tb h1{position:absolute;left:24px;top:0;margin:0;line-height:60px;font-size:19px;font-weight:700;color:${SV.ink}}
.ref{position:absolute;left:647px;top:12px;width:146px;height:35px;border:1px solid ${SV.field};border-radius:6px;background:${SV.onBg};color:${SV.blue};font-size:13px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:6px}
.mata{position:absolute;left:804px;top:12px;width:35px;height:35px;border:1px solid ${SV.line};border-radius:6px;display:grid;place-items:center}
.sek{position:absolute;top:18px;width:1px;height:22px;background:${SV.line}}
.lng{position:absolute;left:878px;top:18px}.lng i{position:absolute;left:14px;top:-11px;background:#df0e03;color:#fff;font:700 10px Roboto;font-style:normal;border-radius:9px;width:19.5px;height:18px;display:grid;place-items:center}
.av{position:absolute;left:932px;top:11.5px;width:36px;height:36px;border-radius:50%;background:${SV.onBg};color:${SV.blue};display:grid;place-items:center;font-size:12px;font-weight:700}
.chev{position:absolute;left:977px;top:21px}
.subm{position:absolute;left:280px;top:83px;width:200px;height:610px;background:#fff}.si{position:absolute;left:24px;width:150px;height:28px;border-radius:4px;padding-left:10px;line-height:28px;font-size:13px;font-weight:500;color:${SV.off}}
.si.on{background:${SV.fieldBg};color:${SV.tx}}.konten{position:absolute;left:496px;top:83px;width:760px;height:610px;background:#fff}
.veil{position:absolute;inset:0;background:rgba(15,23,42,.45)}`;
function dasbor(aktif, judul, isi) {
  const baris = MENU.map(([i, t], k) => `<div class="m${t === aktif ? " on" : ""}" style="top:${126 + k * 37}px">${ik(L[i], 16, t === aktif ? SV.on : SV.text, 1.8)}${t}</div>`).join("") +
    [["Video", "Tutorials", 94], ["Settings", "Settings", 57]].map(([i, t, up]) => `<div class="m${t === aktif ? " on" : ""}" id="m-${t.toLowerCase()}" style="top:${715 - up}px">${ik(L[i], 16, t === aktif ? SV.on : SV.text, 1.8)}${t}</div>`).join("");
  return `<div class="sb"><div class="biz"><div class="a">R</div><b>Rina WO</b><small>Powered by ${merek("#2d8ceb", ik(L.Check, 9, "#fff", 3))}<i>Scalev</i></small>
<span class="ud">${ik(L.ChevronsUpDown, 20, SV.grey, 1.6)}</span></div><div class="cari">${ik(L.Search, 16, "#989898")}Search menu...</div>${baris}</div>
<div class="tb"><h1>${judul}</h1><div class="ref">${ik(L.Link, 15, SV.blue)}Referral Program</div><div class="mata">${ik(L.Eye, 18, SV.text)}</div><span class="sek" style="left:820px"></span>
<div class="lng">${ik(L.Bell, 22, SV.dark)}<i>3</i></div><span class="sek" style="left:917px"></span><div class="av">R</div><span class="chev">${ik(L.ChevronDown, 18, SV.text, 1.6)}</span></div>${isi}`;
}
const garis = (w, h = 10, mb = 22) => `<div style="width:${w}px;height:${h}px;border-radius:${h / 2}px;background:#e9edf2;margin-bottom:${mb}px"></div>`;
const homeIsi = `<div style="position:absolute;left:280px;right:24px;top:84px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[0, 1, 2].map(() =>
  `<div style="background:#fff;border:1px solid #e5e8ec;border-radius:6px;height:120px;padding:24px 20px">${garis(120)}${garis(200, 18)}${garis(150)}</div>`).join("")}</div>
<div style="position:absolute;left:280px;right:24px;top:228px;height:400px;background:#fff;border:1px solid #e5e8ec;border-radius:6px;padding:36px 24px">${[520, 380, 600, 300, 460, 340].map((w) => garis(w, 10, 42)).join("")}</div>`;
const SUB = ["Bisnis", "Verifikasi", "Anggota", "Peran", "Gudang", "Payment Methods", "Bank Transfer", "Discount Code", "Courier", "Analitik", "Privasi pelanggan",
  "Domain", "Integrations", "Billing", "Add-ons", "Bahasa", "Suppressed IPs", "Apps", "Developers", "Profil"];
const settings = (aktif, isi) => dasbor("Settings", "Settings", `<div class="subm">${SUB.map((n, k) =>
  `<div class="si${n === aktif ? " on" : ""}" id="sub-${n.toLowerCase().replace(/\W+/g, "-")}" style="top:${22 + k * 27.5}px">${n}</div>`).join("")}</div><div class="konten">${isi}</div>`);
const bisnisIsi = `<div style="padding:28px 32px"><div style="font-size:16px;font-weight:700;margin-bottom:28px">Bisnis</div>${[140, 420, 140, 420, 140, 300, 140, 420].map((w, k) => garis(w, k % 2 ? 36 : 10, k % 2 ? 26 : 12)).join("")}</div>`;
// Domain: judul, + Tambah Domain, jatah, tabel; o: { baru: "verifikasi" | "aktif" }.
const domCss = `.dh{position:absolute;left:16px;top:28px;display:flex;align-items:center;gap:14px;font-size:14px;color:${SV.dark}}.dh b{font-size:16px;color:#111827}.dh .t{color:${SV.sky};font-weight:500}
.th{position:absolute;top:92px;font-size:12px;font-weight:500;color:${SV.mute}}.dr{position:absolute;left:16px;width:728px;height:66px;border-radius:4px;background:${SV.fieldBg};font-size:14px}
.dr span{position:absolute;top:24px}.dr .n{left:16px;color:${SV.sky};font-weight:500;display:flex;align-items:center;gap:8px;top:22px}.dr .s{left:248px;color:${SV.sky}}.dr .h{left:368px;color:${SV.sky}}
.ak{left:588px;top:20px!important;background:#e3f2f1;color:#15c15d;font-size:12px;font-weight:500;border-radius:4px;padding:5px 6px}
.vf{left:588px;top:15px!important;width:100px;height:36px;border:1px solid ${SV.sky};border-radius:4px;color:${SV.sky};font-weight:500;display:grid;place-items:center;background:#fff}
.dns{position:absolute;left:16px;top:252px;width:728px;border:1px solid ${SV.line};border-radius:4px;padding:16px}.dns p{margin:0 0 12px;font-size:13px;color:${SV.sub}}
.dt{display:grid;grid-template-columns:120px 200px 1fr 30px;align-items:center;font-size:14px}.dt.h{background:${SV.fieldBg};border-radius:4px;height:36px;font-size:12px;font-weight:500;color:${SV.mute}}
.dt>*{padding-left:16px}.dt.r{height:52px;border-bottom:1px solid ${SV.line};font-family:"Roboto Mono",monospace;color:${SV.title}}`;
const domRow = (top, nama, status, id, ok) => `<div class="dr" id="${id}" style="top:${top}px"><span class="n">${nama}${ok ? ik(L.CircleCheck, 18, "#15c15d") : ""}</span><span class="s">Rina WO</span>
<span class="h">${status === "verifikasi" ? "-" : "Rina WO"}</span>${status === "verifikasi" ? `<span class="vf" id="verifikasi">Verifikasi</span>` : `<span class="ak" id="${id}-aktif">Aktif</span>`}</div>`;
const domainIsi = (o = {}) => `<div class="dh"><b>Domain</b><span class="t" id="tambah">+ Tambah Domain</span><span><b style="font-size:14px">${o.baru ? 1 : 0}</b> dari <b style="font-size:14px">3</b> jatah telah digunakan.</span></div>
${[["Nama Domain", 32], ["Store", 264], ["Homepage", 384], ["Status", 604]].map(([t, x]) => `<div class="th" style="left:${x}px">${t}</div>`).join("")}
${domRow(124, "tokomu.myscalev.com", "aktif", "bawaan")}${o.baru ? domRow(196, "undangan.namabrand.com", o.baru, "baru", o.baru === "aktif") : ""}
${o.baru === "verifikasi" ? `<div class="dns" id="dns"><p>Tambahkan record DNS berikut di pengelola DNS domainmu, lalu klik Verifikasi.</p>
<div class="dt h"><span>Type</span><span>Name</span><span>Target</span><span></span></div>
<div class="dt r" id="dns-baris"><span>A</span><span>undangan</span><span>${IP}</span><span>${ik(L.Copy, 15, SV.sub)}</span></div></div>` : ""}`;
const dialog = (ketik) => `<div class="veil"></div><div style="position:absolute;left:410px;top:249px;width:460px;height:217px;background:#fff;border-radius:4px;padding:16px;z-index:3" id="dialog">
<div style="font-size:16px;font-weight:700;color:${SV.tx}">Tambah Domain</div><div style="font-size:12px;color:${SV.sub};margin-top:8px">Masukkan domain pribadi Kamu di bawah ini.</div>
<div style="font-size:12px;font-weight:500;color:${SV.sub};margin-top:16px">Domain <span style="color:#e5484d">*</span></div>
<div id="isian" style="margin-top:8px;height:42px;border:1px solid ${ketik ? SV.sky : SV.field};border-radius:4px;background:${SV.fieldBg};display:flex;align-items:center;padding:0 14px;font-size:14px;color:${ketik ? SV.title : "#a7a7a7"}">${ketik ? "undangan.namabrand.com" : "Contoh: budi.contoh.com"}</div>
<div style="position:absolute;right:16px;bottom:16px;display:flex;gap:12px"><span style="width:65px;height:44px;border:1px solid #eaeaeb;border-radius:4px;display:grid;place-items:center;font-size:14px;font-weight:500;color:${SV.tx}">Cancel</span>
<span id="save" style="width:65px;height:44px;border-radius:4px;display:grid;place-items:center;font-size:14px;font-weight:500;background:${ketik ? SV.sky : "#f0f1f3"};color:${ketik ? "#fff" : SV.grey}">Save</span></div></div>`;
const dom = (o, extra = "") => halaman(svCss + domCss, settings("Domain", domainIsi(o)) + extra);

export const REPLIKA = {
  undangan, "reg-cari": regCari, "cf-daftar": cfSign, "cf-ns": cfNs, "reg-ns": regNs(false), "reg-ns-ok": regNs(true),
  "sv-home": halaman(svCss, dasbor("Home", "Home", homeIsi)), "sv-bisnis": halaman(svCss, settings("Bisnis", bisnisIsi)),
  "sv-domain": dom({}), "sv-dialog": dom({}, dialog(false)), "sv-dialog-isi": dom({}, dialog(true)), "sv-dns": dom({ baru: "verifikasi" }), "sv-aktif": dom({ baru: "aktif" }),
  "cf-dns": cfDns(), "cf-form": cfDns({ form: { isi: false } }), "cf-form-isi": cfDns({ form: { isi: true } }), "cf-form-dnsonly": cfDns({ form: { isi: true, dnsOnly: true } }),
  "cf-dns-baru": cfDns({ baru: true }),
};
// Kotak yang diukur di tiap replika (pemilih CSS).
const DOM = { domain: "#sub-domain", tambah: "#tambah", bawaan: "#bawaan" };
const FORM = { form: "#form", type: "#f-type", name: "#f-name", ip: "#f-ip", proxy: "#f-proxy", toggle: "#toggle", save: "#save" };
export const KOTAK_REPLIKA = {
  undangan: {}, "reg-cari": { hasil: "#hasil", beli: "#beli", hosting: "#hosting" }, "cf-daftar": { daftar: "#daftar", email: "#email" },
  "cf-ns": { ns: "#ns", langkah3: "#langkah3" }, "reg-ns": { isian: "#isian", simpan: "#simpan" }, "reg-ns-ok": { sukses: "#sukses" },
  "sv-home": { settings: "#m-settings" }, "sv-bisnis": DOM, "sv-domain": DOM, "sv-dialog": { isian: "#isian", dialog: "#dialog" },
  "sv-dialog-isi": { isian: "#isian", save: "#save" }, "sv-dns": { ...DOM, baru: "#baru", verifikasi: "#verifikasi", dns: "#dns", baris: "#dns-baris" },
  "sv-aktif": { baru: "#baru", aktif: "#baru-aktif" }, "cf-dns": { dns: "#m-dns", records: "#m-records", add: "#add" }, "cf-form": FORM, "cf-form-isi": FORM,
  "cf-form-dnsonly": FORM, "cf-dns-baru": { baru: "#baru" },
};
