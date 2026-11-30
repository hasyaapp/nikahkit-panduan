// Naskah narasi "NikahKit: Buat halaman undangan di Scalev", gaya awam dan berurutan seperti kreator-minta-kursi (alasan
// tiap langkah, apa yang datang sebelum dan sesudahnya). Dicocokkan dengan adegan scalev-buat-halaman-html, scalev-lp-html,
// scalev-tab-nikahkit, scalev-slug-isi, scalev-slug-simpan, scalev-slug-id (panduan/anim/scenes/02-scalev.mjs) dan
// scalev/buat-halaman-undangan.mdx. Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-buat-halaman`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu membuat halaman undangan baru di Scalev. Setiap undangan adalah satu halaman di Landing Pages bisnismu."],
  ["sebelum", "Sebelum mulai, pastikan bisnis Scalev-mu sudah siap, NikahKit sudah terpasang di Chrome, dan kamu sudah masuk ke NikahKit."],
  ["menu", "Di dasbor Scalev, klik Landing Pages di menu kiri. Daftar halaman bisnismu tampil."],
  ["create", "Klik tombol Create Landing Page. Muncul empat pilihan."],
  ["html", "Pilih HTML Sales Page. Ini penting, karena NikahKit hanya bekerja di halaman HTML."],
  ["editor", "Editor halaman terbuka, dengan tab Code, Media, Security, dan Settings."],
  ["tab", "Karena NikahKit terpasang, di ujung deretan tab itu ada tab NikahKit berlogo biru."],
  ["kunci", "Kalau diklik sekarang, sebagian menunya masih terkunci, dengan keterangan Simpan halaman di Scalev dulu. Itu wajar, karena halaman ini belum pernah disimpan."],
  ["settings", "Jadi atur dulu alamatnya. Klik tab Settings, dan lihat bagian Domain URL."],
  ["nama", "Nama Halaman adalah nama yang kamu lihat di daftar Landing Pages, misalnya Undangan Rani & Dimas."],
  ["slug", "Di kolom Slug URL, isi slug, misalnya nama kedua mempelai yang dipisah tanda minus."],
  ["alamat", "Slug adalah ujung alamat undangan. Tamu nanti membukanya di alamat tokomu, diikuti slug ini. Pilih yang singkat dan mudah diketik."],
  ["simpan", "Terakhir, klik Simpan di kanan atas editor."],
  ["id", "Setelah tersimpan, alamat di bilah browser berakhir dengan sebuah angka. Angka itu ID undanganmu."],
  ["guna", "NikahKit memakai ID ini untuk ucapan, konfirmasi hadir, PIN, dan buku tamu. Karena itu, selalu simpan sekali sebelum mengisi undangan."],
  ["nikahkit", "Sekarang klik tab NikahKit lagi. Menu Template sudah bisa dipakai, dan menu lainnya terbuka setelah template dipilih."],
  ["draft", "Halaman ini belum terbit, jadi tamu belum bisa membukanya. Kamu menerbitkannya nanti, setelah undangan selesai diisi."],
  ["lanjut", "Berikutnya, pilih template untuk undanganmu. Caranya ada di video Pilih template."],
  ["tutup", "Selesai. Halaman undanganmu sudah tersimpan dan siap diisi."],
].map(([id, text]) => ({ id, text }));
