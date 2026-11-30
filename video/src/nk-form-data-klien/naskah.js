// Naskah narasi "NikahKit: Bagikan form data klien", gaya kreator-minta-kursi: bahasa awam, berurutan, dengan alasan tiap
// langkah. Dicocokkan dengan jualan/form-data-klien.mdx, adegan jualan-link-form dan jualan-form-klien
// (panduan/anim/scenes/07-jualan.mjs), nikahkit/src/ui/orders.jsx, dan form server/pages/order.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-form-data-klien`.
export const NASKAH = [
  ["buka", "Halo, member NikahKit. Di video ini kamu membagikan form data klien, tempat klien menulis sendiri data pernikahannya."],
  ["kenapa", "Dengan form ini, kamu tidak perlu menyalin nama, tanggal, dan alamat acara satu per satu dari chat."],
  ["dua", "Klien bisa membuka form lewat Landing page-mu, atau lewat link form yang kamu kirim langsung."],
  ["link", "Untuk klien yang tidak lewat Landing page, kirim link form-nya. Begini caranya."],
  ["panel", "Buka editor halaman mana saja di Scalev, lalu klik tab NikahKit."],
  ["ikon", "Di kepala panel ada ikon kotak masuk. Klik ikon itu, dan layar Pesanan masuk terbuka."],
  ["kotak", "Klik Link form klien. Alamat link form-mu tampil, berisi kode akunmu sendiri."],
  ["salin", "Klik Salin link form, sampai muncul tulisan Tersalin."],
  ["kirim", "Tempel link itu di chat WhatsApp klien, lalu kirim."],
  ["aman", "Siapa pun yang punya link ini bisa mengirim data ke Pesanan masuk-mu, jadi bagikan hanya ke klien."],
  ["klien", "Sekarang dari sisi klien. Klien membuka link-nya, dan form tampil langkah demi langkah."],
  ["pesanan", "Langkah pertama, Pesanan. Klien mencentang fitur yang dipesan, misalnya QR check-in tamu, lalu menulis desain pilihannya."],
  ["wajib", "Di langkah Pemesan, kolom bertanda bintang wajib diisi. Kalau Nama kosong, muncul pesan Nama wajib diisi."],
  ["isi", "Klien mengisi nama dan nomor WhatsApp, lalu lanjut ke data mempelai, acara, foto, dan rekening."],
  ["simpan", "Isian yang belum terkirim tersimpan di HP klien, jadi klien boleh berhenti dan melanjutkan nanti."],
  ["akhir", "Di langkah terakhir, Catatan, klien menekan kirim data."],
  ["terkirim", "Muncul Data terkirim. Di saat yang sama, pesanan baru berlabel Baru masuk ke Pesanan masuk-mu."],
  ["lanjut", "Cara mengisi undangan dari pesanan itu ada di video berikutnya."],
  ["tutup", "Selesai. Link form sudah terkirim, dan data klien masuk dengan sendirinya."],
].map(([id, text]) => ({ id, text }));
