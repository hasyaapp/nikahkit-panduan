// Naskah narasi "Kreator Nikahin: Pilih template dan unggah foto", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan gabung-kreator-template (panduan/anim/scenes/01-gabung.mjs) dan gabung/kreator-nikahin.mdx
// (Bagian 9, Buat halaman undangan klien dan pasang template). Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-template`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu menyiapkan halaman undangan untuk klien baru: memasang template, mengunggah foto, lalu menyimpan."],
  ["kapan", "Langkah ini dikerjakan setiap kali ada klien yang sudah membayar di Landing-mu."],
  ["syarat", "Sebelum mulai, pastikan kamu sedang memegang kursi, dan halaman undangan klien sudah dibuat di Landing Pages, misalnya Undangan Rani dan Dimas."],
  ["halaman", "Caranya ada di video Buat halaman. Ingat, satu klien, satu halaman."],
  ["tab", "Buka editor halaman itu, lalu klik tab NikahKit."],
  ["panel", "Panel Template langsung terbuka. Halamannya masih kosong, jadi daftar template tampil tanpa catatan apa pun."],
  ["kenapa", "Kenapa template dulu? Data pesanan klien hanya bisa diisikan ke halaman yang sudah berisi template."],
  ["pilih", "Klik salah satu kartu, misalnya Kenang Krisan. Template langsung terpasang, dan pratinjau di kanan menampilkannya."],
  ["bebas", "Belum tahu desain pilihan klien? Tidak apa-apa. Pakai template apa saja dulu, desainnya bisa diganti nanti tanpa menghapus isinya."],
  ["menu", "Sekarang menu Gaya, Audio, Lapisan, dan Konten di lajur kiri juga bisa diklik."],
  ["media", "Berikutnya foto. Klik Media di lajur kiri."],
  ["kosong", "Media hanya berisi foto yang kamu unggah sendiri. Foto Kreator lain di bisnis Nikahin tidak ikut tampil, jadi di awal masih kosong."],
  ["unggah", "Klik Unggah foto. Jendela pilih file terbuka."],
  ["file", "Pilih foto pengantin dari komputermu, misalnya foto Rani dan Dimas kiriman klien, lalu klik Buka."],
  ["tampil", "Foto diunggah dan tampil paling depan di Media. Nanti foto ini dipasang ke sampul, mempelai, atau galeri."],
  ["simpan", "Terakhir, klik Simpan di kanan atas editor Scalev."],
  ["penting", "Ini penting. NikahKit menulis ke editor, tapi isinya baru tersimpan di Scalev setelah kamu menekan Simpan."],
  ["belum", "Undangan ini belum bisa dilihat tamu. Menerbitkannya nanti saja, setelah isinya lengkap."],
  ["lanjut", "Langkah berikutnya: isi undangan dari Pesanan masuk. Caranya ada di video Isi undangan dari Pesanan masuk."],
  ["tutup", "Selesai. Halaman klienmu sudah berisi template dan foto, dan siap diisi."],
].map(([id, text]) => ({ id, text }));
