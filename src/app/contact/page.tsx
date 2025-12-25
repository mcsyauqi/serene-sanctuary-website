"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt="Hubungi Kami"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-charcoal/40" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm uppercase tracking-[0.3em] mb-4"
          >
            Kontak
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium"
          >
            Hubungi Kami
          </motion.h1>
        </div>
      </section>

      {/* Contact Info & Form */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            {/* Contact Information */}
            <FadeIn>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Kami Siap Membantu
              </span>
              <h2 className="font-heading text-4xl text-charcoal mt-3 mb-8">
                Terhubung dengan Kami
              </h2>

              <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <LocationIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Lokasi</h3>
                    <p className="text-charcoal/60">
                      Jl. Hutan Damai No. 123
                      <br />
                      Lembang, Bandung Barat 40391
                      <br />
                      Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <PhoneIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Telepon</h3>
                    <p className="text-charcoal/60">
                      Reservasi: +62 812 3456 7890
                      <br />
                      Umum: +62 812 3456 7891
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <EmailIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Email</h3>
                    <p className="text-charcoal/60">
                      reservasi@serenesanctuary.com
                      <br />
                      info@serenesanctuary.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <ClockIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Jam Operasional</h3>
                    <p className="text-charcoal/60">
                      Reservasi: 24/7
                      <br />
                      Resepsionis: 06.00 - 23.00
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative aspect-[4/3] bg-warm-beige">
                <div className="absolute inset-0 flex items-center justify-center text-charcoal/40">
                  <div className="text-center">
                    <MapIcon />
                    <p className="mt-2 text-sm">Peta Interaktif</p>
                    <p className="text-xs">Integrasi Mapbox</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Contact Form */}
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 md:p-10 shadow-lg">
                <h3 className="font-heading text-2xl text-charcoal mb-6">
                  Kirim Pesan
                </h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        Nama Depan *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        Nama Belakang *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Telepon
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Subjek
                    </label>
                    <select className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors">
                      <option>Pertanyaan Umum</option>
                      <option>Reservasi</option>
                      <option>Spa & Wellness</option>
                      <option>Acara Privat</option>
                      <option>Pers & Media</option>
                      <option>Kemitraan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Pesan *
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors resize-none"
                      placeholder="Bagaimana kami dapat membantu Anda?"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full">
                    Kirim Pesan
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </AnimatedSection>

      {/* Weather Widget */}
      <AnimatedSection className="py-16 bg-warm-beige">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-8 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="font-heading text-2xl text-charcoal mb-2">
                  Cuaca Saat Ini
                </h3>
                <p className="text-charcoal/60">Di Serene Sanctuary</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <span className="text-5xl">☀️</span>
                </div>
                <div>
                  <span className="font-heading text-4xl text-charcoal">24°C</span>
                  <p className="text-charcoal/60 text-sm">Langit cerah</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-4xl text-charcoal text-center mb-12">
            Pertanyaan yang Sering Diajukan
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "Jam berapa check-in dan check-out?",
                a: "Check-in pukul 15.00 dan check-out pukul 11.00. Early check-in dan late check-out tersedia sesuai permintaan.",
              },
              {
                q: "Apakah tersedia transfer bandara?",
                a: "Ya, kami menyediakan transfer kendaraan listrik gratis dari bandara terdekat (45 menit) untuk menginap 3 malam atau lebih.",
              },
              {
                q: "Apakah anak-anak diperbolehkan?",
                a: "Kami menyambut anak-anak segala usia. Akomodasi keluarga dan program anak-anak kami memastikan pengalaman yang memperkaya untuk tamu yang lebih muda.",
              },
              {
                q: "Bagaimana kebijakan pembatalan?",
                a: "Pembatalan gratis hingga 14 hari sebelum kedatangan. Pembatalan dalam 14 hari dikenakan biaya satu malam.",
              },
              {
                q: "Apakah WiFi tersedia?",
                a: "WiFi berkecepatan tinggi gratis tersedia di semua akomodasi dan area publik. Kami juga menawarkan paket digital detox bagi mereka yang ingin memutuskan koneksi.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6"
              >
                <h3 className="font-semibold text-charcoal mb-2">{faq.q}</h3>
                <p className="text-charcoal/60">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Getting Here */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
              Cara Menuju Kami
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3">
              Petunjuk Arah
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "✈️",
                title: "Dari Bandara",
                details: [
                  "Bandara Husein Sastranegara (BDO): 45 menit",
                  "Bandara Kertajati (KJT): 1.5 jam",
                  "Transfer gratis untuk menginap 3+ malam",
                ],
              },
              {
                icon: "🚗",
                title: "Dengan Mobil",
                details: [
                  "Dari Jakarta via Tol Purbaleunyi: 2.5 jam",
                  "Dari pusat Bandung: 30 menit",
                  "Parkir gratis tersedia",
                ],
              },
              {
                icon: "🚌",
                title: "Transportasi Umum",
                details: [
                  "Shuttle dari Stasiun Bandung tersedia",
                  "Layanan penjemputan dari Terminal Leuwipanjang",
                  "Hubungi concierge untuk pengaturan",
                ],
              },
            ].map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <span className="text-4xl mb-4 block">{method.icon}</span>
                <h3 className="font-heading text-xl text-charcoal mb-4">{method.title}</h3>
                <ul className="space-y-2">
                  {method.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal/70">
                      <span className="w-1.5 h-1.5 bg-terracotta rounded-full mt-2" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Social Media */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm uppercase tracking-[0.2em] text-white/70">
            Ikuti Kami
          </span>
          <h2 className="font-heading text-4xl md:text-5xl mt-3 mb-6">
            Tetap Terhubung
          </h2>
          <p className="text-white/80 text-lg mb-12">
            Ikuti perjalanan kami dan dapatkan inspirasi untuk pelarian Anda berikutnya.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { name: "Instagram", handle: "@serenesanctuary", icon: "📸" },
              { name: "Facebook", handle: "Serene Sanctuary Resort", icon: "📘" },
              { name: "YouTube", handle: "Serene Sanctuary", icon: "🎬" },
              { name: "LinkedIn", handle: "Serene Sanctuary", icon: "💼" },
            ].map((social, index) => (
              <motion.a
                key={social.name}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 px-6 py-4 hover:bg-white/20 transition-colors"
              >
                <span className="text-2xl block mb-2">{social.icon}</span>
                <span className="font-semibold block">{social.name}</span>
                <span className="text-sm text-white/70">{social.handle}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Newsletter */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl text-charcoal mb-6">
            Berlangganan Newsletter
          </h2>
          <p className="text-charcoal/70 text-lg mb-8">
            Dapatkan penawaran eksklusif, tips wellness, dan berita terbaru
            langsung ke inbox Anda.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Alamat email Anda"
              className="flex-1 px-6 py-4 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-forest-green text-white font-semibold tracking-wide hover:bg-forest-green/90 transition-colors"
            >
              Berlangganan
            </button>
          </form>
          <p className="text-charcoal/50 text-sm mt-4">
            Kami menghormati privasi Anda. Berhenti berlangganan kapan saja.
          </p>
        </div>
      </AnimatedSection>
    </>
  );
}

function LocationIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  );
}
