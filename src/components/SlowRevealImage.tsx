import { useState } from 'react';
import { motion } from 'motion/react';
import { handleImageError } from '../utils/imageUtils';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface SlowRevealImageProps {
  src: string;
  alt: string;
  className?: string; // Container className
  imgClassName?: string; // Img element className
  width?: number;
  height?: number;
  filename: string;
  fetchPriority?: "high" | "low" | "auto";
  loading?: "lazy" | "eager";
}

export default function SlowRevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  width = 800,
  height = 600,
  filename,
  fetchPriority = "auto",
  loading = "lazy"
}: SlowRevealImageProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [hasLoaded, setHasLoaded] = useState<boolean>(false);

  if (prefersReduced) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover ${imgClassName}`}
          referrerPolicy="no-referrer"
          fetchPriority={fetchPriority}
          loading={loading}
          onError={(e) => handleImageError(e, filename, width, height)}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Underlying Image */}
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.15, opacity: 0 }}
        animate={hasLoaded ? { scale: 1, opacity: 1 } : { scale: 1.15, opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
        onLoad={() => setHasLoaded(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
        referrerPolicy="no-referrer"
        fetchPriority={fetchPriority}
        loading={loading}
        onError={(e) => handleImageError(e, filename, width, height)}
      />

      {/* Elegant sliding cover mask - dusty rose / warm gold shade */}
      <motion.div
        initial={{ x: "0%" }}
        animate={hasLoaded ? { x: "100%" } : { x: "0%" }}
        transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-rose-light/95 pointer-events-none z-10"
        style={{ originX: 1 }}
      />
      
      {/* Background backing during loading/reveal */}
      <div className="absolute inset-0 bg-cream-dark -z-10" />
    </div>
  );
}
