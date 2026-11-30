// Naskah narasi "Kreator Nikahin: Terima undangan Scalev", gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan, dengan
// alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan gabung/kreator-nikahin.mdx Bagian 2 dan adegan gabung-kreator-terima-undangan.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-terima-undangan`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu menerima undangan dari Scalev, supaya akunmu bisa masuk ke bisnis Nikahin."],
  ["kenapa", "Undangan pernikahan buatanmu nanti berupa halaman di Scalev, jadi kamu perlu akun Scalev yang diundang ke bisnis Nikahin."],
  ["sebelum", "Undangan Scalev ini dikirim setelah kamu mendapat kursi di papan Kursi Kreator, seperti di video Minta kursi."],
  ["segera", "Kalau ada yang antre, undangan yang tidak diterima dalam lima menit pindah ke orang berikutnya. Jadi kerjakan langkah ini tanpa ditunda."],
  ["gmail", "Buka Gmail dengan akun Google yang tadi kamu pakai untuk minta kursi."],
  ["email", "Cari email dari Scalev berjudul You are invited to join Scalev."],
  ["isi", "Isinya Selamat datang di Scalev, dan keterangan bahwa kamu diundang oleh Nikahin."],
  ["terima", "Klik tombol biru Terima Undangan. Scalev terbuka di tab baru."],
  ["login", "Kalau kamu belum masuk Scalev, halaman Login tampil."],
  ["google", "Klik Login dengan Google, lalu pilih akun Google yang menerima email undangan tadi."],
  ["sama", "Akunnya harus sama, karena undangan Scalev hanya berlaku untuk email itu."],
  ["izin", "Saat pertama kali masuk, Google meminta izin membagikan nama, foto profil, dan email ke Scalev. Klik Lanjutkan."],
  ["ketentuan", "Kalau akun Scalev-mu baru, muncul jendela Changes to Our Terms and Privacy Policy."],
  ["centang", "Centang kotak I accept all of the changes above, lalu klik Accept."],
  ["close", "Jangan klik Close. Tombol itu langsung mengeluarkan akunmu dari Scalev, dan kamu harus masuk lagi."],
  ["dashboard", "Jendela tertutup dan dashboard Scalev tampil. Artinya kamu sudah masuk Scalev."],
  ["belum", "Tapi kamu belum bergabung ke bisnis Nikahin, jadi belum bisa membuat undangan di sana."],
  ["lanjut", "Langkah berikutnya ada di video Bergabung ke bisnis Nikahin: klik kotak bisnis di kiri atas, lalu pilih Nikahin."],
  ["tutup", "Selesai. Undangan Scalev sudah kamu terima, dan akunmu siap bergabung ke bisnis Nikahin."],
].map(([id, text]) => ({ id, text }));
