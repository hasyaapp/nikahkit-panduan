// Naskah narasi "NikahKit: Masuk dengan Google", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan adegan
// gabung-masuk-google (panduan/anim/scenes/01-gabung.mjs), gabung/masuk-dan-bayar.mdx Bagian 1, nikahkit/src/ui/App.jsx
// (gerbang) dan nikahkit/ext/pin.html + pin.js (jendela NikahKit). Satu baris = satu kalimat; id dipakai Video.jsx dan
// waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-masuk-google`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu masuk ke NikahKit dengan akun Google, langsung dari editor Scalev."],
  ["sebelum", "Sebelumnya, pastikan NikahKit sudah terpasang di Chrome, dan kamu punya halaman undangan yang memakai HTML Mode di Scalev."],
  ["halaman", "Belum punya halaman HTML? Caranya ada di video Buat halaman undangan di Scalev."],
  ["kenapa", "Kenapa harus masuk? Paket, PIN dashboard, dan undangan yang kamu buat tercatat di email Google yang kamu pakai."],
  ["satu", "Jadi pilih satu akun Google, dan pakai akun yang sama setiap kali."],
  ["editor", "Buka editor halaman undanganmu di Scalev. Alamatnya diawali app.scalev.com/pages."],
  ["tab", "Klik tab NikahKit di samping Settings."],
  ["gerbang", "Panel menulis Masuk ke NikahKit, dengan tombol Masuk dengan Google. Klik tombol itu."],
  ["jendela", "Layar di belakang menjadi gelap, dan jendela NikahKit muncul di atas editor."],
  ["google", "Lalu jendela Google terbuka terpisah, dan jendela NikahKit menulis Pilih akun di jendela Google yang terbuka."],
  ["akun", "Di jendela Google, klik akunmu. Belum ada? Klik Gunakan akun lain, lalu masuk dengan email dan sandi Google."],
  ["tutup-google", "Jendela Google menutup sendiri."],
  ["email", "Sekarang jendela NikahKit menampilkan emailmu di atas, dengan tautan Keluar di sebelahnya."],
  ["paket", "Kartu Paket menulis Belum berlangganan. Pilih paket untuk mulai. Itu wajar untuk akun baru."],
  ["bisnis", "Kartu Bisnis yang dihubungkan menunjukkan apakah bisnis Scalev-mu sudah tersambung. Untuk akun baru tertulis Belum terhubung."],
  ["sudah", "Di bawahnya tertulis Sudah masuk. Kembali ke editor Scalev. Artinya kamu berhasil masuk."],
  ["aktif", "Kalau paketmu sudah aktif, jendela ini menutup sendiri dan editor NikahKit langsung terbuka."],
  ["sesi", "Sesi masuk berlaku tujuh hari, dan diperpanjang setiap kali kamu membuka NikahKit. Jadi selama rutin dipakai, kamu tidak perlu masuk lagi."],
  ["hasil", "Kamu sudah masuk ke NikahKit dengan akun Google."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
