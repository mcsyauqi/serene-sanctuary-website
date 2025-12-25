"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function PrivacyPage() {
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
            Kebijakan Privasi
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
                <h2 className="font-heading text-2xl text-charcoal mb-4">1. Pendahuluan</h2>
                <p className="text-charcoal/70">
                  Serene Sanctuary (&quot;kami&quot;, &quot;resort&quot;) berkomitmen untuk melindungi privasi Anda.
                  Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan,
                  mengungkapkan, dan melindungi informasi pribadi Anda ketika Anda mengunjungi
                  situs web kami atau menggunakan layanan kami.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">2. Informasi yang Kami Kumpulkan</h2>
                <p className="text-charcoal/70 mb-4">Kami mengumpulkan beberapa jenis informasi:</p>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li><strong>Informasi Identitas:</strong> Nama, alamat email, nomor telepon, alamat pengiriman</li>
                  <li><strong>Informasi Reservasi:</strong> Tanggal menginap, preferensi kamar, permintaan khusus</li>
                  <li><strong>Informasi Pembayaran:</strong> Detail kartu kredit (diproses secara aman melalui pihak ketiga)</li>
                  <li><strong>Informasi Teknis:</strong> Alamat IP, jenis browser, perangkat yang digunakan</li>
                  <li><strong>Preferensi:</strong> Pilihan makanan, alergi, kebutuhan khusus untuk memastikan kenyamanan Anda</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">3. Cara Kami Menggunakan Informasi</h2>
                <p className="text-charcoal/70 mb-4">Informasi Anda digunakan untuk:</p>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li>Memproses dan mengelola reservasi Anda</li>
                  <li>Menyediakan dan mempersonalisasi layanan kami</li>
                  <li>Berkomunikasi dengan Anda tentang reservasi dan penawaran</li>
                  <li>Meningkatkan pengalaman tamu dan layanan kami</li>
                  <li>Memenuhi kewajiban hukum dan peraturan</li>
                  <li>Mengirimkan newsletter (dengan persetujuan Anda)</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">4. Berbagi Informasi</h2>
                <p className="text-charcoal/70">
                  Kami tidak menjual informasi pribadi Anda. Kami hanya berbagi informasi dengan:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70 mt-4">
                  <li>Penyedia layanan yang membantu operasi kami (pemroses pembayaran, layanan email)</li>
                  <li>Mitra terpercaya untuk layanan yang Anda minta (spa, tur, transportasi)</li>
                  <li>Otoritas hukum jika diwajibkan oleh hukum</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">5. Keamanan Data</h2>
                <p className="text-charcoal/70">
                  Kami menerapkan langkah-langkah keamanan teknis dan organisasi untuk melindungi
                  informasi Anda, termasuk enkripsi SSL, akses terbatas, dan audit keamanan rutin.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">6. Hak Anda</h2>
                <p className="text-charcoal/70 mb-4">Anda memiliki hak untuk:</p>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbaiki informasi yang tidak akurat</li>
                  <li>Meminta penghapusan data Anda</li>
                  <li>Menolak penggunaan data untuk pemasaran</li>
                  <li>Menarik persetujuan kapan saja</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">7. Penyimpanan Data</h2>
                <p className="text-charcoal/70">
                  Kami menyimpan informasi pribadi Anda selama diperlukan untuk tujuan yang
                  dijelaskan dalam kebijakan ini atau sesuai yang diwajibkan oleh hukum.
                  Data reservasi disimpan selama 7 tahun untuk keperluan akuntansi.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">8. Perubahan Kebijakan</h2>
                <p className="text-charcoal/70">
                  Kami dapat memperbarui kebijakan ini dari waktu ke waktu. Perubahan signifikan
                  akan diberitahukan melalui email atau pemberitahuan di situs web kami.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">9. Hubungi Kami</h2>
                <p className="text-charcoal/70">
                  Untuk pertanyaan tentang kebijakan privasi atau permintaan terkait data Anda:
                </p>
                <div className="mt-4 p-4 bg-warm-beige">
                  <p className="text-charcoal font-semibold">Data Protection Officer</p>
                  <p className="text-charcoal/70">Email: privacy@serenesanctuary.com</p>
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
