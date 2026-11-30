// Naskah narasi "Kreator Nikahin: Isi Profil merek", gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan, dengan
// alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan gabung/kreator-nikahin.mdx Bagian 7, adegan gabung-kreator-profil-merek, dan panels-style.jsx.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-profil-merek`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu mengisi Profil merek, yaitu nama bisnis, nomor WhatsApp, dan logo milikmu."],
  ["kenapa", "Profil merek dipakai Landing-mu, supaya klien melihat nama merekmu, dan pertanyaannya masuk ke WhatsApp-mu."],
  ["sekali", "Profil ini cukup diisi sekali per akun NikahKit, lalu dipakai setiap kali kamu memasang Landing."],
  ["sebelum", "Sebelumnya, buat satu halaman HTML khusus untuk Landing, misalnya Landing Rina WO, lalu masuk ke NikahKit di halaman itu."],
  ["template", "Di editor halaman Landing, klik tab NikahKit, lalu Template di menu kiri."],
  ["marketing", "Di Kategori, klik Marketing. Kotak Profil merek terbuka sendiri, dengan label Belum diisi."],
  ["nama", "Isi Nama bisnis dengan nama merekmu, misalnya Rina WO."],
  ["kosong", "Kolom ini sengaja kosong, karena nama bisnis Nikahin tidak dipakai untuk Landing-mu."],
  ["wa", "Isi Nomor WhatsApp dengan nomormu sendiri. Nomor ini dipakai tombol Tanya lewat WhatsApp di Landing."],
  ["logo", "Logo boleh dilewati. Kalau mau memasang logo, klik Pilih foto, lalu pilih gambarnya dari Media."],
  ["media", "Logonya belum ada di Media? Unggah dulu lewat menu Media di kiri."],
  ["paket", "Kamu tidak perlu mengisi paket. Di kotak tertulis Paket dan harga mengikuti paket Nikahin pusat."],
  ["harga", "Artinya harga di Landing-mu sama dengan harga Nikahin, dan klien membayar ke toko Nikahin."],
  ["simpan", "Klik Simpan profil. Kotak menutup dengan label Terisi."],
  ["kartu", "Di bawahnya tampil kartu Landing Klasik, Landing Etalase, dan Landing Langit."],
  ["ubah", "Mau mengganti nama atau nomor nanti? Buka lagi kotak Profil merek, ubah isinya, lalu klik Simpan profil."],
  ["perbarui", "Landing yang sudah terpasang lalu menulis Profil merek berubah. Klik Perbarui halaman ini, lalu simpan dan terbitkan lagi."],
  ["lanjut", "Berikutnya, pasang Landing di halaman ini, seperti di video Pasang Landing."],
  ["tutup", "Selesai. Profil merekmu sudah terisi dan siap dipakai Landing."],
].map(([id, text]) => ({ id, text }));
