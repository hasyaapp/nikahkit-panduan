// Naskah narasi "NikahKit: Proses Pesanan masuk", gaya kreator-minta-kursi: bahasa awam, berurutan, dengan alasan tiap
// langkah. Dicocokkan dengan jualan/pesanan-masuk.mdx, adegan jualan-pesanan-masuk, jualan-pesanan-terbit, dan
// jualan-tempel-pesanan (panduan/anim/scenes/07-jualan.mjs), serta nikahkit/src/ui/orders.jsx.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-pesanan-masuk`.
export const NASKAH = [
  ["buka", "Halo, member NikahKit. Di video ini kamu mengubah pesanan klien menjadi undangan, cukup dengan satu klik."],
  ["asal", "Setiap kali klien mengirim form data undangan, datanya masuk ke Pesanan masuk di NikahKit."],
  ["syarat", "Sebelum mulai, buat dulu halaman undangan baru untuk klien ini di Scalev, lalu pasang templatenya."],
  ["kenapa", "Mengisi dari pesanan mengganti teks undangan yang sedang terbuka, jadi pastikan kamu membuka halaman klien yang benar."],
  ["tab", "Buka editor halaman Undangan Rani dan Dimas, lalu klik tab NikahKit."],
  ["angka", "Lihat ikon kotak masuk di kepala panel. Angka merah di situ adalah jumlah pesanan yang belum diisi."],
  ["ikon", "Klik ikonnya. Layar Pesanan masuk terbuka, pesanan terbaru paling atas."],
  ["label", "Label Baru berarti pesanan belum dipakai. Sudah diisi berarti sudah pernah kamu klik."],
  ["nama", "Klik nama pasangannya, Rani dan Dimas."],
  ["terisi", "Panel pindah ke Konten, dan muncul pesan: Undangan terisi. Ganti foto contohnya."],
  ["isi", "Nama mempelai, orang tua, dan acara sudah terisi. Bagian yang tidak dipesan disembunyikan otomatis."],
  ["urungkan", "Salah halaman? Klik Urungkan di pesan itu, dan isinya kembali seperti semula."],
  ["foto", "Foto tidak ikut terisi. Unduh foto dari link folder yang dikirim klien, lalu pasang lewat Media."],
  ["terbit", "Setelah rapi, klik Simpan dan Terbitkan di kanan atas editor Scalev."],
  ["wa", "Kadang klien mengirim datanya lewat WhatsApp, bukan lewat form."],
  ["salinwa", "Salin seluruh pesannya, termasuk baris data undangan di bagian paling bawah."],
  ["tempel", "Buka lagi Pesanan masuk, klik Tempel data pesanan, lalu tempel pesannya di kotak teks."],
  ["isiundangan", "Klik Isi undangan. Hasilnya sama seperti mengklik nama: panel pindah ke Konten, lengkap dengan tombol Urungkan."],
  ["lanjut", "Berikutnya, buat PIN dashboard dan kirim pesan untuk pengantin."],
  ["tutup", "Selesai. Pesanan klien sudah menjadi undangan, tanpa mengetik ulang."],
].map(([id, text]) => ({ id, text }));
