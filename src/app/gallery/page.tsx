"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { gallery } from "@/data/content";

const categories = ["Semua", "Resort", "Akomodasi", "Wellness", "Kuliner", "Alam"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages =
    activeCategory === "Semua"
      ? gallery
      : gallery.filter((img) => img.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80"
            alt="Galeri"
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
            Galeri
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium"
          >
            Perjalanan Visual
          </motion.h1>
        </div>
      </section>

      {/* Gallery */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 text-sm tracking-wide border transition-colors ${
                  activeCategory === category
                    ? "bg-forest-green text-white border-forest-green"
                    : "border-charcoal/20 hover:border-forest-green text-charcoal"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative cursor-pointer overflow-hidden group ${
                    index % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""
                  }`}
                  onClick={() => setSelectedImage(image.src)}
                >
                  <div className={`relative ${index % 5 === 0 ? "aspect-square" : "aspect-[4/3]"}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors duration-300 flex items-center justify-center">
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ExpandIcon />
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Virtual Tour CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mb-6">
            Rasakan Sanctuary Kami dalam 360°
          </h2>
          <p className="text-charcoal/70 text-lg mb-8">
            Ikuti tur virtual akomodasi, fasilitas spa, dan alam sekitar
            dari kenyamanan rumah Anda.
          </p>
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-forest-green text-white font-semibold tracking-wide hover:bg-forest-green/90 transition-colors">
            <PlayIcon />
            Mulai Tur Virtual
          </button>
        </div>
      </AnimatedSection>

      {/* Video Showcase */}
      <AnimatedSection className="py-20 md:py-28 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
              Video
            </span>
            <h2 className="font-heading text-4xl md:text-5xl mt-3">
              Serene Sanctuary Film
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "A Day at Serene Sanctuary",
                duration: "3:45",
                thumbnail: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
              },
              {
                title: "Wellness Journey",
                duration: "2:30",
                thumbnail: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
              },
              {
                title: "Farm to Table Experience",
                duration: "4:15",
                thumbnail: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
              },
              {
                title: "Nature & Wildlife",
                duration: "5:20",
                thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
              },
            ].map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal/30 group-hover:bg-charcoal/50 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <PlayIcon />
                    </div>
                  </div>
                  <span className="absolute bottom-4 right-4 bg-charcoal/80 px-2 py-1 text-sm">
                    {video.duration}
                  </span>
                </div>
                <h3 className="font-heading text-xl mt-4">{video.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Photography Credits */}
      <AnimatedSection className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-charcoal/60 text-sm mb-4">
            Fotografi oleh tim kreatif Serene Sanctuary dan fotografer tamu kami
          </p>
          <p className="text-charcoal/40 text-xs">
            Semua gambar dilindungi hak cipta. Untuk penggunaan media, silakan hubungi tim pers kami.
          </p>
        </div>
      </AnimatedSection>

      {/* Share Your Experience */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-sm uppercase tracking-[0.2em] text-white/70">
            Bagikan
          </span>
          <h2 className="font-heading text-4xl md:text-5xl mt-3 mb-6">
            #SereneSanctuary
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Tag foto Anda di Instagram dengan #SereneSanctuary untuk kesempatan
            ditampilkan di galeri kami dan menangkan menginap gratis!
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white font-semibold tracking-wide hover:bg-white hover:text-forest-green transition-colors"
          >
            <InstagramIcon />
            Ikuti Kami di Instagram
          </a>
        </div>
      </AnimatedSection>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-terracotta transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <CloseIcon />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full aspect-[4/3]"
            >
              <Image
                src={selectedImage}
                alt="Gambar galeri"
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ExpandIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}
