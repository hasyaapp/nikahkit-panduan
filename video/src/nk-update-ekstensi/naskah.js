// Naskah narasi "NikahKit: Update ekstensi ke versi baru" (member yang memasang lewat Load unpacked). Gaya awam dan
// berurutan seperti seri member 30 Nov, tanpa merujuk ke halaman panduan. Dicocokkan dengan gabung/update-ekstensi.mdx dan
// nikahkit/src/ui/help.jsx (banner "NikahKit … tersedia. Anda memakai …", Update, Cara update, petunjuk "Ekstrak ZIP, timpa
// isi folder NikahKit, lalu klik ↻ di chrome://extensions.", Cek update, "Sudah versi terbaru.", "Khusus member aktif.").
// Nomor versi tidak diucapkan. Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-update-ekstensi`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu memperbarui NikahKit ke versi baru, tanpa kehilangan login dan undangan."],
  ["kapan", "NikahKit sering mendapat perbaikan dan fitur baru. Saat versi baru tersedia, panel NikahKit di editor Scalev memberi tahu kamu."],
  ["banner", "Buka editor halaman di Scalev, lalu klik tab NikahKit. Kalau ada versi baru, muncul banner kuning bertuliskan NikahKit versi baru tersedia, beserta versi yang kamu pakai sekarang."],
  ["cek", "Tidak ada banner? Kamu bisa mengecek sendiri. Klik Bantuan di bawah menu kiri, lalu klik Cek update."],
  ["update", "Klik Update. Chrome mengunduh file ZIP NikahKit ke folder Unduhan."],
  ["petunjuk", "Banner menampilkan petunjuk singkat: ekstrak ZIP, timpa isi folder NikahKit, lalu klik tombol muat ulang di chrome://extensions. Kita kerjakan satu per satu."],
  ["ekstrak", "Buka folder Unduhan. Di Windows, klik kanan file ZIP, pilih Extract All, lalu Extract. Di Mac, cukup klik dua kali file ZIP-nya."],
  ["salin", "Buka folder NikahKit yang baru. Pilih semua isinya dengan Ctrl A, atau Command A di Mac, lalu salin."],
  ["tempel", "Buka folder NikahKit lama, tempat kamu memasangnya dulu, misalnya di Dokumen. Tempel di sana, lalu pilih ganti semua file."],
  ["jangan", "Jangan hapus ekstensinya lalu memasang di folder lain. Cukup timpa isi folder lama, supaya login dan undangan tetap aman."],
  ["ext", "Sekarang ketik chrome://extensions di kolom alamat Chrome, lalu tekan Enter."],
  ["muat", "Di kartu NikahKit, klik ikon panah melingkar di samping sakelar. Nomor versi di kartu berubah ke versi baru."],
  ["reload", "Kembali ke tab editor Scalev, muat ulang halamannya, lalu klik tab NikahKit. Banner versi baru sudah hilang."],
  ["pastikan", "Mau memastikan? Buka Bantuan dan klik Cek update. Tertulis Sudah versi terbaru."],
  ["habis", "Kalau saat klik Update muncul Khusus member aktif, langgananmu sudah habis. Perpanjang paket dulu, lalu klik Update lagi."],
  ["tutup", "Selesai. NikahKit-mu sudah versi terbaru."],
].map(([id, text]) => ({ id, text }));
