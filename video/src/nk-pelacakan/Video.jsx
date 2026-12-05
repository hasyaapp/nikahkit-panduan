// Klip panduan "Pelacakan" (Dashboard pasangan di HP), tanpa narasi: menu akun > Pelacakan, saringan Belum dibuka dan
// Perangkat penuh, detail tamu, Buka kunci perangkat, PIN tamu untuk HP baru > Ganti. Layar = rekam-layar.mjs pelacakan.
import { videoDiam } from "./Diam";
import layar from "./layar.json";

export const LANGKAH = ["Buka", "Saring", "Detail", "Buka kunci", "PIN tamu"];
const V = videoDiam({ aset: "nk-pelacakan", layar, langkah: LANGKAH, adegan: [
  { tahap: 1, judul: "Buka menu akun", layar: "beranda", lama: 1.6, sorot: [["me", "Menu akun"]], ketuk: "me" },
  { tahap: 1, judul: "Pilih Pelacakan", layar: "akun-menu", lama: 1.8, sorot: [["pelacakan", "Pelacakan"]], ketuk: "pelacakan" },
  { tahap: 1, layar: "lacak", lama: 2.6, sorot: [["judul", "Dibuka atau belum, kapan, dan perangkatnya"]] },
  { tahap: 2, judul: "Saring Belum dibuka", layar: "lacak", lama: 1.5, sorot: [["belum", "Belum dibuka"]], ketuk: "belum" },
  { tahap: 2, layar: "lacak-belum", lama: 2.4, sorot: [["baris", "Tamu yang belum membuka tautannya"]] },
  { tahap: 2, judul: "Saring Perangkat penuh", layar: "lacak-penuh", lama: 2.6, sorot: [["penuh", "Perangkat penuh"], ["budi", "Semua jatah perangkat terpakai"]] },
  { tahap: 3, judul: "Buka detail tamu", layar: "lacak-penuh", lama: 1.3, sorot: [["budi", "Budi Santoso"]], ketuk: "budi" },
  { tahap: 3, layar: "lacak-detail", lama: 3, sorot: [["status", "Status"], ["perangkat", "Perangkat 2/2"]], ketuk: "menu" },
  { tahap: 4, judul: "Buka kunci perangkat", layar: "lacak-menu", lama: 1.8, sorot: [["buka", "Buka kunci perangkat"]], ketuk: "buka" },
  { tahap: 4, layar: "lacak-dibuka", lama: 2.8, sorot: [["pesan", "Kunci perangkat dibuka."], ["perangkat", "Perangkat kembali 0/2"]] },
  { tahap: 5, judul: "PIN tamu untuk HP baru", layar: "lacak-pin", lama: 2.6, sorot: [["pin", "Berikan ke tamu yang ganti HP"], ["ganti", "Ganti"]], ketuk: "ganti" },
  { tahap: 5, layar: "lacak-pin-baru", lama: 2.8, sorot: [["pesan", "PIN tamu diganti."], ["pin", "PIN baru, yang lama tidak berlaku"]] },
] });
export const { JUDUL, DURASI } = V;
export const NkPelacakan = V.Komponen;
