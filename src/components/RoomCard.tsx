"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

interface RoomCardProps {
  room: {
    slug: string;
    name: string;
    category: string;
    description: string;
    image: string;
    capacity: number;
    size: string;
    priceFrom: number;
    amenities: string[];
  };
  index?: number;
}

export function RoomCard({ room, index = 0 }: RoomCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white overflow-hidden"
    >
      <Link href={`/accommodations/${room.slug}`}>
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={room.image}
            alt={room.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Quick Info Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-forest-green/80 flex items-center justify-center p-6"
          >
            <div className="text-center text-white">
              <p className="text-sm uppercase tracking-wider mb-4">Fasilitas</p>
              <ul className="space-y-2 text-sm">
                {room.amenities.slice(0, 5).map((amenity) => (
                  <li key={amenity}>{amenity}</li>
                ))}
              </ul>
              <div className="mt-6 px-6 py-2 border border-white text-sm uppercase tracking-wider">
                Lihat Detail
              </div>
            </div>
          </motion.div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-xs uppercase tracking-wider text-forest-green">
            {room.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-heading text-2xl text-charcoal mb-2">
            {room.name}
          </h3>
          <p className="text-charcoal/60 text-sm mb-4 line-clamp-2">
            {room.description}
          </p>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4 text-charcoal/60">
              <span className="flex items-center gap-1">
                <UserIcon />
                {room.capacity}
              </span>
              <span>{room.size}</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-charcoal/50 block">Mulai</span>
              <span className="font-heading text-xl text-forest-green">
                Rp {room.priceFrom.toLocaleString('id-ID')}
              </span>
              <span className="text-charcoal/50 text-xs">/malam</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function UserIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}
