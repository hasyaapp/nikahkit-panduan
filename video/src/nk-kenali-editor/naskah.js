// Naskah narasi "NikahKit: Kenali editor", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan adegan
// editor-peta dan editor-peta-simpan (panduan/anim/scenes/03-editor-konten.mjs), editor/kenali-editor.mdx, dan label di
// nikahkit/src/ui/App.jsx. Satu baris = satu kalimat; id dipakai Video.jsx dan waktu.json. Kalimat diubah? Buat ulang
// narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-kenali-editor`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu berkenalan dengan editor NikahKit: letak menunya, gunanya, dan cara memastikan pekerjaanmu tersimpan."],
  ["apa", "Editor NikahKit bukan aplikasi terpisah. Ia menumpang di editor halaman Scalev, di Google Chrome laptop atau komputer."],
  ["syarat", "Sebelum mulai, pastikan ekstensi NikahKit sudah terpasang, kamu sudah masuk, dan halaman undangan sudah dibuat di Landing Pages."],
  ["halaman", "Di Landing Pages, klik nama halaman undangannya, misalnya Undangan Rani dan Dimas."],
  ["editor", "Editor Scalev terbuka. Di kiri ada deretan tab Code, Media, Security, dan Settings, ditambah satu tab dari ekstensi, yaitu NikahKit."],
  ["tab", "Klik tab NikahKit. Sebentar tertulis Memeriksa akses, karena NikahKit memastikan akunmu aktif dan halaman ini boleh kamu edit."],
  ["muncul", "Setelah beres, menu dan panel muncul."],
  ["menu", "Kolom paling kiri berisi enam menu: Template, Gaya, Audio, Media, Lapisan, dan Konten."],
  ["abu", "Di halaman baru, hanya Template dan Media yang bisa diklik. Menu lain masih abu-abu karena undangannya belum punya desain."],
  ["pilih", "Jadi pilih template dulu: klik satu kartu, misalnya Kenang Krisan. Caranya lebih lengkap ada di video Pilih template."],
  ["terbuka", "Sekarang semua menu terbuka, dan pratinjau di kanan menampilkan undangannya."],
  ["alat", "Di bawah menu ada alat: Bagikan, Urungkan dan Ulangi, ukuran pratinjau, Klik aktif, Kosongkan, dan Bantuan."],
  ["kepala", "Di kepala panel ada tombol Pesanan masuk untuk data dari klien, dan tombol akun yang menunjukkan paketmu."],
  ["konten", "Untuk mengisi data, klik Konten. Daftar bagian undangan muncul, masing-masing bertanda Terisi atau Belum diisi."],
  ["ketik", "Buka bagian Mempelai, lalu ketik nama lengkap mempelai wanita, misalnya Rani Puspita."],
  ["pratinjau", "Lihat pratinjau di kanan. Setiap ketikan langsung tampil, sama seperti yang nanti dilihat tamu."],
  ["status", "Sekarang lihat tulisan paling bawah kolom kiri. Menulis berarti NikahKit sedang menulis perubahan. Tunggu sampai tertulis Tersimpan."],
  ["simpan", "Tersimpan artinya sudah ditulis ke kode halaman, tapi belum disimpan di Scalev. Jadi klik Simpan di kanan atas editor Scalev."],
  ["kenapa", "Kalau tab ditutup sebelum menekan Simpan, perubahanmu bisa hilang. Simpan saja masih berupa draf. Tamu baru melihat perubahan setelah Simpan & Terbitkan."],
  ["ringkas", "Sekarang kamu tahu letak menu, alat, pratinjau, dan cara menyimpan di editor NikahKit."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
