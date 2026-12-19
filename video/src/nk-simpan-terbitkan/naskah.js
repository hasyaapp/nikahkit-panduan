// Naskah narasi "NikahKit: Simpan dan Simpan & Terbitkan", gaya awam dan berurutan seperti kreator-minta-kursi (alasan
// tiap langkah, apa yang datang sebelum dan sesudahnya). Dicocokkan dengan adegan scalev-simpan-terbitkan dan
// scalev-terbitkan (panduan/anim/scenes/02-scalev.mjs), scalev/simpan-dan-terbitkan.mdx, dan label di nikahkit/src.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-simpan-terbitkan`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu belajar bedanya tersimpan di NikahKit dan terbit di Scalev, supaya tamu selalu melihat versi terbaru undanganmu."],
  ["tulis", "Setiap kali kamu mengubah undangan di tab NikahKit, NikahKit menulis perubahan itu ke kode halaman di editor Scalev."],
  ["kaki", "Lihat kaki lajur kiri NikahKit. Tulisan Tersimpan artinya NikahKit sudah selesai menulis ke editor."],
  ["belum", "Tapi itu belum berarti Scalev sudah menyimpannya, dan tamu juga belum melihat perubahannya."],
  ["bagikan", "Untuk mengeceknya, klik Bagikan. Ada tulisan kuning, Perubahan belum disimpan di Scalev? Berarti perubahan terakhir belum disimpan Scalev."],
  ["dua", "Tutup dulu jendela Bagikan. Di kanan atas editor Scalev ada dua tombol: Simpan, dan Simpan & Terbitkan."],
  ["simpan", "Simpan hanya menyimpan draf. Tamu tetap melihat versi yang terakhir terbit."],
  ["terbit", "Simpan & Terbitkan menyimpan sekaligus menayangkan halaman di alamat publik. Pakai tombol ini setiap kali kamu ingin tamu melihat perubahan."],
  ["klik", "Klik Simpan & Terbitkan, lalu tunggu sampai Scalev selesai memproses."],
  ["lagi", "Klik Bagikan lagi. Tulisan kuningnya sudah hilang, artinya versi terbaru sudah tersimpan dan terbit."],
  ["pratinjau", "Satu hal lagi. Di pratinjau editor, ucapan, konfirmasi hadir, dan video memang belum berjalan. Itu normal."],
  ["hp", "Jadi selalu cek di alamat publik. Klik Salin tautan umum, kirim ke WhatsApp-mu sendiri, lalu buka di HP."],
  ["lama", "Di HP masih tampil versi lama? Pastikan yang kamu klik Simpan & Terbitkan, bukan hanya Simpan, lalu muat ulang halamannya."],
  ["ringkas", "Sekarang kamu tahu kapan memakai Simpan, dan kapan Simpan & Terbitkan."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
