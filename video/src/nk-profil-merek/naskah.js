// Naskah narasi "NikahKit: Isi Profil merek" (member), gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan,
// dengan alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan panduan jualan/profil-merek.mdx, adegan
// jualan-profil-merek (anim/scenes/07-jualan.mjs), nikahkit/src/ui/panels-style.jsx (BrandForm) dan store.js (brandStart).
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-profil-merek`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mengisi Profil merek di NikahKit, yaitu nama bisnis, nomor WhatsApp, logo, dan paket yang kamu jual."],
  ["landing", "Kenapa perlu diisi? Profil merek dipakai Landing page, halaman jualanmu. Di bagian atas, klien melihat nama bisnis dan logomu."],
  ["harga", "Paket yang kamu tulis tampil di bagian Paket dan harga, lengkap dengan harganya."],
  ["tanya", "Tombol Tanya lewat WhatsApp mengarah ke nomormu, jadi pertanyaan klien langsung masuk ke kamu."],
  ["kaki", "Undangan baru yang kamu buat juga memakai nama dan WhatsApp ini di Kaki Halaman."],
  ["sekali", "Jadi cukup diisi sekali, lalu dipakai di semua halaman itu."],
  ["sebelum", "Sebelum mulai, pastikan kamu sudah masuk ke NikahKit dengan akun berlisensi. Lalu buka editor halaman di bisnis Scalev milikmu, misalnya halaman Landing Rina WO."],
  ["tab", "Klik tab NikahKit, lalu klik Template di menu kiri."],
  ["marketing", "Di Kategori, klik Marketing. Kotak Profil merek ada paling atas, sudah terbuka dengan label Belum diisi."],
  ["nama", "Lihat Nama bisnis. Kolom ini sudah terisi dari bisnis Scalev kamu, yaitu Rina WO. Ubah kalau nama merekmu berbeda."],
  ["wa", "Nomor WhatsApp juga sudah terisi, ditulis dengan awalan enam dua. Pastikan ini nomor yang kamu pakai untuk melayani klien."],
  ["logo", "Logo boleh dilewati. Kalau mau memasang logo, klik Pilih foto, pilih gambarnya dari Media, lalu klik Pakai foto."],
  ["tanpa", "Tanpa logo, Landing page menampilkan huruf awal nama bisnismu."],
  ["paket", "Sekarang bagian yang wajib, yaitu paket. Gulir ke bawah sampai tulisan Paket di Landing page, satu sampai tiga."],
  ["pnama", "Isi Nama paket, misalnya Undangan Digital."],
  ["pharga", "Lalu isi Harga, misalnya seratus lima puluh ribu. Tulis dengan angka, boleh pakai titik."],
  ["pisi", "Isi paket boleh dikosongkan. Kalau diisi, tulis satu isi per baris, paling banyak enam baris."],
  ["tambah", "Punya paket lain? Klik Tambah paket, lalu isi dengan cara yang sama. Paling banyak tiga paket."],
  ["singkat", "Harganya juga boleh disingkat, misalnya satu koma lima juta."],
  ["simpan", "Sudah lengkap? Klik Simpan profil. Kotaknya menutup, dan labelnya berubah menjadi Terisi."],
  ["kartu", "Di bawahnya ada kartu Dashboard pasangan, Landing Klasik, Landing Etalase, dan Landing Langit. Sekarang Landing page sudah bisa dipasang."],
  ["ubah", "Mau mengganti harga atau nomor nanti? Buka lagi kotak Profil merek, ubah isinya, lalu klik Simpan profil sampai muncul tulisan Tersimpan."],
  ["perbarui", "Landing page yang sudah terpasang sebelumnya akan menulis Profil merek berubah. Klik Perbarui halaman ini, lalu Simpan dan Terbitkan lagi."],
  ["lanjut", "Berikutnya, pasang Landing page di halamanmu, seperti di video Landing page."],
  ["tutup", "Selesai. Profil merekmu sudah terisi dan siap dipakai."],
].map(([id, text]) => ({ id, text }));
