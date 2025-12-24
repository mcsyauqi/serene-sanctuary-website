"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { sustainabilityStats } from "@/data/content";

export default function SustainabilityPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
            alt="Sustainability"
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
            Our Commitment
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Sustainable Luxury
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90"
          >
            True luxury means leaving the world better than we found it
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <AnimatedSection className="py-16 bg-forest-green text-white">
        <div className="max-w-7xl mx-auto px-6">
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
                <span className="font-heading text-4xl md:text-5xl block mb-2">
                  {stat.value}
                </span>
                <span className="font-semibold block mb-1">{stat.label}</span>
                <span className="text-sm text-white/70">{stat.description}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Our Approach */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Our Philosophy
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Living in Harmony with Nature
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                From the moment we envisioned Serene Sanctuary, sustainability was
                at the heart of every decision. We believe that luxury and
                environmental responsibility are not just compatible—they&apos;re
                inseparable.
              </p>
              <p className="text-charcoal/70 mb-8">
                Our 500-acre property serves as a model for regenerative tourism,
                demonstrating that hospitality can actively restore and protect
                natural ecosystems while providing exceptional guest experiences.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&q=80"
                  alt="Forest conservation"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Initiatives */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Our Initiatives"
            title="Making a Difference"
            description="Explore the programs and practices that guide our sustainability journey."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "☀️",
                title: "Renewable Energy",
                description:
                  "100% of our energy comes from on-site solar arrays and micro-hydro systems, making us completely carbon-neutral in our operations.",
              },
              {
                icon: "💧",
                title: "Water Conservation",
                description:
                  "Advanced rainwater harvesting, greywater recycling, and natural filtration systems reduce our water footprint by 80%.",
              },
              {
                icon: "🌱",
                title: "Organic Farm",
                description:
                  "Our 20-acre regenerative farm supplies 85% of our kitchen's produce while restoring soil health and biodiversity.",
              },
              {
                icon: "🚫",
                title: "Zero Waste",
                description:
                  "Comprehensive composting, recycling, and circular economy practices divert 95% of waste from landfills.",
              },
              {
                icon: "🦋",
                title: "Wildlife Conservation",
                description:
                  "Protected corridors and habitat restoration support over 50 species of native wildlife on our property.",
              },
              {
                icon: "🏘️",
                title: "Community Partnership",
                description:
                  "We source from local artisans and support community initiatives, keeping tourism benefits within the region.",
              },
            ].map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8"
              >
                <span className="text-4xl mb-4 block">{initiative.icon}</span>
                <h3 className="font-heading text-xl text-charcoal mb-3">
                  {initiative.title}
                </h3>
                <p className="text-charcoal/60 text-sm">{initiative.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Certifications */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
              Recognition
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
              Certifications & Awards
            </h2>
            <p className="text-charcoal/70 text-lg mb-12">
              Our commitment to sustainability has been recognized by leading
              environmental organizations worldwide.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "LEED Platinum Certified",
              "Green Globe Certified",
              "EarthCheck Gold",
              "B Corp Certified",
            ].map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-warm-beige flex items-center justify-center"
              >
                <span className="font-heading text-lg text-charcoal text-center">
                  {cert}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Get Involved */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Be Part of the Journey
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Your stay at Serene Sanctuary directly supports our conservation
              efforts. 5% of every booking goes to our environmental protection fund,
              supporting reforestation and wildlife protection programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/booking" variant="secondary" size="lg">
                Book Your Stay
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-forest-green"
              >
                Learn More
              </Button>
            </div>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
