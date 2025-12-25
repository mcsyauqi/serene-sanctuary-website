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

      {/* Meet the Chef */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/5] relative">
                <Image
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80"
                  alt="Executive Chef"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-terracotta/20 -z-10" />
            </div>
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Chef Kami
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Chef Rizky Ananda
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Dengan pengalaman lebih dari 15 tahun di restoran berbintang Michelin
                di Asia dan Eropa, Chef Rizky membawa visi kuliner unik yang menggabungkan
                teknik fine dining modern dengan cita rasa tradisional Nusantara.
              </p>
              <p className="text-charcoal/70 mb-8">
                &ldquo;Setiap hidangan yang kami sajikan adalah cerita tentang tanah ini,
                petaninya, dan tradisi kuliner yang telah diwariskan selama berabad-abad.
                Di Serene Sanctuary, kami tidak hanya memasak—kami merayakan kehidupan.&rdquo;
              </p>
              <div className="flex flex-wrap gap-4">
                {["Asia's 50 Best Restaurants", "Green Chef Award 2023", "Sustainability Pioneer"].map((award) => (
                  <span key={award} className="px-3 py-1 bg-white text-xs text-charcoal/70">
                    {award}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Seasonal Menu */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Menu Musiman"
            title="Hidangan Pilihan Bulan Ini"
            description="Menu kami berubah setiap bulan mengikuti hasil panen terbaik dari pertanian kami."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                category: "Pembuka",
                dishes: [
                  { name: "Salad Daun Kelor & Kemangi", price: 125000 },
                  { name: "Sup Labu Kuning dengan Truffle", price: 145000 },
                  { name: "Carpaccio Jamur Hutan", price: 165000 },
                ],
              },
              {
                category: "Hidangan Utama",
                dishes: [
                  { name: "Iga Sapi Rendang Modern", price: 385000 },
                  { name: "Kakap Bakar dengan Sambal Matah", price: 325000 },
                  { name: "Ayam Kampung Betutu", price: 285000 },
                ],
              },
              {
                category: "Penutup",
                dishes: [
                  { name: "Klepon Lava Cake", price: 95000 },
                  { name: "Es Krim Kelapa & Gula Aren", price: 85000 },
                  { name: "Fruit Platter Musiman", price: 115000 },
                ],
              },
            ].map((section, index) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <h3 className="font-heading text-2xl text-charcoal mb-6 pb-4 border-b border-charcoal/10">
                  {section.category}
                </h3>
                <div className="space-y-4">
                  {section.dishes.map((dish) => (
                    <div key={dish.name} className="flex justify-between items-start">
                      <span className="text-charcoal/70">{dish.name}</span>
                      <span className="text-forest-green font-semibold ml-4">
                        Rp {dish.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Drinks & Beverages */}
      <AnimatedSection className="py-20 md:py-28 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Minuman"
            title="Ciptaan Bartender Kami"
            description="Dari mocktail herbal hingga wine pilihan, sempurnakan hidangan Anda dengan minuman istimewa."
            light
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Serene Sunset",
                type: "Signature Mocktail",
                ingredients: "Jus markisa, jahe, madu lokal",
                price: 85000,
              },
              {
                name: "Forest Elixir",
                type: "Herbal Infusion",
                ingredients: "Teh hijau, serai, daun mint",
                price: 65000,
              },
              {
                name: "Tropical Harmony",
                type: "Fresh Juice Blend",
                ingredients: "Nanas, mangga, kelapa",
                price: 75000,
              },
              {
                name: "Mountain Breeze",
                type: "Cold Brew Coffee",
                ingredients: "Kopi arabika Jawa, gula aren",
                price: 70000,
              },
            ].map((drink, index) => (
              <motion.div
                key={drink.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 p-6"
              >
                <span className="text-xs uppercase tracking-wider text-terracotta">{drink.type}</span>
                <h3 className="font-heading text-xl mt-1 mb-2">{drink.name}</h3>
                <p className="text-white/60 text-sm mb-4">{drink.ingredients}</p>
                <span className="font-heading text-lg">Rp {drink.price.toLocaleString('id-ID')}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Cooking Classes */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Pengalaman Kuliner
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Kelas Memasak
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Pelajari rahasia dapur Serene Sanctuary langsung dari chef kami.
                Dari teknik tradisional hingga presentasi modern, bawa pulang
                keterampilan baru dan resep eksklusif.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { name: "Sambal Workshop", duration: "2 jam", price: 450000 },
                  { name: "Traditional Breakfast", duration: "3 jam", price: 550000 },
                  { name: "Fine Dining at Home", duration: "4 jam", price: 850000 },
                  { name: "Pastry & Desserts", duration: "3 jam", price: 650000 },
                ].map((classItem) => (
                  <div key={classItem.name} className="flex justify-between items-center bg-white p-4">
                    <div>
                      <h4 className="font-semibold text-charcoal">{classItem.name}</h4>
                      <p className="text-sm text-charcoal/60">{classItem.duration}</p>
                    </div>
                    <span className="text-forest-green font-semibold">
                      Rp {classItem.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
              <Button href="/booking" variant="primary">
                Daftar Kelas
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                  alt="Cooking Class"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-sage/30 -z-10" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Dietary Options */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Untuk Semua"
            title="Pilihan Diet Khusus"
            description="Kami melayani berbagai kebutuhan diet dengan hidangan yang sama lezatnya."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: "🌱", name: "Vegan", desc: "Menu tanpa produk hewani" },
              { icon: "🥗", name: "Vegetarian", desc: "Tanpa daging, dengan dairy" },
              { icon: "🌾", name: "Gluten-Free", desc: "Bebas gluten bersertifikat" },
              { icon: "🥜", name: "Nut-Free", desc: "Aman untuk alergi kacang" },
              { icon: "🍃", name: "Raw Food", desc: "Makanan mentah organik" },
            ].map((diet, index) => (
              <motion.div
                key={diet.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 text-center"
              >
                <span className="text-4xl mb-3 block">{diet.icon}</span>
                <h3 className="font-heading text-lg text-charcoal mb-1">{diet.name}</h3>
                <p className="text-charcoal/60 text-sm">{diet.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Reservations CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-terracotta text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Reservasi Meja Anda
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Untuk pengalaman terbaik, kami menyarankan reservasi terlebih dahulu,
              terutama untuk makan malam dan acara khusus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/booking" variant="secondary" size="lg">
                Reservasi Online
              </Button>
              <a
                href="tel:+6281234567890"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold tracking-wide hover:bg-white hover:text-terracotta transition-colors"
              >
                +62 812 3456 7890
              </a>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
