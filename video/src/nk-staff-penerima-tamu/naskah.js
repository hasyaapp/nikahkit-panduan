// Naskah narasi "NikahKit: Kode staff penerima tamu", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan
// adegan tamu-staff (panduan/anim/scenes/05-tamu.mjs), tamu/staff-penerima-tamu.mdx, pasangan/hari-h-check-in.mdx, Buku
// Tamu (nikahkit/ext/buku-tamu.js renderStaff) dan gerbang Dashboard pasangan (server/pages/src/panel). Satu baris = satu
// kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-staff-penerima-tamu`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu membuat kode staff, supaya penerima tamu bisa mencatat tamu yang datang di hari pernikahan."],
  ["kenapa", "Kenapa tidak memberi PIN dashboard saja? PIN membuka semua isi dashboard pengantin, termasuk menghapus data. Penerima tamu cukup bisa check-in tamu."],
  ["kode", "Kode staff terdiri dari delapan huruf dan angka. Kode ini hanya untuk check-in, hanya untuk satu undangan, dan berlaku selama paketmu, Tahunan atau Sekali Bayar, masih aktif."],
  ["syarat", "Sebelum mulai, pastikan Dashboard pasangan sudah kamu pasang, karena di sanalah staff melakukan check-in."],
  ["buku", "Buka Scalev di laptop, lalu klik Buku Tamu di sidebar."],
  ["kartu", "Klik kartu undangan yang akan dijaga, misalnya Undangan Rani dan Dimas."],
  ["staff", "Di bawah ringkasan kehadiran, klik Staff penerima tamu. Keterangannya: staff masuk check-in dengan kode sendiri, tanpa PIN dashboard."],
  ["tambah", "Klik Tambah staff. Kolom Nama staff muncul."],
  ["nama", "Ketik nama penerima tamu, misalnya Dewi, lalu klik Buat kode."],
  ["tampil", "Kode untuk Dewi langsung tampil, delapan karakter."],
  ["sekali", "Perhatikan, kode ini hanya tampil sekali. Jadi kirim sekarang juga."],
  ["tombol", "Ada tiga tombol. Salin kode menyalin kodenya saja. Kirim lewat WA dan Salin pesan memakai pesan lengkap."],
  ["wa", "Klik Kirim lewat WA. WhatsApp terbuka dengan pesan yang sudah terisi, lalu pilih kontak Dewi."],
  ["pesan", "Pesannya berisi tautan halaman check-in dan kode staff Dewi. Klik kirim."],
  ["hp", "Di hari pernikahan, Dewi membuka pesan itu di HP, lalu mengetuk tautannya."],
  ["ketik", "Di kolom PIN atau kode staff, Dewi mengetik kodenya. Huruf kecil atau spasi tidak masalah. Lalu ketuk Masuk."],
  ["harih", "Dewi langsung masuk ke Hari-H. Hanya menu ini yang terbuka, jadi data lain tetap aman."],
  ["scan", "Dari sini Dewi memindai QR di undangan tamu, dan tamu langsung tercatat hadir."],
  ["cabut", "Setelah acara selesai, cabut kodenya. Kembali ke Buku Tamu, buka Staff penerima tamu, lalu klik Cabut di samping nama Dewi."],
  ["oke", "Muncul pertanyaan, Cabut kode Dewi? Kodenya langsung tidak berlaku. Klik Oke."],
  ["hilang", "Kode hilang sebelum acara? Caranya sama: cabut, lalu buat kode baru."],
  ["hasil", "Penerima tamu bisa bekerja tanpa pernah memegang PIN pengantin."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
