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
import { DURASI as DURASI_PROFIL_MEREK, KreatorProfilMerek } from "./kreator-profil-merek/Video";
import { DURASI as DURASI_BUAT_HALAMAN, KreatorBuatHalaman } from "./kreator-buat-halaman/Video";
import { DURASI as DURASI_MASUK, KreatorMasuk } from "./kreator-masuk/Video";
import { DURASI as DURASI_KOMISI, KreatorKomisi } from "./kreator-komisi/Video";
import { DURASI as DURASI_DASHBOARD_HP, KreatorDashboardHp } from "./kreator-dashboard-hp/Video";
import { DURASI as DURASI_TEMPLATE, KreatorTemplate } from "./kreator-template/Video";
import { DURASI as DURASI_ISI_PESANAN, KreatorIsiPesanan } from "./kreator-isi-pesanan/Video";
import { DURASI as DURASI_LANDING, KreatorLanding } from "./kreator-landing/Video";
import { DURASI as DURASI_KLIEN_BAYAR, KreatorKlienBayar } from "./kreator-klien-bayar/Video";
import { DURASI as DURASI_BUKU_TAMU, KreatorBukuTamu } from "./kreator-buku-tamu/Video";
import { DURASI as DURASI_TERBITKAN, KreatorTerbitkan } from "./kreator-terbitkan/Video";
import { DURASI as DURASI_SERAHKAN, KreatorSerahkan } from "./kreator-serahkan/Video";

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
    <Composition id="KreatorProfilMerek" component={KreatorProfilMerek} durationInFrames={DURASI_PROFIL_MEREK} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorBuatHalaman" component={KreatorBuatHalaman} durationInFrames={DURASI_BUAT_HALAMAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorMasuk" component={KreatorMasuk} durationInFrames={DURASI_MASUK} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorKomisi" component={KreatorKomisi} durationInFrames={DURASI_KOMISI} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorDashboardHp" component={KreatorDashboardHp} durationInFrames={DURASI_DASHBOARD_HP} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorTemplate" component={KreatorTemplate} durationInFrames={DURASI_TEMPLATE} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorIsiPesanan" component={KreatorIsiPesanan} durationInFrames={DURASI_ISI_PESANAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorLanding" component={KreatorLanding} durationInFrames={DURASI_LANDING} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorKlienBayar" component={KreatorKlienBayar} durationInFrames={DURASI_KLIEN_BAYAR} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorBukuTamu" component={KreatorBukuTamu} durationInFrames={DURASI_BUKU_TAMU} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorTerbitkan" component={KreatorTerbitkan} durationInFrames={DURASI_TERBITKAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorSerahkan" component={KreatorSerahkan} durationInFrames={DURASI_SERAHKAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
  </>
);
