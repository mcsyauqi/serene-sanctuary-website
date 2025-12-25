"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function TermsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest-green text-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-6xl font-medium mb-4"
          >
            Syarat & Ketentuan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/80"
          >
            Terakhir diperbarui: Desember 2024
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <AnimatedSection className="py-16 md:py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="prose prose-lg max-w-none">
            <div className="bg-white p-8 md:p-12 space-y-8">
              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">1. Penerimaan Ketentuan</h2>
                <p className="text-charcoal/70">
                  Dengan mengakses dan menggunakan layanan Serene Sanctuary, Anda menyetujui
                  untuk terikat oleh Syarat & Ketentuan ini. Jika Anda tidak setuju dengan
                  ketentuan ini, mohon untuk tidak menggunakan layanan kami.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">2. Reservasi & Pembayaran</h2>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li>Reservasi dianggap dikonfirmasi setelah menerima pembayaran deposit atau jaminan kartu kredit.</li>
                  <li>Deposit minimum 50% diperlukan untuk mengamankan reservasi.</li>
                  <li>Sisa pembayaran harus dilunasi 7 hari sebelum tanggal check-in.</li>
                  <li>Harga dapat berubah tanpa pemberitahuan sebelumnya untuk reservasi baru.</li>
                  <li>Pajak dan biaya layanan sebesar 21% akan ditambahkan ke semua tagihan.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">3. Kebijakan Pembatalan</h2>
                <div className="bg-warm-beige p-6 rounded-lg mb-4">
                  <h3 className="font-semibold text-charcoal mb-2">Pembatalan Gratis</h3>
                  <p className="text-charcoal/70">Lebih dari 14 hari sebelum check-in: Pengembalian penuh</p>
                </div>
                <div className="bg-warm-beige p-6 rounded-lg mb-4">
                  <h3 className="font-semibold text-charcoal mb-2">Pembatalan Terlambat</h3>
                  <p className="text-charcoal/70">7-14 hari sebelum check-in: Dikenakan biaya 1 malam</p>
                </div>
                <div className="bg-warm-beige p-6 rounded-lg">
                  <h3 className="font-semibold text-charcoal mb-2">Pembatalan Mendadak</h3>
                  <p className="text-charcoal/70">Kurang dari 7 hari atau no-show: Dikenakan biaya penuh</p>
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">4. Check-in & Check-out</h2>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li><strong>Check-in:</strong> Mulai pukul 15.00 WIB</li>
                  <li><strong>Check-out:</strong> Maksimal pukul 11.00 WIB</li>
                  <li>Early check-in tersedia mulai pukul 12.00 dengan biaya tambahan 50% tarif malam</li>
                  <li>Late check-out hingga pukul 14.00 dengan biaya tambahan 50% tarif malam</li>
                  <li>Late check-out setelah pukul 14.00 dikenakan biaya 1 malam penuh</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">5. Kebijakan Anak-anak</h2>
                <p className="text-charcoal/70">
                  Anak-anak segala usia diperbolehkan menginap. Anak di bawah 6 tahun menginap
                  gratis dengan menggunakan tempat tidur yang ada. Tempat tidur tambahan tersedia
                  dengan biaya Rp 500.000 per malam.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">6. Kebijakan Hewan Peliharaan</h2>
                <p className="text-charcoal/70">
                  Demi menjaga ekosistem alam dan kenyamanan semua tamu, hewan peliharaan
                  tidak diperbolehkan di area resort kecuali hewan pemandu resmi.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">7. Peraturan Resort</h2>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li>Dilarang merokok di semua area indoor dan area tertentu outdoor</li>
                  <li>Jam tenang berlaku dari pukul 22.00 hingga 07.00</li>
                  <li>Tamu bertanggung jawab atas kerusakan yang disebabkan selama menginap</li>
                  <li>Aktivitas ilegal tidak diperbolehkan di properti</li>
                  <li>Penggunaan drone memerlukan izin tertulis dari manajemen</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">8. Fasilitas Spa & Wellness</h2>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li>Reservasi spa diperlukan minimal 24 jam sebelumnya</li>
                  <li>Pembatalan perawatan spa kurang dari 4 jam dikenakan biaya 50%</li>
                  <li>Tamu harus berusia minimal 16 tahun untuk perawatan spa tertentu</li>
                  <li>Harap informasikan kondisi kesehatan atau alergi sebelum perawatan</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">9. Tanggung Jawab</h2>
                <p className="text-charcoal/70">
                  Serene Sanctuary tidak bertanggung jawab atas kehilangan atau kerusakan
                  barang pribadi tamu. Brankas tersedia di setiap akomodasi untuk barang
                  berharga. Asuransi perjalanan sangat disarankan.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">10. Force Majeure</h2>
                <p className="text-charcoal/70">
                  Resort tidak bertanggung jawab atas kegagalan memenuhi kewajiban akibat
                  keadaan di luar kendali kami, termasuk bencana alam, pandemi, atau gangguan
                  sipil. Dalam keadaan tersebut, kami akan menawarkan pengembalian dana atau
                  penjadwalan ulang.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">11. Perubahan Ketentuan</h2>
                <p className="text-charcoal/70">
                  Kami berhak mengubah Syarat & Ketentuan ini kapan saja. Perubahan akan
                  berlaku segera setelah dipublikasikan di situs web kami.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">12. Hukum yang Berlaku</h2>
                <p className="text-charcoal/70">
                  Syarat & Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum
                  Republik Indonesia. Setiap perselisihan akan diselesaikan melalui
                  arbitrase di Jakarta.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">13. Hubungi Kami</h2>
                <p className="text-charcoal/70">
                  Untuk pertanyaan tentang Syarat & Ketentuan:
                </p>
                <div className="mt-4 p-4 bg-warm-beige">
                  <p className="text-charcoal font-semibold">Tim Legal</p>
                  <p className="text-charcoal/70">Email: legal@serenesanctuary.com</p>
                  <p className="text-charcoal/70">Telepon: +62 812 3456 7890</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
