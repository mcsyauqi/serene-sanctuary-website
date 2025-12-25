"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookingWidget } from "@/components/BookingWidget";
import { RoomCard } from "@/components/RoomCard";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn, SlideIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { rooms, experiences, testimonials, sustainabilityStats, diningVenues, gallery, offers } from "@/data/content";
import { useState } from "react";

const awards = [
  { name: "World Luxury Hotel Awards", category: "Best Eco Resort 2024" },
  { name: "Conde Nast Traveler", category: "Gold List 2024" },
  { name: "Travel + Leisure", category: "World's Best 2023" },
  { name: "Green Globe", category: "Platinum Certified" },
];

const features = [
  { icon: "🌿", title: "200 Hektar Alam", desc: "Hutan perawan yang terjaga" },
  { icon: "🏡", title: "12 Akomodasi", desc: "Desain unik berkelanjutan" },
  { icon: "🧘", title: "Wellness Holistik", desc: "Spa, yoga & meditasi" },
  { icon: "🍃", title: "100% Eco-Friendly", desc: "Energi terbarukan" },
];

export default function HomePage() {
  const [isSoundOn, setIsSoundOn] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 video-overlay">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80"
          >
            <source
              src="https://player.vimeo.com/external/370331493.sd.mp4?s=e90dcaba73c19e0e36f03406b47bbd6992dd6c1c&profile_id=139&oauth2_token_id=57447761"
              type="video/mp4"
            />
          </video>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm md:text-base uppercase tracking-[0.3em] mb-4"
          >
            Dimana Alam Bertemu Kemewahan
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-medium mb-6"
          >
            Pelarian ke Ketenangan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10"
          >
            Temukan kembali diri Anda dalam harmoni dengan alam di eco-resort mewah
            dan retreat wellness kami.
          </motion.p>

          {/* Booking Widget */}
          <BookingWidget variant="hero" />

          {/* Ambient Sound Toggle */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={() => setIsSoundOn(!isSoundOn)}
            className="absolute bottom-8 right-8 flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
          >
            {isSoundOn ? <SoundOnIcon /> : <SoundOffIcon />}
            <span className="hidden md:inline">Suara Alam</span>
          </motion.button>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Features Bar */}
      <section className="bg-forest-green py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 text-white"
              >
                <span className="text-3xl">{feature.icon}</span>
                <div>
                  <p className="font-heading text-lg">{feature.title}</p>
                  <p className="text-white/70 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <AnimatedSection className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <SlideIn direction="left">
              <div className="relative">
                <div className="aspect-[4/5] relative">
                  <Image
                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
                    alt="Serene Sanctuary Resort"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-sage/30 -z-10" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-terracotta/20 -z-10" />
              </div>
            </SlideIn>
            <SlideIn direction="right">
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Filosofi Kami
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Sanctuary untuk Jiwa
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Terletak di 200 hektar hutan alami yang masih perawan, Serene Sanctuary
                adalah tempat di mana kemewahan berkelanjutan bertemu dengan keajaiban alam.
                Kami percaya dalam menciptakan ruang yang memelihara kesejahteraan manusia
                dan harmoni lingkungan.
              </p>
              <p className="text-charcoal/70 mb-8">
                Setiap elemen dari sanctuary kami telah dirancang dengan penuh perhatian
                untuk membantu Anda melepaskan diri dari hiruk-pikuk kehidupan sehari-hari
                dan terhubung kembali dengan apa yang benar-benar penting.
              </p>
              <Button href="/about" variant="outline">
                Temukan Cerita Kami
              </Button>
            </SlideIn>
          </div>
        </div>
      </AnimatedSection>

      {/* Accommodations Preview */}
      <AnimatedSection className="py-24 md:py-32 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Akomodasi"
            title="Temukan Retreat Sempurna Anda"
            description="Dari rumah pohon hingga kabin tepi sungai, setiap akomodasi kami menawarkan cara unik untuk merasakan sanctuary."
          />

          {/* Horizontal Scroll on Mobile, Grid on Desktop */}
          <div className="horizontal-scroll md:grid md:grid-cols-3 gap-6 -mx-6 px-6 md:mx-0 md:px-0">
            {rooms.slice(0, 3).map((room, index) => (
              <RoomCard key={room.slug} room={room} index={index} />
            ))}
          </div>

          <FadeIn className="text-center mt-12">
            <Button href="/accommodations" variant="primary">
              Jelajahi Semua Akomodasi
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* Wellness Section */}
      <AnimatedSection className="py-24 md:py-32 bg-forest-green text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Wellness & Spa"
                title="Pulihkan Keseimbangan Anda"
                description="Sanctuary wellness holistik kami menawarkan pengalaman transformatif yang dirancang untuk memelihara pikiran, tubuh, dan jiwa."
                align="left"
                light
              />
              <ul className="space-y-4 mb-8">
                {[
                  "Spa berpenghargaan dengan perawatan alami",
                  "Sesi yoga dan meditasi harian",
                  "Kolam termal dan sirkuit hidroterapi",
                  "Konsultasi wellness personal",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <span className="w-2 h-2 bg-terracotta rounded-full" />
                    <span className="text-white/90">{item}</span>
                  </motion.li>
                ))}
              </ul>
              <Button
                href="/wellness"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-forest-green"
              >
                Jelajahi Wellness
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square relative rounded-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80"
                  alt="Yoga dan meditasi"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Dining Section */}
      <AnimatedSection className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="order-2 md:order-1">
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Kuliner
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Farm-to-Table yang Luar Biasa
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Nikmati hidangan yang dibuat dengan bahan-bahan segar dari pertanian
                organik kami sendiri. Setiap sajian menceritakan kisah keberlanjutan
                dan cita rasa autentik.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {diningVenues.slice(0, 4).map((venue, index) => (
                  <motion.div
                    key={venue.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-warm-beige p-4"
                  >
                    <h3 className="font-heading text-lg text-charcoal">{venue.name}</h3>
                    <p className="text-charcoal/60 text-sm">{venue.cuisine}</p>
                  </motion.div>
                ))}
              </div>
              <Button href="/dining" variant="outline">
                Jelajahi Kuliner
              </Button>
            </div>
            <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80"
                    alt="Fine dining"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square">
                  <Image
                    src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80"
                    alt="Fresh ingredients"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80"
                    alt="Chef preparing food"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Experiences */}
      <AnimatedSection className="py-24 md:py-32 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Pengalaman"
            title="Momen Terkurasi"
            description="Temukan pengalaman luar biasa yang menghubungkan Anda dengan alam, budaya, dan diri sendiri."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.slice(0, 6).map((experience, index) => (
              <motion.div
                key={experience.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white overflow-hidden image-zoom"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={experience.image}
                    alt={experience.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-xs uppercase tracking-wider text-forest-green">
                    {experience.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-charcoal mb-2">
                    {experience.name}
                  </h3>
                  <p className="text-charcoal/60 text-sm mb-4 line-clamp-2">
                    {experience.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-charcoal/50">{experience.duration}</span>
                    <span className="font-heading text-lg text-forest-green">
                      Rp {experience.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <FadeIn className="text-center mt-12">
            <Button href="/experiences" variant="primary">
              Lihat Semua Pengalaman
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* Special Offers */}
      <AnimatedSection className="py-24 md:py-32 bg-terracotta text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-white/70">
                Penawaran Terbatas
              </span>
              <h2 className="font-heading text-4xl md:text-5xl mt-3 mb-6">
                Paket Spesial untuk Anda
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Nikmati penawaran eksklusif kami yang dirancang khusus untuk
                memberikan pengalaman sanctuary yang tak terlupakan dengan
                harga istimewa.
              </p>
              {offers.slice(0, 2).map((offer, index) => (
                <motion.div
                  key={offer.slug}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 p-6 mb-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-heading text-xl mb-1">{offer.name}</h3>
                      <p className="text-white/70 text-sm">{offer.tagline}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm line-through text-white/50">
                        Rp {offer.originalPrice.toLocaleString('id-ID')}
                      </span>
                      <span className="font-heading text-2xl block">
                        Rp {offer.price.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
              <Button
                href="/offers"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-terracotta mt-4"
              >
                Lihat Semua Penawaran
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] relative">
                <Image
                  src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80"
                  alt="Special offer"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white text-charcoal p-6">
                <p className="text-sm uppercase tracking-wider text-terracotta mb-1">Hemat hingga</p>
                <p className="font-heading text-4xl">25%</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Sustainability */}
      <AnimatedSection className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Komitmen Kami"
            title="Kemewahan Berkelanjutan"
            description="Kami percaya kemewahan sejati berarti meninggalkan dunia lebih baik dari yang kita temukan."
          />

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
                <span className="font-heading text-4xl md:text-5xl text-forest-green block mb-2">
                  {stat.value}
                </span>
                <span className="font-semibold text-charcoal block mb-2">
                  {stat.label}
                </span>
                <span className="text-sm text-charcoal/60">
                  {stat.description}
                </span>
              </motion.div>
            ))}
          </div>

          <FadeIn className="text-center mt-12">
            <Button href="/sustainability" variant="outline">
              Pelajari Inisiatif Kami
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* Gallery Preview */}
      <AnimatedSection className="py-24 md:py-32 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Galeri"
            title="Jelajahi Keindahan Kami"
            description="Lihat sekilas keajaiban yang menanti Anda di Serene Sanctuary."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.slice(0, 8).map((image, index) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`relative overflow-hidden group ${
                  index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <div className={`relative ${index === 0 || index === 5 ? "aspect-square" : "aspect-[4/3]"}`}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <FadeIn className="text-center mt-12">
            <Button href="/gallery" variant="primary">
              Lihat Galeri Lengkap
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="py-24 md:py-32 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
            Cerita Tamu
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-16">
            Kata Tamu Kami
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <div className="flex gap-1 justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-charcoal/80 italic mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <p className="font-semibold text-charcoal">
                  {testimonial.author}
                </p>
                <p className="text-sm text-charcoal/50">
                  {testimonial.location}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Awards Section */}
      <AnimatedSection className="py-16 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-heading text-2xl">Diakui oleh yang Terbaik</h3>
              <p className="text-white/60 text-sm">Penghargaan & sertifikasi kami</p>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              {awards.map((award, index) => (
                <motion.div
                  key={award.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="font-heading text-lg">{award.name}</p>
                  <p className="text-white/50 text-xs">{award.category}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Instagram Section */}
      <AnimatedSection className="py-24 md:py-32 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
            @SereneSanctuary
          </span>
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-8">
            Ikuti Perjalanan Kami
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto mb-12">
            Bergabunglah dengan komunitas kami di Instagram untuk inspirasi harian,
            cerita di balik layar, dan pemandangan menakjubkan dari sanctuary.
          </p>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {gallery.slice(0, 6).map((image, index) => (
              <motion.a
                key={`insta-${index}`}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative aspect-square group overflow-hidden"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-forest-green/0 group-hover:bg-forest-green/50 transition-colors flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <InstagramIcon />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          <FadeIn className="mt-8">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-forest-green font-semibold hover:text-terracotta transition-colors"
            >
              <InstagramIcon />
              Ikuti Kami di Instagram
            </a>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/60" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-6xl mb-6"
          >
            Mulai Perjalanan Anda ke Ketenangan
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/80 text-lg mb-8"
          >
            Biarkan kami membantu Anda menciptakan pelarian yang tak terlupakan.
            Tim kami siap merancang pengalaman sanctuary yang sempurna untuk Anda.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button href="/booking" variant="secondary" size="lg">
              Pesan Pelarian Anda
            </Button>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-charcoal"
            >
              Hubungi Kami
            </Button>
          </motion.div>
        </div>
      </AnimatedSection>
    </>
  );
}

function SoundOnIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.5 8.5l4-4v15l-4-4H3v-7h3.5z"
      />
    </svg>
  );
}

function SoundOffIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="w-5 h-5 text-terracotta" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}
