"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { offers } from "@/data/content";

export default function OffersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1920&q=80"
            alt="Special Offers"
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
            Special Offers
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium mb-6"
          >
            Curated Packages
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/90 max-w-2xl mx-auto"
          >
            Experience the best of Serene Sanctuary with our thoughtfully designed packages
          </motion.p>
        </div>
      </section>

      {/* Packages */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-20">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={offer.image}
                      alt={offer.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 px-4 py-2 bg-terracotta text-white text-sm font-semibold">
                      Save ${offer.originalPrice - offer.price}
                    </div>
                  </div>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <span className="text-sm uppercase tracking-wider text-terracotta">
                    {offer.tagline}
                  </span>
                  <h2 className="font-heading text-3xl md:text-4xl text-charcoal mt-2 mb-4">
                    {offer.name}
                  </h2>
                  <p className="text-charcoal/70 mb-6">{offer.description}</p>

                  <h3 className="font-semibold text-charcoal mb-3">Package Includes:</h3>
                  <ul className="space-y-2 mb-6">
                    {offer.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-charcoal/70">
                        <CheckIcon />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-end gap-4 mb-6">
                    <div>
                      <span className="text-sm text-charcoal/50 line-through">
                        ${offer.originalPrice}
                      </span>
                      <span className="font-heading text-4xl text-forest-green ml-2">
                        ${offer.price}
                      </span>
                    </div>
                    <span className="text-sm text-charcoal/50">
                      Valid until {offer.validUntil}
                    </span>
                  </div>

                  <Button href="/booking" variant="primary">
                    Book This Package
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Gift Certificates */}
      <AnimatedSection className="py-20 md:py-28 bg-warm-beige">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                The Perfect Gift
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-charcoal mt-3 mb-6">
                Gift Certificates
              </h2>
              <p className="text-charcoal/70 text-lg mb-6">
                Give the gift of serenity. Our gift certificates can be used for
                accommodations, spa treatments, dining experiences, or any of our
                curated packages.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Available in any amount from $100",
                  "Valid for 2 years from purchase",
                  "Beautifully presented digital or printed cards",
                  "Personal message included",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-charcoal/70">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href="/booking" variant="primary">
                Purchase Gift Certificate
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square relative bg-forest-green flex items-center justify-center p-12">
                <div className="text-center text-white">
                  <span className="text-sm uppercase tracking-[0.3em] block mb-2">
                    Gift Certificate
                  </span>
                  <span className="font-heading text-5xl block mb-4">
                    Serene Sanctuary
                  </span>
                  <span className="text-white/70">
                    An escape to serenity awaits
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Custom Package CTA */}
      <AnimatedSection className="py-20 md:py-28 bg-forest-green text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-5xl mb-6">
              Create Your Perfect Escape
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Can&apos;t find the perfect package? Our concierge team can create a
              bespoke experience tailored to your preferences and occasions.
            </p>
            <Button
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-forest-green"
            >
              Inquire About Custom Packages
            </Button>
          </FadeIn>
        </div>
      </AnimatedSection>
    </>
  );
}

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-forest-green flex-shrink-0 mt-0.5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
