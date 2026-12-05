// Klip panduan "Pengaturan undangan" (Dashboard pasangan di HP), tanpa narasi: menu akun > Pengaturan undangan, Buka untuk
// semua nyala lalu mati, Keluar. Layar = nk-pelacakan/rekam-layar.mjs pengaturan; pemutar = nk-pelacakan/Diam.jsx.
import { videoDiam } from "../nk-pelacakan/Diam";
import layar from "./layar.json";

export const LANGKAH = ["Menu akun", "Pengaturan", "Buka untuk semua", "Kembalikan", "Keluar"];
const V = videoDiam({ aset: "nk-pengaturan", layar, langkah: LANGKAH, adegan: [
  { tahap: 1, judul: "Buka menu akun", layar: "beranda", lama: 1.6, sorot: [["me", "Menu akun"]], ketuk: "me" },
  { tahap: 1, layar: "akun-menu", lama: 2, sorot: [["menu", "Pelacakan, Pengaturan undangan, Keluar"]] },
  { tahap: 2, judul: "Pilih Pengaturan undangan", layar: "akun-menu", lama: 1.5, sorot: [["pengaturan", "Pengaturan undangan"]], ketuk: "pengaturan" },
  { tahap: 2, layar: "pengaturan", lama: 2.8, sorot: [["lihat", "Lihat undangan"], ["kirimAtur", "Kirim undangan"]] },
  { tahap: 3, judul: "Ketuk Buka untuk semua", layar: "pengaturan", lama: 2, sorot: [["semua", "Buka untuk semua: Mati"]], ketuk: "semua" },
  { tahap: 3, layar: "semua-aktif", lama: 2.6, sorot: [["status", "Aktif"], ["pesan", "Terbuka untuk semua."]] },
  { tahap: 4, judul: "Ketuk lagi", layar: "semua-aktif", lama: 1.4, sorot: [["semua", "Buka untuk semua"]], ketuk: "semua" },
  { tahap: 4, layar: "semua-mati", lama: 2.6, sorot: [["status", "Mati"], ["pesan", "Kembali khusus tamu."]] },
  { tahap: 5, judul: "Keluar", layar: "semua-mati", lama: 1.3, sorot: [["me", "Menu akun"]], ketuk: "me" },
  { tahap: 5, layar: "akun-menu-2", lama: 1.5, sorot: [["keluar", "Keluar"]], ketuk: "keluar" },
  { tahap: 5, layar: "keluar", lama: 2.4, sorot: [["pesan", "Anda sudah keluar."]] },
] });
export const { JUDUL, DURASI } = V;
export const NkPengaturan = V.Komponen;
