// Klip panduan "Beranda" (Dashboard pasangan di HP), tanpa narasi: hitung mundur dan Estimasi tamu hadir, kartu angka,
// tombol cepat, grafik dan Kabar terbaru, Muat ulang data dan Unduh CSV. Layar = nk-pelacakan/rekam-layar.mjs beranda;
// pemutar = nk-pelacakan/Diam.jsx.
import { videoDiam } from "../nk-pelacakan/Diam";
import layar from "./layar.json";

export const LANGKAH = ["Ringkasan", "Angka", "Tombol cepat", "Kabar terbaru", "Muat ulang"];
const V = videoDiam({ aset: "nk-beranda", layar, langkah: LANGKAH, adegan: [
  { tahap: 1, judul: "Hitung mundur", layar: "beranda", lama: 2.4, sorot: [["mundur", "Hitung mundur ke acara"]] },
  { tahap: 1, judul: "Estimasi tamu hadir", layar: "beranda", lama: 2.6, sorot: [["estimasi", "Orang dari RSVP Hadir, termasuk pendamping"]] },
  { tahap: 2, judul: "Kartu angka", layar: "beranda-angka", lama: 3, sorot: [["stats", "Konfirmasi, sudah datang, ucapan, tamu membuka"]] },
  { tahap: 3, judul: "Tombol cepat", layar: "beranda-cepat", lama: 3.4, sorot: [["lihat", "Lihat undangan"], ["kirimCepat", "Kirim undangan"], ["scan", "Scan tamu datang"]] },
  { tahap: 4, judul: "Grafik RSVP", layar: "beranda-kabar", lama: 2.2, sorot: [["grafik", "RSVP masuk, 14 hari terakhir"]] },
  { tahap: 4, judul: "Kabar terbaru", layar: "beranda-kabar", lama: 2.4, sorot: [["kabar", "5 tamu terakhir"], ["semua", "Lihat semua"]] },
  { tahap: 5, judul: "Muat ulang data", layar: "beranda-atas", lama: 2, sorot: [["refresh", "Muat ulang data"]] },
  { tahap: 5, judul: "Unduh CSV", layar: "beranda-atas", lama: 1.5, sorot: [["unduh", "Unduh data sebagai CSV"]], ketuk: "unduh" },
  { tahap: 5, layar: "beranda-csv", lama: 2.2, sorot: [["pesan", "File CSV diunduh."]] },
] });
export const { JUDUL, DURASI } = V;
export const NkBeranda = V.Komponen;
