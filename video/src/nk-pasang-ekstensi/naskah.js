// Naskah narasi "NikahKit: Unduh, ekstrak, dan pasang lewat Load unpacked", gaya awam dan berurutan seperti kreator-minta-kursi
// (alasan tiap langkah, apa sebelum dan sesudahnya). Dicocokkan dengan adegan gabung-ekstrak-zip, pasang-load-unpacked, dan
// gabung-tab-nikahkit-muncul (panduan/anim/scenes/01-gabung.mjs), gabung/pasang-ekstensi.mdx, dan halaman pasang asli
// (nikahkit/store/pasang/pasang.html). Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-pasang-ekstensi`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu memasang NikahKit di Google Chrome, mulai dari mengunduh sampai tab NikahKit muncul di editor Scalev."],
  ["apa", "NikahKit adalah ekstensi Chrome, yaitu alat tambahan yang muncul di editor halaman Scalev-mu."],
  ["perlu", "Kamu perlu laptop atau komputer dengan Google Chrome. NikahKit tidak bisa dipasang di HP."],
  ["halaman", "Pertama, buka halaman Cara pasang NikahKit di Chrome. Tautannya ada di panduan NikahKit."],
  ["unduh", "Klik tombol Unduh NikahKit."],
  ["google", "Halaman Google terbuka. Klik akun Google-mu. Untuk mengunduh cukup pakai akun Google, paketnya belum perlu dibeli."],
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
  ["scalev", "Terakhir, cek di Scalev. Buka app.scalev.com. Kalau editornya sudah terbuka dari tadi, muat ulang dulu."],
  ["lp", "Klik menu Landing Pages, lalu klik halaman undangan yang memakai HTML Mode."],
  ["belum", "Belum punya halaman HTML? Caranya ada di video Buat halaman undangan di Scalev."],
  ["tab", "Editor terbuka. Di deretan tab kiri atas, sekarang ada tab NikahKit di samping Settings. Klik tab itu."],
  ["gerbang", "Panel NikahKit menulis Masuk ke NikahKit, dengan tombol Masuk dengan Google. Artinya pemasangan berhasil."],
  ["hasil", "NikahKit sudah terpasang."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
