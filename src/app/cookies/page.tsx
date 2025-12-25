"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function CookiesPage() {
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
            Kebijakan Cookie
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
                <h2 className="font-heading text-2xl text-charcoal mb-4">Apa itu Cookie?</h2>
                <p className="text-charcoal/70">
                  Cookie adalah file teks kecil yang disimpan di perangkat Anda ketika Anda
                  mengunjungi situs web. Cookie membantu situs web mengingat preferensi Anda
                  dan meningkatkan pengalaman pengguna.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">Jenis Cookie yang Kami Gunakan</h2>

                <div className="space-y-6">
                  <div className="border-l-4 border-forest-green pl-4">
                    <h3 className="font-semibold text-charcoal mb-2">Cookie Esensial</h3>
                    <p className="text-charcoal/70 text-sm">
                      Diperlukan untuk fungsi dasar situs web seperti navigasi dan akses ke area aman.
                      Situs web tidak dapat berfungsi dengan baik tanpa cookie ini.
                    </p>
                  </div>

                  <div className="border-l-4 border-sage pl-4">
                    <h3 className="font-semibold text-charcoal mb-2">Cookie Preferensi</h3>
                    <p className="text-charcoal/70 text-sm">
                      Memungkinkan situs web mengingat pilihan Anda seperti bahasa atau wilayah
                      untuk memberikan pengalaman yang lebih personal.
                    </p>
                  </div>

                  <div className="border-l-4 border-terracotta pl-4">
                    <h3 className="font-semibold text-charcoal mb-2">Cookie Analitik</h3>
                    <p className="text-charcoal/70 text-sm">
                      Membantu kami memahami bagaimana pengunjung berinteraksi dengan situs web
                      dengan mengumpulkan informasi secara anonim.
                    </p>
                  </div>

                  <div className="border-l-4 border-warm-beige pl-4">
                    <h3 className="font-semibold text-charcoal mb-2">Cookie Pemasaran</h3>
                    <p className="text-charcoal/70 text-sm">
                      Digunakan untuk melacak pengunjung di seluruh situs web untuk menampilkan
                      iklan yang relevan dan menarik.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">Cookie Pihak Ketiga</h2>
                <p className="text-charcoal/70 mb-4">
                  Kami menggunakan layanan pihak ketiga yang mungkin menetapkan cookie mereka sendiri:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li><strong>Google Analytics:</strong> Untuk analisis trafik situs web</li>
                  <li><strong>Facebook Pixel:</strong> Untuk mengukur efektivitas iklan</li>
                  <li><strong>Hotjar:</strong> Untuk memahami perilaku pengguna</li>
                  <li><strong>Stripe:</strong> Untuk pemrosesan pembayaran yang aman</li>
                </ul>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">Mengelola Cookie</h2>
                <p className="text-charcoal/70 mb-4">
                  Anda dapat mengontrol dan mengelola cookie melalui pengaturan browser Anda:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-charcoal/70">
                  <li>Memblokir semua cookie</li>
                  <li>Hanya mengizinkan cookie tertentu</li>
                  <li>Menghapus cookie yang sudah tersimpan</li>
                  <li>Menerima notifikasi sebelum cookie disimpan</li>
                </ul>
                <p className="text-charcoal/70 mt-4">
                  <strong>Perhatian:</strong> Memblokir semua cookie dapat mempengaruhi fungsionalitas
                  situs web dan pengalaman pengguna Anda.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">Cara Mengubah Pengaturan Cookie</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-warm-beige p-4">
                    <h3 className="font-semibold text-charcoal mb-2">Chrome</h3>
                    <p className="text-charcoal/70 text-sm">
                      Settings → Privacy and Security → Cookies
                    </p>
                  </div>
                  <div className="bg-warm-beige p-4">
                    <h3 className="font-semibold text-charcoal mb-2">Firefox</h3>
                    <p className="text-charcoal/70 text-sm">
                      Settings → Privacy & Security → Cookies
                    </p>
                  </div>
                  <div className="bg-warm-beige p-4">
                    <h3 className="font-semibold text-charcoal mb-2">Safari</h3>
                    <p className="text-charcoal/70 text-sm">
                      Preferences → Privacy → Cookies
                    </p>
                  </div>
                  <div className="bg-warm-beige p-4">
                    <h3 className="font-semibold text-charcoal mb-2">Edge</h3>
                    <p className="text-charcoal/70 text-sm">
                      Settings → Cookies and Site Permissions
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">Pembaruan Kebijakan</h2>
                <p className="text-charcoal/70">
                  Kami dapat memperbarui Kebijakan Cookie ini dari waktu ke waktu untuk
                  mencerminkan perubahan dalam praktik kami atau untuk alasan operasional,
                  hukum, atau peraturan lainnya.
                </p>
              </section>

              <section>
                <h2 className="font-heading text-2xl text-charcoal mb-4">Hubungi Kami</h2>
                <p className="text-charcoal/70">
                  Jika Anda memiliki pertanyaan tentang penggunaan cookie kami:
                </p>
                <div className="mt-4 p-4 bg-warm-beige">
                  <p className="text-charcoal font-semibold">Tim Privasi</p>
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
