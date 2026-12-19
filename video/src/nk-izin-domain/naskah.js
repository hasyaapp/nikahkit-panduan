// Naskah narasi "NikahKit: Izin domain (CSP) di tab Security", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan scalev-security-csp, scalev-terbitkan, scalev-periksa-ulang (panduan/anim/scenes/02-scalev.mjs),
// scalev/izin-domain.mdx, dan label di nikahkit/src/ui/help.jsx. Satu baris = satu kalimat; id dipakai Video.jsx dan
// waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-izin-domain`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu belajar mengecek izin domain, supaya foto, musik, dan ucapan di undangan tidak diblokir."],
  ["apa", "Scalev hanya mengizinkan halaman memuat isi dari luar Scalev kalau domainnya terdaftar di tab Security. Daftar ini disebut izin domain, atau CSP."],
  ["otomatis", "Kabar baiknya, NikahKit mengurus sebagian besar izin ini sendiri setiap kali undangan ditulis."],
  ["kapan", "Kamu perlu mengecek kalau memakai foto atau musik dari situs lain, atau kalau panel menampilkan catatan kuning Izinkan di tab Security."],
  ["bantuan", "Di tab NikahKit, klik Bantuan di bagian bawah kolom kiri. Bantuan langsung memeriksa izin domain dan menambahkan yang bisa."],
  ["gulir", "Gulir ke bagian Izin domain. Setiap baris berisi alamat domain, statusnya, dan kegunaannya."],
  ["status", "Sudah diizinkan dan Ditambahkan otomatis berarti aman. Perlu ditambah manual berarti NikahKit tidak bisa menambahkannya, jadi kamu yang menambahkannya."],
  ["contoh", "Di contoh ini, foto dari foto.contoh.com perlu ditambah manual."],
  ["salin", "Klik Salin domain kurang. Muncul tulisan Tersalin, tempel di tab Security."],
  ["hasil", "Hasil salinannya diawali jenis izin. Untuk foto tertulis img_src, artinya domainnya masuk ke kolom Image Sources."],
  ["security", "Sekarang klik tab Security di deretan tab Scalev."],
  ["kolom", "Gulir ke Image Sources, lalu klik kolomnya."],
  ["tempel", "Tempel alamat domainnya saja, tanpa tulisan img_src, lalu centang domain yang muncul."],
  ["terbitkan", "Izin baru berlaku untuk tamu setelah halaman diterbitkan. Klik Simpan & Terbitkan di kanan atas editor, lalu tunggu sampai selesai."],
  ["periksa", "Terakhir, kembali ke tab NikahKit, buka Bantuan lagi, lalu klik Periksa ulang."],
  ["hasilnya", "Statusnya berubah menjadi Sudah diizinkan. Foto itu sekarang tampil untuk tamu di alamat undangan."],
  ["ringkas", "Ulangi pengecekan ini setiap kali memakai foto atau musik dari luar Media Scalev."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
