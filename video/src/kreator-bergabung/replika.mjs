// Replika HTML dasbor Scalev untuk video Bergabung ke bisnis Nikahin (data contoh, tanpa akun asli). Dasbor, Choose Business,
// dan menu Kreator dari kreator-terima-undangan/replika.mjs. Tawaran Bergabung ke Bisnis dari kreator-minta-kursi/replika.mjs
// (tawaran-bergabung.jpg); pesan nomor dipakai dari nomor-dipakai.jpg (teks dan letak di jendela 1280); Kirim kode OTP ke HP
// dari otp.jpg. Tidak diukur, label umum: jendela verifikasi WhatsApp dan Buat Bisnis Baru. Ukuran isi jendela 1280 x 715.
import * as L from "lucide-react";
import { chooseBusiness, HOME_KOSONG, HOME_NIKAHIN, ik, svHalaman } from "../kreator-terima-undangan/replika.mjs";

const NOMOR = "812-3456-7890";
const tawaran = ({ nomor = "", dipakai, otp } = {}) => `<div class="veil"></div><div class="dlg" id="tawaran" style="left:396px;top:57px;width:488px;height:600px;padding:20px 16px 16px">
<div style="position:absolute;right:16px;top:14px">${ik(L.X, 18, "#e0434b", 2.5)}</div>
<svg width="456" height="200" viewBox="0 0 456 200"><ellipse cx="236" cy="110" rx="170" ry="86" fill="#f4f5f7"/><rect x="150" y="30" width="230" height="140" rx="4" fill="#e5e7eb"/>
<rect x="168" y="48" width="38" height="40" fill="#f9fafb"/><rect x="216" y="48" width="38" height="40" fill="#f9fafb"/><rect x="264" y="48" width="38" height="40" fill="#f9fafb"/><rect x="312" y="48" width="38" height="40" fill="#f9fafb"/>
<rect x="216" y="104" width="134" height="7" fill="#d1d5db"/><rect x="216" y="118" width="134" height="7" fill="#d1d5db"/><rect x="88" y="150" width="160" height="40" fill="#d1d5db"/>
<rect x="86" y="74" width="66" height="84" rx="30" fill="#5aa9e6"/><circle cx="119" cy="60" r="14" fill="#f2c5a0"/><rect x="156" y="80" width="66" height="78" rx="30" fill="#3b8fd0"/><circle cx="189" cy="66" r="14" fill="#f2c5a0"/>
<rect x="126" y="136" width="26" height="18" rx="2" fill="#f6c23e"/><rect x="360" y="170" width="18" height="18" fill="#2f3e8f"/><circle cx="369" cy="160" r="10" fill="#5aa9e6"/></svg>
<div id="judul" style="text-align:center;font-size:22px;font-weight:700;color:#2d3748;margin-top:14px">Tawaran Bergabung ke Bisnis</div>
<div style="text-align:center;font-size:14px;color:#4a5568;margin-top:6px">Kamu telah di undang untuk bergabung menjadi staf anggota oleh</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:18px">${[["Tim Nikahin", "Pemilik Bisnis", "T"], ["Nikahin", "", "N"]].map(([a, b, c]) =>
  `<div style="background:#f5f7fa;border-radius:6px;height:60px;display:flex;align-items:center;padding:0 16px"><div style="flex:1"><div style="font-size:14px;font-weight:600;color:#2d3748">${a}</div>${b ? `<div style="font-size:12px;color:#718096;margin-top:3px">${b}</div>` : ""}</div><span style="width:30px;height:30px;border-radius:50%;background:#fff;border:1px solid #e2e8f0;display:grid;place-items:center;font-size:13px">${c}</span></div>`).join("")}</div>
<div id="kolom"><div style="font-size:12px;font-weight:500;color:#4a5568;margin-top:24px">Nomor Telepon Bisnis <span style="color:#e53e3e">*</span></div>
<div id="nomor" style="margin-top:8px;height:44px;border:2px solid ${nomor ? "#cbd5e0" : "#90cdf4"};border-radius:4px;display:flex;align-items:center;font-size:14px;color:#2d3748"><span style="padding:0 10px;display:flex;align-items:center;gap:6px;border-right:1px solid #cbd5e0;height:100%">🇮🇩 +62 ${ik(L.ChevronDown, 12, "#a0aec0")}</span><span style="padding:0 12px">${nomor}</span></div></div>
<div style="display:flex;align-items:center;justify-content:flex-end;gap:12px;margin-top:44px;font-size:14px"><span id="lewati" style="color:#a0aec0;margin-right:12px;padding:10px 0">Lewati</span>
<span style="background:#fdf2f2;color:#e53e3e;font-weight:500;height:40px;padding:0 16px;border-radius:4px;display:grid;place-items:center">Tolak Penawaran</span>
<span id="gabung" style="background:#4299d6;color:#fff;font-weight:500;height:40px;padding:0 16px;border-radius:4px;display:grid;place-items:center">Bergabung ke Bisnis</span></div>
<div style="display:flex;justify-content:flex-end;margin-top:14px"><span id="metode" style="color:#3b8fd0;font-size:14px">Metode verifikasi lain</span></div>
${otp ? `<div id="otp" style="position:absolute;right:16px;top:544px;width:174px;height:52px;background:#fff;border:1px solid #e2e8f0;border-radius:4px;box-shadow:0 6px 16px rgba(15,23,42,.14);display:flex;align-items:center;padding:0 16px;font-size:14px;color:#2d3748">Kirim kode OTP ke HP</div>` : ""}</div>
${dipakai ? `<div id="pesan" style="position:absolute;right:17px;top:17px;width:243px;padding:12px 40px 12px 50px;background:#fff5f5;border:2px solid #f56565;border-radius:4px;z-index:5;font-size:12.5px;line-height:16.5px;color:#2d3748;box-shadow:0 8px 20px rgba(15,23,42,.18)">
<span style="position:absolute;left:10px;top:12px;width:30px;height:30px;border-radius:4px;background:#e53e3e;display:grid;place-items:center">${ik(L.TriangleAlert, 18, "#fff", 2)}</span>business_phone: Business phone already exists in this business<span style="position:absolute;right:10px;top:10px">${ik(L.X, 14, "#2d3748", 2.5)}</span></div>` : ""}`;

const verifikasi = `<div class="veil"></div><div class="dlg" id="verif" style="left:420px;top:150px;width:440px;padding:32px 32px 28px;text-align:center">
<div style="width:64px;height:64px;border-radius:50%;background:#25d366;display:grid;place-items:center;margin:0 auto">${ik(L.MessageCircle, 34, "#fff", 2)}</div>
<div style="font-size:20px;font-weight:700;color:#2d3748;margin-top:18px">Verifikasi Nomor Telepon</div>
<div style="font-size:14px;line-height:21px;color:#4a5568;margin-top:10px">Verifikasi nomor <b>+62 ${NOMOR}</b> lewat WhatsApp untuk bergabung ke bisnis Nikahin.</div>
<div id="wa" style="margin-top:24px;height:44px;border-radius:6px;background:#25d366;color:#fff;font-size:15px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px">${ik(L.MessageCircle, 18, "#fff")}Verifikasi lewat WhatsApp</div>
<div style="margin-top:16px;font-size:14px;color:#3b8fd0">Metode verifikasi lain</div></div>`;

const buatBaru = `<div class="veil"></div><div class="dlg" id="buatBaru" style="left:400px;top:190px;width:480px;padding:22px 24px 24px">
<div style="font-size:18px;font-weight:600;color:#2d3748">Buat Bisnis Baru</div>
<div style="font-size:12px;font-weight:500;color:#4a5568;margin-top:22px">Nama Bisnis <span style="color:#e53e3e">*</span></div>
<div style="margin-top:8px;height:42px;border:1px solid #cbd5e0;border-radius:4px;background:#f6f9fc"></div>
<div style="display:flex;justify-content:flex-end;gap:12px;margin-top:28px;font-size:14px;font-weight:500">
<span id="cancel" style="height:40px;padding:0 18px;border:1px solid #d1d5db;border-radius:4px;display:grid;place-items:center;color:#374151">Cancel</span>
<span style="height:40px;padding:0 18px;border-radius:4px;display:grid;place-items:center;background:#4299d6;color:#fff">Buat Bisnis</span></div></div>`;

const NIKAHIN = { biz: "Nikahin" };
export const REPLIKA = {
  "scalev-home": svHalaman({ biz: "Pilih Bisnis" }, HOME_KOSONG),
  "scalev-pilih": svHalaman({ biz: "Pilih Bisnis", buka: true }, HOME_KOSONG, chooseBusiness()),
  "scalev-pilih-tip": svHalaman({ biz: "Pilih Bisnis", buka: true }, HOME_KOSONG, chooseBusiness(true)),
  "tawaran-kosong": svHalaman(NIKAHIN, HOME_NIKAHIN, tawaran()),
  "tawaran-isi": svHalaman(NIKAHIN, HOME_NIKAHIN, tawaran({ nomor: NOMOR })),
  "tawaran-dipakai": svHalaman(NIKAHIN, HOME_NIKAHIN, tawaran({ nomor: NOMOR, dipakai: true })),
  "tawaran-otp": svHalaman(NIKAHIN, HOME_NIKAHIN, tawaran({ nomor: NOMOR, otp: true })),
  verifikasi: svHalaman(NIKAHIN, HOME_NIKAHIN, verifikasi),
  nikahin: svHalaman(NIKAHIN, HOME_NIKAHIN),
  buat: svHalaman({ biz: "Buat Bisnis" }, HOME_KOSONG),
  "buat-baru": svHalaman({ biz: "Buat Bisnis" }, HOME_KOSONG, buatBaru),
};
const TW = { tawaran: "#tawaran", judul: "isi:#judul", kolom: "#kolom", nomor: "#nomor", lewati: "#lewati", gabung: "#gabung", metode: "#metode" };
export const KOTAK_REPLIKA = {
  "scalev-home": { biz: "#biz" }, "scalev-pilih": { choose: "#choose", nikahin: "#nikahin", tanya: "#tanya" }, "scalev-pilih-tip": { tip: "#tip", tanya: "#tanya", nikahin: "#nikahin" },
  "tawaran-kosong": TW, "tawaran-isi": TW, "tawaran-dipakai": { ...TW, pesan: "#pesan" }, "tawaran-otp": { ...TW, otp: "#otp" },
  verifikasi: { verif: "#verif", wa: "#wa" },
  nikahin: { biz: "#biz", home: "#menu-home", landing: "#menu-landing-pages", buku: "#menu-buku-tamu", checkout: "#menu-checkout-flows" },
  buat: { biz: "#biz" }, "buat-baru": { dialog: "#buatBaru", cancel: "#cancel" },
};
