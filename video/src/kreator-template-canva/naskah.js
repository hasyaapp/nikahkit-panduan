// Naskah narasi "Kreator Nikahin: Ajukan template dari Canva", gaya awam dan berurutan seperti kreator-minta-kursi.
// Dicocokkan dengan adegan gabung-kreator-canva-desain, -ajukan, -bonus (panduan/anim/scenes/01-gabung.mjs) dan
// gabung/ajukan-template-canva.mdx. Satu baris = satu adegan; id dipakai Video.jsx dan waktu.json.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs kreator-template-canva`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kamu belajar membuat template undangan sendiri di Canva, mengajukannya ke tim Nikahin, lalu mendapat bonus."],
  ["apa", "Template yang kamu ajukan dimasukkan ke NikahKit, dan hanya kamu yang bisa memakainya. Kreator lain tidak bisa melihatnya."],
  ["untung", "Setiap klien yang memilih templatemu di Landing-mu memberimu bonus, di luar komisi."],
  ["canva", "Mulai dari Canva. Buat desain baru jenis Situs Web."],
  ["bagian", "Susun dua puluh bagian standar NikahKit secara berurutan, dari Sampul sampai Kaki Halaman."],
  ["contoh", "Misalnya Sampul, Salam Pembuka, Profil Mempelai, Galeri Foto, Rangkaian Acara, RSVP dan Ucapan, sampai Amplop Digital."],
  ["urut", "Urutannya sama di semua template NikahKit. Kalau ada yang terlewat, tim Nikahin melengkapinya dengan gaya desainmu."],
  ["data", "Pakai data contoh di semua isian, misalnya Rani dan Dimas, supaya desainnya bisa langsung dinilai."],
  ["laptop", "Lalu tambahkan satu halaman terakhir untuk tampilan laptop."],
  ["bagi", "Di laptop, layar dibagi dua: kiri sekitar enam puluh persen untuk foto sampul dan nama pengantin, kanan sekitar empat puluh persen untuk kolom bagian yang bisa digulir."],
  ["font", "Pakai paling banyak dua font dari Google Fonts: satu untuk judul, satu untuk isi."],
  ["lisensi", "Font Canva yang tidak ada di Google Fonts belum bisa dipakai di undangan, karena lisensinya."],
  ["elemen", "Elemen dan ornamen Canva, termasuk Canva Pro, boleh dipakai. Foto juga boleh dari mana saja."],
  ["bagikan", "Desain siap? Klik Bagikan di Canva, ubah akses tautan supaya siapa pun yang punya tautan bisa mengedit, lalu salin tautannya."],
  ["akses", "Akses edit diperlukan supaya tim Nikahin bisa membuka dan menyalin desain aslinya."],
  ["kirim", "Kirim tautan itu lewat WhatsApp ke admin Nikahin. Sertakan nama templatenya, nama kedua font, dan email Google yang kamu pakai untuk masuk NikahKit."],
  ["email", "Template dan bonusnya dicatat atas email itu."],
  ["tunggu", "Tim Nikahin memeriksa dan memasukkannya, paling lama tujuh hari. Selama itu, jangan ubah atau hapus desain Canva-mu."],
  ["siap", "Setelah masuk, templatemu muncul di menu Template NikahKit di akunmu, dan paling depan di Landing-mu."],
  ["bonus", "Bonusnya sepuluh persen dari harga paket setelah diskon, untuk setiap pesanan lunas dari Landing-mu yang memilih templatemu."],
  ["hitung", "Contohnya, Paket Lengkap dua ratus dua puluh sembilan ribu rupiah tanpa diskon. Bonusmu dua puluh dua ribu sembilan ratus rupiah."],
  ["transfer", "Bonus ditransfer bersama komisi pesanan yang sama, dua hari kerja setelah klien membayar."],
  ["milik", "Desainnya tetap jadi hakmu, dan boleh kamu pakai atau jual di luar Nikahin."],
  ["tutup", "Selesai. Templatemu hanya untukmu, dan setiap pesanan yang memakainya memberimu bonus."],
].map(([id, text]) => ({ id, text }));
