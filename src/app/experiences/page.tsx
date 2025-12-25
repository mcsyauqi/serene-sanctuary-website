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

      {/* Seasonal Experiences */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Musiman"
            title="Pengalaman Sepanjang Tahun"
            description="Setiap musim membawa pengalaman unik di Serene Sanctuary."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                season: "Musim Hujan",
                months: "November - Maret",
                icon: "🌧️",
                experiences: ["Mandi air hujan di hutan", "Terapi petrichor", "Yoga indoor intensif"],
              },
              {
                season: "Musim Kering",
                months: "April - Oktober",
                icon: "☀️",
                experiences: ["Sunrise trekking", "Piknik di padang rumput", "Stargazing malam"],
              },
              {
                season: "Musim Bunga",
                months: "Mei - Juli",
                icon: "🌸",
                experiences: ["Flower walking tour", "Botanical workshop", "Garden meditation"],
              },
              {
                season: "Panen Raya",
                months: "Agustus - Oktober",
                icon: "🌾",
                experiences: ["Farm to table cooking", "Harvest festival", "Wine tasting lokal"],
              },
            ].map((item, index) => (
              <motion.div
                key={item.season}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6"
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="font-heading text-xl text-charcoal mb-1">{item.season}</h3>
                <p className="text-terracotta text-sm mb-4">{item.months}</p>
                <ul className="space-y-2">
                  {item.experiences.map((exp, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-charcoal/70">
                      <span className="w-1.5 h-1.5 bg-forest-green rounded-full" />
                      {exp}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Family Experiences */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/3] relative">
                <Image
                  src="https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=800&q=80"
                  alt="Pengalaman Keluarga"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-sage/30 -z-10" />
            </div>
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Untuk Keluarga
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Petualangan Bersama Keluarga
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Serene Sanctuary menyambut keluarga dengan berbagai aktivitas
                menyenangkan yang dirancang untuk semua usia. Ciptakan kenangan
                indah bersama orang-orang tersayang.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: "🏕️", title: "Camping Keluarga" },
                  { icon: "🎨", title: "Art & Craft Workshop" },
                  { icon: "🐦", title: "Bird Watching" },
                  { icon: "🌟", title: "Night Safari" },
                  { icon: "🍪", title: "Baking Class" },
                  { icon: "🎣", title: "Fishing Experience" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white p-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm text-charcoal">{item.title}</span>
                  </div>
                ))}
              </div>
              <Button href="/booking" variant="primary">
                Lihat Paket Keluarga
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Adventure Map */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Jelajahi"
            title="Peta Petualangan Kami"
            description="Temukan berbagai titik menarik di area sanctuary seluas 200 hektar."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Air Terjun Tersembunyi",
                distance: "1.5 km dari lobby",
                difficulty: "Mudah",
                time: "45 menit",
                image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600&q=80",
              },
              {
                name: "Puncak Sunrise",
                distance: "3 km dari lobby",
                difficulty: "Menengah",
                time: "2 jam",
                image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
              },
              {
                name: "Lembah Kupu-Kupu",
                distance: "800 m dari lobby",
                difficulty: "Mudah",
                time: "30 menit",
                image: "https://images.unsplash.com/photo-1566159266259-faba85ed8f86?w=600&q=80",
              },
              {
                name: "Gua Kristal",
                distance: "2.5 km dari lobby",
                difficulty: "Menengah",
                time: "1.5 jam",
                image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=600&q=80",
              },
              {
                name: "Sungai Jernih",
                distance: "500 m dari lobby",
                difficulty: "Mudah",
                time: "20 menit",
                image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80",
              },
              {
                name: "Hutan Bambu",
                distance: "1 km dari lobby",
                difficulty: "Mudah",
                time: "40 menit",
                image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
              },
            ].map((spot, index) => (
              <motion.div
                key={spot.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={spot.image}
                    alt={spot.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-lg text-charcoal mb-2">{spot.name}</h3>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-2 py-1 bg-cream text-charcoal/70">{spot.distance}</span>
                    <span className="px-2 py-1 bg-sage/30 text-forest-green">{spot.difficulty}</span>
                    <span className="px-2 py-1 bg-terracotta/20 text-terracotta">{spot.time}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* What to Expect */}
      <AnimatedSection className="py-20 md:py-28 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Persiapan"
            title="Yang Perlu Anda Ketahui"
            description="Persiapkan diri Anda untuk pengalaman terbaik di Serene Sanctuary."
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "👕",
                title: "Pakaian",
                items: ["Pakaian nyaman untuk aktivitas outdoor", "Jaket tipis untuk malam", "Sepatu hiking"],
              },
              {
                icon: "🎒",
                title: "Bawa",
                items: ["Sunscreen ramah lingkungan", "Botol minum reusable", "Kamera (opsional)"],
              },
              {
                icon: "⚠️",
                title: "Perhatian",
                items: ["Ikuti instruksi pemandu", "Jangan tinggalkan sampah", "Hormati satwa liar"],
              },
              {
                icon: "✅",
                title: "Termasuk",
                items: ["Pemandu berpengalaman", "Perlengkapan aktivitas", "Asuransi kecelakaan"],
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 p-6"
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="font-heading text-xl mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.items.map((listItem, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/70">
                      <span className="w-1.5 h-1.5 bg-terracotta rounded-full" />
                      {listItem}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Booking CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-terracotta text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Mulai Petualangan Anda
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Pesan pengalaman Anda sekarang dan biarkan alam memandu perjalanan
              Anda menuju ketenangan dan kebahagiaan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/booking" variant="secondary" size="lg">
                Pesan Pengalaman
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-terracotta"
              >
                Tanya Concierge
              </Button>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
