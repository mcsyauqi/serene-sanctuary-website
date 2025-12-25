"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";

const pressReleases = [
  {
    date: "15 Desember 2024",
    title: "Serene Sanctuary Raih Penghargaan Best Eco Resort 2024",
    excerpt: "Untuk tahun ketiga berturut-turut, Serene Sanctuary dinobatkan sebagai eco-resort terbaik oleh World Luxury Hotel Awards.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80"
  },
  {
    date: "28 November 2024",
    title: "Program Reboisasi Capai 10.000 Pohon Ditanam",
    excerpt: "Inisiatif konservasi kami mencapai milestone penting dengan penanaman pohon ke-10.000 di kawasan hutan lindung.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80"
  },
  {
    date: "10 Oktober 2024",
    title: "Pembukaan The Canopy Spa - Fasilitas Wellness Terbaru",
    excerpt: "Spa baru kami yang berada di ketinggian menawarkan pengalaman wellness unik di tengah kanopi hutan.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80"
  },
  {
    date: "5 Agustus 2024",
    title: "Kemitraan dengan Komunitas Lokal Diperluas",
    excerpt: "Program pemberdayaan masyarakat kami kini mencakup 12 desa di sekitar resort dengan lebih dari 200 mitra.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80"
  }
];

const mediaFeatures = [
  {
    publication: "Conde Nast Traveler",
    logo: "CN",
    quote: "Serene Sanctuary mendefinisikan ulang apa artinya kemewahan berkelanjutan di Asia Tenggara.",
    date: "Januari 2024"
  },
  {
    publication: "Travel + Leisure",
    logo: "T+L",
    quote: "Pengalaman yang mengubah perspektif tentang eco-tourism - wajib dikunjungi.",
    date: "Maret 2024"
  },
  {
    publication: "Forbes Travel Guide",
    logo: "FTG",
    quote: "Standar baru untuk resort mewah yang peduli lingkungan.",
    date: "Februari 2024"
  },
  {
    publication: "National Geographic",
    logo: "NG",
    quote: "Model sempurna bagaimana pariwisata dapat berkontribusi positif pada konservasi.",
    date: "April 2024"
  }
];

const facts = [
  { value: "200", label: "Hektar Kawasan" },
  { value: "12", label: "Akomodasi Unik" },
  { value: "100%", label: "Energi Terbarukan" },
  { value: "50+", label: "Spesies Dilindungi" },
  { value: "10.000+", label: "Pohon Ditanam" },
  { value: "200+", label: "Mitra Lokal" }
];

export default function PressPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1920&q=80"
            alt="Media & Pers"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-charcoal/50" />
        </div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm uppercase tracking-[0.3em] mb-4"
          >
            Media & Pers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Ruang Media
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Berita terbaru, siaran pers, dan sumber daya media
          </motion.p>
        </div>
      </section>

      {/* Quick Facts */}
      <AnimatedSection className="py-16 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {facts.map((fact, index) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="text-center"
              >
                <span className="font-heading text-4xl block">{fact.value}</span>
                <span className="text-white/70 text-sm">{fact.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Media Features */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Liputan Media"
            title="Kata Mereka Tentang Kami"
            description="Serene Sanctuary telah diliput oleh berbagai media terkemuka dunia."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {mediaFeatures.map((feature, index) => (
              <motion.div
                key={feature.publication}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-forest-green text-white flex items-center justify-center font-heading text-sm">
                    {feature.logo}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-charcoal">{feature.publication}</h3>
                    <p className="text-charcoal/50 text-sm">{feature.date}</p>
                  </div>
                </div>
                <p className="text-charcoal/70 italic">&ldquo;{feature.quote}&rdquo;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Press Releases */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Siaran Pers"
            title="Berita Terbaru"
            description="Update terkini dari Serene Sanctuary."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {pressReleases.map((release, index) => (
              <motion.article
                key={release.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white overflow-hidden group"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={release.image}
                    alt={release.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <p className="text-terracotta text-sm mb-2">{release.date}</p>
                  <h3 className="font-heading text-xl text-charcoal mb-3">{release.title}</h3>
                  <p className="text-charcoal/60 text-sm mb-4">{release.excerpt}</p>
                  <span className="text-forest-green text-sm font-semibold cursor-pointer hover:underline">
                    Baca Selengkapnya →
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Media Kit */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
              Sumber Daya Media
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
              Media Kit
            </h2>
            <p className="text-charcoal/70 text-lg mb-8">
              Unduh materi resmi kami termasuk logo, foto high-resolution,
              fakta perusahaan, dan panduan brand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="#" variant="primary">
                Unduh Media Kit
              </Button>
              <Button href="#" variant="outline">
                Lihat Galeri Foto
              </Button>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>

      {/* Contact */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Kontak Media
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Untuk pertanyaan media, wawancara, atau kunjungan pers,
              silakan hubungi tim komunikasi kami.
            </p>
            <div className="bg-white/10 p-8 inline-block">
              <p className="font-heading text-xl mb-2">Tim Media Relations</p>
              <p className="text-white/70 mb-4">media@serenesanctuary.com</p>
              <p className="text-white/70">+62 812 3456 7892</p>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
