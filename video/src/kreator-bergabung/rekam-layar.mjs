// node src/kreator-bergabung/rekam-layar.mjs  →  public/kreator-bergabung/layar/*.png (3x) dan layar.json. Semua layar =
// replika dasbor Scalev (replika.mjs); alat tangkap bersama di kreator-terima-undangan/rekam.mjs. CHROME=<path> untuk
// browser lain (bawaan: Chrome dari cache Playwright).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { favScalev } from "../../../anim/ui/kit.mjs";
import { rekam } from "../kreator-terima-undangan/rekam.mjs";
import { KOTAK_REPLIKA, REPLIKA } from "./replika.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const TAB = { kursi: { title: "Kursi Kreator · Nikahin", fav: favScalev }, gmail: { title: "Gmail" }, scalev: { title: "Scalev", fav: favScalev, active: true } };
await rekam({
  out: path.join(here, "..", "..", "public", "kreator-bergabung", "layar"), manifestPath: path.join(here, "layar.json"),
  bilah: { scalev: { tabs: [TAB.kursi, TAB.gmail, TAB.scalev], url: "app.scalev.com/dashboard" } }, replika: REPLIKA, kotak: KOTAK_REPLIKA,
});
