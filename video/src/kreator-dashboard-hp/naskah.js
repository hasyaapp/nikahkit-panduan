// Naskah narasi "Kreator Nikahin: Kelola undangan dari HP", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan gabung-kreator-dashboard (panduan/anim/scenes/06-pasangan.mjs), server/pages/src/panel dan
// gabung/kreator-nikahin.mdx (Kelola undangan dari HP). Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-dashboard-hp`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu membuka daftar undanganmu dari HP, lalu mengambil PIN pasangan."],
  ["kenapa", "Buku Tamu di Scalev tetap tempat kerja lengkap di laptop. Tapi untuk cek cepat saat di luar, cukup pakai HP."],
  ["alamat", "Di browser HP, ketik konsol.nikahin.id, lalu tambahkan garis miring, tanda tanya, dan kata kreator di ujungnya."],
  ["papan", "Atau, selagi memegang kursi, ketuk Kelola undangan di papan Kursi Kreator."],
  ["gerbang", "Halaman menulis Masuk sebagai Kreator. Kreator hanya melihat undangan buatannya sendiri."],
  ["google", "Ketuk Masuk dengan Google."],
  ["akun", "Pilih akun Google yang sama dengan undangan Scalev, supaya undangan buatanmu yang tampil."],
  ["daftar", "Daftar Undangan tampil. Isinya hanya undangan buatanmu."],
  ["ringkas", "Tiap baris berisi nama undangan, waktu aktivitas terakhir, dan ringkasan: jumlah konfirmasi hadir, ucapan, dan tamu yang sudah membuka."],
  ["baru", "Undangan yang baru menulis Belum ada aktivitas. Tulisan Tanpa PIN artinya PIN pasangan belum dibuat."],
  ["ketuk", "Ketuk undangannya, misalnya Undangan Rani dan Dimas. Beranda terbuka."],
  ["tab", "Di bawah ada tab Undangan untuk kembali ke daftar, lalu Beranda, Tamu, dan Ucapan."],
  ["tamu", "Buka Tamu dan Ucapan untuk melihat siapa yang sudah konfirmasi, dan ucapan apa saja yang masuk."],
  ["inisial", "Untuk mengambil PIN, ketuk lingkaran inisial di kanan bawah. Menu akun terbuka."],
  ["menu", "Isinya nama undangan, Pelacakan, Pengaturan undangan, Lihat PIN pasangan, dan Keluar."],
  ["pin", "Ketuk Lihat PIN pasangan. Tulisannya berubah menjadi PIN pasangan dengan enam angka, dan PIN langsung tersalin."],
  ["otomatis", "Tadi tertulis Tanpa PIN? Tidak masalah, PIN dibuat sendiri saat kamu membuka undangannya."],
  ["kirim", "Tempel PIN itu di chat WhatsApp pengantin. Dengan PIN, pengantin bisa mengirim undangan ke tamu dan mencatat tamu di hari acara."],
  ["lengkap", "Mau mengirim pesan lengkap dengan tautan undangan dan Dashboard? Pakai cara di video Serahkan undangan ke pengantin."],
  ["laptop", "Di laptop, halaman yang sama menampilkan daftar di samping undangan yang dibuka, dan Pelacakan ada di lajur kiri."],
  ["hasil", "Undanganmu bisa dicek dari HP kapan saja."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
