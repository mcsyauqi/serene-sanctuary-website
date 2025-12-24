"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { BookingWidget } from "@/components/BookingWidget";
import { Button } from "@/components/Button";
import { rooms } from "@/data/content";

export default function RoomDetailPage() {
  const params = useParams();
  const room = rooms.find((r) => r.slug === params.slug);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-4xl text-charcoal mb-4">Kamar Tidak Ditemukan</h1>
          <Link href="/accommodations" className="text-forest-green hover:underline">
            Lihat Semua Akomodasi
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Gallery */}
      <section className="relative h-[70vh] min-h-[500px]">
        <div className="absolute inset-0">
          <Image
            src={room.gallery[0]}
            alt={room.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1 bg-white/90 text-xs uppercase tracking-wider text-forest-green mb-4"
            >
              {room.category}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-heading text-4xl md:text-6xl text-white mb-4"
            >
              {room.name}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-6 text-white/90"
            >
              <span className="flex items-center gap-2">
                <UserIcon /> Hingga {room.capacity} tamu
              </span>
              <span>{room.size}</span>
              <span className="font-heading text-2xl">
                Mulai Rp {room.priceFrom.toLocaleString('id-ID')}/malam
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="font-heading text-3xl text-charcoal mb-6">
                  Tentang Ruang Ini
                </h2>
                <p className="text-charcoal/70 text-lg mb-8">{room.description}</p>

                {/* Features */}
                <h3 className="font-heading text-2xl text-charcoal mb-4">
                  Fitur Spesial
                </h3>
                <ul className="space-y-3 mb-12">
                  {room.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-2 h-2 bg-terracotta rounded-full mt-2" />
                      <span className="text-charcoal/70">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Amenities */}
                <h3 className="font-heading text-2xl text-charcoal mb-4">
                  Fasilitas
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {room.amenities.map((amenity, index) => (
                    <motion.div
                      key={amenity}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-center gap-2 text-charcoal/70 text-sm"
                    >
                      <CheckIcon />
                      {amenity}
                    </motion.div>
                  ))}
                </div>
              </FadeIn>

              {/* Gallery */}
              <div className="mt-16">
                <h3 className="font-heading text-2xl text-charcoal mb-6">
                  Galeri
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {room.gallery.slice(1).map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative aspect-[4/3] image-zoom"
                    >
                      <Image
                        src={image}
                        alt={`${room.name} view ${index + 2}`}
                        fill
                        className="object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="bg-white p-6 shadow-lg mb-6">
                  <h3 className="font-heading text-xl text-charcoal mb-2">
                    Reservasi Menginap
                  </h3>
                  <p className="text-charcoal/60 text-sm mb-6">
                    Mulai dari Rp {room.priceFrom.toLocaleString('id-ID')} per malam
                  </p>
                  <BookingWidget variant="sidebar" />
                </div>

                <div className="bg-warm-beige p-6">
                  <h4 className="font-heading text-lg text-charcoal mb-4">
                    Butuh Bantuan?
                  </h4>
                  <p className="text-charcoal/60 text-sm mb-4">
                    Tim reservasi kami siap membantu merencanakan menginap sempurna Anda.
                  </p>
                  <Button href="/contact" variant="outline" className="w-full">
                    Hubungi Kami
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Other Rooms */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-heading text-3xl text-charcoal mb-8 text-center">
            Jelajahi Akomodasi Lainnya
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {rooms
              .filter((r) => r.slug !== room.slug)
              .slice(0, 3)
              .map((otherRoom) => (
                <Link
                  key={otherRoom.slug}
                  href={`/accommodations/${otherRoom.slug}`}
                  className="group bg-white overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={otherRoom.image}
                      alt={otherRoom.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-lg text-charcoal">
                      {otherRoom.name}
                    </h3>
                    <p className="text-sm text-charcoal/50">
                      Mulai Rp {otherRoom.priceFrom.toLocaleString('id-ID')}/malam
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}

function UserIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
