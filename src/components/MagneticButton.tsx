import { useRef, useState, useEffect, ReactNode, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  id,
  href,
  target,
  rel,
  type = "button"
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const [isTouch, setIsTouch] = useState<boolean>(false);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const isTouchDevice = 
      'ontouchstart' in window || 
      navigator.maxTouchPoints > 0 || 
      window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(isTouchDevice);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physical system config for premium magnetic dampening
  const springConfig = { damping: 15, stiffness: 120, mass: 0.15 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (isTouch || prefersReduced || !buttonRef.current) return;

    const { clientX, clientY } = e;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Radius of active pull
    const activeRadius = 100;
    // Max magnetic shift in pixels
    const maxShift = 12;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    
    if (distance < activeRadius) {
      // Scale displacement by distance to make it feel organic
      const strength = (activeRadius - distance) / activeRadius;
      x.set(distanceX * strength * (maxShift / activeRadius));
      y.set(distanceY * strength * (maxShift / activeRadius));
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const styleProps = prefersReduced ? {} : { x: springX, y: springY };

  if (href) {
    return (
      <motion.a
        ref={buttonRef}
        id={id}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={styleProps}
        className={`inline-block select-none ${className}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={buttonRef}
      id={id}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={styleProps}
      className={`inline-block select-none cursor-pointer ${className}`}
    >
      {children}
    </motion.button>
  );
}
