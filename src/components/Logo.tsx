import { Link } from "react-router-dom";

export function Logo({ className = "h-8" }: { className?: string }) {
  // SVG recreated based on Driver Made brand guidelines
  return (
    <svg 
      viewBox="0 0 260 160" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer D shape with inner cutout */}
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M 20 20 H 80 C 113.137 20 140 46.863 140 80 C 140 113.137 113.137 140 80 140 H 20 V 20 Z M 52 52 H 80 C 95.464 52 108 64.536 108 80 C 108 95.464 95.464 108 80 108 H 52 V 52 Z" 
        fill="currentColor" 
      />
      
      {/* 3 Purple parallel slashes */}
      {/* Gap between shapes can be added using a stroke matching the background, but relying on placement here */}
      <polygon points="120,20 152,20 72,140 40,140" fill="#7C3AED" />
      <polygon points="172,20 204,20 124,140 92,140" fill="#7C3AED" />
      <polygon points="224,20 256,20 176,140 144,140" fill="#7C3AED" />
    </svg>
  );
}
