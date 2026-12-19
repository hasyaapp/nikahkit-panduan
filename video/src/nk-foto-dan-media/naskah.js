// Naskah narasi "NikahKit: Unggah dan pasang foto", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan editor-media-unggah dan editor-media-pilih-foto (panduan/anim/scenes/04-editor-gaya.mjs) serta
// editor/foto-dan-media.mdx. Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-foto-dan-media`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu belajar dua hal: mengunggah banyak foto sekaligus, lalu memasangnya ke undangan."],
  ["kenapa", "Undangan hanya memakai foto dari Media Scalev, jadi foto kiriman klien diunggah dulu ke sana, baru dipasang."],
  ["siapkan", "Siapkan foto pengantin di komputermu, dalam format JPG, PNG, WebP, atau GIF."],
  ["media", "Di tab NikahKit, klik Media di lajur kiri. Di sini masih kosong."],
  ["unggah", "Klik Unggah foto. Jendela pilih file terbuka."],
  ["pilih", "Klik foto pertama, lalu tahan Command di Mac atau Control di Windows sambil mengklik foto lainnya. Empat foto terpilih."],
  ["buka-file", "Klik Buka."],
  ["proses", "Foto diunggah satu per satu. Tulisan kecil di bawah tombol menunjukkan prosesnya, misalnya Mengunggah 2 dari 4. Jangan tutup tab selama tulisan ini masih ada."],
  ["selesai", "Setelah selesai, keempat foto tampil paling depan di Media. Sekarang foto siap dipasang."],
  ["konten", "Klik Konten di lajur kiri, lalu buka bagian yang punya foto, misalnya Mempelai."],
  ["contoh", "Gulir ke kolom Foto. Undangan baru sudah berisi foto contoh, jadi tombolnya bertuliskan Ganti foto. Klik tombol itu."],
  ["jendela", "Jendela Pilih foto terbuka, berisi foto yang tadi kamu unggah."],
  ["klik", "Klik foto Rani. Foto itu diberi tanda terpilih."],
  ["pakai", "Klik Pakai foto. Fotomu menggantikan foto contoh, di kolom dan di pratinjau."],
  ["deskripsi", "Klik Deskripsi foto, lalu tulis kalimat pendek tentang isi foto. Kalimat ini dibacakan untuk tamu yang memakai pembaca layar."],
  ["fokus", "Foto bisa terpotong di undangan. Kalau wajahnya ada di bagian atas, klik Atas di Titik fokus, supaya wajah tetap terlihat."],
  ["galeri", "Untuk galeri, tombolnya bernama Tambah foto, dan kamu boleh memilih beberapa foto sekaligus."],
  ["simpan", "Terakhir, tunggu tulisan Tersimpan, lalu klik Simpan di kanan atas editor Scalev."],
  ["hasil", "Foto klien sudah terunggah dan terpasang di undangan."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
