// Klip panduan "Buku Tamu di Scalev" (jendela Chrome di laptop), tanpa narasi: menu Buku Tamu, pilih undangan, ringkasan dan
// tab, cari dan saring, Balas, Sembunyikan, pilih beberapa ucapan, Unduh daftar tamu (CSV). Layar = rekam-layar.mjs
// buku-tamu; pemutar = nk-pelacakan/Diam.jsx.
import { videoDiam } from "../nk-pelacakan/Diam";
import layar from "./layar.json";

const k = (nama, kunci) => layar.layar[nama].kotak[kunci];
const gabung = (...bs) => {
  const x0 = Math.min(...bs.map((b) => b[0])), y0 = Math.min(...bs.map((b) => b[1]));
  return [x0, y0, Math.max(...bs.map((b) => b[0] + b[2])) - x0, Math.max(...bs.map((b) => b[1] + b[3])) - y0];
};
const TAB = gabung(k("detail", "tabUcapan"), k("detail", "tabRsvp"), k("detail", "tabTautan"));
const CARI = gabung(k("detail", "cari"), k("detail", "saring"));

export const LANGKAH = ["Buka", "Pilih undangan", "Cari dan saring", "Balas", "Sembunyikan", "Pilih banyak", "Unduh CSV"];
const V = videoDiam({ aset: "nk-buku-tamu", layar, langkah: LANGKAH, adegan: [
  { tahap: 1, judul: "Klik Buku Tamu", layar: "lp", bilah: "lp", lama: 2, sorot: [["menu", "Buku Tamu"]], ketuk: "menu" },
  { tahap: 2, judul: "Pilih undangan", layar: "daftar", bilah: "lp", lama: 2.6, sorot: [["kartu", "Ucapan, hadir, tidak, ragu"]], ketuk: "kartu" },
  { tahap: 2, layar: "detail", bilah: "lp", lama: 2.8, sorot: [["ringkasan", "Ringkasan kehadiran"], [TAB, "Ucapan, RSVP, Tautan personal"]] },
  { tahap: 3, judul: "Cari dan saring", layar: "detail", bilah: "lp", lama: 2.6, sorot: [["cari", "Cari nama atau isi ucapan"], ["saring", "Saringan"]] },
  { tahap: 4, judul: "Tombol tiap ucapan", layar: "ucapan", bilah: "lp", lama: 2.2, sorot: [["alatDewi", "Balas, Ubah teks, Sembunyikan, Hapus"]] },
  { tahap: 4, judul: "Balas", layar: "ucapan", bilah: "lp", lama: 1.4, sorot: [["balas", "Balas"]], ketuk: "balas" },
  { tahap: 4, layar: "balas", bilah: "lp", lama: 2.4, sorot: [["kolom", "Balasan atas nama mempelai"], ["simpan", "Simpan balasan"]], ketuk: "simpan" },
  { tahap: 4, layar: "dibalas", bilah: "lp", lama: 2.4, sorot: [["balasan", "Tampil di undangan"]] },
  { tahap: 5, judul: "Sembunyikan", layar: "ucapan-2", bilah: "lp", lama: 1.8, sorot: [["sembunyi", "Sembunyikan"]], ketuk: "sembunyi" },
  { tahap: 5, layar: "disembunyikan", bilah: "lp", lama: 2.6, sorot: [["label", "Tidak tampil di undangan"], ["tampilkan", "Tampilkan untuk mengembalikan"]] },
  { tahap: 6, judul: "Centang beberapa", layar: "pilih", bilah: "lp", lama: 3.2, sorot: [[gabung(k("pilih", "sari"), k("pilih", "surya")), "Centang"], ["bar", "Aksi sekaligus"]] },
  { tahap: 7, judul: "Unduh daftar tamu (CSV)", layar: "tools", bilah: "lp", lama: 2.4, sorot: [[CARI, "Isi CSV ikut pencarian dan saringan"], ["csv", "Unduh daftar tamu (CSV)"]], ketuk: "csv" },
] });
export const { JUDUL, DURASI } = V;
export const NkBukuTamu = V.Komponen;
