// Naskah narasi "NikahKit: Pilih paket membership", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan
// adegan gabung-pilih-paket (panduan/anim/scenes/01-gabung.mjs), gabung/pilih-paket.mdx, dan tabel Pilih paket asli
// (nikahkit/ext/pin.html). Harga dan angka ditulis seperti di tabel (Rp99.000, 30 hari): Kira membacanya utuh dan whisper menulisnya
// begitu juga. Satu baris = satu kalimat; id dipakai Video.jsx dan
// waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-pilih-paket`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu membuka tabel Pilih paket di NikahKit, dan membaca beda tiap paketnya."],
  ["kenapa", "Paket membership dibutuhkan supaya editor NikahKit bisa dipakai. Tanpa paket aktif, panel NikahKit terkunci."],
  ["sebelum", "Sebelumnya, pastikan kamu sudah masuk ke NikahKit dengan akun Google."],
  ["editor", "Buka editor halaman undanganmu di Scalev, lalu klik tab NikahKit di samping Settings."],
  ["gerbang", "Karena belum berlangganan, panel menulis Akun belum berlangganan, dengan tombol Pilih paket dan Periksa lagi."],
  ["klik", "Klik Pilih paket. Jendela NikahKit muncul dengan kartu Paket."],
  ["kartu", "Di kartu Paket, klik Pilih paket sekali lagi. Tabel Pilih paket muncul."],
  ["bulanan", "Ada tiga kolom. Bulanan, Rp99.000 untuk 30 hari."],
  ["tahunan", "Tahunan, Rp349.000 setahun, ditandai Paling hemat."],
  ["sekali", "Dan Sekali Bayar, Rp799.000, tanpa perlu diperpanjang."],
  ["sama", "Di semua paket, jumlah undangan tanpa batas, dan kamu dapat editor NikahKit, buku tamu digital, PIN dashboard, dan semua template."],
  ["silang", "Tanda silang berarti fiturnya tidak ada. Kode staff penerima tamu, impor tamu dari CSV, dan undangan khusus tidak ada di Bulanan."],
  ["custom", "Gulir ke bawah. Baris Custom menunjukkan berapa kali kamu bisa request desain: 1, 15, atau 50 kali."],
  ["habis", "Baris terakhir menjelaskan saat masa aktif habis. Bulanan dan Tahunan dapat tenggang tujuh hari, dan undangan tetap tampil."],
  ["catatan", "Catatan di bawah tabel: harganya belum termasuk biaya layanan Scalev, dan sisa masa aktif tetap dihitung saat kamu memperpanjang."],
  ["pilih", "Sudah menentukan? Gulir ke atas lagi, lalu klik Pilih di kolom paket yang kamu mau."],
  ["bayar", "Halaman bayar terbuka di tab baru."],
  ["hasil", "Sekarang kamu tahu beda Bulanan, Tahunan, dan Sekali Bayar."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
