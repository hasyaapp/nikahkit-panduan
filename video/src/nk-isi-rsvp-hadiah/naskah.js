// Naskah narasi "NikahKit: Isi RSVP, Amplop Digital, dan penutup", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan editor-rsvp-hadiah (panduan/anim/scenes/03-editor-konten.mjs) dan
// editor/konten-rsvp-hadiah.mdx. Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-isi-rsvp-hadiah`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mengatur konfirmasi kehadiran tamu, amplop digital, dan bagian penutup undangan."],
  ["syarat", "Sebelum mulai, mempelai dan acara sudah diisi, dan halaman undangan sudah pernah disimpan di Scalev."],
  ["konten", "Klik Konten di lajur kiri, lalu tutup bagian Mempelai supaya semua bagian terlihat."],
  ["rsvp", "Klik RSVP dan Ucapan. Bagian ini adalah form yang diisi tamu untuk menjawab hadir atau tidak, sekaligus menitipkan ucapan."],
  ["tersambung", "Pastikan catatan birunya berbunyi Tersambung, diikuti nomor ID halaman. Artinya form siap menerima jawaban tamu."],
  ["kuning", "Kalau catatannya kuning, halaman belum pernah disimpan. Isi slug di tab Settings Scalev, lalu klik Simpan."],
  ["isi-form", "Di Isi form, pilih apakah tamu menulis ucapan, konfirmasi hadir, atau keduanya."],
  ["tamu", "Lalu pilih Jumlah tamu paling banyak per undangan, misalnya 2 orang, supaya tamu tidak mendaftarkan rombongan."],
  ["tanya", "Di bawah judul Tanyakan juga, nyalakan pertanyaan yang dibutuhkan klien. Jawabannya nanti tampil di Dashboard."],
  ["amplop", "Berikutnya, klik Amplop Digital. Undangan baru berisi rekening contoh."],
  ["rekening", "Klik Nomor rekening, hapus nomor contoh, lalu ketik nomor rekening klien. Ganti juga nama bank dan nama pemiliknya."],
  ["teliti", "Periksa nomornya dua kali bersama klien. Salah satu angka saja, hadiah tamu masuk ke rekening orang lain."],
  ["hapus", "Rekening yang tidak dipakai dihapus dengan ikon tempat sampah, atau klik Tambah rekening untuk menambah."],
  ["wa", "Masih di Amplop Digital, isi WhatsApp konfirmasi dengan nomor klien, supaya tamu bisa mengabari setelah mengirim hadiah."],
  ["turut", "Lalu klik Turut Mengundang. Tulis nama keluarga yang ikut mengundang, satu nama per baris."],
  ["penutup", "Di Salam Penutup, isi Ucapan penutup dan pilih Foto penutup."],
  ["kaki", "Terakhir, klik Kaki Halaman. Ini bagian paling bawah undangan, tempat merek usahamu."],
  ["merek", "Pastikan Nama brand dan WhatsApp pemesanan adalah milik usahamu. Setiap tamu melihatnya, jadi tamu yang tertarik bisa langsung memesan undangan darimu."],
  ["simpan", "Tunggu tulisan Tersimpan di bawah lajur kiri, lalu klik Simpan di kanan atas editor Scalev."],
  ["coba", "Setelah itu, coba isi form RSVP sebagai tamu lewat menu Bagikan."],
  ["hasil", "Undangan klienmu siap menerima konfirmasi, ucapan, dan hadiah dari tamu."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
