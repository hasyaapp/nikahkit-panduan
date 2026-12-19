// Naskah narasi "Kreator Nikahin: Simpan & Terbitkan", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan scalev-terbitkan, scalev-bagikan-salin, scalev-buka-di-hp (panduan/anim/scenes/02-scalev.mjs),
// gabung/kreator-nikahin.mdx (Bagian 9, Simpan dan terbitkan) dan scalev/simpan-dan-terbitkan.mdx. Satu baris = satu adegan.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-terbitkan`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu menerbitkan undangan klien, supaya tamu bisa membukanya."],
  ["dua", "Di kanan atas editor Scalev ada dua tombol: Simpan, dan Simpan dan Terbitkan."],
  ["simpan", "Simpan hanya menyimpan draf. Tamu belum bisa melihatnya, dan undangan yang sudah terbit tetap tampil versi lama."],
  ["terbit", "Simpan dan Terbitkan menyimpan sekaligus menayangkan halaman di alamat publik. Ucapan, konfirmasi hadir, dan video baru berjalan setelah terbit."],
  ["kapan", "Terbitkan setelah undangan selesai diisi dari Pesanan masuk dan dirapikan: foto, musik, dan acaranya sudah benar."],
  ["tersimpan", "Di kaki lajur kiri NikahKit, tunggu status Tersimpan. Artinya NikahKit sudah menulis perubahanmu ke editor."],
  ["bagikan", "Klik Bagikan. Ada tulisan kuning, Perubahan belum disimpan di Scalev? Berarti perubahan terakhir belum disimpan Scalev."],
  ["klik", "Klik Simpan dan Terbitkan di kanan atas editor, lalu tunggu sampai Scalev selesai memproses."],
  ["lagi", "Klik Bagikan lagi. Tulisan kuningnya sudah hilang."],
  ["salin", "Klik Salin tautan umum. Alamat publik undangan klien tersalin, yaitu nikahin.id diikuti slug halamannya."],
  ["sendiri", "Jangan langsung dikirim ke klien. Cek dulu sendiri: kirim tautannya ke WhatsApp-mu."],
  ["hp", "Buka tautan itu di HP. Begini tampilan yang nanti dilihat tamu."],
  ["coba", "Putar videonya, lalu coba kirim ucapan dan konfirmasi hadir. Kalau berhasil, undangannya siap."],
  ["pratinjau", "Di pratinjau editor, ucapan dan video memang belum berjalan. Itu normal, jadi selalu cek di alamat publik."],
  ["lama", "Di HP masih tampil versi lama? Pastikan yang kamu klik Simpan dan Terbitkan, bukan hanya Simpan, lalu muat ulang halamannya."],
  ["ubah", "Setiap kali mengubah isi undangan setelah terbit, termasuk menyalakan Undangan khusus, klik Simpan dan Terbitkan lagi."],
  ["hasil", "Undangan klienmu sudah terbit dan bisa dibuka tamu."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
