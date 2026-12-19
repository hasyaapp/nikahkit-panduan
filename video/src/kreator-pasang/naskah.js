// Naskah narasi "Kreator Nikahin: Pasang NikahKit" (Kreator yang sudah bergabung ke bisnis Nikahin, sebelum Buat halaman
// undangan). Layar = layar nk-pasang-ekstensi; peragaan berhenti di kartu NikahKit di halaman Extensions, karena halaman
// undangan baru dibuat di video sesudahnya. Dicocokkan dengan halaman pasang asli (nikahkit/store/pasang/pasang.html: Unduh
// NikahKit, masuk Google), tautan Pasang NikahKit di papan nikahin.id/kreator-nikahin, dan aturan masuk Kreator (email yang
// didaftarkan tim Nikahin, seperti kreator-masuk). Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya: `node alat/kira.mjs kreator-pasang`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu memasang NikahKit di Google Chrome, mulai dari mengunduh sampai NikahKit terpasang."],
  ["apa", "NikahKit adalah ekstensi Chrome, yaitu alat tambahan di editor halaman Scalev. Dengan alat inilah kamu mengisi undangan klien di bisnis Nikahin."],
  ["perlu", "Kamu perlu laptop atau komputer dengan Google Chrome. NikahKit tidak bisa dipasang di HP."],
  ["halaman", "Pertama, buka halaman Cara pasang NikahKit di Chrome. Caranya, klik Pasang NikahKit di papan Kursi Kreator, di bawah tombol Buka Landing Pages."],
  ["unduh", "Klik tombol Unduh NikahKit."],
  ["google", "Halaman Google terbuka. Klik akun Google yang emailnya didaftarkan tim Nikahin, sama dengan akun Scalev-mu."],
  ["email", "Pakai email yang sama saat masuk ke NikahKit nanti, karena paket Kreator-mu terhubung ke email itu. Kamu tidak perlu membeli paket."],
  ["mulai", "Kamu kembali ke halaman tadi, dan unduhan ZIP NikahKit dimulai."],
  ["folder", "Klik ikon unduhan di kanan atas Chrome, lalu klik ikon folder di sebelah nama file. Folder Unduhan terbuka."],
  ["bungkus", "File ZIP itu masih terbungkus, jadi harus diekstrak dulu supaya bisa dipakai Chrome."],
  ["mac", "Di Mac, cukup klik dua kali file ZIP-nya. Folder NikahKit langsung muncul."],
  ["windows", "Di Windows, klik kanan file ZIP, pilih Extract All, lalu klik Extract. Buka folder hasilnya, di dalamnya ada folder NikahKit."],
  ["isi", "Buka folder NikahKit. Di dalamnya harus ada file manifest, dan beberapa file lain."],
  ["pindah", "Sekarang seret folder NikahKit ke folder Dokumen."],
  ["kenapa", "Kenapa? Chrome menjalankan NikahKit dari folder ini. Kalau foldernya terhapus, NikahKit ikut hilang dari Chrome."],
  ["alamat", "Berikutnya, pasang di Chrome. Klik kolom alamat, ketik chrome://extensions, lalu tekan Enter."],
  ["dev", "Halaman Extensions terbuka. Di kanan atas, nyalakan Developer mode sampai berwarna biru, supaya muncul tombol untuk memasang dari folder."],
  ["load", "Klik Load unpacked. Di Chrome berbahasa Indonesia, namanya Muat yang belum dibuka."],
  ["pilih", "Jendela pemilih folder terbuka. Masuk ke Dokumen, lalu klik sekali folder NikahKit. Jangan masuk ke dalamnya, dan jangan pilih file ZIP-nya."],
  ["select", "Klik Select."],
  ["kartu", "Kartu NikahKit muncul dengan sakelar biru yang menyala. Artinya NikahKit sudah terpasang."],
  ["tab", "Nanti, saat kamu membuka editor halaman undangan di bisnis Nikahin, tab NikahKit muncul di samping Settings."],
  ["hasil", "NikahKit siap dipakai."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
