// Naskah narasi "NikahKit: Dashboard pasangan untuk pengantin", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan pasangan-masuk, pasangan-beranda, pasangan-kirim, pasangan-tamu, pasangan-ucapan
// (panduan/anim/scenes/06-pasangan.mjs), pasangan/{masuk-dashboard,beranda,kirim-undangan,tamu-dan-ucapan}.mdx, halaman
// server/pages/src/{panel,dashboard,share} dan pesan serah terima (nikahkit/ext/pin.js). Satu baris = satu kalimat; id
// dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-dashboard-pengantin`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu mengenal Dashboard pasangan, tempat pengantin mengurus undangannya sendiri dari HP."],
  ["guna", "Di sini pengantin mengirim undangan ke tiap tamu, melihat siapa yang datang, membaca ucapan, dan mencatat tamu di hari acara."],
  ["wo", "Kamu WO-nya? Begini yang dilihat pengantinmu."],
  ["pesan", "Semuanya dimulai dari pesan WhatsApp WO, berisi link Kelola undangan dan PIN enam angka."],
  ["link", "Ketuk link Kelola undangan. Halamannya terbuka di browser HP."],
  ["pin", "Ketuk kolom PIN atau kode staff, lalu ketik PIN tadi."],
  ["masuk", "Ketuk Masuk. PIN ini kunci semua data tamu, jadi simpan untuk berdua saja."],
  ["ingat", "PIN hanya diingat selama tab ini terbuka."],
  ["beranda", "Beranda terbuka, berisi ringkasan undanganmu."],
  ["mundur", "Paling atas, hitung mundur menuju acara."],
  ["estimasi", "Estimasi tamu hadir menjumlahkan semua orang yang konfirmasi hadir, termasuk pendampingnya."],
  ["angka", "Di bawahnya: jumlah konfirmasi, tamu yang sudah datang, ucapan, dan tamu yang membuka undangan."],
  ["tab", "Di bawah layar ada tab Beranda, Kirim, Tamu, Ucapan, dan Hari-H."],
  ["kirim", "Untuk mengirim undangan, buka tab Kirim, lalu ketuk tombol tambah hijau."],
  ["tempel", "Tempel daftar tamu, satu per baris. Nomor WhatsApp boleh ditulis setelah nama, dipisah tanda strip."],
  ["simpan", "Ketuk Simpan daftar. Tiap tamu langsung mendapat link pribadi."],
  ["kenapa", "Dengan link pribadi, nama tamu tampil di sampul undangan, dan kamu tahu siapa yang sudah membuka."],
  ["chat", "Ketuk nama tamu, misalnya Dewi Lestari. Pesannya sudah siap, lengkap dengan link pribadinya."],
  ["tombol", "Ketuk tombol kirim hijau. WhatsApp terbuka di chat Dewi dengan pesan terisi."],
  ["wa", "Tinggal tekan kirim."],
  ["terkirim", "Kembali ke dashboard, Dewi tercatat Terkirim. Ulangi untuk tamu berikutnya."],
  ["tamu", "Saat tamu mulai konfirmasi, buka tab Tamu."],
  ["saring", "Ketuk Hadir untuk melihat tamu yang akan datang. Angka di tombol adalah jumlahnya."],
  ["cari", "Cari satu orang lewat kolom cari."],
  ["detail", "Ketuk namanya: terlihat kehadiran, jumlah orang, dan ucapannya."],
  ["ucapan", "Tab Ucapan berisi doa dari tamu. Yang belum dijawab bertanda Belum dibalas."],
  ["balas", "Ketuk satu ucapan, lalu Tulis balasan."],
  ["ketik", "Ketik balasan, lalu ketuk kirim. Muncul Balasan berhasil disimpan."],
  ["tampil", "Balasan itu tampil di undangan, di bawah ucapannya."],
  ["hari", "Tab Hari-H untuk mencatat tamu yang datang di hari acara."],
  ["hasil", "Semua urusan tamu kini ada di satu tempat."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
