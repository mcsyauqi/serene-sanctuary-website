"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn, SlideIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";

const timeline = [
  {
    year: "2010",
    title: "Visi Lahir",
    description: "Pendiri kami, Aria Wijaya, bermimpi menciptakan tempat pelarian yang menggabungkan kemewahan dengan keberlanjutan setelah perjalanan spiritual ke pedalaman Bali."
  },
  {
    year: "2012",
    title: "Menemukan Tanah",
    description: "Setelah 2 tahun pencarian, kami menemukan 200 hektar hutan perawan di lereng pegunungan yang sempurna untuk visi kami."
  },
  {
    year: "2015",
    title: "Pembangunan Berkelanjutan",
    description: "Konstruksi dimulai dengan prinsip bangunan hijau, menggunakan 90% material lokal dan teknik tradisional."
  },
  {
    year: "2018",
    title: "Serene Sanctuary Dibuka",
    description: "Resort resmi dibuka dengan 6 akomodasi perdana, spa, dan restoran organik pertama kami."
  },
  {
    year: "2020",
    title: "Ekspansi & Penghargaan",
    description: "Menambah 6 akomodasi baru dan menerima sertifikasi LEED Platinum serta Green Globe."
  },
  {
    year: "2024",
    title: "Hari Ini",
    description: "Terus berkomitmen pada kemewahan berkelanjutan, melayani ribuan tamu dari seluruh dunia setiap tahunnya."
  }
];

const team = [
  {
    name: "Aria Wijaya",
    role: "Pendiri & CEO",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "Visioner di balik Serene Sanctuary dengan 20+ tahun pengalaman di industri hospitality berkelanjutan."
  },
  {
    name: "Maya Kusuma",
    role: "Direktur Wellness",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bio: "Praktisi yoga bersertifikat dengan keahlian dalam terapi holistik dan tradisi penyembuhan Asia."
  },
  {
    name: "Budi Santoso",
    role: "Executive Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80",
    bio: "Chef farm-to-table terkenal yang mengadvokasi masakan organik dan berkelanjutan."
  },
  {
    name: "Dewi Lestari",
    role: "Direktur Keberlanjutan",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Ahli lingkungan dengan passion dalam konservasi dan praktik pariwisata regeneratif."
  }
];

const values = [
  {
    icon: "🌿",
    title: "Harmoni dengan Alam",
    description: "Setiap keputusan kami dibuat dengan mempertimbangkan dampak lingkungan. Kami hidup berdampingan dengan alam, bukan melawannya."
  },
  {
    icon: "💎",
    title: "Kemewahan Autentik",
    description: "Kemewahan sejati bukan tentang kemegahan, tetapi tentang pengalaman bermakna yang menyentuh jiwa dan meninggalkan kesan abadi."
  },
  {
    icon: "🤝",
    title: "Komunitas Lokal",
    description: "Kami bermitra dengan masyarakat lokal, memberdayakan pengrajin, petani, dan keluarga di sekitar kami untuk tumbuh bersama."
  },
  {
    icon: "🧘",
    title: "Kesejahteraan Holistik",
    description: "Kami percaya wellness adalah perjalanan menyeluruh yang mencakup pikiran, tubuh, jiwa, dan hubungan dengan alam."
  },
  {
    icon: "♻️",
    title: "Regenerasi Aktif",
    description: "Lebih dari sekedar berkelanjutan, kami aktif memulihkan ekosistem dan memberikan dampak positif pada lingkungan."
  },
  {
    icon: "❤️",
    title: "Pelayanan Tulus",
    description: "Setiap tamu adalah bagian dari keluarga kami. Kami melayani dengan hati dan perhatian personal yang tulus."
  }
];

const awards = [
  { name: "World Luxury Hotel Awards", year: "2023", category: "Best Eco Resort" },
  { name: "Conde Nast Traveler", year: "2023", category: "Gold List" },
  { name: "Travel + Leisure", year: "2022", category: "World's Best" },
  { name: "Green Globe", year: "2022", category: "Platinum Certified" },
  { name: "LEED", year: "2020", category: "Platinum Certified" },
  { name: "EarthCheck", year: "2021", category: "Gold Certified" }
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt="Tentang Kami"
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
            Cerita Kami
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Tentang Serene Sanctuary
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Perjalanan kami dalam menciptakan tempat di mana kemewahan dan alam hidup berdampingan dengan harmoni
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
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
                Visi & Misi
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Lebih dari Sekedar Resort
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                <strong className="text-charcoal">Visi kami</strong> adalah menjadi pelopor dalam
                pariwisata regeneratif, membuktikan bahwa kemewahan dan keberlanjutan dapat berjalan
                beriringan untuk menciptakan pengalaman yang menginspirasi dan menyembuhkan.
              </p>
              <p className="text-charcoal/70 mb-8">
                <strong className="text-charcoal">Misi kami</strong> adalah menyediakan sanctuary
                di mana setiap tamu dapat menemukan kembali koneksi dengan alam, diri sendiri, dan
                kesejahteraan holistik, sambil berkontribusi positif pada lingkungan dan komunitas lokal.
              </p>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <span className="font-heading text-4xl text-forest-green block">200</span>
                  <span className="text-sm text-charcoal/60">Hektar Hutan</span>
                </div>
                <div>
                  <span className="font-heading text-4xl text-forest-green block">12</span>
                  <span className="text-sm text-charcoal/60">Akomodasi Unik</span>
                </div>
                <div>
                  <span className="font-heading text-4xl text-forest-green block">6+</span>
                  <span className="text-sm text-charcoal/60">Tahun Melayani</span>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Values */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Nilai-Nilai Kami"
            title="Prinsip yang Memandu Kami"
            description="Setiap aspek dari Serene Sanctuary dibangun di atas fondasi nilai-nilai yang kami junjung tinggi."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <span className="text-4xl mb-4 block">{value.icon}</span>
                <h3 className="font-heading text-xl text-charcoal mb-3">
                  {value.title}
                </h3>
                <p className="text-charcoal/60 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Timeline */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            label="Perjalanan Kami"
            title="Sejarah Serene Sanctuary"
            description="Dari mimpi sederhana hingga menjadi salah satu eco-resort paling terkemuka."
          />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-forest-green/20" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Year bubble */}
                <div className="absolute left-8 md:left-1/2 w-16 h-16 -translate-x-1/2 bg-forest-green text-white rounded-full flex items-center justify-center font-heading text-lg z-10">
                  {item.year}
                </div>

                {/* Content */}
                <div className={`ml-24 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-20" : "md:pl-20"}`}>
                  <div className="bg-white p-6 shadow-lg">
                    <h3 className="font-heading text-xl text-charcoal mb-2">{item.title}</h3>
                    <p className="text-charcoal/60 text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Team */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Tim Kami"
            title="Orang-Orang di Balik Layar"
            description="Bertemu dengan tim berdedikasi yang membuat pengalaman Serene Sanctuary menjadi luar biasa."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white overflow-hidden group"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-charcoal">{member.name}</h3>
                  <p className="text-terracotta text-sm mb-3">{member.role}</p>
                  <p className="text-charcoal/60 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Awards */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Pengakuan"
            title="Penghargaan & Sertifikasi"
            description="Komitmen kami telah diakui oleh berbagai organisasi terkemuka di industri."
            light
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {awards.map((award, index) => (
              <motion.div
                key={`${award.name}-${award.year}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/10 p-6 text-center"
              >
                <span className="text-terracotta text-sm font-semibold">{award.year}</span>
                <h3 className="font-heading text-lg mt-2 mb-1">{award.name}</h3>
                <p className="text-white/70 text-xs">{award.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mb-6">
              Jadilah Bagian dari Cerita Kami
            </h2>
            <p className="text-charcoal/70 text-lg mb-8">
              Kami mengundang Anda untuk merasakan langsung keajaiban Serene Sanctuary.
              Setiap kunjungan Anda berkontribusi pada misi kami untuk pariwisata regeneratif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/booking" variant="primary" size="lg">
                Pesan Menginap
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Hubungi Kami
              </Button>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
