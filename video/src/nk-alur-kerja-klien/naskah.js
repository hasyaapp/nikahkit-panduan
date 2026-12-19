// Naskah narasi "NikahKit: Alur kerja dengan klien", gaya kreator-minta-kursi: bahasa awam, berurutan, dengan alasan tiap
// langkah. Dicocokkan dengan jualan/alur-dengan-klien.mdx dan adegan jualan-alur (panduan/anim/scenes/07-jualan.mjs, FLOW).
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs).
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs nk-alur-kerja-klien`.
export const NASKAH = [
  ["buka", "Halo, member NikahKit. Video ini memberi gambaran utuh alur kerjamu dengan klien, dari pesanan pertama sampai hari pernikahan."],
  ["persiapan", "Sebelum menerima klien pertama, lakukan persiapan sekali saja: isi Profil merek, pasang Dashboard pasangan, lalu pasang Landing page."],
  ["halaman", "Dashboard pasangan dan Landing page masing-masing mengganti seluruh isi halaman, jadi pasang di halaman baru yang kosong."],
  ["l1", "Langkah pertama, klien membuka Landing page-mu, melihat desain, paket dan harga, lalu cara pesan."],
  ["l2", "Kedua, klien mengisi form data undangan langkah demi langkah, lalu menekan kirim data."],
  ["l3", "Ketiga, sepakati pembayaran dengan klien lewat WhatsApp. Cara menagihnya kamu atur sendiri."],
  ["l4", "Keempat, buat halaman undangan baru di Scalev untuk klien ini, lalu pasang templatenya."],
  ["l5", "Kelima, buka Pesanan masuk di panel NikahKit, lalu klik nama klien. Semua kolom undangan terisi sendiri."],
  ["l6", "Keenam, rapikan isinya dan ganti foto contoh, karena foto tidak ikut terisi dari form."],
  ["l7", "Ketujuh, klik Simpan dan Terbitkan, supaya undangan bisa dibuka tamu."],
  ["l8", "Kedelapan, buat PIN dashboard di menu Bagikan, lalu kirim pesan untuk pengantin lewat WhatsApp."],
  ["l9", "Kesembilan, pengantin masuk ke Dashboard dengan PIN itu, lalu mengirim undangan ke para tamu."],
  ["l10", "Kesepuluh, di hari pernikahan, penerima tamu memindai QR tamu untuk check-in."],
  ["l11", "Terakhir, setelah acara, pengantin bisa menyalakan Buka untuk semua, supaya undangan terbuka tanpa tautan tamu."],
  ["peran", "Jadi ada empat peran: klien, kamu, pengantin, dan penerima tamu. Bagianmu ada di tengah alur."],
  ["checklist", "Sebelum menyerahkan undangan, centang dulu Checklist serah di panduan."],
  ["tutup", "Kamu sudah tahu seluruh alurnya, dan tiap langkah punya video panduannya sendiri."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
