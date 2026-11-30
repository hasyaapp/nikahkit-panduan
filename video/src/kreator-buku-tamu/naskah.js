// Naskah narasi "Kreator Nikahin: Cek Buku Tamu", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan gabung-kreator-buku-tamu (panduan/anim/scenes/01-gabung.mjs), nikahkit/ext/buku-tamu.js dan
// gabung/kreator-nikahin.mdx (Bagian 9, Cek di Buku Tamu). Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-buku-tamu`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu memeriksa undanganmu di Buku Tamu, salah satu menu Scalev di bisnis Nikahin."],
  ["guna", "Buku Tamu adalah tempat melihat semua undangan buatanmu, beserta ucapan dan konfirmasi hadir dari para tamu."],
  ["kapan", "Buka setelah halaman undangan klien disimpan, untuk memastikan undangannya sudah tercatat atas namamu."],
  ["bisnis", "Di Scalev, pastikan kotak bisnis di kiri atas menulis Nikahin."],
  ["menu", "Lalu di menu kiri, tepat di bawah Landing Pages, klik Buku Tamu."],
  ["atas", "Di bagian atas tertulis email NikahKit-mu dan tautan Keluar. Sebentar tertulis Memuat undangan, lalu daftarnya tampil."],
  ["kartu", "Cari kartu undanganmu, misalnya Undangan Rani dan Dimas."],
  ["id", "Di sebelah namanya ada angka ID undangan, lalu statusnya."],
  ["status", "Belum terbit artinya halaman sudah tersimpan, tapi belum diterbitkan, jadi tamu belum bisa membukanya."],
  ["ringkas", "Di bawahnya ada ringkasan: jumlah ucapan, tamu yang hadir, yang tidak hadir, dan yang masih ragu."],
  ["nol", "Untuk undangan yang baru dibuat, semua angkanya masih nol. Itu normal."],
  ["cari", "Undanganmu sudah banyak? Ketik nama atau ID undangan di kotak Cari."],
  ["detail", "Klik kartunya untuk melihat ucapan dan daftar konfirmasi hadir dari tamu."],
  ["pantau", "Setelah undangan disebar, kembali ke sini untuk memantau ucapan dan jumlah tamu menjelang hari acara."],
  ["privasi", "Buku Tamu-mu hanya berisi undangan buatanmu. Kreator lain tidak bisa melihatnya."],
  ["hp", "Sedang tidak di depan laptop? Undanganmu juga bisa dicek dari HP. Caranya ada di video Kelola undangan dari HP."],
  ["lanjut", "Undangannya sudah tercatat? Langkah berikutnya adalah Simpan dan Terbitkan, supaya tamu bisa membukanya."],
  ["tutup", "Selesai. Sekarang kamu tahu cara mengecek undanganmu dan tanggapan tamunya di Buku Tamu."],
].map(([id, text]) => ({ id, text }));
