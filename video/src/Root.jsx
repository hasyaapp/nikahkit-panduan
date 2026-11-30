// Daftar video panduan Remotion. Tambah video baru: folder src/<video>/ (naskah.js, Video.jsx), aset di public/<video>/.
// Kirim undangan: satu video, dua tata letak (ui/dasar.js TATA): tegak untuk Shorts/TikTok/Reels, lanskap untuk YouTube dan
// panduan. Video Kreator (Chrome di MacBook): lanskap saja.
import { Composition } from "remotion";
import { FPS, TATA } from "./ui/dasar";
import { DURASI, KirimUndangan } from "./kirim-undangan/Video";
import { DURASI as DURASI_MINTA_KURSI, KreatorMintaKursi } from "./kreator-minta-kursi/Video";
import { DURASI as DURASI_TERIMA_UNDANGAN, KreatorTerimaUndangan } from "./kreator-terima-undangan/Video";
import { DURASI as DURASI_BERGABUNG, KreatorBergabung } from "./kreator-bergabung/Video";
import { DURASI as DURASI_TEMPLATE_CANVA, KreatorTemplateCanva } from "./kreator-template-canva/Video";
import { DURASI as DURASI_BUAT_HALAMAN, KreatorBuatHalaman } from "./kreator-buat-halaman/Video";
import { DURASI as DURASI_MASUK, KreatorMasuk } from "./kreator-masuk/Video";

export const Root = () => (
  <>
    <Composition id="KirimUndangan" component={KirimUndangan} defaultProps={{ format: "tegak" }} durationInFrames={DURASI} fps={FPS}
      width={TATA.tegak.W} height={TATA.tegak.H} />
    <Composition id="KirimUndanganLanskap" component={KirimUndangan} defaultProps={{ format: "lanskap" }} durationInFrames={DURASI} fps={FPS}
      width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorMintaKursi" component={KreatorMintaKursi} durationInFrames={DURASI_MINTA_KURSI} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorTerimaUndangan" component={KreatorTerimaUndangan} durationInFrames={DURASI_TERIMA_UNDANGAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorBergabung" component={KreatorBergabung} durationInFrames={DURASI_BERGABUNG} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorTemplateCanva" component={KreatorTemplateCanva} durationInFrames={DURASI_TEMPLATE_CANVA} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorBuatHalaman" component={KreatorBuatHalaman} durationInFrames={DURASI_BUAT_HALAMAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorMasuk" component={KreatorMasuk} durationInFrames={DURASI_MASUK} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
  </>
);
