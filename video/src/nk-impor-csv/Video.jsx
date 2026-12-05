// Klip panduan "Impor daftar tamu (CSV)" (jendela Chrome di laptop), tanpa narasi: Buku Tamu > tab Tautan personal, Impor
// daftar tamu (CSV), pratinjau (3 siap, 1 baris dilewati), Impor 3 tamu, hasil. Layar = nk-buku-tamu/rekam-layar.mjs
// impor-csv (jendela pilih file OS tidak difoto); pemutar = nk-pelacakan/Diam.jsx.
import { videoDiam } from "../nk-pelacakan/Diam";
import layar from "./layar.json";

export const LANGKAH = ["Tautan personal", "Pilih file", "Cek pratinjau", "Impor", "Hasil"];
const V = videoDiam({ aset: "nk-impor-csv", layar, langkah: LANGKAH, adegan: [
  { tahap: 1, judul: "Klik Tautan personal", layar: "detail", bilah: "lp", lama: 1.8, sorot: [["tabTautan", "Tautan personal"]], ketuk: "tabTautan" },
  { tahap: 1, layar: "tautan", bilah: "lp", lama: 2.4, sorot: [["daftar", "Tamu dengan tautan personal"]] },
  { tahap: 2, judul: "Impor daftar tamu (CSV)", layar: "tautan", bilah: "lp", lama: 2.8, sorot: [["kolom", "Kolom: nama, whatsapp, kategori, pax"], ["impor", "Pilih file CSV"]], ketuk: "impor" },
  { tahap: 3, judul: "Cek pratinjau", layar: "pratinjau", bilah: "lp", lama: 4, sorot: [["siap", "Jumlah tamu siap"], ["contoh", "Contoh tamu pertama"], ["lewat", "Baris yang dilewati dan alasannya"]] },
  { tahap: 4, judul: "Klik Impor", layar: "pratinjau", bilah: "lp", lama: 2.4, sorot: [["tetap", "Nama yang sudah ada diperbarui"], ["tombol", "Impor 3 tamu"]], ketuk: "tombol" },
  { tahap: 5, judul: "Tamu baru masuk", layar: "hasil", bilah: "lp", lama: 2.2, sorot: [["pesan", "3 tamu baru, 0 diperbarui."]] },
  { tahap: 5, layar: "hasil-daftar", bilah: "lp", lama: 2.6, sorot: [["budi", "Tautan personal baru: Belum dibuka"]] },
] });
export const { JUDUL, DURASI } = V;
export const NkImporCsv = V.Komponen;
