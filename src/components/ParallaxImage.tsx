import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue } from
'framer-motion';
interface ParallaxImageProps {
  src: string;
  alt: string;
  /** Parallax intensity as a percentage of the FRAME height that the image travels each direction. 0–30 recommended. */
  strength?: number;
  className?: string;
  imgClassName?: string;
  /** Optional external progress (e.g. shared section scroll). If omitted, the component measures its own scroll. */
  progress?: MotionValue<number>;
}
/**
 * Accurate parallax: the image is oversized by exactly 2 × strength (a buffer above and below),
 * and is translated by at most `strength` of the FRAME height in either direction.
 * Because the travel never exceeds the buffer, the frame is ALWAYS fully covered — no gaps, ever.
 */
export function ParallaxImage({
  src,
  alt,
  strength = 16,
  className = '',
  imgClassName = '',
  progress
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const local = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const p = progress ?? local.scrollYProgress;
  // Image is (100 + 2*strength)% tall, pinned with a -strength% buffer at the top.
  const imgHeight = 100 + strength * 2;
  const topOffset = -strength;
  // Translate range expressed in IMAGE-height units so the actual shift equals ±strength% of the FRAME.
  const yMaxImgPct = strength / imgHeight * 100;
  const y = useTransform(p, [0, 1], [`${-yMaxImgPct}%`, `${yMaxImgPct}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        className={`absolute left-0 w-full object-cover ${imgClassName}`}
        style={
        reduce ?
        {
          height: '100%',
          top: 0
        } :
        {
          height: `${imgHeight}%`,
          top: `${topOffset}%`,
          y
        }
        } />
      
    </div>);

}