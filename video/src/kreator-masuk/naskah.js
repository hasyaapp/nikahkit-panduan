// Naskah narasi "Kreator Nikahin: Masuk ke NikahKit", gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan, dengan
// alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan gabung/kreator-nikahin.mdx Bagian 6 dan adegan gabung-kreator-masuk.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-masuk`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu masuk ke NikahKit, alat untuk mengisi undangan, langsung dari editor Scalev."],
  ["sebelum", "Sebelumnya, pastikan NikahKit sudah terpasang di Chrome, dan kamu sudah membuat dan menyimpan halaman HTML di bisnis Nikahin."],
  ["editor", "Buka editor halaman yang tadi kamu simpan. Alamatnya diawali app.scalev.com/pages, lalu ID halamannya."],
  ["tab", "Di deretan tab editor, klik tab NikahKit. Tab ini muncul karena ekstensinya sudah terpasang."],
  ["gerbang", "Panel menulis Masuk ke NikahKit, dengan tombol Masuk dengan Google."],
  ["klik", "Klik Masuk dengan Google."],
  ["jendela", "Jendela NikahKit muncul di atas editor, dan jendela Google terbuka terpisah."],
  ["akun", "Pilih akun Google yang sama dengan undangan Scalev, yaitu email yang didaftarkan tim Nikahin."],
  ["kenapa", "Paket Kreator-mu terhubung ke email itu, jadi akun lain tidak membukanya."],
  ["gratis", "Paket Sekali Bayar sudah aktif untukmu, jadi jendelanya menutup sendiri. Kamu tidak perlu memilih atau membayar paket."],
  ["chip", "Editor NikahKit terbuka. Di kanan atas panel ada chip akun bertuliskan Kreator."],
  ["rail", "Di kiri ada menu Template, Gaya, Audio, Media, Lapisan, dan Konten. Sebelum template dipilih, hanya Template dan Media yang bisa diklik."],
  ["cek", "Mau memastikan? Klik chip Kreator untuk membuka jendela akun."],
  ["paket", "Kartu Paket menulis Paket Sekali Bayar, aktif selama layanan Nikahin berjalan."],
  ["bisnis", "Kartu Bisnis yang dihubungkan menulis Belum terhubung. Itu wajar untuk Kreator."],
  ["jangan", "Jangan klik Hubungkan bisnis Scalev. Halamanmu di bisnis Nikahin sudah tercatat atas namamu, dan NikahKit memeriksanya lewat bisnis Nikahin."],
  ["tutup-jendela", "Tutup jendela akun dengan tombol silang, tombol Esc, atau klik area gelap di luarnya."],
  ["lanjut", "Berikutnya, isi Profil merek di halaman Landing-mu, supaya Landing tampil atas nama merekmu."],
  ["tutup", "Selesai. Kamu sudah masuk ke NikahKit sebagai Kreator, tanpa membayar dan tanpa menghubungkan bisnis."],
].map(([id, text]) => ({ id, text }));
