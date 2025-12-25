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

      {/* Signature Ritual */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Ritual Khas
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Perjalanan Pemulihan Serene
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Ritual khas kami selama 3 jam menggabungkan tradisi penyembuhan
                Nusantara dengan teknik spa modern untuk pengalaman transformatif yang mendalam.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { step: "1", title: "Ritual Pembersihan", desc: "Scrub garam laut dengan rempah-rempah lokal" },
                  { step: "2", title: "Pijat Tradisional", desc: "Teknik Jawa-Bali selama 90 menit" },
                  { step: "3", title: "Masker Tubuh", desc: "Lulur tradisional dengan kunyit dan kencur" },
                  { step: "4", title: "Meditasi Aromatik", desc: "Sesi mindfulness dengan essential oil lokal" },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <span className="w-8 h-8 bg-terracotta text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="font-semibold text-charcoal">{item.title}</h4>
                      <p className="text-charcoal/60 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <span className="font-heading text-3xl text-forest-green">
                  Rp 3.500.000
                </span>
                <span className="text-charcoal/50">/ orang</span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] relative">
                <Image
                  src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=80"
                  alt="Ritual Khas Serene"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-48 h-48 bg-terracotta/20 -z-10" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Wellness Retreats */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Retreat Intensif"
            title="Program Wellness Multi-Hari"
            description="Transformasi mendalam dengan program wellness terstruktur yang dipandu oleh ahli."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Detox & Rejuvenasi",
                duration: "3 Hari",
                description: "Program pembersihan tubuh dengan diet detox, terapi spa, dan aktivitas mindfulness.",
                includes: ["6x spa treatment", "Konsultasi nutrisi", "Semua makanan organik", "Yoga harian"],
                price: 12500000,
              },
              {
                name: "Stress Relief Retreat",
                duration: "5 Hari",
                description: "Lepaskan tekanan dengan fokus pada relaksasi mendalam dan pemulihan mental.",
                includes: ["10x spa treatment", "Sesi terapi", "Sound healing", "Meditasi privat"],
                price: 18500000,
              },
              {
                name: "Total Transformation",
                duration: "7 Hari",
                description: "Program intensif untuk perubahan gaya hidup menyeluruh dan lasting wellness.",
                includes: ["14x spa treatment", "Personal training", "Coaching wellness", "Follow-up program"],
                price: 28500000,
              },
            ].map((retreat, index) => (
              <motion.div
                key={retreat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <span className="inline-block px-3 py-1 bg-sage/30 text-forest-green text-xs uppercase tracking-wider mb-4">
                  {retreat.duration}
                </span>
                <h3 className="font-heading text-2xl text-charcoal mb-3">{retreat.name}</h3>
                <p className="text-charcoal/60 mb-6">{retreat.description}</p>
                <ul className="space-y-2 mb-6">
                  {retreat.includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-charcoal/70">
                      <span className="w-1.5 h-1.5 bg-terracotta rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-charcoal/10">
                  <span className="font-heading text-2xl text-forest-green">
                    Rp {retreat.price.toLocaleString('id-ID')}
                  </span>
                  <span className="text-charcoal/50 text-sm ml-2">/ orang</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Wellness Practitioners */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Tim Ahli"
            title="Praktisi Wellness Kami"
            description="Dipandu oleh profesional berpengalaman dari berbagai tradisi penyembuhan."
          />

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                name: "Dr. Made Surya",
                role: "Direktur Wellness",
                specialty: "Ayurveda & Holistic Medicine",
                image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
              },
              {
                name: "Ibu Dewi Ratna",
                role: "Senior Therapist",
                specialty: "Pijat Tradisional Jawa-Bali",
                image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
              },
              {
                name: "Pak Agus Wibowo",
                role: "Yoga Master",
                specialty: "Hatha & Vinyasa Yoga",
                image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80",
              },
              {
                name: "Dr. Sarah Chen",
                role: "Wellness Coach",
                specialty: "Mindfulness & Stress Management",
                image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
              },
            ].map((practitioner, index) => (
              <motion.div
                key={practitioner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={practitioner.image}
                    alt={practitioner.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-heading text-lg text-charcoal">{practitioner.name}</h3>
                <p className="text-terracotta text-sm mb-1">{practitioner.role}</p>
                <p className="text-charcoal/60 text-xs">{practitioner.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="py-20 md:py-28 bg-terracotta text-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-[0.2em] text-white/70">
              Cerita Tamu
            </span>
            <h2 className="font-heading text-4xl md:text-5xl mt-3">
              Transformasi Nyata
            </h2>
          </div>

          <div className="bg-white/10 p-8 md:p-12 text-center">
            <p className="text-xl md:text-2xl text-white/90 italic mb-8">
              &ldquo;Setelah 5 hari Stress Relief Retreat, saya merasa seperti orang baru.
              Tim wellness di sini benar-benar memahami kebutuhan saya dan merancang
              program yang sempurna. Saya pulang dengan ketenangan yang belum pernah
              saya rasakan sebelumnya.&rdquo;
            </p>
            <p className="font-semibold">Rina Mahardika</p>
            <p className="text-white/70 text-sm">CEO, Jakarta</p>
          </div>
        </div>
      </AnimatedSection>

      {/* Wellness Boutique */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80"
                  alt="Wellness Boutique"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Bawa Pulang
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Sanctuary Boutique
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Lanjutkan ritual wellness Anda di rumah dengan produk-produk pilihan
                kami. Semuanya dibuat dengan bahan alami dan teknik tradisional.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Essential oils blend khas Serene",
                  "Lulur dan scrub tradisional",
                  "Teh herbal organik",
                  "Aromatherapy candles",
                  "Yoga dan meditasi accessories",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-charcoal/70">
                    <span className="w-2 h-2 bg-terracotta rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant="primary">
                Kunjungi Boutique
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Mulai Perjalanan Wellness Anda
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Konsultasikan kebutuhan wellness Anda dengan tim ahli kami dan
              temukan program yang tepat untuk transformasi Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/booking" variant="secondary" size="lg">
                Pesan Treatment
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-forest-green"
              >
                Konsultasi Gratis
              </Button>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
