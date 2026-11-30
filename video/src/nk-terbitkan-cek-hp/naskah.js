// Naskah narasi "NikahKit: Simpan & Terbitkan, lalu cek di HP" untuk member (bisnis Scalev sendiri), gaya awam dan berurutan
// seperti kreator-minta-kursi. Dicocokkan dengan adegan scalev-terbitkan, scalev-bagikan-salin, scalev-buka-di-hp
// (panduan/anim/scenes/02-scalev.mjs) dan scalev/simpan-dan-terbitkan.mdx. Satu baris = satu adegan.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-terbitkan-cek-hp`.
export const NASKAH = [
  ["buka", "Halo. Undanganmu sudah diisi di tab NikahKit. Sekarang kita terbitkan supaya tamu bisa membukanya, lalu cek sendiri di HP."],
  ["dua", "Di kanan atas editor Scalev ada dua tombol: Simpan, dan Simpan dan Terbitkan."],
  ["simpan", "Simpan hanya menyimpan isi halaman. Tamu belum bisa melihat perubahannya."],
  ["terbit", "Simpan dan Terbitkan menyimpan sekaligus menayangkan halaman di alamat publik. Ucapan, konfirmasi hadir, dan video baru berjalan setelah terbit."],
  ["kapan", "Terbitkan setelah isi undangan lengkap dan rapi: foto, musik, dan acaranya sudah benar."],
  ["tersimpan", "Di kaki lajur kiri NikahKit, tunggu status Tersimpan. Artinya NikahKit sudah menulis perubahanmu ke editor, tapi Scalev belum tentu menyimpannya."],
  ["bagikan", "Klik Bagikan. Ada tulisan kuning, Perubahan belum disimpan di Scalev? Berarti tamu masih melihat versi lama."],
  ["klik", "Tutup dialognya, klik Simpan dan Terbitkan di kanan atas editor, lalu tunggu sampai Scalev selesai memproses."],
  ["lagi", "Klik Bagikan lagi. Tulisan kuningnya sudah hilang, tandanya versi terbaru sudah terbit."],
  ["salin", "Klik Salin tautan umum sampai muncul Tersalin. Alamat publik undanganmu tersalin, yaitu alamat toko Scalev milikmu diikuti slug halamannya."],
  ["sendiri", "Jangan langsung disebar ke tamu. Cek dulu sendiri: kirim tautannya ke WhatsApp kamu sendiri."],
  ["hp", "Buka tautan itu di HP. Begini tampilan yang nanti dilihat tamu."],
  ["coba", "Putar videonya, lalu coba kirim ucapan dan konfirmasi hadir. Kalau berhasil, undangannya siap."],
  ["pratinjau", "Kenapa harus di HP? Pratinjau editor memblokir ucapan dan video YouTube, jadi di sana keduanya memang belum berjalan. Itu normal."],
  ["lama", "Di HP masih tampil versi lama? Pastikan yang kamu klik Simpan dan Terbitkan, bukan hanya Simpan, lalu muat ulang halamannya."],
  ["ubah", "Setiap kali mengubah isi undangan setelah terbit, klik Simpan dan Terbitkan lagi."],
  ["lanjut", "Berikutnya, bagikan undangan ke tamu. Di Bagikan ada Salin tautan tamu, yang menambahkan nama tamu ke tautannya. Caranya ada di video berikutnya."],
  ["tutup", "Selesai. Undanganmu sudah terbit dan siap dibuka tamu."],
].map(([id, text]) => ({ id, text }));
