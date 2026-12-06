import type { Metadata } from 'next';
import Link from 'next/link';
import { PageContainer, PageHeader } from '@/components/layout/page-header';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi & Perlindungan Data | VIEGUARD',
  description:
    'Ketentuan privasi, persetujuan pelanggan, dan kebijakan perlindungan data pribadi pada layanan VIEGUARD.',
};

const DATA_COLLECTED = [
  {
    label: 'Data Identitas & Kontak',
    detail:
      'Nama lengkap, nama sekolah atau instansi, alamat email, nomor telepon/WhatsApp, dan alamat pengiriman.',
  },
  {
    label: 'Data Pesanan & Ukuran',
    detail:
      'Detail produk yang dipesan atau disewa, jadwal penggunaan, serta daftar ukuran anggota (roster) untuk kebutuhan produksi seragam.',
  },
  {
    label: 'Materi Desain Custom',
    detail:
      'File referensi, sketsa, atau catatan desain yang Anda unggah atau kirimkan melalui pusat konsultasi desain.',
  },
  {
    label: 'Data Sesi Teknis',
    detail:
      'Cookie sesi yang diperlukan agar Anda tetap masuk ke akun dan menyimpan isi keranjang belanja selama menggunakan situs.',
  },
];

const DATA_PURPOSES = [
  'Memverifikasi akun, memproses pesanan pembelian, pesanan custom, dan penyewaan busana.',
  'Meninjau kelayakan desain serta berkomunikasi terkait konfirmasi ukuran, jadwal produksi, dan pengiriman.',
  'Memberikan informasi status pesanan, pengingat pengembalian sewa, dan layanan bantuan pelanggan.',
  'Meningkatkan kualitas layanan dan keamanan sistem situs web VIEGUARD.',
];

const CUSTOMER_RIGHTS = [
  'Melihat dan memperbarui informasi profil akun Anda secara langsung melalui halaman profil.',
  'Meminta koreksi atas data pesanan atau identitas yang tidak akurat sebelum proses produksi dimulai.',
  'Mengajukan permintaan penghapusan data pribadi setelah seluruh kewajiban transaksi atau penyewaan selesai.',
];

export default function PrivacyPage() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-4xl pb-16">
        <PageHeader
          eyebrow="Bantuan & Info"
          title="Kebijakan Privasi & Perlindungan Data Pelanggan"
          description="Terakhir diperbarui: Desember 2026"
        />

        <article className="space-y-8 rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-10">
          <div className="rounded-lg border-l-4 border-primary-deep bg-beige-soft px-5 py-4 text-sm leading-relaxed text-ink">
            <strong>Persetujuan Pelanggan:</strong> Dengan mengakses situs web, mendaftarkan akun, mengajukan
            konsultasi desain, atau melakukan pemesanan dan penyewaan di VIEGUARD, Anda menyatakan telah membaca,
            memahami, serta menyetujui persyaratan dan kebijakan perlindungan data yang diuraikan pada halaman ini.
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary-deep">1. Data yang Kami Kumpulkan</h2>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
              Untuk memproses pesanan seragam, pesanan custom, maupun penyewaan busana dan perlengkapan drum band,
              VIEGUARD mengumpulkan data berikut secara langsung dari Anda:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft sm:text-base">
              {DATA_COLLECTED.map((item) => (
                <li key={item.label}>
                  <strong className="text-ink">{item.label}:</strong> {item.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary-deep">2. Tujuan Penggunaan Data</h2>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
              Data yang Anda berikan digunakan secara terbatas untuk kepentingan layanan berikut:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft sm:text-base">
              {DATA_PURPOSES.map((purpose) => (
                <li key={purpose}>{purpose}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary-deep">3. Perlindungan & Penyimpanan Data</h2>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
              VIEGUARD menjaga kerahasiaan data pribadi pelanggan dengan menerapkan pembatasan akses internal sehingga
              data hanya dapat diakses oleh pihak admin atau tim produksi yang berwenang. Data disimpan selama akun Anda
              aktif atau selama diperlukan untuk menyelesaikan kewajiban transaksi dan layanan purnajual.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary-deep">4. Pembagian Data kepada Pihak Ketiga</h2>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
              Kami tidak menjual, menyewakan, atau memperdagangkan data pribadi pelanggan kepada pihak mana pun.
              Informasi pengiriman (seperti nama penerima, nomor kontak, dan alamat) hanya dibagikan kepada mitra
              ekspedisi atau pihak terkait apabila diperlukan untuk menyelesaikan pengiriman pesanan Anda.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary-deep">5. Hak Pelanggan</h2>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">Anda berhak untuk:</p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft sm:text-base">
              {CUSTOMER_RIGHTS.map((right) => (
                <li key={right}>{right}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-primary-deep">6. Perubahan Ketentuan & Hubungi Kami</h2>
            <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
              VIEGUARD dapat memperbarui kebijakan ini sewaktu-waktu menyesuaikan perkembangan layanan atau ketentuan
              hukum yang berlaku. Apabila Anda memiliki pertanyaan mengenai kebijakan perlindungan data ini, silakan
              hubungi kami melalui:
            </p>
            <div className="rounded-xl border border-line bg-canvas p-4 text-sm leading-relaxed text-ink-soft">
              <p className="font-bold text-ink">VIEGUARD</p>
              <p>Jl. Gurame III No.33, RT.01/RW.01, Bambu Apus, Kec. Pamulang, Kota Tangerang Selatan, Banten 15415</p>
              <p className="pt-1">
                Butuh bantuan lebih lanjut? Kunjungi{' '}
                <Link href="/chat" className="font-semibold text-primary-deep underline hover:text-primary">
                  Pusat Konsultasi Desain
                </Link>
                .
              </p>
            </div>
          </section>
        </article>
      </div>
    </PageContainer>
  );
}
