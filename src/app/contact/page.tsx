"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
            alt="Contact Us"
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
            Contact
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-medium"
          >
            Get in Touch
          </motion.h1>
        </div>
      </section>

      {/* Contact Info & Form */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            {/* Contact Information */}
            <FadeIn>
              <span className="text-sm uppercase tracking-[0.2em] text-terracotta">
                We&apos;re Here to Help
              </span>
              <h2 className="font-heading text-4xl text-charcoal mt-3 mb-8">
                Connect With Us
              </h2>

              <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <LocationIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Location</h3>
                    <p className="text-charcoal/60">
                      123 Forest Haven Road
                      <br />
                      Mountain Valley, MV 12345
                      <br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <PhoneIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Phone</h3>
                    <p className="text-charcoal/60">
                      Reservations: +1 (234) 567-890
                      <br />
                      General: +1 (234) 567-891
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <EmailIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Email</h3>
                    <p className="text-charcoal/60">
                      reservations@serenesanctuary.com
                      <br />
                      info@serenesanctuary.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-forest-green/10 flex items-center justify-center flex-shrink-0">
                    <ClockIcon />
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Hours</h3>
                    <p className="text-charcoal/60">
                      Reservations: 24/7
                      <br />
                      Front Desk: 6:00 AM - 11:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative aspect-[4/3] bg-warm-beige">
                <div className="absolute inset-0 flex items-center justify-center text-charcoal/40">
                  <div className="text-center">
                    <MapIcon />
                    <p className="mt-2 text-sm">Interactive Map</p>
                    <p className="text-xs">Mapbox Integration</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Contact Form */}
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 md:p-10 shadow-lg">
                <h3 className="font-heading text-2xl text-charcoal mb-6">
                  Send Us a Message
                </h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Subject
                    </label>
                    <select className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors">
                      <option>General Inquiry</option>
                      <option>Reservations</option>
                      <option>Spa & Wellness</option>
                      <option>Private Events</option>
                      <option>Press & Media</option>
                      <option>Partnerships</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full">
                    Send Message
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </AnimatedSection>

      {/* Weather Widget */}
      <AnimatedSection className="py-16 bg-warm-beige">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-8 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="font-heading text-2xl text-charcoal mb-2">
                  Current Weather
                </h3>
                <p className="text-charcoal/60">At Serene Sanctuary</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <span className="text-5xl">☀️</span>
                </div>
                <div>
                  <span className="font-heading text-4xl text-charcoal">24°C</span>
                  <p className="text-charcoal/60 text-sm">Clear skies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* FAQ */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-heading text-4xl text-charcoal text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "What is the check-in and check-out time?",
                a: "Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request.",
              },
              {
                q: "Is airport transfer available?",
                a: "Yes, we offer complimentary electric vehicle transfers from the nearest airport (45 minutes away) for stays of 3 nights or more.",
              },
              {
                q: "Are children welcome?",
                a: "We welcome children of all ages. Our family accommodations and kids' programs ensure an enriching experience for younger guests.",
              },
              {
                q: "What is your cancellation policy?",
                a: "Free cancellation up to 14 days before arrival. Cancellations within 14 days are subject to one night's charge.",
              },
              {
                q: "Is WiFi available?",
                a: "Complimentary high-speed WiFi is available in all accommodations and public areas. We also offer digital detox packages for those seeking to disconnect.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6"
              >
                <h3 className="font-semibold text-charcoal mb-2">{faq.q}</h3>
                <p className="text-charcoal/60">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}

function LocationIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="w-6 h-6 text-forest-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  );
}
