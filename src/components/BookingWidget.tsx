"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./Button";

interface BookingWidgetProps {
  variant?: "hero" | "inline" | "sidebar";
}

export function BookingWidget({ variant = "hero" }: BookingWidgetProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const isHero = variant === "hero";
  const isSidebar = variant === "sidebar";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className={`
        ${isHero ? "glass p-6 md:p-8" : ""}
        ${isSidebar ? "bg-white p-6 shadow-lg" : ""}
        ${variant === "inline" ? "bg-warm-beige p-6" : ""}
      `}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = `/booking?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;
        }}
        className={`
          grid gap-4
          ${isHero ? "md:grid-cols-4 md:gap-6" : ""}
          ${isSidebar ? "grid-cols-1" : ""}
          ${variant === "inline" ? "md:grid-cols-4 md:gap-4" : ""}
        `}
      >
        <div className="flex flex-col">
          <label className="text-xs uppercase tracking-wider text-charcoal/60 mb-2">
            Check In
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full px-4 py-3 bg-white/80 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-xs uppercase tracking-wider text-charcoal/60 mb-2">
            Check Out
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full px-4 py-3 bg-white/80 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-xs uppercase tracking-wider text-charcoal/60 mb-2">
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full px-4 py-3 bg-white/80 border border-sage/30 focus:border-forest-green focus:outline-none transition-colors appearance-none cursor-pointer"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="w-full py-3.5"
          >
            Check Availability
          </Button>
        </div>
      </form>

      {isHero && (
        <p className="text-center text-sm text-charcoal/50 mt-4">
          Best rate guaranteed when booking direct
        </p>
      )}
    </motion.div>
  );
}
