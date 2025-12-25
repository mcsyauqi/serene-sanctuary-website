"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";

const openPositions = [
  {
    title: "Spa Therapist",
    department: "Wellness",
    type: "Full-time",
    location: "On-site",
    description: "Mencari terapis spa berpengalaman yang passionate tentang wellness holistik dan perawatan alami."
  },
  {
    title: "Chef de Partie",
    department: "Kuliner",
    type: "Full-time",
    location: "On-site",
    description: "Bergabung dengan tim kuliner kami untuk menciptakan hidangan farm-to-table yang luar biasa."
  },
  {
    title: "Guest Relations Officer",
    department: "Front Office",
    type: "Full-time",
    location: "On-site",
    description: "Jadilah wajah pertama yang menyambut tamu dan pastikan pengalaman mereka tak terlupakan."
  },
  {
    title: "Sustainability Coordinator",
    department: "Operasional",
    type: "Full-time",
    location: "On-site",
    description: "Bantu kami memperluas inisiatif keberlanjutan dan program konservasi."
  },
  {
    title: "Yoga Instructor",
    department: "Wellness",
    type: "Part-time",
    location: "On-site",
    description: "Pimpin sesi yoga harian dan retreat wellness untuk tamu kami."
  },
  {
    title: "Housekeeping Supervisor",
    department: "Housekeeping",
    type: "Full-time",
    location: "On-site",
    description: "Pimpin tim housekeeping untuk menjaga standar kebersihan tertinggi."
  }
];

const benefits = [
  {
    icon: "🏠",
    title: "Akomodasi Karyawan",
    description: "Tempat tinggal nyaman di lingkungan resort yang asri"
  },
  {
    icon: "🍽️",
    title: "Makan Gratis",
    description: "3x makan sehari dari dapur organik kami"
  },
  {
    icon: "🧘",
    title: "Akses Wellness",
    description: "Gratis spa, yoga, dan fasilitas wellness"
  },
  {
    icon: "📚",
    title: "Pelatihan & Pengembangan",
    description: "Program training berkelanjutan untuk karir Anda"
  },
  {
    icon: "💰",
    title: "Gaji Kompetitif",
    description: "Kompensasi di atas rata-rata industri"
  },
  {
    icon: "🌴",
    title: "Cuti Berbayar",
    description: "20 hari cuti tahunan plus cuti wellness"
  },
  {
    icon: "🏥",
    title: "Asuransi Kesehatan",
    description: "Cakupan kesehatan komprehensif untuk Anda dan keluarga"
  },
  {
    icon: "🎯",
    title: "Bonus Performa",
    description: "Insentif berdasarkan kinerja individu dan tim"
  }
];

const culture = [
  {
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80",
    title: "Tim yang Solid",
    description: "Kami bekerja sebagai keluarga, saling mendukung dan tumbuh bersama."
  },
  {
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&q=80",
    title: "Pembelajaran Berkelanjutan",
    description: "Workshop, training, dan kesempatan belajar dari ahli industri."
  },
  {
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
    title: "Work-Life Balance",
    description: "Jadwal fleksibel dan lingkungan kerja yang mendukung kesejahteraan."
  }
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80"
            alt="Karir"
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
            Bergabung dengan Kami
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Karir di Serene Sanctuary
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Jadilah bagian dari tim yang berdedikasi untuk menciptakan pengalaman luar biasa
          </motion.p>
        </div>
      </section>

      {/* Why Join Us */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Mengapa Bergabung?
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Lebih dari Sekedar Pekerjaan
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Di Serene Sanctuary, kami percaya bahwa karyawan yang bahagia menciptakan
                pengalaman tamu yang luar biasa. Kami menawarkan lingkungan kerja yang unik
                di tengah alam, dengan fokus pada pengembangan personal dan profesional.
              </p>
              <p className="text-charcoal/70 mb-8">
                Bergabunglah dengan tim kami dan jadilah bagian dari misi menciptakan
                pariwisata berkelanjutan yang bermakna.
              </p>
              <Button href="#positions" variant="primary">
                Lihat Lowongan
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {culture.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative ${index === 0 ? "col-span-2" : ""}`}
                >
                  <div className={`relative ${index === 0 ? "aspect-[2/1]" : "aspect-square"}`}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-charcoal/40 flex items-end p-4">
                      <div className="text-white">
                        <h3 className="font-heading text-lg">{item.title}</h3>
                        <p className="text-white/80 text-sm">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Benefits */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Manfaat"
            title="Yang Kami Tawarkan"
            description="Benefit komprehensif untuk mendukung kesejahteraan dan perkembangan Anda."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-6 text-center"
              >
                <span className="text-3xl mb-3 block">{benefit.icon}</span>
                <h3 className="font-heading text-lg text-charcoal mb-2">{benefit.title}</h3>
                <p className="text-charcoal/60 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Open Positions */}
      <AnimatedSection id="positions" className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            label="Lowongan"
            title="Posisi yang Tersedia"
            description="Temukan peran yang sesuai dengan passion dan keahlian Anda."
          />

          <div className="space-y-4">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="px-2 py-1 bg-forest-green/10 text-forest-green text-xs">
                      {position.department}
                    </span>
                    <span className="px-2 py-1 bg-sage/20 text-charcoal/70 text-xs">
                      {position.type}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl text-charcoal mb-1">{position.title}</h3>
                  <p className="text-charcoal/60 text-sm">{position.description}</p>
                </div>
                <Button href={`mailto:careers@serenesanctuary.com?subject=Application: ${position.title}`} variant="outline" className="flex-shrink-0">
                  Lamar Sekarang
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Application CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Tidak Menemukan Posisi yang Cocok?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Kirimkan CV Anda dan kami akan menghubungi Anda ketika ada posisi yang sesuai.
            </p>
            <Button
              href="mailto:careers@serenesanctuary.com?subject=General Application"
              variant="secondary"
              size="lg"
            >
              Kirim Lamaran Umum
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
