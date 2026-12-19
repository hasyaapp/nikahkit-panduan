// Naskah narasi "NikahKit: Buat PIN dashboard", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan
// adegan tamu-pin dan tamu-pin-salin (panduan/anim/scenes/05-tamu.mjs), tamu/pin-dashboard.mdx, dan jendela PIN
// (nikahkit/ext/pin.html, pin.js). Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-pin-dashboard`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu membuat PIN dashboard, lalu mengirimkannya ke pengantin lewat WhatsApp."],
  ["apa", "PIN dashboard adalah enam angka untuk masuk ke Dashboard pasangan. Setiap undangan punya PIN sendiri."],
  ["kenapa", "Tanpa PIN, pengantin tidak bisa masuk untuk mengirim undangan, melihat konfirmasi hadir, atau membaca ucapan."],
  ["syarat", "Sebelum mulai, pastikan undangan sudah disimpan di Scalev, dan Dashboard pasangan sudah kamu pasang."],
  ["editor", "Buka undangan klien di editor, misalnya Undangan Rani dan Dimas. Di tab NikahKit, klik Bagikan di lajur kiri."],
  ["gulir", "Gulir ke bawah sampai bagian PIN dashboard."],
  ["kelola", "Klik Kelola PIN dashboard. Jendela NikahKit terbuka di atas editor."],
  ["isi", "Di atasnya ada ID undangan, lalu Paket, PIN dashboard, dan Bisnis yang dihubungkan."],
  ["status", "Lihat bagian PIN dashboard. Tulisannya, Undangan ini belum punya PIN."],
  ["buat", "Klik Buat PIN. PIN enam angka langsung tampil, dengan pesan PIN dibuat."],
  ["wa", "Sekarang kirim ke pengantin. Klik ikon WhatsApp hijau di samping PIN."],
  ["dibuka", "WhatsApp terbuka dengan pesan yang sudah terisi. Pesan yang sama juga tersalin, jadi bisa ditempel di aplikasi lain."],
  ["chat", "Pilih chat pengantin. Pesannya berisi sapaan, tautan undangan, tautan Kelola undangan, PIN, video panduan, dan penutup."],
  ["kirim", "Periksa sebentar, lalu klik kirim."],
  ["salin", "Hanya perlu PIN-nya saja? Kembali ke jendela NikahKit, lalu klik ikon Salin PIN. Muncul PIN tersalin."],
  ["lupa", "Pengantin lupa PIN? Buka jendela ini lagi dan klik Lihat PIN. Angkanya tetap sama."],
  ["bocor", "PIN bocor ke orang lain? Klik Buat PIN baru. PIN lama langsung tidak berlaku, jadi kirim PIN yang baru ke pengantin."],
  ["rahasia", "Ingat, PIN membuka semua data tamu. Kirim hanya ke pengantin. Untuk penerima tamu, pakai kode staff."],
  ["hasil", "Pengantin sekarang punya PIN untuk masuk ke Dashboard-nya."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
