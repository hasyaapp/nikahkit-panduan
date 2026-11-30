// Naskah narasi "Kreator Nikahin: Pasang Landing", gaya revisi 30 Nov seperti kreator-minta-kursi: bahasa awam, berurutan, dengan
// alasan tiap langkah dan apa yang datang sebelum/sesudahnya. Dicocokkan dengan gabung/kreator-nikahin.mdx Bagian 8, adegan gabung-kreator-landing, dan panels-style.jsx.
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-landing`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu memasang Landing, halaman jualan atas nama merekmu."],
  ["apa", "Di Landing, klien melihat desain dan paket undangan Nikahin, memesan, lalu langsung membayar."],
  ["komisi", "Uangnya masuk ke toko Nikahin, dan kamu mendapat komisi enam puluh persen dari harga paket setelah diskon."],
  ["siapkan", "Sebelum mulai, siapkan tiga hal."],
  ["kursi", "Pertama, kursi Kreator yang sedang kamu pegang."],
  ["halaman", "Kedua, satu halaman HTML baru khusus untuk Landing, misalnya Landing Rina WO dengan slug rina-wo."],
  ["bukan", "Jangan pakai halaman undangan klien, karena Landing mengganti seluruh isi halaman."],
  ["profil", "Ketiga, Profil merek yang sudah berlabel Terisi."],
  ["template", "Buka editor halaman Landing, klik tab NikahKit, lalu Template."],
  ["marketing", "Di Kategori, klik Marketing, dan pastikan Profil merek berlabel Terisi."],
  ["kartu", "Tiga kartu tampil: Landing Klasik, Landing Etalase, dan Landing Langit. Pilih tampilan yang kamu suka."],
  ["catatan", "Di bawahnya tertulis bahwa Landing memakai paket dan harga Nikahin pusat, dan kamu dapat komisi enam puluh persen."],
  ["klik", "Klik kartu Landing Klasik. Muncul pertanyaan Pasang Landing Klasik di halaman ini?"],
  ["pasang", "Seluruh isi halaman akan diganti, tapi bisa diurungkan. Klik Pasang."],
  ["hasil", "Pratinjau berubah menjadi Landing dengan nama bisnismu, dan kartunya berlabel Dipakai."],
  ["pesan", "Muncul pesan Landing Klasik dipasang. Tekan Simpan di Scalev."],
  ["simpan", "Jadi klik Simpan di kanan atas editor Scalev. Setiap kali kamu menyimpan, NikahKit mencatat halaman ini atas namamu."],
  ["terbit", "Lalu klik Terbitkan, supaya Landing bisa dibuka klien."],
  ["alamat", "Alamat Landing-mu adalah nikahin.id diikuti slug-nya, misalnya nikahin.id/rina-wo."],
  ["kirim", "Kirim alamat ini ke calon klien, atau pasang di profil media sosialmu."],
  ["lanjut", "Cara klien memesan dan membayar di Landing ada di video berikutnya."],
  ["tutup", "Selesai. Landing-mu sudah terbit dan siap menerima pesanan."],
].map(([id, text]) => ({ id, text }));
