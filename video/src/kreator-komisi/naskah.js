// Naskah narasi "Kreator Nikahin: Penjualan dan komisi", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan gabung-kreator-komisi (panduan/anim/scenes/07-jualan.mjs), Penjualan katalog (nikahkit/src/ui/orders.jsx)
// dan gabung/kreator-nikahin.mdx (Bagian 10). Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-komisi`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu melihat penjualan dan komisimu dari Landing."],
  ["dasar", "Setiap klien yang membayar di Landing-mu memberimu komisi enam puluh persen dari harga paket setelah diskon."],
  ["hitung", "Biaya layanan yang dibayar klien dan potongan Scalev tidak ikut dihitung. Pesanan yang belum dibayar juga tidak."],
  ["tempat", "Semuanya tercatat di kotak Penjualan katalog, di dalam Pesanan masuk."],
  ["syarat", "Kotak ini tampil setelah halaman Landing-mu tercatat atas namamu, yaitu setelah Landing dipasang dan disimpan."],
  ["editor", "Buka editor halaman mana pun milikmu di bisnis Nikahin, lalu klik tab NikahKit."],
  ["ikon", "Klik ikon kotak masuk di atas panel. Layar Pesanan masuk terbuka."],
  ["kotak", "Di bawah daftar pesanan ada kotak Penjualan katalog."],
  ["total", "Total komisimu tertulis di judul kotak, misalnya empat ratus empat puluh dua ribu dua ratus rupiah."],
  ["lunas", "Di bawahnya tertulis jumlah pesanan yang sudah lunas."],
  ["baris", "Tiap baris berisi nama klien yang membayar, paketnya, tanggal, status data, dan komisi pesanan itu."],
  ["masuk", "Label hijau Data masuk artinya klien sudah mengisi form, dan datanya ada di daftar Pesanan masuk."],
  ["belum", "Label Belum isi data artinya NikahKit belum menemukan kiriman form dari klien itu."],
  ["kontak", "Jangan buru-buru menagih. Label ini dicocokkan dari nomor WhatsApp atau email, jadi kalau klien mengetik kontak lain, datanya bisa sudah masuk."],
  ["cek", "Cek dulu daftar pesanan di atas kotak ini. Daftar itu memakai nama pasangan, misalnya Rani dan Dimas, bukan nama pembayar."],
  ["salin", "Datanya memang belum ada? Klik ikon Salin link form di ujung baris klien itu."],
  ["tempel", "Muncul pesan bahwa link form tersalin. Tempel di chat WhatsApp klien, dan paket yang sudah dibayar langsung terpilih di form."],
  ["landing", "Di bagian bawah ada tombol Buka dengan slug Landing-mu. Klik untuk membuka halaman Landing itu."],
  ["transfer", "Komisi ditransfer per pesanan, dua hari kerja setelah klien membayar, ke rekening komisi yang kamu daftarkan."],
  ["hasil", "Sekarang kamu bisa memantau penjualan, komisi, dan data klien dari satu tempat."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
