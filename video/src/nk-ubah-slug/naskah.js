// Naskah narasi "NikahKit: Atur alamat undangan (slug)", gaya awam dan berurutan seperti kreator-minta-kursi (alasan tiap
// langkah, apa yang datang sebelum dan sesudahnya). Dicocokkan dengan adegan scalev-ubah-slug, scalev-terbitkan, dan
// scalev-bagikan-salin (panduan/anim/scenes/02-scalev.mjs) dan scalev/alamat-dan-domain.mdx. Satu baris = satu kalimat;
// id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-ubah-slug`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu mengatur alamat undangan, tepatnya bagian slug, lalu menyalin tautan barunya."],
  ["bagian", "Alamat undangan terdiri dari dua bagian: domain bisnis Scalev-mu, lalu slug, yaitu ujung alamat yang diatur di setiap halaman."],
  ["id", "Slug boleh diganti. Ucapan, konfirmasi hadir, PIN, dan buku tamu tetap aman, karena NikahKit memakai ID halaman, bukan slug."],
  ["awas", "Tapi ingat, mengganti slug juga mengganti alamat publik. Tautan lama yang sudah dikirim ke tamu tidak bisa dibuka lagi. Jadi ganti slug sebelum tautannya dibagikan."],
  ["settings", "Di editor halaman, klik tab Settings. Bagian Domain URL berisi Slug URL."],
  ["lama", "Di contoh ini, slugnya masih slug sementara yang kurang jelas. Di bawahnya tertulis alamat yang berlaku saat ini."],
  ["ganti", "Hapus isinya, lalu ketik slug baru yang pendek dan mudah dibaca. Pakai huruf kecil, dan pisahkan kata dengan tanda minus, misalnya nama kedua mempelai."],
  ["terbit", "Klik Simpan & Terbitkan di kanan atas editor, lalu tunggu sampai selesai, supaya slug baru tersimpan dan halaman tayang di alamat barunya."],
  ["nikahkit", "Sekarang ambil tautannya. Klik tab NikahKit, lalu klik Bagikan di lajur kiri."],
  ["salin", "Klik Salin tautan umum. Alamat baru undanganmu tersalin, yaitu alamat tokomu diikuti slug yang baru."],
  ["kirim", "Tautan inilah yang kamu bagikan ke pengantin dan tamu. Coba buka dulu di HP untuk memastikan."],
  ["domain", "Ingin alamat dengan nama merekmu sendiri? Kamu bisa memasang domain sendiri. Caranya ada di video Pakai domain sendiri."],
  ["ringkas", "Undanganmu sudah punya alamat yang rapi, dan tautan barunya siap dibagikan."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
