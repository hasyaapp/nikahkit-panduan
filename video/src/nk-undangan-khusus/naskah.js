// Naskah narasi "NikahKit: Undangan khusus" (member). Gaya awam dan berurutan seperti seri member 30 Nov, tanpa merujuk ke
// halaman panduan. Dicocokkan dengan tamu/undangan-khusus.mdx dan kodenya: panel Bagikan (nikahkit/src/ui/App.jsx: sakelar
// Undangan khusus, Keamanan: Tautan pribadi / + Kunci perangkat / + PIN untuk HP baru, Perangkat per tamu, pengingat tanpa
// token, Untuk pengantin > Kirim undangan), Konten > RSVP & Ucapan (fields.js: Tampilkan QR masuk untuk tamu undangan
// khusus), layar tamu (undangan/shared.js: Undangan ini bersifat pribadi, Sudah dibuka di perangkat lain), dashboard pasangan
// (server/pages/src/dashboard: Buka kunci perangkat, Buka untuk semua).
// Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json. Angka ditulis dengan kata supaya dibaca benar.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-undangan-khusus`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mengunci undangan, supaya isinya hanya terbuka untuk tamu yang memegang tautan pribadi."],
  ["kenapa", "Fitur ini cocok untuk pengantin yang tidak ingin nama keluarga, alamat, dan rekeningnya dilihat orang yang tidak diundang. Orang tanpa tautan hanya melihat layar Undangan ini bersifat pribadi."],
  ["syarat", "Undangan khusus tersedia di paket Tahunan dan Sekali Bayar. Pastikan undangan sudah disimpan, Dashboard pasangan sudah dipasang, dan PIN dashboard sudah dibuat, karena tautan tamu dibuat di dashboard."],
  ["bagikan", "Di editor NikahKit, klik Bagikan di bawah menu kiri. Gulir ke bawah sampai judul Undangan khusus."],
  ["nyalakan", "Klik sakelar Undangan khusus sampai menyala. Pilihan Keamanan muncul, beserta pengingat bahwa tautan di atas tanpa token."],
  ["mode", "Klik Keamanan untuk memilih mode. Tautan pribadi berarti hanya tamu dengan tautan dari dashboard yang bisa membuka undangan."],
  ["mode2", "Plus Kunci perangkat berarti tautan yang diteruskan ke orang lain tidak terbuka di HP lain."],
  ["mode3", "Plus PIN untuk HP baru berarti tamu yang ganti HP tetap bisa masuk dengan PIN tamu dari dashboard."],
  ["perangkat", "Untuk dua mode terakhir, atur Perangkat per tamu, dari satu sampai sepuluh. Misalnya dua, berarti tautan bisa dibuka di dua perangkat pertama."],
  ["qr", "Ingin check-in dengan QR di lokasi acara? Klik Konten, buka RSVP dan Ucapan, lalu nyalakan Tampilkan QR masuk untuk tamu undangan khusus."],
  ["qr2", "Tamu yang menjawab Hadir lewat tautan pribadinya akan mendapat Kode masuk berupa QR."],
  ["simpan", "Klik Simpan dan Terbitkan di kanan atas editor Scalev. Simpan saja hanya menyimpan draf, dan tamu masih melihat versi lama."],
  ["kirim", "Sekarang buat tautan untuk tiap tamu. Di bagian Untuk pengantin, klik Kirim undangan, lalu masuk dengan PIN dashboard."],
  ["kirim2", "Di menu Kirim, tambahkan nama tamu. Setiap tamu mendapat tautan pribadinya sendiri, siap dikirim lewat WhatsApp."],
  ["token", "Ingat, tautan dari kolom Nama tamu di panel Bagikan tidak punya token, jadi tidak membuka undangan khusus."],
  ["uji", "Terakhir, uji tanpa tautan. Buka alamat undangan biasa di jendela penyamaran. Kamu harus melihat Undangan ini bersifat pribadi."],
  ["tamu", "Tamu yang membuka tautan pribadinya melihat undangan lengkap, dengan namanya di sampul."],
  ["kunci", "Kalau tamu melihat Sudah dibuka di perangkat lain, pengantin bisa membuka kuncinya dari dashboard, lewat Buka kunci perangkat di data tamu itu."],
  ["semua", "Setelah acara selesai, pengantin bisa membuka menu akun di dashboard, pilih Pengaturan undangan, lalu nyalakan Buka untuk semua, supaya siapa saja bisa melihat undangannya."],
  ["hasil", "Undanganmu sekarang hanya terbuka untuk tamu yang diundang."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
