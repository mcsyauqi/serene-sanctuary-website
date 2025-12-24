"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { diningVenues } from "@/data/content";

export default function DiningPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            alt="Kuliner"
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
            Kuliner
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Nutrisi Tubuh & Jiwa
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Hidangan segar dari pertanian yang merayakan cita rasa lokal dan praktik berkelanjutan
          </motion.p>
        </div>
      </section>

      {/* Philosophy */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Filosofi Kami
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Dari Kebun Kami ke Meja Anda
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Di Serene Sanctuary, makan adalah bagian integral dari pengalaman
                wellness. Tim kuliner kami bekerja sama dengan pertanian organik
                kami untuk menciptakan hidangan yang menyehatkan tubuh dan jiwa.
              </p>
              <p className="text-charcoal/70 mb-8">
                Kami percaya pada kekuatan makanan untuk menyembuhkan dan
                menghubungkan. Setiap hidangan menampilkan bahan-bahan yang
                dipanen pada puncak kesegaran, disiapkan dengan teknik yang
                menjaga kebaikan alaminya.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "85%", label: "Bahan dari radius 50km" },
                  { value: "100%", label: "Produk organik" },
                  { value: "Nol", label: "Limbah makanan" },
                  { value: "Harian", label: "Panen segar" },
                ].map((stat, index) => (
                  <div key={stat.label} className="text-center">
                    <span className="font-heading text-3xl text-forest-green block">
                      {stat.value}
                    </span>
                    <span className="text-sm text-charcoal/60">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] relative">
                <Image
                  src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80"
                  alt="Produk organik segar"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-sage/30 -z-10" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Venues */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Tempat Makan"
            title="Tempat Bersantap"
            description="Setiap tempat menawarkan perjalanan kuliner unik dalam suasana yang dirancang untuk meningkatkan pengalaman bersantap Anda."
          />

          <div className="space-y-16">
            {diningVenues.map((venue, index) => (
              <motion.div
                key={venue.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={venue.image}
                      alt={venue.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <span className="text-sm uppercase tracking-wider text-terracotta">
                    {venue.cuisine}
                  </span>
                  <h3 className="font-heading text-3xl text-charcoal mt-2 mb-4">
                    {venue.name}
                  </h3>
                  <p className="text-charcoal/70 mb-4">{venue.description}</p>
                  <p className="text-sm text-charcoal/50 mb-4">
                    Jam Buka: {venue.hours}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {venue.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 bg-white text-xs text-charcoal/70"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <Button href="/booking" variant="outline">
                    Reservasi Meja
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Special Dining */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Acara Spesial"
            title="Pengalaman Makan Privat"
            description="Ciptakan kenangan tak terlupakan dengan pengalaman makan eksklusif kami."
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Makan Malam Rumah Pohon",
                description: "Bersantap di antara kanopi dengan menu degustasi khusus",
                price: "Mulai Rp 5.500.000 per pasangan",
              },
              {
                name: "Makan Malam Bintang",
                description: "Bersantap di ruang terbuka di bawah bintang dengan pilihan chef",
                price: "Mulai Rp 6.300.000 per pasangan",
              },
              {
                name: "Chef's Table",
                description: "Pengalaman makan interaktif dengan executive chef kami",
                price: "Mulai Rp 3.200.000 per orang",
              },
            ].map((experience, index) => (
              <motion.div
                key={experience.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 p-8 text-center"
              >
                <h3 className="font-heading text-2xl mb-3">{experience.name}</h3>
                <p className="text-white/70 mb-4">{experience.description}</p>
                <p className="text-terracotta font-semibold">{experience.price}</p>
              </motion.div>
            ))}
          </div>

          <FadeIn className="text-center mt-12">
            <Button
              href="/contact"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-forest-green"
            >
              Tanyakan Makan Privat
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* In-Room Dining */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
              In-Room Dining
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
              Bersantap di Sanctuary Anda
            </h2>
            <p className="text-charcoal/70 text-lg mb-8">
              Lebih suka bersantap di privasi akomodasi Anda? Menu in-room dining
              kami menampilkan hidangan segar yang sama dari pertanian, diantar
              ke pintu Anda. Tersedia jam 07.00 - 22.00 setiap hari.
            </p>
            <Button href="/booking" variant="primary">
              Lihat Menu In-Room
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
