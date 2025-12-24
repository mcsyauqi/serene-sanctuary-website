"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection, FadeIn } from "@/components/AnimatedSection";
import { Button } from "@/components/Button";
import { rooms } from "@/data/content";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80"
            alt="Pesan Menginap"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-charcoal/50" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl font-medium"
          >
            Pesan Pelarian Anda
          </motion.h1>
        </div>
      </section>

      {/* Booking Steps */}
      <AnimatedSection className="py-12 bg-warm-beige">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex justify-between items-center">
            {[
              { num: 1, label: "Pilih Tanggal" },
              { num: 2, label: "Pilih Kamar" },
              { num: 3, label: "Detail Tamu" },
              { num: 4, label: "Konfirmasi" },
            ].map((s, index) => (
              <div
                key={s.num}
                className={`flex items-center ${index < 3 ? "flex-1" : ""}`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= s.num
                      ? "bg-forest-green text-white"
                      : "bg-charcoal/10 text-charcoal/50"
                  }`}
                >
                  {s.num}
                </div>
                <span
                  className={`ml-3 hidden md:block text-sm ${
                    step >= s.num ? "text-charcoal" : "text-charcoal/50"
                  }`}
                >
                  {s.label}
                </span>
                {index < 3 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 ${
                      step > s.num ? "bg-forest-green" : "bg-charcoal/10"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Booking Form */}
      <AnimatedSection className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          {/* Step 1: Select Dates */}
          {step === 1 && (
            <FadeIn>
              <div className="max-w-2xl mx-auto">
                <h2 className="font-heading text-3xl text-charcoal text-center mb-8">
                  Pilih Tanggal Anda
                </h2>
                <div className="bg-white p-8 shadow-lg">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        Check In
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        Check Out
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="mb-8">
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Tamu
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} Tamu
                        </option>
                      ))}
                    </select>
                  </div>
                  <Button
                    onClick={() => setStep(2)}
                    variant="primary"
                    className="w-full"
                  >
                    Cek Ketersediaan
                  </Button>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Step 2: Choose Room */}
          {step === 2 && (
            <FadeIn>
              <h2 className="font-heading text-3xl text-charcoal text-center mb-8">
                Pilih Akomodasi Anda
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {rooms.map((room) => (
                  <div
                    key={room.slug}
                    onClick={() => setSelectedRoom(room.slug)}
                    className={`bg-white cursor-pointer transition-all ${
                      selectedRoom === room.slug
                        ? "ring-2 ring-forest-green shadow-lg"
                        : "hover:shadow-md"
                    }`}
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-heading text-lg text-charcoal">
                        {room.name}
                      </h3>
                      <p className="text-sm text-charcoal/60 mb-2">
                        Hingga {room.capacity} tamu • {room.size}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-xl text-forest-green">
                          Rp {room.priceFrom.toLocaleString('id-ID')}
                        </span>
                        <span className="text-xs text-charcoal/50">/malam</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between">
                <Button onClick={() => setStep(1)} variant="ghost">
                  Kembali
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  variant="primary"
                  disabled={!selectedRoom}
                >
                  Lanjutkan
                </Button>
              </div>
            </FadeIn>
          )}

          {/* Step 3: Guest Details */}
          {step === 3 && (
            <FadeIn>
              <div className="max-w-2xl mx-auto">
                <h2 className="font-heading text-3xl text-charcoal text-center mb-8">
                  Detail Tamu
                </h2>
                <div className="bg-white p-8 shadow-lg">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        Nama Depan
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                        Nama Belakang
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Telepon
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="mb-8">
                    <label className="block text-sm uppercase tracking-wider text-charcoal/60 mb-2">
                      Permintaan Khusus
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors resize-none"
                      placeholder="Kebutuhan diet, acara khusus, atau kebutuhan aksesibilitas..."
                    />
                  </div>
                  <div className="flex justify-between">
                    <Button onClick={() => setStep(2)} variant="ghost">
                      Kembali
                    </Button>
                    <Button onClick={() => setStep(4)} variant="primary">
                      Tinjau Pemesanan
                    </Button>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && (
            <FadeIn>
              <div className="max-w-2xl mx-auto">
                <h2 className="font-heading text-3xl text-charcoal text-center mb-8">
                  Tinjau & Konfirmasi
                </h2>
                <div className="bg-white p-8 shadow-lg">
                  <div className="border-b border-charcoal/10 pb-6 mb-6">
                    <h3 className="font-heading text-xl text-charcoal mb-4">
                      Ringkasan Pemesanan
                    </h3>
                    {selectedRoom && (
                      <div className="flex gap-4">
                        <div className="relative w-24 h-24 flex-shrink-0">
                          <Image
                            src={rooms.find((r) => r.slug === selectedRoom)?.image || ""}
                            alt="Kamar"
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-charcoal">
                            {rooms.find((r) => r.slug === selectedRoom)?.name}
                          </p>
                          <p className="text-sm text-charcoal/60">
                            {checkIn} - {checkOut}
                          </p>
                          <p className="text-sm text-charcoal/60">{guests} tamu</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-b border-charcoal/10 pb-6 mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-charcoal/60">Akomodasi</span>
                      <span className="text-charcoal">Rp 20.500.000</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-charcoal/60">Pajak & Biaya</span>
                      <span className="text-charcoal">Rp 3.075.000</span>
                    </div>
                    <div className="flex justify-between font-semibold text-lg">
                      <span className="text-charcoal">Total</span>
                      <span className="text-forest-green">Rp 23.575.000</span>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button onClick={() => setStep(3)} variant="ghost">
                      Kembali
                    </Button>
                    <Button variant="primary">Konfirmasi Pemesanan</Button>
                  </div>
                </div>

                <p className="text-center text-sm text-charcoal/50 mt-6">
                  Dengan mengonfirmasi, Anda menyetujui syarat dan kebijakan pembatalan kami.
                  <br />
                  Harga terbaik dijamin saat pemesanan langsung.
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </AnimatedSection>

      {/* Need Help */}
      <AnimatedSection className="py-16 bg-warm-beige">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="font-heading text-2xl text-charcoal mb-4">
            Butuh Bantuan?
          </h3>
          <p className="text-charcoal/60 mb-6">
            Tim reservasi kami tersedia 24/7 untuk membantu merencanakan menginap sempurna Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+6281234567890"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-charcoal/20 hover:border-forest-green transition-colors"
            >
              <PhoneIcon />
              +62 812 3456 7890
            </a>
            <a
              href="mailto:reservasi@serenesanctuary.com"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-charcoal/20 hover:border-forest-green transition-colors"
            >
              <EmailIcon />
              reservasi@serenesanctuary.com
            </a>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}
