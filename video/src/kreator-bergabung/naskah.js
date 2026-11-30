// Naskah narasi "Kreator Nikahin: Bergabung ke bisnis Nikahin", gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan, dengan
// alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan gabung/kreator-nikahin.mdx Bagian 3 dan adegan gabung-kreator-bergabung.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-bergabung`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu bergabung ke bisnis Nikahin di Scalev, supaya bisa membuat undangan di sana."],
  ["sebelum", "Sebelumnya kamu sudah menerima undangan Scalev dan masuk dengan akun Google, seperti di video Terima undangan."],
  ["kenapa", "Menerima undangan saja belum cukup. Kamu baru menjadi anggota tim Nikahin setelah menekan Bergabung ke Bisnis."],
  ["kotak", "Di dashboard Scalev, klik kotak bisnis di kiri atas. Kotak itu menulis nama bisnis yang sedang aktif, atau Pilih Bisnis."],
  ["choose", "Jendela Choose Business muncul dengan daftar bisnismu."],
  ["nikahin", "Nikahin bertanda tanya kuning, artinya undangannya belum diterima. Klik Nikahin."],
  ["tawaran", "Scalev pindah ke bisnis Nikahin, lalu jendela Tawaran Bergabung ke Bisnis muncul."],
  ["sendiri", "Kadang jendela ini muncul sendiri setelah kamu masuk. Kalau begitu, langsung lanjut dari sini."],
  ["nomor", "Di kolom Nomor Telepon Bisnis, isi nomor HP-mu sendiri yang aktif di WhatsApp."],
  ["terisi", "Kalau kolomnya sudah terisi, pastikan itu benar nomormu. Kalau bukan, ganti."],
  ["alasan", "Nomor ini dipakai Scalev untuk verifikasi, dan tidak boleh sudah dipakai anggota lain di bisnis Nikahin."],
  ["gabung", "Lalu klik Bergabung ke Bisnis."],
  ["lewati", "Jangan klik Lewati. Jendelanya tertutup, tapi kamu belum bergabung, dan Nikahin tetap bertanda tanya kuning."],
  ["verifikasi", "Scalev lalu memverifikasi nomormu lewat WhatsApp. Ikuti petunjuk di layar sampai selesai."],
  ["otp", "Kalau WhatsApp tidak bisa dipakai, klik Metode verifikasi lain, lalu pilih Kirim kode OTP ke HP."],
  ["hasil", "Setelah selesai, kotak bisnis di kiri atas menulis Nikahin."],
  ["menu", "Menu di kiri dimulai dengan Home, Landing Pages, Buku Tamu, dan Checkout Flows. Itulah menu untuk Kreator."],
  ["buat-bisnis", "Kalau di kiri atas tertulis Buat Bisnis, jangan membuat bisnis baru, karena undanganmu dibuat di bisnis Nikahin."],
  ["cancel", "Kalau jendela Buat Bisnis Baru telanjur terbuka, klik Cancel."],
  ["lanjut", "Berikutnya, pasang NikahKit di Chrome kalau belum, lalu buat halaman undangan lewat menu Landing Pages."],
  ["tutup", "Selesai. Kamu sudah menjadi anggota tim di bisnis Nikahin dan siap membuat halaman."],
].map(([id, text]) => ({ id, text }));
