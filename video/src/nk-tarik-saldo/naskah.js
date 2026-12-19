// Naskah narasi "NikahKit: Tarik saldo hasil penjualan di Scalev" (member dengan bisnis Scalev sendiri). Gaya awam dan
// berurutan seperti seri member 30 Nov, tanpa merujuk ke halaman panduan. Sumber: tutorial resmi Scalev A-Z Withdrawal
// (tutorial.scalev.com/a-z-withdrawal-scalev, diperbarui 30 Nov 2026, termasuk tangkapan E-Payment dan video resminya),
// Settlement Time (14 Sep 2026), Verifikasi tanpa NPWP, dan scalev/terima-pembayaran.mdx.
// Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json. Angka ditulis dengan kata supaya dibaca benar.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-tarik-saldo`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu menarik saldo hasil penjualan undangan dari Scalev ke rekening bankmu."],
  ["dari", "Setiap kali klien membayar lewat QRIS, virtual account, atau e-wallet, uangnya masuk ke saldo E-Payment bisnismu, setelah dipotong biaya payment gateway dan Scalev Fee."],
  ["dua", "Saldonya terbagi dua. Pending Balance masih menunggu settlement. Active Balance sudah bisa ditarik."],
  ["settle", "Settlement dihitung dengan hari kerja bank, biasanya satu sampai tiga hari kerja, tergantung payment gateway dan cara bayar klien."],
  ["libur", "Pembayaran hari Sabtu, Minggu, atau tanggal merah baru mulai dihitung di hari kerja berikutnya."],
  ["owner", "Hanya pemilik bisnis yang bisa menarik saldo. Anggota tim tidak bisa."],
  ["menu", "Di dasbor Scalev, klik E-Payment."],
  ["tab", "Di bagian atas ada tab payment gateway, misalnya DurianPay, SingaPay, dan DOKU. Klik tab tempat saldomu berada."],
  ["aktif", "Lihat Active Balance di kanan. Inilah jumlah yang bisa kamu tarik sekarang."],
  ["withdraw", "Klik tab Withdraw."],
  ["rekening", "Cek rekening tujuan. Pastikan ini rekening yang benar."],
  ["nominal", "Isi nominal withdraw. Paling sedikit lima belas ribu rupiah, paling banyak sebesar Active Balance."],
  ["biaya", "Di sebelahnya tampil biaya withdraw dari payment gateway, dan jumlah yang masuk ke rekeningmu. Scalev sendiri tidak memotong biaya withdraw."],
  ["otp", "Masukkan kode OTP. Kodenya dikirim ke email berjudul Permintaan OTP, atau muncul di aplikasi Authenticator kalau kamu sudah memasangnya."],
  ["klik", "Klik Withdraw."],
  ["masuk", "Dana biasanya masuk dalam hitungan detik, paling lama satu kali dua puluh empat jam. Supaya cepat, tarik saldo antara jam tujuh pagi sampai sepuluh malam."],
  ["riwayat", "Riwayat penarikan tercatat di History Withdrawal, lengkap dengan invoicenya."],
  ["npwp", "Belum punya NPWP? Penarikan dibatasi lima juta rupiah per bulan, sampai NPWP-mu terverifikasi."],
  ["tutup", "Hasil penjualan undanganmu sudah masuk ke rekening."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
