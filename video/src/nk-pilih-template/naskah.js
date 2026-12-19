// Naskah narasi "NikahKit: Pilih template", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan adegan
// editor-pilih-template dan editor-pilih-template-dipakai (panduan/anim/scenes/03-editor-konten.mjs),
// editor/pilih-template.mdx, dan label di nikahkit/src/ui (panels-style.jsx, panel-content.jsx, App.jsx). Satu baris = satu
// kalimat; id dipakai Video.jsx dan waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu
// `node alat/waktu.mjs nk-pilih-template`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu memilih template, yaitu desain undangan, untuk halaman undangan klienmu."],
  ["kenapa", "Template adalah langkah pertama. Tanpa template, halamannya masih kosong, dan menu seperti Konten belum bisa dipakai."],
  ["syarat", "Sebelumnya, halaman undangan sudah dibuat dan disimpan di Scalev. Caranya ada di video Buat halaman undangan di Scalev."],
  ["tab", "Buka editor halaman itu, lalu klik tab NikahKit."],
  ["panel", "Karena halamannya masih kosong, panel Template langsung terbuka."],
  ["pilihan", "Di atas panel ada dua pilihan, Template dan Marketing. Pastikan Template yang aktif, karena Marketing untuk halaman jualan usahamu, bukan undangan."],
  ["cari", "Di bawahnya ada kotak Cari dan tombol kategori, misalnya Adat atau Floral, untuk menyaring desain."],
  ["gulir", "Gulir ke bawah untuk melihat semua kartu. Gambar di kartu adalah tampilan asli template itu di HP."],
  ["pilih", "Sudah ketemu yang cocok? Klik kartunya satu kali, misalnya Kenang Krisan."],
  ["pasang", "Template langsung terpasang, dan pratinjau di kanan menampilkan undangan berisi data contoh."],
  ["dialog", "Kalau halaman sudah berisi kode lain, muncul pertanyaan Ganti isi halaman. Klik Ganti hanya kalau kode lamanya memang tidak dipakai lagi."],
  ["dipakai", "Sekarang kartu Kenang Krisan bertanda Dipakai, jadi kamu tahu desain mana yang sedang terpasang."],
  ["menu", "Menu Gaya, Audio, Lapisan, dan Konten di kolom kiri juga sudah bisa diklik."],
  ["ganti", "Tenang, template bisa diganti kapan saja. Isian seperti nama dan acara tetap ada saat desainnya diganti."],
  ["konten", "Sekarang ganti data contoh. Klik Konten."],
  ["catatan", "Catatan kuning di atas daftar menghitung isian yang masih contoh. Klik tombol di sebelahnya untuk langsung membuka bagian yang perlu diganti."],
  ["status", "Terakhir, lihat tulisan paling bawah kolom kiri, dan tunggu sampai tertulis Tersimpan."],
  ["simpan", "Lalu klik Simpan di kanan atas editor Scalev, supaya template pilihanmu ikut tersimpan di halaman."],
  ["ringkas", "Halaman undanganmu sudah punya desain, dan siap diisi data klien."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
