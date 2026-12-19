// Naskah narasi "NikahKit: Check-in tamu di hari-H", gaya awam dan berurutan seperti kreator-minta-kursi: siapa yang
// memegang HP, apa yang disiapkan, alur scan dan tempel link, lalu di mana pengantin melihat hasilnya. Dicocokkan dengan
// adegan pasangan-hari-h (panduan/anim/scenes/06-pasangan.mjs), server/pages/src/checkin, server/pages/src/panel,
// server/pages/src/dashboard dan panduan pasangan/hari-h-check-in.mdx. Satu baris = satu kalimat; id dipakai Video.jsx
// dan waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-hari-h`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu belajar mencatat tamu yang datang di hari pernikahan, cukup dengan satu HP di meja penerima tamu."],
  ["siapa", "Biasanya HP ini dipegang keluarga pengantin atau penerima tamu yang berjaga di pintu masuk. Tiap tamu dipindai sekali, dan kedatangannya langsung tercatat di dashboard pengantin."],
  ["siapkan", "Sebelum hari-H, siapkan empat hal."],
  ["qr", "Pertama, QR masuk untuk undangan khusus sudah dinyalakan, supaya tamu yang menjawab Hadir mendapat QR di undangannya."],
  ["link", "Kedua, tamu sudah menerima link pribadinya dari tab Kirim, karena QR itu dibuat dari link pribadi tamu."],
  ["hp", "Ketiga, HP dengan kamera dan internet. Keempat, PIN pasangan atau kode staff untuk masuk."],
  ["masuk", "Di hari-H, buka link dashboard di HP itu. Ketik PIN atau kode staff, lalu ketuk Masuk."],
  ["tab", "Dengan PIN pasangan, Beranda terbuka. Ketuk Hari-H di tab bawah. Kalau masuk dengan kode staff, layar Hari-H langsung terbuka."],
  ["scan", "Layar Scan tamu muncul. Ketuk Buka kamera."],
  ["izin", "Browser meminta izin memakai kamera. Ketuk Izinkan, karena tanpa izin ini kamera tidak bisa membaca QR."],
  ["arah", "Kamera tampil di jendela persegi, dengan tulisan Arahkan ke QR tamu."],
  ["tunjuk", "Minta tamu membuka undangannya dan menunjukkan QR masuk. Arahkan kamera sampai QR berada di dalam garis bidik."],
  ["hijau", "Begitu terbaca, kartu hijau Selamat datang muncul dengan nama tamu, kategori, dan jumlah orang. Artinya tamu ini sudah tercatat datang."],
  ["kuning", "Kalau QR yang sama dipindai lagi, muncul kartu kuning Sudah check-in pukul sekian. Tamu ini sudah dicatat sebelumnya, jadi tidak perlu dicatat lagi."],
  ["tempel", "QR tidak terbaca, misalnya layar HP tamu terlalu redup? Salin link undangan tamu itu, lalu tempel di kolom Atau tempel link tamu."],
  ["kirim", "Ketuk tombol kirim hijau di ujung kolom. Hasilnya sama seperti scan."],
  ["daftar", "Setiap tamu yang dicatat masuk ke daftar Check-in di perangkat ini, satu baris per tamu."],
  ["tutup", "Saat antrean sepi, ketuk Tutup kamera supaya baterai lebih hemat. Ketuk Buka kamera lagi saat tamu berikutnya datang."],
  ["keluar", "Setelah acara selesai, ketuk lingkaran inisial di kanan bawah, lalu Keluar. Ini penting, apalagi kalau HP-nya milik orang lain."],
  ["beranda", "Lalu, di mana pengantin melihat hasilnya? Di Beranda, angka Sudah datang ikut bertambah setelah data dimuat ulang."],
  ["tamu", "Di tab Tamu, pilih saringan Sudah datang untuk melihat siapa saja yang sudah hadir, lengkap dengan jam datangnya."],
  ["hasil", "Sekarang kamu siap mencatat tamu di hari-H dengan tenang."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
