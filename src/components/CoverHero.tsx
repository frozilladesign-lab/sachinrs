import React, { useRef } from 'react';
import heroPortrait from '../assets/heropp.png';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';

export function CoverHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked transforms
  const imageY       = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const imageScale   = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const textOpacity  = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const textY        = useTransform(scrollYProgress, [0, 0.5], ['0%', '-8%']);
  const tickerX      = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

  // Mouse-parallax tilt on portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [6, -6]), { stiffness: 80, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-8, 8]), { stiffness: 80, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex flex-col md:grid md:grid-cols-12 bg-porta-bg pt-24 md:pt-0 overflow-hidden"
    >
      {/* ── Grain overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 z-30 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '180px',
        }}
      />

      {/* ── Hero video block ── */}
      <motion.div
        className="md:col-start-7 md:col-span-6 h-[70vh] md:h-screen relative overflow-hidden order-2 md:order-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        {/* Scroll-linked scale */}
        <motion.div
          className="absolute inset-0"
          style={{ scale: imageScale, y: imageY }}
        >
          <iframe
            src="https://streamable.com/e/1c97s2?autoplay=1&muted=1&nocontrols=1"
            allow="fullscreen; autoplay"
            allowFullScreen
            title="Sachin Silva — hero video"
            style={{
              border: 'none',
              width: '120%',
              height: '120%',
              position: 'absolute',
              left: '-10%',
              top: '-10%',
              overflow: 'hidden',
              objectFit: 'cover',
              pointerEvents: 'none',
            }}
          />
        </motion.div>
        {/* Vignette — blends video into page */}
        <div className="absolute inset-0 bg-gradient-to-t from-porta-bg/70 via-transparent to-transparent pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-porta-bg/50 via-transparent to-transparent pointer-events-none z-10" />
      </motion.div>

      {/* ── Overlapping name ── */}
      <div className="md:absolute md:inset-0 md:grid md:grid-cols-12 pointer-events-none order-1 md:order-2 z-10">
        <motion.div
          className="px-6 py-12 md:p-0 md:col-start-2 md:col-span-9 flex flex-col justify-center h-full"
          style={{ opacity: textOpacity, y: textY }}
        >
          <motion.h1 className="font-display text-[15vw] md:text-[12vw] font-bold tracking-tighter leading-[0.85] text-porta-text uppercase overflow-hidden">
            {/* Letter-by-letter stagger — SACHIN */}
            <span className="inline-flex overflow-hidden">
              {'SACHIN'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.06, ease: [0.76, 0, 0.24, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <br />
            {/* SILVA — offset + stagger */}
            <span className="ml-[10%] md:ml-[20%] inline-flex overflow-hidden">
              {'SILVA'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.75 + i * 0.06, ease: [0.76, 0, 0.24, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </motion.h1>
        </motion.div>
      </div>

      {/* ── Metadata rail ── */}
      <motion.div
        className="px-6 pb-12 md:p-0 md:absolute md:bottom-12 md:left-24 flex flex-col gap-8 order-3 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{ opacity: textOpacity }}
      >
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-widest uppercase text-porta-text/50">Role</p>
          <p className="text-sm font-medium text-porta-text max-w-[250px] leading-relaxed">
            UI/UX Designer • Front-End Developer • Full-Stack Developer
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-widest uppercase text-porta-text/50">Focus</p>
          <p className="text-sm font-medium text-porta-text max-w-[250px] leading-relaxed">
            SaaS platforms, AI-powered systems, workflow applications, and responsive web experiences.
          </p>
        </div>
      </motion.div>

      {/* ── Scroll cue ── */}
      <motion.div
        className="hidden md:flex absolute bottom-12 right-12 flex-col items-center gap-4 mix-blend-difference text-white z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        style={{ opacity: textOpacity }}
      >
        <span className="text-[10px] tracking-widest uppercase rotate-90 origin-left translate-x-3">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30 overflow-hidden">
          <motion.div
            className="w-full h-full bg-white"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </div>
      </motion.div>

      {/* ── Scroll-linked horizontal ticker ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-porta-text/10 py-3 hidden md:block"
        style={{ opacity: textOpacity }}
      >
        <motion.div
          className="flex gap-12 whitespace-nowrap text-[11px] tracking-[0.3em] uppercase text-porta-text/30"
          style={{ x: tickerX }}
        >
          {Array(6).fill(null).map((_, i) => (
            <span key={i}>
              UI/UX Design &nbsp;·&nbsp; Front-End Development &nbsp;·&nbsp; Full-Stack Engineering &nbsp;·&nbsp; Design Systems &nbsp;·&nbsp; AI Interfaces &nbsp;·&nbsp; SaaS Platforms &nbsp;·&nbsp;
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
