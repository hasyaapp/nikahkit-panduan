// Naskah narasi "Kreator Nikahin: Minta kursi", revisi founder 30 Nov: bahasa awam, berurutan, dengan alasan tiap langkah
// (draf disetujui lewat wawancara); kalimat antre, wa, dan undangan diganti 16 Des (keputusan founder "1A": undangan dari papan,
// pesan WhatsApp ke tim Nikahin). Dicocokkan dengan papan Kursi Kreator (server/pages/src/kreator-nikahin) dan panduan
// gabung/kreator-nikahin.mdx. Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-minta-kursi`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu belajar memakai kursi Kreator: cara memintanya, apa yang dikerjakan selama memegang kursi, dan kapan melepasnya."],
  ["apa", "Kursi Kreator adalah tempat kerja bersama di bisnis Nikahin di Scalev. Selama memegang kursi, kamu bisa membuat undangan tanpa punya bisnis Scalev sendiri."],
  ["terbatas", "Jumlah kursinya terbatas, hanya empat, jadi dipakai bergantian."],
  ["papan", "Pertama, buka nikahin.id/kreator-nikahin di Google Chrome, di laptop atau komputer."],
  ["minta", "Di kotak Kursimu, klik Minta kursi dengan Google."],
  ["akun", "Pilih akun Google yang emailnya didaftarkan tim Nikahin."],
  ["antre", "Kamu langsung masuk antrean. Nomor antreanmu tertulis di kotak Kursimu. Kalau keempat kursi sedang dipakai, kotak menulis Menunggu kursi kosong."],
  ["wa", "Lalu klik Kabari tim Nikahin di WhatsApp. WhatsApp terbuka dengan pesan berisi nama, email, dan nomor antreanmu. Tinggal kirim."],
  ["undangan", "Begitu ada kursi kosong, tim Nikahin mengundangmu. Papan menulis Undangan terkirim, dan email undangan dari Scalev masuk ke Gmail-mu."],
  ["sisa", "Perhatikan sisa waktunya. Kalau ada yang antre, undangan yang tidak diterima dalam lima menit pindah ke orang berikutnya."],
  ["gmail", "Jadi segera klik Buka Gmail. Buka email dari Scalev, lalu klik Terima Undangan."],
  ["scalev", "Scalev terbuka. Masuk dengan akun Google yang sama, klik kotak bisnis di kiri atas, pilih Nikahin, lalu klik Bergabung ke Bisnis."],
  ["milikmu", "Kembali ke papan. Sekarang kotak Kursimu menulis Kursi milikmu. Artinya kursi ini sedang kamu pakai."],
  ["landing", "Klik Buka Landing Pages untuk mulai membuat undangan di Scalev. Caranya ada di video Buat halaman."],
  ["lainnya", "Di bawahnya ada Kelola undangan untuk melihat undangan yang sudah kamu buat, dan Pasang NikahKit kalau ekstensinya belum terpasang."],
  ["diam", "Selama mengerjakan undangan, biarkan NikahKit terbuka. Kalau ada yang antre dan kursimu diam tiga puluh menit, kursinya pindah ke orang berikutnya."],
  ["kapan", "Kapan melepas kursi? Setelah semua pekerjaanmu selesai: undangan sudah dibuat, disimpan, diterbitkan, dan linknya dikirim ke klien."],
  ["keluar", "Baru setelah itu, klik Keluar dari bisnis, lalu klik Oke di kotak konfirmasi."],
  ["aman", "Tenang, undangan yang sudah kamu buat tetap tayang dan tetap bisa dikelola. Hanya kursinya yang diberikan ke Kreator berikutnya."],
  ["lagi", "Papan menulis Belum memegang kursi. Ada pesanan baru? Klik Minta kursi lagi dan ulangi dari awal."],
  ["tutup", "Selesai. Sekarang kamu tahu cara minta kursi, memakainya, dan melepasnya setelah pekerjaan beres."],
].map(([id, text]) => ({ id, text }));
