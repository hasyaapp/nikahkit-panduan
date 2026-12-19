// Naskah narasi "NikahKit: Pasang musik dari YouTube", gaya awam dan berurutan seperti kreator-minta-kursi (member, bisnis
// Scalev sendiri). Dicocokkan dengan adegan editor-musik-youtube (panduan/anim/scenes/04-editor-gaya.mjs) dan
// editor/musik.mdx; label dari nikahkit/src/ui/panels-structure.jsx (AudioPanel). Satu baris = satu kalimat; id dipakai
// Video.jsx dan waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu
// `node alat/waktu.mjs nk-musik`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu memasang lagu latar undangan dari YouTube, supaya tamu mendengar musik saat membuka undangan."],
  ["kenapa", "Kenapa dari YouTube? Media Scalev tidak menerima file lagu, jadi lagu cukup diambil dari tautan YouTube."],
  ["syarat", "Sebelum mulai, pastikan editor NikahKit sudah terbuka dan template undangan sudah dipilih."],
  ["cari", "Pertama, buka lagu pilihanmu di YouTube, misalnya lagu pengiring untuk Rani dan Dimas."],
  ["bagikan", "Klik Bagikan di bawah video. Jendela bagikan terbuka, berisi tautan lagu itu."],
  ["salin", "Klik Salin. Tautannya tersimpan, siap ditempel di NikahKit."],
  ["audio", "Kembali ke tab editor Scalev. Di lajur kiri NikahKit, klik Audio. Panel Musik terbuka."],
  ["contoh", "Undangan baru sudah berisi lagu contoh, jadi kolom Tautan lagu sudah terisi. Lagu contoh ini yang kamu ganti."],
  ["tempel", "Klik kolom Tautan lagu, hapus isinya dengan Control A lalu Delete, lalu tempel tautan barumu dengan Control V."],
  ["gambar", "Gambar video lagu barumu langsung muncul di bawah kolom. Artinya tautannya benar."],
  ["mulai", "Ingin lagu langsung mulai dari bagian tertentu? Isi kolom Mulai dari, misalnya satu menit lima detik."],
  ["tulis", "Ketik angka satu, titik dua, lalu nol lima. Bisa juga ditulis enam puluh lima, dalam hitungan detik."],
  ["coba", "Untuk mendengarkan, klik tombol Coba putar. Lagu diputar di pemutar uji, mulai dari detik pilihanmu."],
  ["hentikan", "Sudah pas? Klik Hentikan untuk berhenti."],
  ["sakelar", "Di bawahnya ada dua sakelar yang sudah menyala sejak awal: Putar saat undangan dibuka, dan Ulang terus."],
  ["putar", "Putar saat undangan dibuka berarti lagu mulai begitu tamu menekan tombol buka undangan di sampul."],
  ["ulang", "Ulang terus berarti setelah selesai, lagu diulang lagi dari detik pilihanmu. Biarkan keduanya menyala."],
  ["pratinjau", "Di pratinjau editor, lagu YouTube memang belum berbunyi. Itu normal, karena pratinjau Scalev memblokir pemutar YouTube."],
  ["simpan", "Terakhir, klik Simpan di kanan atas editor Scalev, supaya lagunya ikut tersimpan."],
  ["cek", "Setelah undangan diterbitkan, buka di HP seperti tamu untuk mendengar lagunya. Caranya ada di video Simpan & Terbitkan, lalu cek di HP."],
  ["hasil", "Undanganmu sekarang punya lagu latar dari YouTube."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
