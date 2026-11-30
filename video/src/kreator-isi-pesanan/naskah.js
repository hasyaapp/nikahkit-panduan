// Naskah narasi "Kreator Nikahin: Isi undangan dari Pesanan masuk", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan gabung-kreator-pesanan (panduan/anim/scenes/07-jualan.mjs), Pesanan masuk (nikahkit/src/ui/orders.jsx)
// dan gabung/kreator-nikahin.mdx (Bagian 9, Isi undangan dari Pesanan masuk; Rapikan isi). Satu baris = satu adegan.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-isi-pesanan`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu mengisi undangan klien secara otomatis dari Pesanan masuk, tanpa mengetik ulang datanya."],
  ["asal", "Setelah membayar di Landing-mu, klien mengisi form Data undangan: nama mempelai, orang tua, acara, dan lainnya."],
  ["masuk", "Semua isian itu dikirim ke Pesanan masuk milikmu di NikahKit."],
  ["syarat", "Sebelum mulai, siapkan halaman undangan klien yang sudah dipasangi template, seperti di video Pilih template dan unggah foto."],
  ["tab", "Buka editor halaman itu, misalnya Undangan Rani dan Dimas, lalu klik tab NikahKit."],
  ["angka", "Lihat ikon kotak masuk di atas panel. Angka merah di situ adalah jumlah pesanan yang belum kamu pakai."],
  ["ikon", "Klik ikonnya. Layar Pesanan masuk terbuka, pesanan terbaru paling atas."],
  ["baris", "Tiap baris berisi nama pasangan, desain dan paket pilihan klien, serta waktu kirimnya. Pesanan yang belum dipakai berlabel Baru."],
  ["cocok", "Pastikan namanya cocok dengan halaman yang sedang kamu buka, supaya data tidak masuk ke undangan orang lain."],
  ["nama", "Klik nama pasangannya, misalnya Rani dan Dimas. Labelnya sebentar berubah menjadi Memuat."],
  ["terisi", "Panel pindah ke Konten, dan muncul pesan: Undangan terisi. Ganti foto contohnya."],
  ["urungkan", "Salah klik atau salah halaman? Klik Urungkan di pesan itu, dan isinya kembali seperti semula."],
  ["desain", "Sekarang cek desainnya. Baris tadi menulis Desain Kencana, sedangkan halaman ini masih memakai Kenang Krisan."],
  ["template", "Klik Template di lajur kiri. Kartu yang sedang terpasang bertanda Dipakai."],
  ["cari", "Ketik Kencana di kotak Cari, lalu klik kartu Kencana."],
  ["ganti", "Muncul pesan Template diganti ke Kencana. Hanya desainnya yang berganti, isi undangan dari pesanan tetap utuh."],
  ["foto", "Pesanan mengisi teksnya, tapi foto dan video masih contoh dari template. Ganti dengan milik klien lewat Media dan Konten."],
  ["lapisan", "Bagian yang tidak dibayar atau tidak diisi klien disembunyikan otomatis. Kalau perlu, nyalakan lagi di Lapisan."],
  ["simpan", "Setelah rapi, klik Simpan di kanan atas editor Scalev supaya isinya tersimpan."],
  ["lanjut", "Berikutnya, cek undanganmu di Buku Tamu, lalu terbitkan supaya bisa dibuka tamu."],
  ["tutup", "Selesai. Undangan klienmu sudah terisi dari pesanan, tanpa mengetik ulang."],
].map(([id, text]) => ({ id, text }));
