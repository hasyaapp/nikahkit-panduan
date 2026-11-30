// Naskah narasi "NikahKit: Isi galeri foto, kisah cinta, dan video", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan editor-galeri-pilih-foto, editor-galeri-pratinjau, dan editor-isi-galeri
// (panduan/anim/scenes/03-editor-konten.mjs) serta editor/konten-cerita-galeri.mdx.
// Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-isi-cerita-galeri`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mengisi bagian yang membuat undangan terasa pribadi: galeri foto, kisah cinta, dan video."],
  ["syarat", "Sebelum mulai, mempelai dan acara sudah diisi, dan foto kiriman klien sudah diunggah ke Media."],
  ["konten", "Klik Konten di lajur kiri. Bagian Mempelai terbuka; klik namanya untuk menutup, supaya semua bagian terlihat."],
  ["galeri", "Klik Galeri Foto. Undangan baru berisi foto contoh. Hapus satu per satu dengan ikon tempat sampah di barisnya."],
  ["tambah", "Setelah kosong, klik Tambah foto."],
  ["jendela", "Jendela Pilih foto terbuka, berisi foto yang sudah ada di Media."],
  ["pilih", "Klik foto yang ingin dipakai. Foto terpilih diberi tanda, dan tombol di bawah berubah menjadi Pakai 1 foto."],
  ["banyak", "Galeri boleh berisi banyak foto, jadi klik beberapa foto lagi. Angkanya ikut bertambah."],
  ["pakai", "Klik Pakai 4 foto. Jendela tertutup, foto masuk ke daftar, dan galeri langsung tampil di pratinjau."],
  ["deskripsi", "Di setiap baris foto, isi Deskripsi foto dengan kalimat pendek tentang isinya."],
  ["urutan", "Foto paling atas di daftar tampil pertama di galeri. Pakai tombol panah untuk menaikkan foto terbaik ke atas."],
  ["kisah", "Berikutnya, klik Kisah Cinta. Undangan baru berisi beberapa momen contoh."],
  ["momen", "Ganti Waktu, Judul, dan Cerita di setiap kotak dengan kisah klien, misalnya saat Rani dan Dimas pertama bertemu."],
  ["momen-tambah", "Hapus momen yang tidak dipakai, atau klik Tambah momen untuk kotak baru."],
  ["video", "Lalu klik Video. Di sini sudah ada tautan contoh."],
  ["tautan", "Ganti Tautan YouTube dengan tautan video klien. Videonya langsung tampil di pratinjau."],
  ["dress", "Dress Code dan Susunan Acara juga berisi contoh. Ganti dengan cara yang sama, atau hapus barisnya bila tidak dipakai."],
  ["terisi", "Periksa tandanya: bagian yang sudah diisi bertanda Terisi."],
  ["simpan", "Tunggu tulisan Tersimpan di bawah lajur kiri, lalu klik Simpan di kanan atas editor Scalev."],
  ["lanjut", "Langkah berikutnya: atur RSVP, Amplop Digital, dan bagian penutup."],
  ["tutup", "Selesai. Undangan klienmu kini berisi foto, kisah, dan video mereka sendiri."],
].map(([id, text]) => ({ id, text }));
