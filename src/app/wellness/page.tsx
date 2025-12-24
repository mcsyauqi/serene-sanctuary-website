"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { wellnessServices, wellnessFacilities } from "@/data/content";

export default function WellnessPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80"
            alt="Wellness & Spa"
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
            Wellness & Spa
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Pulihkan Keseimbangan Anda
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90"
          >
            Sanctuary holistik untuk pikiran, tubuh, dan jiwa
          </motion.p>
        </div>
      </section>

      {/* Introduction */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                The Sanctuary Spa
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Penyembuhan Melalui Alam
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Spa berpenghargaan kami terinspirasi dari tradisi penyembuhan kuno
                dan alam di sekitar kami. Setiap perawatan menggunakan bahan-bahan
                organik dari sumber lokal dan praktik berkelanjutan.
              </p>
              <p className="text-charcoal/70 mb-8">
                Terletak di tengah hutan yang tenang, spa kami menampilkan ruang
                perawatan indoor-outdoor, kolam termal, dan ruang meditasi yang
                dirancang untuk harmoni dengan alam.
              </p>
              <Button href="/booking" variant="primary">
                Pesan Perawatan
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] relative">
                <Image
                  src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80"
                  alt="Ruang perawatan spa"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-sage/30 -z-10" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Facilities */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Fasilitas Spa"
            title="Ruang untuk Pembaruan"
            description="Jelajahi fasilitas wellness kami yang dirancang untuk relaksasi dan peremajaan mendalam."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wellnessFacilities.map((facility, index) => (
              <motion.div
                key={facility.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={facility.image}
                    alt={facility.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-charcoal mb-2">
                    {facility.name}
                  </h3>
                  <p className="text-charcoal/60 text-sm">{facility.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Treatments */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Perawatan"
            title="Pengalaman Signature"
            description="Setiap perawatan adalah perjalanan pemulihan menggunakan botanical organik dan teknik kuno."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {wellnessServices.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 flex justify-between items-start"
              >
                <div className="flex-1">
                  <span className="text-xs uppercase tracking-wider text-terracotta">
                    {service.category}
                  </span>
                  <h3 className="font-heading text-xl text-charcoal mt-1 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-charcoal/60 text-sm mb-3">{service.description}</p>
                  <span className="text-sm text-charcoal/50">{service.duration}</span>
                </div>
                <div className="text-right ml-6">
                  <span className="font-heading text-2xl text-forest-green">
                    Rp {service.price.toLocaleString('id-ID')}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <FadeIn className="text-center mt-12">
            <Button href="/booking" variant="primary">
              Pesan Perawatan
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* Daily Wellness */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Program Harian"
            title="Wellness Gratis"
            description="Semua tamu menikmati akses ke aktivitas wellness harian kami."
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { time: "06.30", activity: "Yoga Matahari Terbit", location: "Dek Gunung" },
              { time: "08.00", activity: "Meditasi Terpandu", location: "Taman Zen" },
              { time: "10.00", activity: "Jalan Mandi Hutan", location: "Jalur Alam" },
              { time: "16.00", activity: "Sound Healing", location: "Paviliun Meditasi" },
            ].map((item, index) => (
              <motion.div
                key={item.activity}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 p-6 text-center"
              >
                <span className="text-terracotta text-sm font-semibold">{item.time}</span>
                <h3 className="font-heading text-xl mt-2 mb-1">{item.activity}</h3>
                <p className="text-white/70 text-sm">{item.location}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
