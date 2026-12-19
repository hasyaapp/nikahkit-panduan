// Naskah narasi "NikahKit: Hubungkan bisnis Scalev", gaya awam dan berurutan seperti kreator-minta-kursi (alasan tiap
// langkah, apa yang datang sebelum dan sesudahnya). Dicocokkan dengan adegan gabung-hubungkan-scalev
// (panduan/anim/scenes/01-gabung.mjs), gabung/hubungkan-scalev.mdx, dan label di nikahkit/src/ui/App.jsx (GATE) dan
// nikahkit/ext/pin.js. Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-hubungkan-scalev`.
export const NASKAH = [
  ["buka", "Halo! Di video ini kamu menghubungkan bisnis Scalev-mu ke NikahKit. Cukup dilakukan sekali."],
  ["kenapa", "Kenapa perlu? Ucapan, konfirmasi hadir, dan PIN disimpan per halaman Scalev. NikahKit perlu bukti bahwa halaman itu memang ada di bisnismu, supaya orang lain tidak bisa mengaku-ngaku undanganmu."],
  ["sebelum", "Sebelum mulai, pastikan kamu sudah masuk ke NikahKit dengan langganan aktif, dan sudah menyimpan satu halaman undangan di Scalev."],
  ["editor", "Buka editor halaman undangan itu. Karena sudah disimpan, alamatnya diakhiri sebuah angka, yaitu ID halamannya."],
  ["tab", "Klik tab NikahKit. Karena bisnis belum terhubung, panel menulis Hubungkan bisnis Scalev dulu, dan menu editornya belum muncul."],
  ["klik", "Klik tombol Hubungkan bisnis Scalev di panel. Jendela NikahKit muncul di atas editor."],
  ["kartu", "Lihat kartu paling bawah, Bisnis yang dihubungkan. Isinya masih Belum terhubung."],
  ["klik2", "Klik Hubungkan bisnis Scalev di kartu itu. Jendela Scalev terbuka terpisah."],
  ["masuk", "Kalau diminta masuk, pakai akun Scalev pemilik bisnis tempat halaman undanganmu dibuat."],
  ["aman", "Tenang, NikahKit tidak pernah meminta kata sandi Scalev. Kamu hanya mengetiknya di jendela Scalev sendiri."],
  ["setuju", "Lalu setujui akses NikahKit. Kalau ada pilihan bisnis, pilih bisnis tempat halaman undanganmu berada."],
  ["hasil", "Jendela Scalev menutup sendiri. Kartu kini menampilkan nama bisnismu, dan muncul tulisan Bisnis Scalev terhubung."],
  ["ulang", "Tombol di kartu itu juga berubah menjadi Hubungkan ulang."],
  ["esc", "Tutup jendela NikahKit dengan tombol Escape di keyboard, atau klik area gelap di luarnya."],
  ["periksa", "Terakhir, klik Periksa lagi di panel. Sekarang menu editor NikahKit muncul, dan kamu bisa mulai memilih template."],
  ["kapan", "Kapan perlu Hubungkan ulang? Saat kamu membuat bisnis baru di Scalev, saat panel menulis Halaman belum ada di bisnis Scalev yang terhubung, atau saat ingin memakai akun Scalev lain."],
  ["caranya", "Caranya sama. Buka jendela NikahKit lewat tombol nama paket di kanan atas panel, lalu klik Hubungkan ulang."],
  ["ringkas", "Bisnis Scalev-mu sudah terhubung, dan NikahKit tahu halaman mana yang milikmu."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
