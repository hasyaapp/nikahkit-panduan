// Naskah narasi "Kreator Nikahin: Serahkan undangan ke pengantin", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan gabung-kreator-pin dan gabung-kreator-pin-salin (panduan/anim/scenes/01-gabung.mjs), nikahkit/ext/pin.*
// dan gabung/kreator-nikahin.mdx (Bagian 9, Serahkan undangan ke pengantin). Satu baris = satu adegan.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-serahkan`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu menyerahkan undangan ke pengantin: tautan undangan, tautan Dashboard, dan PIN, dalam satu pesan WhatsApp."],
  ["kapan", "Kerjakan setelah undangan klien disimpan dan diterbitkan."],
  ["dashboard", "Dashboard adalah tempat pengantin mengirim undangan ke tamu, melihat konfirmasi hadir dan ucapan, dan mencatat tamu yang datang di hari acara."],
  ["pin", "PIN adalah kunci masuk Dashboard untuk undangan ini. Tanpa PIN, pengantin tidak bisa masuk."],
  ["tanpa", "Kamu tidak perlu memasang Dashboard pasangan. Bisnis Nikahin sudah punya Dashboard sendiri."],
  ["editor", "Buka editor halaman undangan klien, misalnya Undangan Rani dan Dimas, lalu klik tab NikahKit."],
  ["bagikan", "Klik Bagikan di lajur kiri NikahKit."],
  ["pengantin", "Di bagian Untuk pengantin ada Kirim undangan dan Buka Dashboard. Di bawahnya ada bagian PIN dashboard."],
  ["kelola", "Klik Kelola PIN dashboard. Jendela NikahKit terbuka di atas editor, dengan ID undangan di bagian atas."],
  ["normal", "Kartu Bisnis yang dihubungkan menulis Belum terhubung. Itu normal untuk Kreator, jadi jangan klik Hubungkan bisnis Scalev."],
  ["status", "Sekarang lihat kartu PIN dashboard. Tulisannya: Undangan ini belum punya PIN."],
  ["buat", "Klik Buat PIN. PIN enam angka langsung tampil."],
  ["aktif", "Kartunya menulis PIN aktif? Berarti PIN-nya sudah ada. Klik Lihat PIN, angkanya tetap sama."],
  ["wa", "Klik ikon WhatsApp hijau di samping PIN. WhatsApp terbuka dengan pesan yang sudah terisi."],
  ["isi", "Pesannya menyapa pengantin dengan nama panggilannya, lalu berisi tautan undangan, tautan Kelola undangan untuk Dashboard, dan PIN-nya."],
  ["video", "Di bawahnya ada video panduan kirim undangan ke tamu, dan ajakan untuk minta revisi."],
  ["kirim", "Pilih chat pengantin, lalu kirim."],
  ["masuk", "Pengantin cukup membuka tautan kedua di HP, mengetik PIN, lalu menekan Masuk."],
  ["rahasia", "Ingat, PIN membuka semua data tamu. Kirim hanya ke pengantin, jangan ke grup."],
  ["hasil", "Pengantin sudah bisa mengelola undangannya sendiri dari HP."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
