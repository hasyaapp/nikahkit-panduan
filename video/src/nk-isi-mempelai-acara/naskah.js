// Naskah narasi "NikahKit: Isi sampul, mempelai, dan acara", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan editor-isi-mempelai, editor-isi-mempelai-pratinjau, editor-tambah-acara, dan
// editor-tambah-acara-pratinjau (panduan/anim/scenes/03-editor-konten.mjs) serta editor/konten-mempelai-acara.mdx.
// Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-isi-mempelai-acara`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mengisi data inti undangan klien: nama mempelai, rangkaian acara, dan sampul."],
  ["syarat", "Sebelum mulai, template sudah terpasang di halaman undangan klien, misalnya Undangan Rani dan Dimas."],
  ["contoh", "Undangan baru selalu berisi data contoh, supaya desainnya langsung terlihat utuh. Tugasmu sekarang mengganti contoh itu dengan data klien."],
  ["konten", "Di tab NikahKit, klik Konten di lajur kiri."],
  ["daftar", "Isinya daftar bagian undangan. Tulisan kuning di atas menghitung isian penting yang masih contoh, jadi kamu tahu apa yang belum diganti."],
  ["nama", "Bagian Mempelai sudah terbuka. Klik kotak Nama panggilan di bawah Mempelai Wanita, hapus contohnya, lalu ketik Rani."],
  ["sampul", "Nama panggilan inilah yang nanti tampil besar di sampul undangan."],
  ["lain", "Lanjutkan ke Nama lengkap dan gelar, Nama ayah, dan Nama ibu, persis seperti yang ditulis klien."],
  ["wafat", "Bila ayah atau ibu sudah wafat, nyalakan sakelarnya, supaya sebutan almarhum ditambahkan otomatis."],
  ["pria", "Lalu gulir ke bawah dan ulangi untuk Mempelai Pria, misalnya Dimas."],
  ["acara", "Berikutnya, klik Acara dan Tanggal. Pratinjau di kanan ikut pindah ke bagian acara."],
  ["zona", "Pilih Zona waktu sesuai lokasi acara: WIB, WITA, atau WIT. Jam di undangan memakai zona ini."],
  ["isi", "Lalu ganti isi acara contoh: tanggal dan jam Mulai, nama gedung, alamat, dan tautan peta."],
  ["hapus", "Ada tiga acara contoh. Klien hanya mengadakan akad dan resepsi? Hapus Ngunduh Mantu dengan ikon tempat sampah di kotaknya."],
  ["tambah", "Sebaliknya, bila klien punya acara lain, klik Tambah acara di bawah daftar."],
  ["baru", "Kotak baru muncul. Klik Nama acara, lalu ketik, misalnya Pengajian. Judul kotaknya ikut berganti."],
  ["jam", "Isi Mulai dan Selesai. Kalau jam selesai lebih awal dari jam mulai, muncul pesan merah: Jam selesai harus setelah jam mulai."],
  ["benar", "Perbaiki jamnya, dan pesan merah hilang. Acara baru langsung tampil di pratinjau."],
  ["sampulnya", "Terakhir, klik Sampul. Pratinjau kembali ke halaman pertama, dan nama Rani dan Dimas sudah tampil di sana."],
  ["foto", "Foto sampul diganti lewat tombol Ganti foto. Caranya ada di video Unggah dan pasang foto."],
  ["terisi", "Sekarang periksa tandanya: Sampul, Mempelai, dan Acara dan Tanggal bertanda Terisi."],
  ["simpan", "Tunggu tulisan Tersimpan di bawah lajur kiri, lalu klik Simpan di kanan atas editor Scalev. Tanpa Simpan, isiannya belum tersimpan di Scalev."],
  ["lanjut", "Langkah berikutnya: isi galeri foto, kisah cinta, dan video."],
  ["tutup", "Selesai. Sampul, mempelai, dan acara undangan klienmu sudah memakai data asli."],
].map(([id, text]) => ({ id, text }));
