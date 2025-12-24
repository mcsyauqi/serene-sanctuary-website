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
            alt="Dining"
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
            Dining
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Nourish Body & Soul
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Farm-fresh cuisine celebrating local flavors and sustainable practices
          </motion.p>
        </div>
      </section>

      {/* Philosophy */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                Our Philosophy
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                From Our Gardens to Your Table
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                At Serene Sanctuary, dining is an integral part of the wellness
                experience. Our culinary team works hand-in-hand with our organic
                farm to create dishes that nourish both body and soul.
              </p>
              <p className="text-charcoal/70 mb-8">
                We believe in the power of food to heal and connect. Every meal
                features ingredients harvested at peak freshness, prepared with
                techniques that preserve their natural goodness.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "85%", label: "Ingredients from within 50km" },
                  { value: "100%", label: "Organic produce" },
                  { value: "Zero", label: "Food waste" },
                  { value: "Daily", label: "Fresh harvest" },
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
                  alt="Fresh organic produce"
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
            label="Dining Venues"
            title="Where to Dine"
            description="Each venue offers a unique culinary journey in a setting designed to enhance your dining experience."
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
                    Hours: {venue.hours}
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
                    Reserve a Table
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
            label="Special Occasions"
            title="Private Dining Experiences"
            description="Create unforgettable memories with our exclusive dining experiences."
            light
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Treehouse Dinner",
                description: "Dine among the canopy with a bespoke tasting menu",
                price: "From $350 per couple",
              },
              {
                name: "Starlight Dinner",
                description: "Open-air dining under the stars with chef's selection",
                price: "From $400 per couple",
              },
              {
                name: "Chef's Table",
                description: "Interactive dining experience with our executive chef",
                price: "From $200 per person",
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
              Inquire About Private Dining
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
              Dining in Your Sanctuary
            </h2>
            <p className="text-charcoal/70 text-lg mb-8">
              Prefer to dine in the privacy of your accommodation? Our in-room
              dining menu features the same farm-fresh dishes, delivered to your
              door. Available 7am - 10pm daily.
            </p>
            <Button href="/booking" variant="primary">
              View In-Room Menu
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}
