// Naskah narasi "NikahKit: Cek tampilan tamu lewat Bagikan", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan
// dengan adegan tamu-bagikan (panduan/anim/scenes/05-tamu.mjs), tamu/bagikan-undangan.mdx, dan panel Bagikan
// (nikahkit/src/ui/App.jsx). Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-bagikan-undangan`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mencoba undangan seperti yang nanti dilihat tamu, lewat panel Bagikan di NikahKit."],
  ["kenapa", "Sebelum undangan dikirim, pastikan nama tamu tampil benar dan isinya sudah versi terbaru."],
  ["syarat", "Syaratnya, halaman undangan sudah punya slug dan sudah pernah disimpan di Scalev."],
  ["editor", "Buka undangan klien di editor Scalev, misalnya Undangan Rani dan Dimas, lalu buka tab NikahKit."],
  ["bagikan", "Di bagian bawah lajur kiri, klik Bagikan. Panel Bagikan terbuka."],
  ["kuning", "Ada tulisan kuning, Perubahan belum disimpan di Scalev? Artinya tamu masih melihat versi lama."],
  ["simpan", "Klik Simpan dan Terbitkan di kanan atas editor dulu. Tulisan kuningnya hilang."],
  ["nama", "Sekarang kolom Nama tamu. Isinya contoh, Nama Tamu. Hapus, lalu ketik nama tamumu, misalnya Budi Santoso."],
  ["tautan", "Lihat tautan di bawahnya. Nama tamu langsung ditambahkan di ujung alamat undangan."],
  ["lihat", "Klik Lihat sebagai tamu. Undangan terbuka di tab baru, dan nama Budi Santoso tampil di sampul."],
  ["cek", "Di sini kamu mengecek undangan persis seperti tamu membukanya."],
  ["kembali", "Sudah? Kembali ke tab editor."],
  ["salin", "Klik Salin tautan tamu. Di bawah tombol muncul Tersalin. Tautan ini tinggal ditempel di chat WhatsApp tamu."],
  ["umum", "Butuh tautan tanpa nama tamu, misalnya untuk grup? Klik Salin tautan umum."],
  ["pengantin", "Gulir ke bawah sampai bagian Untuk pengantin. Di sini ada Kirim undangan dan Buka Dashboard, supaya pengantin bisa mengirim undangan sendiri."],
  ["belum", "Tombolnya belum ada? Pasang Dashboard pasangan dulu. Caranya ada di video Pasang Dashboard pasangan."],
  ["khusus", "Ingat, kalau Undangan khusus menyala, tautan dari panel ini tidak membuka isi undangan. Tautan tamunya dibuat pengantin di Dashboard, menu Kirim."],
  ["hasil", "Sekarang kamu bisa mencoba undangan sebagai tamu dan menyalin tautannya."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
