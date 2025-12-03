'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, Maximize, Heart } from 'lucide-react';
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Link href={`/properties/${property.id}`}>
        <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
          {/* Image Container */}
          <div className="relative h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden bg-gray-200">
            <motion.div
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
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

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Status Badge */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="absolute top-3 left-3 sm:top-4 sm:left-4"
            >
              <div className="bg-[#3a3a41] text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm bg-opacity-90 shadow-lg">
                For {property.status === 'rent' ? 'Rent' : 'Sale'}
              </div>
            </motion.div>

            {/* Featured Badge */}
            {property.featured && (
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute top-3 right-3 sm:top-4 sm:right-4"
              >
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm shadow-lg flex items-center gap-1">
                  <span>✨</span> Featured
                </div>
              </motion.div>
            )}

            {/* Favorite Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
              onClick={(e) => {
                e.preventDefault();
                // Add to favorites logic
              }}
            >
              <Heart className="h-5 w-5 text-gray-700 hover:text-red-500 transition-colors" />
            </motion.button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Location */}
            <div className="flex items-center text-gray-600 mb-3 gap-1">
              <MapPin className="h-4 w-4 text-[#3a3a41] flex-shrink-0" />
              <span className="text-sm font-medium truncate">{property.location}</span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#3a3a41] transition-colors duration-300">
              {property.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
              {property.description}
            </p>

            {/* Price */}
            <div className="mb-4 pb-4 border-b border-gray-100">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl sm:text-3xl font-bold text-[#3a3a41]">
                  {property.currency}{property.price.toLocaleString()}
                </span>
                {property.status === 'rent' && (
                  <span className="text-sm sm:text-base text-gray-600 font-medium">/month</span>
                )}
              </div>
            </div>

            {/* Features */}
            <div className="flex items-center justify-between gap-2 text-gray-600">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1.5 sm:gap-2 bg-gray-50 px-2 sm:px-3 py-2 rounded-lg flex-1 justify-center"
              >
                <BedDouble className="h-4 w-4 text-[#3a3a41] flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">{property.bedrooms}</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1.5 sm:gap-2 bg-gray-50 px-2 sm:px-3 py-2 rounded-lg flex-1 justify-center"
              >
                <Bath className="h-4 w-4 text-[#3a3a41] flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">{property.bathrooms}</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1.5 sm:gap-2 bg-gray-50 px-2 sm:px-3 py-2 rounded-lg flex-1 justify-center"
              >
                <Maximize className="h-4 w-4 text-[#3a3a41] flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">{property.area}m²</span>
              </motion.div>
            </div>

            {/* View Details Button - Always visible on mobile, hover on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
              transition={{ duration: 0.3 }}
              className="mt-4 hidden md:block"
            >
              <div className="w-full bg-[#3a3a41] text-white text-center py-3 rounded-xl font-semibold hover:bg-[#2a2a31] transition-colors">
                View Details →
              </div>
            </motion.div>

            {/* View Details Button - Always visible on mobile */}
            <div className="mt-4 md:hidden">
              <div className="w-full bg-[#3a3a41] text-white text-center py-3 rounded-xl font-semibold active:bg-[#2a2a31] transition-colors">
                View Details →
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
