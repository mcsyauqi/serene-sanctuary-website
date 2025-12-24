"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { sustainabilityStats } from "@/data/content";

export default function SustainabilityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
            alt="Keberlanjutan"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-charcoal/40" />
        </div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm uppercase tracking-[0.3em] mb-4"
          >
            Komitmen Kami
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Kemewahan Berkelanjutan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90"
          >
            Kemewahan sejati berarti meninggalkan dunia lebih baik dari yang kita temukan
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <AnimatedSection className="py-16 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {sustainabilityStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <span className="font-heading text-4xl md:text-5xl block mb-2">
                  {stat.value}
                </span>
                <span className="font-semibold block mb-1">{stat.label}</span>
                <span className="text-sm text-white/70">{stat.description}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Our Approach */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Filosofi Kami
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Hidup Selaras dengan Alam
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Sejak awal kami membayangkan Serene Sanctuary, keberlanjutan menjadi
                inti dari setiap keputusan. Kami percaya bahwa kemewahan dan
                tanggung jawab lingkungan bukan hanya kompatibel—melainkan tak
                terpisahkan.
              </p>
              <p className="text-charcoal/70 mb-8">
                Properti seluas 200 hektar kami berfungsi sebagai model untuk wisata
                regeneratif, menunjukkan bahwa perhotelan dapat secara aktif
                memulihkan dan melindungi ekosistem alam sambil memberikan
                pengalaman tamu yang luar biasa.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&q=80"
                  alt="Konservasi hutan"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Initiatives */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Inisiatif Kami"
            title="Membuat Perubahan"
            description="Jelajahi program dan praktik yang memandu perjalanan keberlanjutan kami."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "☀️",
                title: "Energi Terbarukan",
                description:
                  "100% energi kami berasal dari panel surya dan sistem mikro-hidro di lokasi, menjadikan kami sepenuhnya netral karbon dalam operasi.",
              },
              {
                icon: "💧",
                title: "Konservasi Air",
                description:
                  "Sistem pemanenan air hujan, daur ulang air abu-abu, dan filtrasi alami mengurangi jejak air kami sebesar 80%.",
              },
              {
                icon: "🌱",
                title: "Pertanian Organik",
                description:
                  "Pertanian regeneratif seluas 8 hektar kami memasok 85% kebutuhan dapur sambil memulihkan kesehatan tanah dan keanekaragaman hayati.",
              },
              {
                icon: "🚫",
                title: "Zero Waste",
                description:
                  "Pengomposan komprehensif, daur ulang, dan praktik ekonomi sirkular mengalihkan 95% limbah dari tempat pembuangan akhir.",
              },
              {
                icon: "🦋",
                title: "Konservasi Satwa Liar",
                description:
                  "Koridor terlindungi dan restorasi habitat mendukung lebih dari 50 spesies satwa liar asli di properti kami.",
              },
              {
                icon: "🏘️",
                title: "Kemitraan Komunitas",
                description:
                  "Kami bermitra dengan pengrajin lokal dan mendukung inisiatif komunitas, menjaga manfaat pariwisata tetap di dalam wilayah.",
              },
            ].map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <span className="text-4xl mb-4 block">{initiative.icon}</span>
                <h3 className="font-heading text-xl text-charcoal mb-3">
                  {initiative.title}
                </h3>
                <p className="text-charcoal/60 text-sm">{initiative.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Certifications */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
              Pengakuan
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
              Sertifikasi & Penghargaan
            </h2>
            <p className="text-charcoal/70 text-lg mb-12">
              Komitmen kami terhadap keberlanjutan telah diakui oleh organisasi
              lingkungan terkemuka di seluruh dunia.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "LEED Platinum Certified",
              "Green Globe Certified",
              "EarthCheck Gold",
              "B Corp Certified",
            ].map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-warm-beige flex items-center justify-center"
              >
                <span className="font-heading text-lg text-charcoal text-center">
                  {cert}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Get Involved */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Jadilah Bagian dari Perjalanan
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Menginap Anda di Serene Sanctuary secara langsung mendukung upaya
              konservasi kami. 5% dari setiap pemesanan dialokasikan untuk dana
              perlindungan lingkungan, mendukung program reboisasi dan
              perlindungan satwa liar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/booking" variant="secondary" size="lg">
                Pesan Menginap Anda
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-forest-green"
              >
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
