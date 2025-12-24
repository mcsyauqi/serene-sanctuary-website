"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { experiences } from "@/data/content";

const categories = ["Semua", "Wellness", "Petualangan", "Kuliner"];

export default function ExperiencesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
            alt="Pengalaman"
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
            Pengalaman
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Momen Terkurasi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Temukan pengalaman luar biasa yang menghubungkan Anda dengan alam, budaya, dan diri sendiri
          </motion.p>
        </div>
      </section>

      {/* Experiences Grid */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 text-sm tracking-wide border border-charcoal/20 hover:border-forest-green hover:bg-forest-green hover:text-white transition-colors"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={experience.image}
                    alt={experience.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-xs uppercase tracking-wider text-forest-green">
                    {experience.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl text-charcoal mb-2">
                    {experience.name}
                  </h3>
                  <p className="text-charcoal/60 mb-4">{experience.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-charcoal/10">
                    <span className="text-sm text-charcoal/50">{experience.duration}</span>
                    <span className="font-heading text-xl text-forest-green">
                      Rp {experience.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <Button href="/booking" variant="outline" className="w-full mt-4">
                    Pesan Pengalaman
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Private Experiences */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80"
                  alt="Pengalaman privat"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Eksklusif
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Pengalaman Privat
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Ciptakan momen tak terlupakan dengan pengalaman privat eksklusif kami.
                Baik itu makan malam romantis di bawah bintang, sesi yoga privat saat
                matahari terbit, atau petualangan yang disesuaikan, tim kami akan
                merancang pengalaman sempurna untuk Anda.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Makan malam chef privat di lokasi unik",
                  "Retreat wellness yang dipersonalisasi",
                  "Itinerari petualangan yang disesuaikan",
                  "Pengalaman perayaan dan momen spesial",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-charcoal/70">
                    <span className="w-2 h-2 bg-terracotta rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant="primary">
                Tanyakan Pengalaman Privat
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Virtual Tour CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Rasakan Sanctuary Kami Secara Virtual
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Ikuti tur virtual 360 derajat dari sanctuary kami dan jelajahi
              akomodasi, fasilitas spa, dan lingkungan alam dari mana saja
              di dunia.
            </p>
            <Button
              href="/gallery"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-forest-green"
            >
              Mulai Tur Virtual
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
