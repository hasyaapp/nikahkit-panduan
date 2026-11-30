// Naskah narasi "Kreator Nikahin: Buat halaman undangan", gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan, dengan
// alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan gabung/kreator-nikahin.mdx Bagian 5 dan adegan gabung-kreator-buat-halaman.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-buat-halaman`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu membuat halaman baru di bisnis Nikahin. Halaman inilah yang nanti diisi dengan NikahKit."],
  ["sebelum", "Pastikan kamu sudah memegang kursi, sudah bergabung ke bisnis Nikahin, dan NikahKit sudah terpasang di Chrome."],
  ["landing", "Halaman pertamamu dipakai untuk Landing, tempat klien memesan, misalnya bernama Landing Rina WO."],
  ["klien", "Lalu setiap ada klien, kamu membuat satu halaman lagi untuk undangannya, misalnya Undangan Rani & Dimas."],
  ["sama", "Caranya sama persis. Di video ini kita buat halaman undangan Rani & Dimas."],
  ["menu", "Di bisnis Nikahin, klik Landing Pages di menu kiri."],
  ["daftar", "Daftarnya hanya berisi halaman buatanmu sendiri. Kalau belum ada, tertulis No Landing Pages Yet."],
  ["create", "Klik tombol Create Landing Page. Muncul empat pilihan."],
  ["html", "Pilih HTML Sales Page. Ini penting, karena NikahKit hanya bekerja di halaman HTML."],
  ["nama", "Ikuti layar Scalev sampai editor halaman terbuka, dan beri nama halaman, misalnya Undangan Rani & Dimas."],
  ["settings", "Lalu atur alamatnya. Klik tab Settings, dan cari bagian Domain URL."],
  ["slug", "Di kolom Slug URL, isi slug, misalnya rani-dimas."],
  ["alamat", "Slug adalah ujung alamat undangan, jadi tamu nanti membukanya di nikahin.id/rani-dimas."],
  ["pilih", "Pilih yang singkat dan mudah diketik, misalnya nama kedua mempelai."],
  ["simpan", "Terakhir, klik Simpan di kanan atas."],
  ["id", "Setelah tersimpan, alamat di bilah browser berakhir dengan sebuah angka. Angka itu ID undanganmu."],
  ["draft", "Halaman ini belum terbit, jadi belum bisa dibuka tamu. Itu wajar, karena isinya baru dibuat di langkah berikutnya."],
  ["lanjut", "Berikutnya, buka tab NikahKit di editor ini dan masuk dengan Google, seperti di video Masuk ke NikahKit."],
  ["tutup", "Selesai. Halaman HTML-mu sudah tersimpan di bisnis Nikahin dan siap diisi."],
].map(([id, text]) => ({ id, text }));
