// Klip panduan "Bingkai Story IG" (editor Scalev dengan panel NikahKit di laptop), tanpa narasi: Konten > Bingkai Story,
// Buka template di Canva, tempel Tautan Story Add Yours, Keterangan dan Gambar pratinjau, tombol Buka Instagram di pratinjau,
// Simpan. Layar = rekam-layar.mjs; pemutar = nk-pelacakan/Diam.jsx.
import { videoDiam } from "../nk-pelacakan/Diam";
import layar from "./layar.json";

export const LANGKAH = ["Konten", "Canva", "Tempel tautan", "Cek pratinjau", "Simpan"];
const B = "studio";
const V = videoDiam({ aset: "nk-bingkai-story", layar, langkah: LANGKAH, adegan: [
  { tahap: 1, judul: "Klik Konten", layar: "editor", bilah: B, lama: 1.8, sorot: [["konten", "Konten"]], ketuk: "konten" },
  { tahap: 1, judul: "Buka Bingkai Story", layar: "konten", bilah: B, lama: 1.8, sorot: [["kepala", "Bingkai Story"]], ketuk: "kepala" },
  { tahap: 1, layar: "bingkai", bilah: B, lama: 1.6, sorot: [["kepala", "Kolom Bingkai Story"]] },
  { tahap: 2, judul: "Buka template di Canva", layar: "bingkai", bilah: B, lama: 2.4, sorot: [["canva", "Desain bingkai di Canva, buat salinan dulu"]] },
  { tahap: 3, judul: "Tempel tautan Story", layar: "bingkai", bilah: B, lama: 1.8, sorot: [["isiTautan", "Tautan Story Add Yours"]], ketuk: "isiTautan" },
  { tahap: 3, layar: "tempel", bilah: B, lama: 2.6, sorot: [["isiTautan", "Tautan Story dari Instagram usahamu"], ["hint", "Diawali https://"]] },
  { tahap: 4, judul: "Keterangan dan gambar", layar: "tempel", bilah: B, lama: 2.6, sorot: [["keterangan", "Ajakan untuk tamu"], ["gambar", "Gambar bingkaimu"]] },
  { tahap: 4, judul: "Cek di pratinjau", layar: "tempel", bilah: B, lama: 2.2, sorot: [["tombol", "Buka Instagram membuka Story-mu"]] },
  { tahap: 5, judul: "Klik Simpan", layar: "tempel", bilah: B, lama: 1.6, sorot: [["simpan", "Simpan"]], ketuk: "simpan" },
  { tahap: 5, layar: "simpan-proses", bilah: B, lama: 1 },
  { tahap: 5, layar: "simpan-selesai", bilah: B, lama: 1.6, sorot: [["terbitkan", "Simpan & Terbitkan supaya tamu melihatnya"]] },
] });
export const { JUDUL, DURASI } = V;
export const NkBingkaiStory = V.Komponen;
