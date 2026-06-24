import React, { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useVelocity,
  useSpring,
} from 'framer-motion';

interface MarqueeProps {
  text: string;
  /** How many pixels of scroll == one full loop (lower = faster). Default 3000 */
  speed?: number;
  className?: string;
  direction?: 'left' | 'right';
}

export function Marquee({ text, speed = 3000, className = '', direction = 'left' }: MarqueeProps) {
  const scrollY = useMotionValue(0);
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 40, stiffness: 300 });

  // Drive x directly from scroll position (0 → -50% over `speed` px of scroll)
  const rawX = useTransform(
    scrollY,
    [0, speed],
    direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
    { clamp: false }
  );
  // Wrap so it loops: mod -50% → stays in 0% .. -50%
  const x = useTransform(rawX, (v) => {
    const mod = ((v % -50) - 50) % -50; // always in (-50, 0]
    return `${mod}%`;
  });

  // Skew based on scroll velocity for a momentum feel
  const skewX = useTransform(smoothVelocity, [-4000, 0, 4000], direction === 'left' ? [-10, 0, 10] : [10, 0, -10]);
  const skewXSpring = useSpring(skewX, { stiffness: 200, damping: 25 });

  useEffect(() => {
    const onScroll = () => scrollY.set(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollY]);

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div
        className={`inline-block ${className}`}
        style={{ x, skewX: skewXSpring }}
      >
        {[...Array(8)].map((_, i) => (
          <span key={i} className="inline-block px-8">{text}</span>
        ))}
      </motion.div>
    </div>
  );
}