// Naskah narasi "Kreator Nikahin: Klien memesan dan membayar", gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan, dengan
// alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan gabung/kreator-nikahin.mdx Bagian 9 (Klien memesan dan membayar), adegan gabung-kreator-landing-bayar, dan server/pages/src/landing.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-klien-bayar`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kita lihat apa yang dialami klien saat memesan dan membayar di Landing-mu."],
  ["kenapa", "Dengan tahu langkahnya, kamu bisa membantu klien kalau ia bingung."],
  ["landing", "Klien membuka alamat Landing yang kamu kirim, misalnya nikahin.id/rina-wo, biasanya dari HP."],
  ["katalog", "Ia melihat desain di katalog, lalu memilih yang ia suka, misalnya Kencana."],
  ["paket", "Di bagian Pesan dan bayar, klien memilih paket, misalnya Undangan Inti, dan tambahan kalau perlu. Harganya tertulis di tiap pilihan."],
  ["desain", "Desain pilihannya tertulis di bawahnya, misalnya Desain: Kencana."],
  ["kontak", "Lalu klien mengisi Nama pemesan, Nomor WhatsApp, dan Email."],
  ["cara", "Di Cara bayar, klien memilih QRIS atau virtual account."],
  ["bayar", "Klien menekan tombol bayar. Totalnya tertulis di tombol itu, sudah termasuk biaya layanan."],
  ["qris", "Kalau memilih QRIS, kode QR tampil di halaman yang sama. Tombol simpan gambar QR membantu kalau klien membayar dari HP yang sama."],
  ["va", "Kalau memilih virtual account, nomornya tampil dengan tombol salin nomor."],
  ["tunggu", "Di sebelahnya ada Total bayar, langkah bayar, batas waktu, dan tulisan Menunggu pembayaran."],
  ["tertutup", "Klien menutup halaman sebelum lunas, misalnya saat pindah ke aplikasi bank? Minta ia membuka lagi Landing-mu di HP yang sama."],
  ["sama", "Kode bayar yang sama tampil lagi, tanpa pesanan baru."],
  ["lunas", "Sesudah lunas, halaman pindah sendiri ke form Data undangan, yang isiannya mengikuti paket yang dibayar."],
  ["form", "Di sini klien mengisi data undangannya, langkah demi langkah."],
  ["pesanan", "Data itu masuk ke Pesanan masuk di NikahKit-mu, jadi kamu tidak perlu mengetik ulang."],
  ["komisi", "Kamu mendapat komisi enam puluh persen dari harga paket setelah diskon, ditransfer dua hari kerja setelah klien membayar."],
  ["lanjut", "Berikutnya, buat halaman undangan untuk klien ini, pasang template, lalu isi dari Pesanan masuk."],
  ["tutup", "Selesai. Sekarang kamu tahu jalannya pesanan klien, dari memilih paket sampai datanya masuk ke NikahKit-mu."],
].map(([id, text]) => ({ id, text }));
