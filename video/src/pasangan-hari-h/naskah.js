// Naskah narasi "Pasangan Nikahin: Check-in tamu di hari-H", untuk pengantin (menyapa "kalian"). Isi dan layar dari nk-hari-h;
// persiapan yang dikerjakan WO di NikahKit (undangan khusus dan sakelar "Tampilkan QR masuk untuk tamu undangan khusus",
// nikahkit/src/fields.js rsvp.checkinQr) ditulis sebagai hal yang dipastikan bersama WO. Fakta dan label dari
// server/pages/src/{checkin,panel,dashboard}. Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (`node alat/kira.mjs pasangan-hari-h`).
export const NASKAH = [
  ["buka", "Halo, calon pengantin. Di video ini kalian belajar mencatat tamu yang datang di hari pernikahan, cukup dengan satu HP di meja penerima tamu."],
  ["siapa", "Biasanya HP ini dipegang keluarga atau penerima tamu yang berjaga di pintu masuk. Tiap tamu dipindai sekali, dan kedatangannya langsung tercatat di dashboard kalian."],
  ["siapkan", "Sebelum hari-H, pastikan empat hal."],
  ["qr", "Pertama, pastikan bersama WO bahwa undangan kalian undangan khusus dan QR masuknya sudah dinyalakan, supaya tamu yang menjawab Hadir mendapat QR di undangannya."],
  ["link", "Kedua, tamu sudah menerima link pribadinya dari tab Kirim, karena QR itu dibuat dari link pribadi tamu."],
  ["hp", "Ketiga, HP dengan kamera dan internet. Keempat, PIN kalian atau kode staff untuk masuk."],
  ["masuk", "Di hari-H, buka link Kelola undangan di HP itu. Ketik PIN atau kode staff, lalu ketuk Masuk."],
  ["tab", "Dengan PIN kalian, Beranda terbuka. Ketuk Hari-H di tab bawah. Kalau masuk dengan kode staff, layar Hari-H langsung terbuka."],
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
  ["beranda", "Lalu, di mana kalian melihat hasilnya? Di Beranda, angka Sudah datang ikut bertambah setelah data dimuat ulang."],
  ["tamu", "Di tab Tamu, pilih saringan Sudah datang untuk melihat siapa saja yang sudah hadir, lengkap dengan jam datangnya."],
  ["hasil", "Sekarang kalian siap mencatat tamu di hari-H dengan tenang."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
