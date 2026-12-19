// Naskah narasi "NikahKit: Atur urutan bagian di Lapisan", gaya awam dan berurutan seperti kreator-minta-kursi (member,
// bisnis Scalev sendiri). Dicocokkan dengan adegan editor-lapisan-urutan (panduan/anim/scenes/04-editor-gaya.mjs) dan
// editor/lapisan.mdx; label dari nikahkit/src/ui/panels-structure.jsx (SectionPanel) dan model.js (SECTION). Satu baris =
// satu kalimat; id dipakai Video.jsx dan waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio),
// lalu `node alat/waktu.mjs nk-lapisan`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mengatur bagian mana saja yang tampil di undangan, dan urutannya, lewat menu Lapisan."],
  ["bagian", "Undangan tersusun dari beberapa bagian, seperti Sampul, Profil Mempelai, Galeri Foto, Video, dan Rangkaian Acara. Urutan awalnya mengikuti template."],
  ["syarat", "Sebelum mulai, pastikan editor NikahKit sudah terbuka dan template undangan sudah dipilih."],
  ["lapisan", "Di lajur kiri NikahKit, klik Lapisan. Panel Lapisan terbuka, berisi daftar bagian sesuai urutannya di undangan."],
  ["baris", "Tiap baris punya nama bagian, panah naik dan turun untuk memindah, dan sakelar untuk menampilkan atau menyembunyikan."],
  ["kunci", "Sampul dan Kaki Halaman bergembok. Sampul selalu pertama dan Kaki Halaman selalu terakhir, jadi keduanya tidak bisa dipindah."],
  ["kosong", "Perhatikan tulisan di atas daftar: Bagian kosong tidak tampil. Bagian yang belum diisi tidak muncul untuk tamu, walau sakelarnya menyala."],
  ["naik", "Sekarang coba pindahkan. Misalnya video prewedding ingin tampil lebih dulu. Klik panah naik di baris Video."],
  ["hasil", "Video naik satu langkah. Di pratinjau sebelah kanan, Video kini berada di atas Galeri Foto."],
  ["turun", "Panah turun bekerja sebaliknya. Klik panah turun di Galeri Foto. Sekarang Rangkaian Acara ada di atas Galeri Foto."],
  ["sembunyi", "Ada bagian yang tidak dipakai? Misalnya pengantin tidak ingin menampilkan video. Klik sakelar Video sampai abu-abu."],
  ["hilang", "Di bawah namanya tertulis Disembunyikan, dan Video hilang dari pratinjau. Isinya tidak terhapus, hanya tidak ditampilkan."],
  ["tampil", "Berubah pikiran? Klik sakelar yang sama sampai biru lagi. Video tampil lagi dengan isi yang sama."],
  ["kembali", "Ingin kembali ke urutan awal? Gulir ke bawah daftar, lalu klik Kembalikan urutan template. Tombol ini hanya muncul setelah urutannya diubah."],
  ["menu", "Paling bawah ada sakelar Menu bawah. Itu baris ikon pintasan di bagian bawah undangan, untuk melompat ke Mempelai, Acara, Galeri, Ucapan, dan Hadiah."],
  ["matikan", "Matikan sakelarnya bila menu itu tidak perlu tampil."],
  ["salah", "Salah klik? Klik Urungkan di lajur kiri untuk membatalkan langkah terakhir."],
  ["simpan", "Terakhir, klik Simpan di kanan atas editor Scalev, supaya susunan barunya tersimpan."],
  ["ringkas", "Sekarang kamu bisa menyusun dan menyembunyikan bagian undangan sesuai keinginan."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
