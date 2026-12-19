// Naskah narasi "NikahKit: Serahkan undangan ke pengantin", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan
// dengan adegan pasangan-kelola-pin, pasangan-salin-pesan (panduan/anim/scenes/06-pasangan.mjs) dan jualan-checklist
// (07-jualan.mjs), pasangan/serahkan-ke-klien.mdx, jualan/checklist-serah.mdx, dan jendela PIN (nikahkit/ext/pin.js). Satu
// baris = satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-serahkan-ke-pasangan`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu menyerahkan undangan ke pengantin, supaya mereka bisa mengelolanya sendiri."],
  ["tiga", "Pengantin butuh tiga hal: tautan undangan, tautan Dashboard untuk mengelola tamu, dan PIN. Ketiganya dikirim dalam satu pesan WhatsApp."],
  ["cek", "Sebelum mengirim, cek dulu daftar ini."],
  ["isi", "Isi undangan sudah benar, semua foto contoh sudah diganti, dan musik sudah diatur."],
  ["terbit", "Halaman sudah disimpan dan diterbitkan, lalu dicoba sebagai tamu di komputer dan di HP."],
  ["pin", "Dashboard pasangan sudah terpasang dan PIN sudah dibuat. Undangan khusus dan kode staff dicek bila dipakai."],
  ["editor", "Semua beres? Buka undangan klien di editor, misalnya Undangan Rani dan Dimas, lalu klik Bagikan di lajur kiri NikahKit."],
  ["kelola", "Di bawah bagian Untuk pengantin ada PIN dashboard. Klik Kelola PIN dashboard, dan jendela NikahKit terbuka."],
  ["aktif", "PIN-nya sudah dibuat sebelumnya, jadi tertulis PIN aktif. Klik Lihat PIN. Angkanya tetap sama."],
  ["belum", "Masih tertulis Undangan ini belum punya PIN? Klik Buat PIN dulu."],
  ["wa", "Klik ikon WhatsApp hijau di samping PIN. WhatsApp terbuka dengan pesan yang sudah terisi."],
  ["pesan", "Pesannya menyapa pengantin dengan nama panggilannya, lalu berisi tautan undangan, tautan Kelola undangan, PIN, video panduan, dan ajakan revisi."],
  ["kirim", "Pilih chat pengantin, lalu kirim."],
  ["masuk", "Di HP, pengantin membuka tautan kedua, mengetik PIN, lalu menekan Masuk. Beranda Dashboard langsung terbuka."],
  ["ajari", "Dari sini pengantin mengirim undangan ke tiap tamu di tab Kirim, melihat konfirmasi hadir di tab Tamu, dan membaca ucapan di tab Ucapan."],
  ["rahasia", "Ingat, PIN membuka semua data tamu. Kirim hanya ke pengantin, jangan ke grup."],
  ["hasil", "Undangan sudah diserahkan, dan pengantin bisa mengelolanya sendiri."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
