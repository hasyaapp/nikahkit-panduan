// Naskah narasi "NikahKit: Pasang Landing page jualan", gaya kreator-minta-kursi: bahasa awam, berurutan, dengan alasan tiap
// langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan jualan/landing-page.mdx, adegan jualan-pasang-landing*,
// jualan-landing-page (panduan/anim/scenes/07-jualan.mjs), nikahkit/src/marketing.js dan ui/panels-style.jsx.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-landing-page`.
export const NASKAH = [
  ["buka", "Halo, member NikahKit. Di video ini kamu memasang Landing page, yaitu halaman jualan undangan atas nama bisnismu sendiri."],
  ["apa", "Di Landing page, calon klien melihat desain undangan, paket dan harga darimu, lalu mengisi form pesanan."],
  ["masuk", "Data yang diisi klien langsung masuk ke Pesanan masuk di NikahKit, jadi kamu tidak perlu mengetik ulang."],
  ["siapkan", "Sebelum mulai, siapkan dua hal."],
  ["profil", "Pertama, Profil merek yang lengkap: nama bisnis, nomor WhatsApp, dan minimal satu paket."],
  ["halaman", "Kedua, satu halaman HTML baru yang masih kosong di Scalev, khusus untuk Landing page, misalnya Landing Rina WO."],
  ["bukan", "Jangan pakai halaman undangan klien, karena Landing page mengganti seluruh isi halaman."],
  ["template", "Buka editor halaman itu, klik tab NikahKit, lalu Template."],
  ["marketing", "Di Kategori, klik Marketing, dan pastikan kotak Profil merek berlabel Terisi."],
  ["kartu", "Ada tiga template: Landing Klasik, Landing Etalase, dan Landing Langit. Isinya sama, hanya tampilannya yang berbeda."],
  ["klik", "Klik kartu Landing Klasik. Muncul pertanyaan: Pasang Landing Klasik di halaman ini?"],
  ["pasang", "Seluruh isi halaman akan diganti, tapi masih bisa diurungkan. Klik Pasang."],
  ["hasil", "Pratinjau berubah menjadi Landing page dengan nama bisnismu, dan kartunya berlabel Dipakai."],
  ["pesan", "Muncul pesan: Landing Klasik dipasang. Tekan Simpan di Scalev."],
  ["terbit", "Sampai di sini, calon klien belum bisa melihatnya. Klik Simpan dan Terbitkan di kanan atas editor Scalev."],
  ["coba", "Lalu buka alamat halamannya dari HP, untuk melihat apa yang dilihat klien."],
  ["atas", "Di bagian atas ada nama bisnismu, tombol Pesan undangan, dan Lihat desain."],
  ["katalog", "Di Pilih desain undangan, klien membuka Lihat demo, lalu menekan Pilih pada desain yang disukai."],
  ["paket", "Di Paket dan harga tampil paket dari Profil merekmu, masing-masing dengan tombol Pilih paket ini."],
  ["form", "Pilihan klien tercatat di form Isi data pesanan. Klien mengisi datanya langkah demi langkah, lalu menekan kirim data."],
  ["kiriman", "Kiriman itu masuk ke Pesanan masuk di NikahKit."],
  ["tutup", "Landing page-mu sudah terbit dan siap menerima pesanan."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
