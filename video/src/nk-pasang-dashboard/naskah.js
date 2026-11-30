// Naskah narasi "NikahKit: Pasang Dashboard pasangan", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan
// adegan jualan-pasang-dashboard* dan jualan-bagikan-pengantin (panduan/anim/scenes/07-jualan.mjs),
// jualan/pasang-dashboard-pasangan.mdx, dan panel NikahKit (nikahkit/src/marketing.js, store.js, ui/App.jsx). Satu baris =
// satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-pasang-dashboard`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu memasang Dashboard pasangan di bisnis Scalev milikmu. Cukup sekali."],
  ["apa", "Dashboard pasangan adalah halaman tempat pengantin mengelola undangannya: mengirim undangan ke tamu, melihat konfirmasi hadir dan ucapan, dan check-in di hari acara."],
  ["sekali", "Kamu memasangnya satu kali saja. Semua undangan yang kamu buat nanti memakai halaman yang sama."],
  ["belum", "Selama belum dipasang, panel Bagikan di undangan menulis Pasang Dashboard pasangan dulu, dan pengantin belum punya tempat masuk."],
  ["halaman", "Pertama, buat satu halaman HTML baru yang kosong di Scalev, khusus untuk dashboard, misalnya Dashboard Rina WO dengan slug kelola."],
  ["sama", "Caranya sama dengan membuat halaman undangan. Jangan pakai halaman undangan klien, karena seluruh isinya akan diganti."],
  ["tab", "Buka editor halaman baru itu, lalu klik tab NikahKit. Halamannya masih kosong, jadi panel langsung menampilkan Template."],
  ["marketing", "Di Kategori, klik Marketing. Muncul kotak Profil merek dan empat kartu."],
  ["profil", "Dashboard pasangan tidak butuh Profil merek, jadi kotak itu boleh dilewati."],
  ["kartu", "Klik kartu Dashboard pasangan. Muncul pertanyaan, Pasang Dashboard pasangan di halaman ini?"],
  ["pasang", "Klik Pasang. Pratinjau di kanan berubah menjadi halaman Kelola undangan."],
  ["pesan", "Di bawah panel muncul pesan, Dashboard pasangan dipasang. Tekan Simpan di Scalev. Kartunya kini berlabel Dipakai."],
  ["urungkan", "Terlanjur memasang di halaman yang salah? Klik Urungkan sebelum menyimpan."],
  ["terbit", "Sekarang klik Simpan dan Terbitkan di kanan atas. Setelah tersimpan, NikahKit mencatat alamat halaman ini sebagai alamat Dashboard-mu."],
  ["cek", "Untuk mengecek, buka salah satu undangan klien, misalnya Undangan Rani dan Dimas, lalu klik Bagikan."],
  ["tombol", "Di bagian Untuk pengantin kini ada Kirim undangan dan Buka Dashboard, dengan tulisan Masuk dengan PIN dashboard."],
  ["dash", "Klik Buka Dashboard. Halaman Kelola undangan terbuka di tab baru. Pengantin masuk ke sini dengan PIN dashboard."],
  ["lanjut", "Langkah berikutnya, buat PIN untuk pengantin. Caranya ada di video Buat PIN dashboard."],
  ["tutup", "Selesai. Dashboard pasangan sudah terpasang dan siap dipakai semua undanganmu."],
].map(([id, text]) => ({ id, text }));
