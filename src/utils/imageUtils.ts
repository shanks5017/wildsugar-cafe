import { SyntheticEvent } from 'react';

/**
 * Production-ready Image utilities for Wild Sugar Patisserie & Cafe.
 * Generates beautiful, responsive inline SVG vector placeholders matching the brand identity
 * (#FAF6F0 cream background, #23120C deep cocoa text, #C28C7E dusty rose accents, and #C09A60 gold frame).
 */

export function getBrandedPlaceholder(filename: string, width = 800, height = 600): string {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%">
      <rect width="100%" height="100%" fill="#FAF6F0" />
      
      <!-- Elegant gold dashed borders -->
      <rect x="15" y="15" width="${width - 30}" height="${height - 30}" fill="none" stroke="#C09A60" stroke-width="1.5" stroke-dasharray="4,4" />
      
      <!-- Subtly shaded corner accents -->
      <path d="M 15 35 L 15 15 L 35 15" fill="none" stroke="#C28C7E" stroke-width="2" />
      <path d="M ${width - 15} 35 L ${width - 15} 15 L ${width - 35} 15" fill="none" stroke="#C28C7E" stroke-width="2" />
      <path d="M 15 ${height - 35} L 15 ${height - 15} L 35 ${height - 15}" fill="none" stroke="#C28C7E" stroke-width="2" />
      <path d="M ${width - 15} ${height - 35} L ${width - 15} ${height - 15} L ${width - 35} ${height - 15}" fill="none" stroke="#C28C7E" stroke-width="2" />
      
      <!-- Geometric artistic guide lines -->
      <line x1="15" y1="15" x2="${width - 15}" y2="${height - 15}" stroke="#C28C7E" stroke-opacity="0.05" stroke-width="1" />
      <line x1="${width - 15}" y1="15" x2="15" y2="${height - 15}" stroke="#C28C7E" stroke-opacity="0.05" stroke-width="1" />

      <!-- Center Typography & Artwork -->
      <g transform="translate(${width / 2}, ${height / 2})">
        <!-- Elegant minimalist pastry logo vector -->
        <g transform="translate(0, -35) scale(1.2)">
          <path d="M-15,-10 C-15,-22 15,-22 15,-10 C25,-10 25,5 15,5 C15,15 -15,15 -15,5 C-25,5 -25,-10 -15,-10 Z" fill="none" stroke="#C28C7E" stroke-width="1.5" />
          <path d="M-8,0 L8,0 M-4,4 L4,4" fill="none" stroke="#C28C7E" stroke-width="1.5" />
          <circle cx="0" cy="-14" r="2.5" fill="#C09A60" />
        </g>
        
        <!-- Brand label -->
        <text font-family="'Cormorant Garamond', 'Georgia', serif" font-size="20" font-style="italic" font-weight="600" fill="#23120C" text-anchor="middle" y="20">Wild Sugar Patisserie</text>
        
        <!-- Status -->
        <rect x="-80" y="35" width="160" height="20" fill="#C28C7E" rx="10" />
        <text font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="700" fill="#FAF6F0" letter-spacing="1.5" text-anchor="middle" y="48">ASSET REQUIRED</text>
        
        <!-- Sourcing metadata -->
        <text font-family="'JetBrains Mono', monospace" font-size="10" fill="#23120C" fill-opacity="0.7" text-anchor="middle" y="80">${filename}</text>
        <text font-family="'Plus Jakarta Sans', sans-serif" font-size="9" fill="#23120C" fill-opacity="0.4" text-anchor="middle" y="98">Aspect: ${width} &times; ${height}</text>
      </g>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

/**
 * Global fallback handler for broken or missing images.
 * Smoothly replaces the src attribute with a pre-configured, beautiful branded SVG placeholder.
 */
export function handleImageError(e: SyntheticEvent<HTMLImageElement, Event>, filename: string, width = 800, height = 600) {
  const target = e.currentTarget;
  // Prevent infinite failure loops if placeholder somehow fails
  if (target.src.startsWith('data:image/svg')) {
    return;
  }
  target.src = getBrandedPlaceholder(filename, width, height);
}
