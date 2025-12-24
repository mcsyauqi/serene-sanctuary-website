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
            alt="Luxury Accommodations"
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
            Accommodations
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium"
          >
            Find Your Retreat
          </motion.h1>
        </div>
      </section>

      {/* Introduction */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-lg text-charcoal/70">
            Each of our accommodations has been thoughtfully designed to immerse you
            in nature while providing the utmost in sustainable luxury. From treetop
            hideaways to riverside cabins, find the perfect setting for your escape.
          </p>
        </div>
      </AnimatedSection>

      {/* Room Categories */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            label="Our Spaces"
            title="Unique Accommodations"
            description="Every stay is an experience, every room a sanctuary."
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
            label="What's Included"
            title="Every Stay Features"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🌿",
                title: "Organic Amenities",
                description: "Locally-sourced, sustainable toiletries and linens",
              },
              {
                icon: "🍳",
                title: "Farm Breakfast",
                description: "Daily breakfast from our organic farm kitchen",
              },
              {
                icon: "🧘",
                title: "Wellness Access",
                description: "Complimentary yoga, meditation, and spa facilities",
              },
              {
                icon: "🚗",
                title: "Resort Transport",
                description: "Electric vehicle transfers throughout the sanctuary",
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
    </>
  );
}
