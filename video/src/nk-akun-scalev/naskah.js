// Naskah narasi "NikahKit: Daftar akun dan bisnis Scalev" (member pemula, sebelum Hubungkan bisnis Scalev). Gaya awam dan
// berurutan seperti seri member 30 Nov, tanpa merujuk ke halaman panduan. Dicocokkan dengan scalev/akun-scalev.mdx dan layar
// Scalev asli 2 Des 2026: app.scalev.com/register (Full Name, Email, Password, persetujuan, Register), Choose Business >
// Add New Business (form Buat Bisnis Baru), Home (Lengkapi persiapan tokomu), Billing > Upgrade (tabel paket), Settings >
// Profil (Edit, Nomor Telepon, Security: Email OTP, Setup Authenticator).
// Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json. Angka ditulis dengan kata supaya dibaca benar.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-akun-scalev`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu membuat akun dan bisnis di Scalev, tempat semua undangan klienmu nanti tayang."],
  ["kenapa", "NikahKit tidak punya hosting sendiri. Setiap undangan adalah satu halaman di bisnis Scalev milikmu, jadi akun Scalev harus ada sebelum dihubungkan ke NikahKit."],
  ["siapkan", "Siapkan email aktif dan nomor WhatsApp yang kamu pegang sendiri, lalu buka Chrome di komputer."],
  ["daftar", "Buka app.scalev.com, lalu klik Register."],
  ["isi", "Isi Full Name, Email, dan Password. Centang persetujuan syarat dan ketentuan, lalu klik Register."],
  ["bisnis", "Setelah masuk, buat bisnis untuk merek undanganmu. Klik nama bisnis di kiri atas, lalu Add New Business. Kalau Scalev langsung menampilkan form Buat Bisnis Baru, isi saja form itu."],
  ["nama", "Isi Nama Bisnis dengan nama merekmu, misalnya Rina WO."],
  ["subdomain", "Subdomain menjadi alamat bawaan semua undanganmu. Misalnya tokomu, maka alamatnya tokomu.myscalev.com, diikuti nama undangan."],
  ["kontak", "Isi juga Email Bisnis, Nomor Telepon, dan Alamat Bisnis, lalu pilih Kecamatan atau Kelurahan. Klik Buat Bisnis."],
  ["home", "Dasbor bisnis barumu terbuka. Di Home ada kartu Lengkapi persiapan tokomu, berisi tiga langkah: verifikasi email bisnis, buat produk pertama, dan verifikasi bisnis."],
  ["email", "Selesaikan verifikasi email bisnis lewat email dari Scalev. Dua langkah lainnya dibahas di video Siapkan produk, paket, dan harga."],
  ["paket", "Sekarang pilih paket Scalev. Klik Billing, lalu Upgrade. Semua paket tampil berdampingan."],
  ["free", "Free gratis, cocok untuk mencoba. Batasnya dua belas halaman aktif, tanpa domain sendiri."],
  ["lite", "Lite lima puluh tujuh ribu per bulan sebelum pajak. Halaman aktifnya sampai lima ribu, dan bisa memakai satu domain sendiri."],
  ["basic", "Basic seratus empat puluh tujuh ribu per bulan. Kalau halaman checkout memakai domain sendiri, potongan Scalev Fee turun dari lima persen menjadi satu persen."],
  ["saran", "Mulailah dengan Free. Naik ke Lite saat klienmu mulai banyak, karena undangan lama tetap aktif dan butuh tempat."],
  ["wa", "Berikutnya, verifikasi nomor WhatsApp. Klik Settings, lalu Profil di daftar menu pengaturan, lalu klik Edit."],
  ["wa2", "Isi Nomor Telepon dengan nomor WhatsApp aktif, lalu klik Save. Jendela konfirmasi menampilkan nomormu. Cek, lalu klik Verifikasi."],
  ["wa3", "WhatsApp terbuka dengan pesan berisi kode OTP, ditujukan ke nomor resmi Scalev. Kirim apa adanya, jangan ubah isinya."],
  ["wa4", "Kembali ke Scalev, lalu klik Cek Verifikasi. Nomormu sekarang terverifikasi."],
  ["mfa", "Terakhir, amankan akunmu. Di bagian Security, MFA selalu aktif, dan bawaannya kode lewat email. MFA dipakai saat masuk, saat menarik saldo, dan saat mengganti pemilik bisnis."],
  ["mfa2", "Supaya lebih aman, klik Setup Authenticator. Hubungkan aplikasi Authenticator di HP, misalnya Google Authenticator, lalu masukkan kode dari aplikasi itu."],
  ["tutup", "Selesai. Akun dan bisnis Scalev-mu siap. Lanjut ke video berikutnya: Unduh, ekstrak, dan pasang lewat Load unpacked."],
].map(([id, text]) => ({ id, text }));
