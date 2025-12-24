"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} mb-12 md:mb-16`}
    >
      {label && (
        <span
          className={`text-sm uppercase tracking-[0.2em] ${
            light ? "text-white/70" : "text-terracotta"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`font-heading text-4xl md:text-5xl lg:text-6xl mt-3 ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg ${
            light ? "text-white/80" : "text-charcoal/70"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
