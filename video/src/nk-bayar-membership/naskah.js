// Naskah narasi "NikahKit: Bayar membership", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan adegan
// gabung-bayar-paket (panduan/anim/scenes/01-gabung.mjs), gabung/masuk-dan-bayar.mdx Bagian 2, dan pin.js (Cek pembayaran,
// pesan langganan). Harga ditulis dengan kata supaya dibaca utuh. Satu baris = satu kalimat; id dipakai Video.jsx dan
// waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-bayar-membership`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu membayar membership NikahKit, lalu mengaktifkannya di editor Scalev."],
  ["sebelum", "Sebelumnya, pastikan kamu sudah masuk ke NikahKit, dan sudah tahu paket yang mau dibeli."],
  ["tabel", "Di editor Scalev, buka tab NikahKit, klik Pilih paket, lalu klik Pilih paket lagi di kartu Paket."],
  ["pilih", "Tabel muncul. Klik Pilih di kolom paket yang kamu mau. Di contoh ini, Tahunan."],
  ["tab", "Halaman tagihan Scalev dari toko Nikahin terbuka di tab baru."],
  ["kenapa", "Pembayarannya lewat Scalev, jadi kamu bisa bayar dengan QRIS atau Virtual Account, seperti belanja online biasa."],
  ["rincian", "Periksa ringkasannya: NikahKit Membership Tahunan, total tagihan, dan batas waktu bayarnya."],
  ["metode", "Pilih cara bayar, misalnya QRIS, lalu klik Bayar ke Nikahin, dan ikuti petunjuknya sampai pembayaran selesai."],
  ["kembali", "Setelah membayar, kembali ke tab editor Scalev. Jendela NikahKit masih terbuka, dengan pesan Bayar di tab baru, lalu tekan Cek pembayaran."],
  ["cek", "Klik Cek pembayaran."],
  ["aktif", "Kartu Paket berubah menjadi Paket Tahunan, lengkap dengan tanggal aktifnya, dan muncul pesan Langganan aktif. Tekan Periksa lagi di panel."],
  ["belum", "Kalau tertulis Pembayaran belum tercatat, tunggu satu sampai dua menit, lalu klik Cek pembayaran lagi."],
  ["tutup-jendela", "Tutup jendela NikahKit dengan tombol Esc, atau klik area gelap di luarnya."],
  ["periksa", "Lalu klik Periksa lagi di panel, supaya NikahKit memeriksa ulang aksesmu."],
  ["editor", "Menu editor NikahKit muncul di kiri: Template, Gaya, Audio, Media, Lapisan, dan Konten. Di kanan atas ada tombol bertuliskan Tahunan."],
  ["hubungkan", "Kalau panel malah menulis Hubungkan bisnis Scalev dulu, caranya ada di video Hubungkan bisnis Scalev."],
  ["tunda", "Belum sempat bayar? Pesanannya tetap tersimpan tujuh hari. Di tabel, tombol paket itu berubah menjadi Lanjutkan bayar, jadi tidak ada pesanan dobel."],
  ["hasil", "Membership NikahKit-mu sudah aktif."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
