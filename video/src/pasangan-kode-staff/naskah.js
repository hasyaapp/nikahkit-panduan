// Naskah narasi "Pasangan Nikahin: Penerima tamu masuk dengan kode staff", untuk pengantin (menyapa "kalian"), video terakhir
// playlist Pasangan. Pasangan tidak bisa membuat kode staff: kode dibuat pemilik undangan (WO) di Buku Tamu NikahKit
// (nikahkit/ext/buku-tamu.js renderStaff, Tambah staff, Buat kode, Cabut). Sisi staff dari layar nk-staff-penerima-tamu:
// gerbang Dashboard pasangan (server/pages/src/panel, kode staff 8 huruf/angka, huruf kecil dan spasi dibuang, hanya Hari-H).
// Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (`node alat/kira.mjs pasangan-kode-staff`).
export const NASKAH = [
  ["buka", "Halo, calon pengantin. Di video ini kalian melihat cara penerima tamu masuk ke halaman check-in dengan kode staff, tanpa memegang PIN kalian."],
  ["kenapa", "Kenapa tidak memberi PIN dashboard saja? PIN membuka semua isi dashboard kalian, termasuk menghapus data. Penerima tamu cukup bisa check-in tamu."],
  ["kode", "Kode staff terdiri dari delapan huruf dan angka. Kode ini hanya untuk check-in, dan hanya untuk undangan kalian."],
  ["minta", "Kode staff dibuat oleh WO di NikahKit, bukan dari dashboard kalian. Jadi minta WO membuatkan satu kode untuk tiap penerima tamu, misalnya Dewi."],
  ["sekali", "Kodenya hanya tampil sekali saat dibuat, jadi minta WO langsung mengirimkannya ke Dewi."],
  ["terima", "Dewi menerima pesan WhatsApp berisi tautan halaman check-in dan kode staffnya."],
  ["hp", "Di hari pernikahan, Dewi membuka pesan itu di HP, lalu mengetuk tautannya."],
  ["ketik", "Di kolom PIN atau kode staff, Dewi mengetik kodenya. Huruf kecil atau spasi tidak masalah. Lalu ketuk Masuk."],
  ["harih", "Dewi langsung masuk ke Hari-H. Hanya menu ini yang terbuka, jadi data tamu kalian tetap aman."],
  ["scan", "Dari sini Dewi memindai QR di undangan tamu, dan tamu langsung tercatat hadir."],
  ["cara", "Cara memindainya ada di video Check-in tamu di hari-H."],
  ["cabut", "Setelah acara selesai, minta WO mencabut kodenya. Begitu dicabut, kode itu langsung tidak berlaku."],
  ["hilang", "Kode hilang sebelum acara? Minta WO mencabutnya, lalu membuat kode baru."],
  ["tutup", "Selesai. Sekarang penerima tamu bisa mencatat tamu tanpa pernah memegang PIN kalian."],
].map(([id, text]) => ({ id, text }));
