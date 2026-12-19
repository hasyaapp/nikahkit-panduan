// Daftar video panduan Remotion. Tambah video baru: folder src/<video>/ (naskah.js, Video.jsx), aset di public/<video>/.
// Kirim undangan: satu video, dua tata letak (ui/dasar.js TATA): tegak untuk Shorts/TikTok/Reels, lanskap untuk YouTube dan
// panduan. Video Kreator (Chrome di MacBook): lanskap saja.
import { Composition } from "remotion";
import { FPS, TATA } from "./ui/dasar";
import { DURASI, KirimUndangan } from "./kirim-undangan/Video";
import { DURASI as DURASI_MINTA_KURSI, KreatorMintaKursi } from "./kreator-minta-kursi/Video";
import { DURASI as DURASI_TERIMA_UNDANGAN, KreatorTerimaUndangan } from "./kreator-terima-undangan/Video";
import { DURASI as DURASI_BERGABUNG, KreatorBergabung } from "./kreator-bergabung/Video";
import { DURASI as DURASI_KREATOR_PASANG, KreatorPasang } from "./kreator-pasang/Video";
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
import { DURASI as DURASI_PANDUAN_KREATOR, PanduanKreatorNikahin } from "./panduan-kreator-nikahin/Video";
import { DURASI as DURASI_NK_TERBITKAN_CEK_HP, NkTerbitkanCekHp } from "./nk-terbitkan-cek-hp/Video";
import { DURASI as DURASI_NK_DOMAIN_SENDIRI, NkDomainSendiri } from "./nk-domain-sendiri/Video";
import { DURASI as DURASI_NK_PROFIL_MEREK, NkProfilMerek } from "./nk-profil-merek/Video";
import { DURASI as DURASI_NK_STAFF_PENERIMA_TAMU, NkStaffPenerimaTamu } from "./nk-staff-penerima-tamu/Video";
import { DURASI as DURASI_NK_MUSIK, NkMusik } from "./nk-musik/Video";
import { DURASI as DURASI_NK_LAPISAN, NkLapisan } from "./nk-lapisan/Video";
import { DURASI as DURASI_NK_KENALI_EDITOR, NkKenaliEditor } from "./nk-kenali-editor/Video";
import { DURASI as DURASI_NK_PILIH_TEMPLATE, NkPilihTemplate } from "./nk-pilih-template/Video";
import { DURASI as DURASI_NK_IZIN_DOMAIN, NkIzinDomain } from "./nk-izin-domain/Video";
import { DURASI as DURASI_NK_DASHBOARD_PENGANTIN, NkDashboardPengantin } from "./nk-dashboard-pengantin/Video";
import { DURASI as DURASI_NK_KIRIM_UNDANGAN, NkKirimUndangan } from "./nk-kirim-undangan/Video";
import { DURASI as DURASI_PANDUAN_PASANGAN, PanduanPasanganDashboard } from "./panduan-pasangan-dashboard/Video";
import { DURASI as DURASI_NK_BAGIKAN_UNDANGAN, NkBagikanUndangan } from "./nk-bagikan-undangan/Video";
import { DURASI as DURASI_NK_PASANG_DASHBOARD, NkPasangDashboard } from "./nk-pasang-dashboard/Video";
import { DURASI as DURASI_NK_PIN_DASHBOARD, NkPinDashboard } from "./nk-pin-dashboard/Video";
import { DURASI as DURASI_NK_SERAHKAN_KE_PASANGAN, NkSerahkanKePasangan } from "./nk-serahkan-ke-pasangan/Video";
import { DURASI as DURASI_NK_HARI_H, NkHariH } from "./nk-hari-h/Video";
import { DURASI as DURASI_NK_ISI_MEMPELAI_ACARA, NkIsiMempelaiAcara } from "./nk-isi-mempelai-acara/Video";
import { DURASI as DURASI_NK_ISI_CERITA_GALERI, NkIsiCeritaGaleri } from "./nk-isi-cerita-galeri/Video";
import { DURASI as DURASI_NK_ISI_RSVP_HADIAH, NkIsiRsvpHadiah } from "./nk-isi-rsvp-hadiah/Video";
import { DURASI as DURASI_NK_FOTO_DAN_MEDIA, NkFotoDanMedia } from "./nk-foto-dan-media/Video";
import { DURASI as DURASI_NK_HUBUNGKAN_SCALEV, NkHubungkanScalev } from "./nk-hubungkan-scalev/Video";
import { DURASI as DURASI_NK_BUAT_HALAMAN, NkBuatHalaman } from "./nk-buat-halaman/Video";
import { DURASI as DURASI_NK_SIMPAN_TERBITKAN, NkSimpanTerbitkan } from "./nk-simpan-terbitkan/Video";
import { DURASI as DURASI_NK_UBAH_SLUG, NkUbahSlug } from "./nk-ubah-slug/Video";
import { DURASI as DURASI_NK_LANDING_PAGE, NkLandingPage } from "./nk-landing-page/Video";
import { DURASI as DURASI_NK_FORM_DATA_KLIEN, NkFormDataKlien } from "./nk-form-data-klien/Video";
import { DURASI as DURASI_NK_PESANAN_MASUK, NkPesananMasuk } from "./nk-pesanan-masuk/Video";
import { DURASI as DURASI_NK_ALUR_KERJA_KLIEN, NkAlurKerjaKlien } from "./nk-alur-kerja-klien/Video";
import { DURASI as DURASI_NK_PASANG_EKSTENSI, NkPasangEkstensi } from "./nk-pasang-ekstensi/Video";
import { DURASI as DURASI_NK_MASUK_GOOGLE, NkMasukGoogle } from "./nk-masuk-google/Video";
import { DURASI as DURASI_NK_PILIH_PAKET, NkPilihPaket } from "./nk-pilih-paket/Video";
import { DURASI as DURASI_NK_BAYAR_MEMBERSHIP, NkBayarMembership } from "./nk-bayar-membership/Video";
import { DURASI as DURASI_NK_GAYA, NkGaya } from "./nk-gaya/Video";
import { DURASI as DURASI_PANDUAN_MEMBER_NIKAHKIT, PanduanMemberNikahkit } from "./panduan-member-nikahkit/Video";
import { DURASI as DURASI_PANDUAN_MEMBER_JUALAN, PanduanMemberJualan } from "./panduan-member-jualan/Video";
import { DURASI as DURASI_NK_PRODUK_HARGA, NkProdukHarga } from "./nk-produk-harga/Video";
import { DURASI as DURASI_NK_TARIK_SALDO, NkTarikSaldo } from "./nk-tarik-saldo/Video";
import { DURASI as DURASI_NK_UPDATE_EKSTENSI, NkUpdateEkstensi } from "./nk-update-ekstensi/Video";
import { DURASI as DURASI_NK_AKUN_SCALEV, NkAkunScalev } from "./nk-akun-scalev/Video";
import { DURASI as DURASI_NK_UNDANGAN_KHUSUS, NkUndanganKhusus } from "./nk-undangan-khusus/Video";
import { DURASI as DURASI_NK_MENU_BANTUAN, NkMenuBantuan } from "./nk-menu-bantuan/Video";
import { DURASI as DURASI_NK_PELACAKAN, NkPelacakan } from "./nk-pelacakan/Video";
import { DURASI as DURASI_NK_PENGATURAN, NkPengaturan } from "./nk-pengaturan/Video";
import { DURASI as DURASI_NK_BERANDA, NkBeranda } from "./nk-beranda/Video";
import { DURASI as DURASI_NK_BUKU_TAMU, NkBukuTamu } from "./nk-buku-tamu/Video";
import { DURASI as DURASI_NK_IMPOR_CSV, NkImporCsv } from "./nk-impor-csv/Video";
import { DURASI as DURASI_NK_BINGKAI_STORY, NkBingkaiStory } from "./nk-bingkai-story/Video";
import { DURASI as DURASI_NK_EDIT_MANUAL_DIJEDA, NkEditManualDijeda } from "./nk-edit-manual-dijeda/Video";
import { DURASI as DURASI_NK_KLIK_DI_PRATINJAU, NkKlikDiPratinjau } from "./nk-klik-di-pratinjau/Video";
import { DURASI as DURASI_NK_URUNGKAN_KOSONGKAN, NkUrungkanKosongkan } from "./nk-urungkan-kosongkan/Video";
import { DURASI as DURASI_NK_THUMBNAIL_SOSMED, NkThumbnailSosmed } from "./nk-thumbnail-sosmed/Video";
import { DURASI as DURASI_PASANGAN_DASHBOARD, PasanganDashboard } from "./pasangan-dashboard/Video";
import { DURASI as DURASI_PASANGAN_HARI_H, PasanganHariH } from "./pasangan-hari-h/Video";
import { DURASI as DURASI_PASANGAN_KODE_STAFF, PasanganKodeStaff } from "./pasangan-kode-staff/Video";

export const Root = () => (
  <>
    <Composition id="KirimUndangan" component={KirimUndangan} defaultProps={{ format: "tegak" }} durationInFrames={DURASI} fps={FPS}
      width={TATA.tegak.W} height={TATA.tegak.H} />
    <Composition id="KirimUndanganLanskap" component={KirimUndangan} defaultProps={{ format: "lanskap" }} durationInFrames={DURASI} fps={FPS}
      width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorMintaKursi" component={KreatorMintaKursi} durationInFrames={DURASI_MINTA_KURSI} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorTerimaUndangan" component={KreatorTerimaUndangan} durationInFrames={DURASI_TERIMA_UNDANGAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorBergabung" component={KreatorBergabung} durationInFrames={DURASI_BERGABUNG} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="KreatorPasang" component={KreatorPasang} durationInFrames={DURASI_KREATOR_PASANG} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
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
    <Composition id="PanduanKreatorNikahin" component={PanduanKreatorNikahin} durationInFrames={DURASI_PANDUAN_KREATOR} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkTerbitkanCekHp" component={NkTerbitkanCekHp} durationInFrames={DURASI_NK_TERBITKAN_CEK_HP} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkDomainSendiri" component={NkDomainSendiri} durationInFrames={DURASI_NK_DOMAIN_SENDIRI} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkProfilMerek" component={NkProfilMerek} durationInFrames={DURASI_NK_PROFIL_MEREK} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkStaffPenerimaTamu" component={NkStaffPenerimaTamu} durationInFrames={DURASI_NK_STAFF_PENERIMA_TAMU} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkMusik" component={NkMusik} durationInFrames={DURASI_NK_MUSIK} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkLapisan" component={NkLapisan} durationInFrames={DURASI_NK_LAPISAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkKenaliEditor" component={NkKenaliEditor} durationInFrames={DURASI_NK_KENALI_EDITOR} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPilihTemplate" component={NkPilihTemplate} durationInFrames={DURASI_NK_PILIH_TEMPLATE} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkIzinDomain" component={NkIzinDomain} durationInFrames={DURASI_NK_IZIN_DOMAIN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkDashboardPengantin" component={NkDashboardPengantin} durationInFrames={DURASI_NK_DASHBOARD_PENGANTIN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkKirimUndangan" component={NkKirimUndangan} durationInFrames={DURASI_NK_KIRIM_UNDANGAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="PanduanPasanganDashboard" component={PanduanPasanganDashboard} durationInFrames={DURASI_PANDUAN_PASANGAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkBagikanUndangan" component={NkBagikanUndangan} durationInFrames={DURASI_NK_BAGIKAN_UNDANGAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPasangDashboard" component={NkPasangDashboard} durationInFrames={DURASI_NK_PASANG_DASHBOARD} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPinDashboard" component={NkPinDashboard} durationInFrames={DURASI_NK_PIN_DASHBOARD} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkSerahkanKePasangan" component={NkSerahkanKePasangan} durationInFrames={DURASI_NK_SERAHKAN_KE_PASANGAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkHariH" component={NkHariH} durationInFrames={DURASI_NK_HARI_H} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkIsiMempelaiAcara" component={NkIsiMempelaiAcara} durationInFrames={DURASI_NK_ISI_MEMPELAI_ACARA} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkIsiCeritaGaleri" component={NkIsiCeritaGaleri} durationInFrames={DURASI_NK_ISI_CERITA_GALERI} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkIsiRsvpHadiah" component={NkIsiRsvpHadiah} durationInFrames={DURASI_NK_ISI_RSVP_HADIAH} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkFotoDanMedia" component={NkFotoDanMedia} durationInFrames={DURASI_NK_FOTO_DAN_MEDIA} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkHubungkanScalev" component={NkHubungkanScalev} durationInFrames={DURASI_NK_HUBUNGKAN_SCALEV} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkBuatHalaman" component={NkBuatHalaman} durationInFrames={DURASI_NK_BUAT_HALAMAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkSimpanTerbitkan" component={NkSimpanTerbitkan} durationInFrames={DURASI_NK_SIMPAN_TERBITKAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkUbahSlug" component={NkUbahSlug} durationInFrames={DURASI_NK_UBAH_SLUG} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkLandingPage" component={NkLandingPage} durationInFrames={DURASI_NK_LANDING_PAGE} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkFormDataKlien" component={NkFormDataKlien} durationInFrames={DURASI_NK_FORM_DATA_KLIEN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPesananMasuk" component={NkPesananMasuk} durationInFrames={DURASI_NK_PESANAN_MASUK} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkAlurKerjaKlien" component={NkAlurKerjaKlien} durationInFrames={DURASI_NK_ALUR_KERJA_KLIEN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPasangEkstensi" component={NkPasangEkstensi} durationInFrames={DURASI_NK_PASANG_EKSTENSI} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkMasukGoogle" component={NkMasukGoogle} durationInFrames={DURASI_NK_MASUK_GOOGLE} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPilihPaket" component={NkPilihPaket} durationInFrames={DURASI_NK_PILIH_PAKET} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkBayarMembership" component={NkBayarMembership} durationInFrames={DURASI_NK_BAYAR_MEMBERSHIP} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkGaya" component={NkGaya} durationInFrames={DURASI_NK_GAYA} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="PanduanMemberNikahkit" component={PanduanMemberNikahkit} durationInFrames={DURASI_PANDUAN_MEMBER_NIKAHKIT} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="PanduanMemberJualan" component={PanduanMemberJualan} durationInFrames={DURASI_PANDUAN_MEMBER_JUALAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkProdukHarga" component={NkProdukHarga} durationInFrames={DURASI_NK_PRODUK_HARGA} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkTarikSaldo" component={NkTarikSaldo} durationInFrames={DURASI_NK_TARIK_SALDO} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkUpdateEkstensi" component={NkUpdateEkstensi} durationInFrames={DURASI_NK_UPDATE_EKSTENSI} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkAkunScalev" component={NkAkunScalev} durationInFrames={DURASI_NK_AKUN_SCALEV} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkUndanganKhusus" component={NkUndanganKhusus} durationInFrames={DURASI_NK_UNDANGAN_KHUSUS} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkMenuBantuan" component={NkMenuBantuan} durationInFrames={DURASI_NK_MENU_BANTUAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPelacakan" component={NkPelacakan} durationInFrames={DURASI_NK_PELACAKAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkPengaturan" component={NkPengaturan} durationInFrames={DURASI_NK_PENGATURAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkBeranda" component={NkBeranda} durationInFrames={DURASI_NK_BERANDA} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkBukuTamu" component={NkBukuTamu} durationInFrames={DURASI_NK_BUKU_TAMU} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkImporCsv" component={NkImporCsv} durationInFrames={DURASI_NK_IMPOR_CSV} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkBingkaiStory" component={NkBingkaiStory} durationInFrames={DURASI_NK_BINGKAI_STORY} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkEditManualDijeda" component={NkEditManualDijeda} durationInFrames={DURASI_NK_EDIT_MANUAL_DIJEDA} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkKlikDiPratinjau" component={NkKlikDiPratinjau} durationInFrames={DURASI_NK_KLIK_DI_PRATINJAU} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkUrungkanKosongkan" component={NkUrungkanKosongkan} durationInFrames={DURASI_NK_URUNGKAN_KOSONGKAN} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="NkThumbnailSosmed" component={NkThumbnailSosmed} durationInFrames={DURASI_NK_THUMBNAIL_SOSMED} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="PasanganDashboard" component={PasanganDashboard} durationInFrames={DURASI_PASANGAN_DASHBOARD} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="PasanganHariH" component={PasanganHariH} durationInFrames={DURASI_PASANGAN_HARI_H} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
    <Composition id="PasanganKodeStaff" component={PasanganKodeStaff} durationInFrames={DURASI_PASANGAN_KODE_STAFF} fps={FPS} width={TATA.lanskap.W} height={TATA.lanskap.H} />
  </>
);