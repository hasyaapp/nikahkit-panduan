// Naskah narasi "NikahKit: Pakai domain sendiri", gaya awam dan berurutan seperti kreator-minta-kursi. Dicocokkan dengan
// adegan scalev-domain-beli, scalev-domain-cloudflare, scalev-custom-domain, scalev-domain-verifikasi
// (panduan/anim/scenes/02-scalev.mjs) dan scalev/alamat-dan-domain.mdx (Langkah: pakai domain sendiri). Satu baris = satu
// kalimat; id dipakai Video.jsx dan waktu.json. Kalimat diubah? Buat ulang narasinya (suara Kira, Google AI Studio), lalu
// `node alat/waktu.mjs nk-domain-sendiri`.
export const NASKAH = [
  ["buka", "Halo. Di video ini kamu memasang domain sendiri, supaya alamat undangan memakai nama merekmu."],
  ["bawaan", "Alamat bawaan undangan memakai domain Scalev, misalnya tokomu.myscalev.com."],
  ["sendiri", "Dengan domain sendiri, alamatnya bisa menjadi undangan.namabrand.com."],
  ["syarat", "Yang kamu perlukan: paket Scalev minimal Lite, dan akun Cloudflare. Ikuti urutannya, karena Scalev mewajibkannya."],
  ["beli", "Langkah pertama, beli domain di penyedia domain, misalnya namabrand.com."],
  ["hosting", "Beli domainnya saja. Jangan centang hosting, karena halaman undanganmu sudah ditayangkan oleh Scalev."],
  ["cloudflare", "Kedua, pindahkan pengaturan domain ke Cloudflare. Scalev mewajibkan Cloudflare untuk domain sendiri."],
  ["daftar", "Daftar akun di dash.cloudflare.com, lalu tambahkan domainmu."],
  ["ns", "Cloudflare memberi dua alamat nameserver. Salin keduanya ke pengaturan nameserver di penyedia domain, lalu simpan."],
  ["video", "Tunggu sampai Cloudflare menandai domainmu aktif, baru lanjut ke langkah berikutnya."],
  ["scalev", "Ketiga, buka dasbor Scalev. Klik Settings, lalu Domain."],
  ["tambah", "Klik Tambah Domain. Ketik domain atau subdomain, misalnya undangan.namabrand.com, lalu klik Save."],
  ["dns", "Scalev menampilkan kode DNS berisi Type, Name, dan Target. Kode inilah yang menghubungkan domainmu ke Scalev."],
  ["record", "Keempat, buka Cloudflare. Klik DNS, lalu Add record."],
  ["salin", "Salin Type, Name, dan Target dari Scalev, persis sama. Ubah Proxy status menjadi DNS only, lalu klik Save."],
  ["satu", "Kalau Scalev memberi lebih dari satu record, masukkan satu per satu dengan cara yang sama."],
  ["verifikasi", "Kembali ke Scalev, lalu klik Verifikasi. Kalau berhasil, status domainnya menjadi Aktif."],
  ["sabar", "Verifikasi bisa butuh sampai dua kali dua puluh empat jam. Belum aktif? Klik Verifikasi lagi nanti."],
  ["pakai", "Setelah aktif, ganti domain halaman undangan ke domain barumu, di tab Settings editor halaman, bagian Domain URL."],
  ["ringkas", "Sekarang undanganmu bisa dibuka lewat domain merekmu sendiri."],
  ["lanjut", "Selesai. Lanjut ke video berikutnya di playlist ini."],
].map(([id, text]) => ({ id, text }));
