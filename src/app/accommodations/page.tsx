"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { RoomCard } from "@/components/RoomCard";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection } from "@/components/AnimatedSection";
import { rooms } from "@/data/content";

export default function AccommodationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920&q=80"
            alt="Akomodasi Mewah"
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
            Akomodasi
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium"
          >
            Temukan Retreat Anda
          </motion.h1>
        </div>
      </section>

      {/* Introduction */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-lg text-charcoal/70">
            Setiap akomodasi kami dirancang dengan penuh perhatian untuk membenamkan Anda
            dalam alam sambil memberikan kemewahan berkelanjutan tertinggi. Dari rumah pohon
            hingga kabin tepi sungai, temukan tempat sempurna untuk pelarian Anda.
          </p>
        </div>
      </AnimatedSection>

      {/* Room Categories */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Ruang Kami"
            title="Akomodasi Unik"
            description="Setiap menginap adalah pengalaman, setiap kamar adalah sanctuary."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <RoomCard key={room.slug} room={room} index={index} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Features */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Yang Termasuk"
            title="Setiap Menginap Dilengkapi"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🌿",
                title: "Amenitas Organik",
                description: "Perlengkapan mandi dan linen berkelanjutan dari sumber lokal",
              },
              {
                icon: "🍳",
                title: "Sarapan Farm-to-Table",
                description: "Sarapan harian dari dapur pertanian organik kami",
              },
              {
                icon: "🧘",
                title: "Akses Wellness",
                description: "Yoga, meditasi, dan fasilitas spa gratis",
              },
              {
                icon: "🚗",
                title: "Transportasi Resort",
                description: "Transfer kendaraan listrik ke seluruh sanctuary",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-white"
              >
                <span className="text-4xl mb-4 block">{feature.icon}</span>
                <h3 className="font-heading text-xl text-charcoal mb-2">
                  {feature.title}
                </h3>
                <p className="text-charcoal/60 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Room Comparison */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Bandingkan"
            title="Temukan Akomodasi Sempurna Anda"
            description="Setiap tipe akomodasi menawarkan pengalaman unik dengan fasilitas berbeda."
          />

          <div className="overflow-x-auto">
            <table className="w-full bg-white">
              <thead>
                <tr className="border-b border-charcoal/10">
                  <th className="p-4 text-left font-heading text-charcoal">Fitur</th>
                  <th className="p-4 text-center font-heading text-charcoal">Forest Suite</th>
                  <th className="p-4 text-center font-heading text-charcoal">Treehouse</th>
                  <th className="p-4 text-center font-heading text-charcoal">River Cabin</th>
                  <th className="p-4 text-center font-heading text-charcoal">Villa</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Luas", values: ["45m²", "55m²", "65m²", "120m²"] },
                  { feature: "Kapasitas", values: ["2", "2", "4", "6"] },
                  { feature: "Kolam Privat", values: ["—", "—", "—", "✓"] },
                  { feature: "Teras Privat", values: ["✓", "✓", "✓", "✓"] },
                  { feature: "Pemandangan", values: ["Hutan", "Kanopi", "Sungai", "Panorama"] },
                  { feature: "Jacuzzi", values: ["—", "✓", "✓", "✓"] },
                  { feature: "Perapian", values: ["—", "—", "✓", "✓"] },
                  { feature: "Butler Service", values: ["—", "—", "—", "✓"] },
                ].map((row, index) => (
                  <tr key={row.feature} className={index % 2 === 0 ? "bg-cream/50" : ""}>
                    <td className="p-4 text-charcoal font-medium">{row.feature}</td>
                    {row.values.map((val, i) => (
                      <td key={i} className="p-4 text-center text-charcoal/70">{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AnimatedSection>

      {/* Guest Testimonials */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Testimoni"
            title="Kata Tamu Kami"
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Treehouse kami adalah impian yang menjadi kenyataan. Bangun dengan suara burung dan pemandangan kanopi yang menakjubkan. Pengalaman tak terlupakan!",
                name: "Sarah & Michael",
                location: "Jakarta",
                room: "Canopy Treehouse",
              },
              {
                quote: "River Cabin adalah tempat sempurna untuk melepas penat. Suara sungai yang menenangkan dan interiornya yang hangat membuat kami ingin tinggal lebih lama.",
                name: "Dewi Anggraini",
                location: "Surabaya",
                room: "River Cabin",
              },
              {
                quote: "Villa dengan kolam privat dan butler service membuat perayaan anniversary kami sangat spesial. Pelayanan yang luar biasa!",
                name: "Keluarga Wijaya",
                location: "Bandung",
                room: "Sanctuary Villa",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 p-8"
              >
                <p className="text-white/90 mb-6 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-white/70">{testimonial.location}</p>
                  <p className="text-sm text-terracotta mt-1">{testimonial.room}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Sustainability in Rooms */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/5] relative">
                <Image
                  src="https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&q=80"
                  alt="Desain berkelanjutan"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-sage/30 -z-10" />
            </div>
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Ramah Lingkungan
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Kemewahan yang Bertanggung Jawab
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Setiap akomodasi kami dirancang dengan prinsip keberlanjutan tanpa
                mengorbankan kenyamanan. Dari material bangunan hingga amenitas,
                semua dipilih dengan cermat untuk meminimalkan dampak lingkungan.
              </p>
              <ul className="space-y-4">
                {[
                  "Material bangunan dari sumber lokal dan daur ulang",
                  "Sistem pendingin pasif yang hemat energi",
                  "Perlengkapan mandi organik dalam kemasan biodegradable",
                  "Linen dari katun organik bersertifikat",
                  "Pencahayaan LED dan sensor gerak",
                  "Sistem air daur ulang untuk toilet",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-charcoal/70">
                    <span className="w-2 h-2 bg-forest-green rounded-full mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Special Occasions */}
      <AnimatedSection className="py-20 md:py-28 bg-terracotta text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-sm uppercase tracking-[0.2em] text-white/70">
            Momen Spesial
          </span>
          <h2 className="font-heading text-4xl md:text-5xl mt-3 mb-6">
            Rayakan Bersama Kami
          </h2>
          <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
            Jadikan momen spesial Anda lebih berkesan dengan paket perayaan eksklusif
            di akomodasi pilihan Anda.
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: "💑", title: "Honeymoon", desc: "Paket romantis untuk pengantin baru" },
              { icon: "🎂", title: "Ulang Tahun", desc: "Kejutan spesial untuk hari istimewa" },
              { icon: "💍", title: "Anniversary", desc: "Rayakan cinta yang abadi" },
              { icon: "👨‍👩‍👧‍👦", title: "Liburan Keluarga", desc: "Momen berkualitas bersama keluarga" },
            ].map((occasion, index) => (
              <motion.div
                key={occasion.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 p-6"
              >
                <span className="text-4xl mb-3 block">{occasion.icon}</span>
                <h3 className="font-heading text-xl mb-2">{occasion.title}</h3>
                <p className="text-white/70 text-sm">{occasion.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Booking CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-charcoal mb-6">
            Siap Untuk Pelarian Anda?
          </h2>
          <p className="text-charcoal/70 text-lg mb-8">
            Hubungi tim reservasi kami untuk bantuan memilih akomodasi yang sempurna
            atau langsung pesan online untuk harga terbaik.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/booking"
              className="inline-block px-8 py-4 bg-forest-green text-white font-semibold tracking-wide hover:bg-forest-green/90 transition-colors"
            >
              Pesan Sekarang
            </a>
            <a
              href="/contact"
              className="inline-block px-8 py-4 border-2 border-charcoal text-charcoal font-semibold tracking-wide hover:bg-charcoal hover:text-white transition-colors"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
