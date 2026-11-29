// Naskah narasi "Kreator Nikahin: Minta kursi" = teks langkah panduan (anim/scenes/01-gabung.mjs, gabung-kreator-kursi-minta dan
// gabung-kreator-kursi-milikmu) plus pembuka dan penutup seri kreator-minta-kursi (series.json), dicocokkan dengan papan
// Kursi Kreator (server/pages/src/kreator-nikahin) pada 30 Nov 2026 (keputusan pemilik: teks panduan yang sekarang).
// Satu baris = satu kalimat; id dipakai adegan (Video.jsx) dan waktu.json (waktu.mjs) sebagai jangkar.
// Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu `node alat/waktu.mjs minta-kursi`.
export const NASKAH = [
  ["buka", "Halo, Kreator Nikahin. Di video ini kita minta kursi Kreator di papan, memakainya, lalu melepasnya."],
  ["papan", "Buka halaman papan Kursi Kreator."],
  ["minta", "Klik Minta kursi dengan Google."],
  ["akun", "Pilih akunmu."],
  ["antre", "Kursi penuh? Kamu antre dengan nomornya."],
  ["undangan", "Kursi kosong: undangan Scalev terkirim, dengan sisa waktu."],
  ["gmail", "Klik Buka Gmail, lalu terima undangan dari Scalev."],
  ["milikmu", "Sudah bergabung? Papan menulis Kursi milikmu."],
  ["landing", "Klik Buka Landing Pages untuk membuat undangan."],
  ["lainnya", "Kelola undangan dan Pasang NikahKit ada di bawahnya."],
  ["keluar", "Selesai? Klik Keluar dari bisnis, lalu setujui."],
  ["lepas", "Kursi dilepas. Undangan yang sudah kamu buat tetap tayang."],
  ["aturan", "Aturan papan: ada antrean? Kursi yang diam 30 menit pindah."],
  ["tutup", "Selesai. Sekarang kamu tahu cara minta, memakai, dan melepas kursi Kreator."],
].map(([id, text]) => ({ id, text }));
