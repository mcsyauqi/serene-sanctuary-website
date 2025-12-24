"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/accommodations", label: "Accommodations" },
  { href: "/wellness", label: "Wellness" },
  { href: "/experiences", label: "Experiences" },
  { href: "/dining", label: "Dining" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/gallery", label: "Gallery" },
  { href: "/offers", label: "Offers" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-cream/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex flex-col items-center"
            >
              <span
                className={`font-heading text-2xl md:text-3xl font-medium tracking-wide transition-colors duration-300 ${
                  isScrolled ? "text-forest-green" : "text-white"
                }`}
              >
                Serene Sanctuary
              </span>
              <span
                className={`text-xs tracking-[0.3em] uppercase transition-colors duration-300 ${
                  isScrolled ? "text-sage" : "text-white/80"
                }`}
              >
                Eco Resort & Spa
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors duration-300 hover:text-terracotta ${
                  isScrolled ? "text-charcoal" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/booking"
              className={`px-6 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 ${
                isScrolled
                  ? "bg-forest-green text-white hover:bg-forest-green/90"
                  : "bg-white text-forest-green hover:bg-white/90"
              }`}
            >
              Book Your Escape
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative z-10 p-2"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={{
                  rotate: isMobileMenuOpen ? 45 : 0,
                  y: isMobileMenuOpen ? 8 : 0,
                }}
                className={`block h-0.5 w-full transition-colors ${
                  isScrolled || isMobileMenuOpen ? "bg-charcoal" : "bg-white"
                }`}
              />
              <motion.span
                animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                className={`block h-0.5 w-full transition-colors ${
                  isScrolled || isMobileMenuOpen ? "bg-charcoal" : "bg-white"
                }`}
              />
              <motion.span
                animate={{
                  rotate: isMobileMenuOpen ? -45 : 0,
                  y: isMobileMenuOpen ? -8 : 0,
                }}
                className={`block h-0.5 w-full transition-colors ${
                  isScrolled || isMobileMenuOpen ? "bg-charcoal" : "bg-white"
                }`}
              />
            </div>
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute top-0 right-0 w-full max-w-sm h-full bg-cream shadow-2xl"
            >
              <div className="pt-24 px-8">
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-xl font-heading text-charcoal hover:text-terracotta transition-colors"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.05 }}
                    className="pt-6 border-t border-sage/30"
                  >
                    <Link
                      href="/booking"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="inline-block px-8 py-3 bg-forest-green text-white font-semibold tracking-wide hover:bg-forest-green/90 transition-colors"
                    >
                      Book Your Escape
                    </Link>
                  </motion.div>
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
