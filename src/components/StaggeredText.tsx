import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface StaggeredTextProps {
  text: string;
  className?: string;
  el?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  staggerDelay?: number;
  once?: boolean;
}

export default function StaggeredText({
  text,
  className = "",
  el = "h2",
  staggerDelay = 0.035,
  once = true
}: StaggeredTextProps) {
  const prefersReduced = usePrefersReducedMotion();

  // If user prefers reduced motion, render clean, non-animated semantic tags
  if (prefersReduced) {
    const Tag = el;
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: "100%",
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 140,
        mass: 0.8
      },
    },
  };

  const MotionTag = motion[el] as any;

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-10%" }}
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, index) => (
        <span 
          key={`${word}-${index}`} 
          className="inline-block overflow-hidden mr-[0.22em] last:mr-0 -my-1 py-1"
        >
          <motion.span
            variants={wordVariants}
            className="inline-block origin-bottom"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
