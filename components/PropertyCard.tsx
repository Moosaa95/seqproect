'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, Users, Star } from 'lucide-react';
import ImageWithLoader from './ImageWithLoader';
import type { Property } from '@/lib/data';
import { useState } from 'react';

interface PropertyCardProps {
  property: Property;
  index: number;
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="h-full"
    >
      <Link href={`/properties/${property.id}`}>
        <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
          {/* Image Container - More compact */}
          <div className="relative h-48 sm:h-52 md:h-56 overflow-hidden bg-gray-100">
            <motion.div
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <ImageWithLoader
                src={property.images[0]}
                alt={property.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </motion.div>

            {/* Subtle overlay on hover */}
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Status Badge - Smaller and cleaner */}
            <div className="absolute top-3 left-3">
              <div className="bg-white/95 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-lg text-xs font-semibold shadow-sm">
                For {property.status === 'rent' ? 'Rent' : 'Sale'}
              </div>
            </div>
          </div>

          {/* Content - More compact */}
          <div className="p-4 flex-1 flex flex-col">
            {/* Location and rating */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center text-gray-600 gap-1 flex-1 min-w-0">
                <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span className="text-xs font-medium truncate">{property.location}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Star className="h-3.5 w-3.5 fill-gray-900 text-gray-900" />
                <span className="text-xs font-semibold">New</span>
              </div>
            </div>

            {/* Title - More compact */}
            <h3 className="text-base font-semibold text-gray-900 mb-2 line-clamp-1 group-hover:text-gray-700 transition-colors">
              {property.title}
            </h3>

            {/* Features - Minimal */}
            <div className="flex items-center gap-3 text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <BedDouble className="h-3.5 w-3.5 text-gray-400" />
                <span className="text-xs font-medium">{property.bedrooms} bed</span>
              </div>
              <span className="text-gray-300">·</span>
              <div className="flex items-center gap-1">
                <Bath className="h-3.5 w-3.5 text-gray-400" />
                <span className="text-xs font-medium">{property.bathrooms} bath</span>
              </div>
              {property.status === 'rent' && property.guests && (
                <>
                  <span className="text-gray-300">·</span>
                  <div className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-gray-400" />
                    <span className="text-xs font-medium">{property.guests} guests</span>
                  </div>
                </>
              )}
            </div>

            {/* Price - Clean and prominent */}
            <div className="mt-auto pt-3 border-t border-gray-100">
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold text-gray-900">
                  {property.currency}{property.price.toLocaleString()}
                </span>
                {property.status === 'rent' && (
                  <span className="text-sm text-gray-600">night</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
