import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface ParallaxStatementProps {
  index: string;
  kicker: string;
  image: string;
  imageAlt: string;
  lines: { text: string; indent?: string; muted?: boolean }[];
  caption?: string;
}

export function ParallaxStatement({ index, kicker, lines, caption }: ParallaxStatementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const textY       = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['16%', '-16%']);
  const overlayOp   = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.7, 0.45, 0.45, 0.7]);
  const scrubW      = useTransform(scrollYProgress, [0.2, 0.8], ['0%', '100%']);
  const accentOp    = useTransform(scrollYProgress, [0.3, 0.55, 0.75], [0, 1, 0]);
  const indexRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const captionY    = useTransform(scrollYProgress, [0.6, 1], ['20px', '0px']);
  const captionOp   = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  // Autoplay when section enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const videoSrc = isVisible
    ? 'https://streamable.com/e/c9u0u5?autoplay=1&muted=1&nocontrols=1&loop=1'
    : 'about:blank';

  return (
    <section ref={ref} className="relative w-full h-[110vh] md:h-[130vh] overflow-hidden bg-black text-white">

      {/* ── Video background — cover-fit ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <iframe
          key={videoSrc}
          src={videoSrc}
          allow="autoplay; fullscreen"
          allowFullScreen
          title="Philosophy background video"
          style={{
            border: 'none',
            position: 'absolute',
            /* Cover the container: the video is 9:16 (portrait).
               We make the width equal to 100% and let height overflow,
               then centre vertically so it crops evenly top & bottom. */
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            /* At 100vw width a 9:16 video is 177.78vw tall — much taller
               than the section. Use min-values so it always covers both axes. */
            width: '56.25vh',   /* height * 9/16 — covers when section is taller */
            height: '100%',
            minWidth: '100%',   /* covers when section is wider */
            minHeight: '177.78vw', /* 100vw * 16/9 */
          }}
        />
      </div>

      {/* Dark overlay */}
      <motion.div className="absolute inset-0 bg-black z-[1]" style={{ opacity: overlayOp }} />

      {/* Grain */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px',
        }}
      />

      {/* Scrub progress line */}
      <div className="absolute top-0 left-0 right-0 z-[3] h-[1px] bg-white/10 overflow-hidden">
        <motion.div className="h-full bg-porta-olive" style={{ width: scrubW }} />
      </div>

      {/* Olive accent bar */}
      <motion.div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 md:h-48 bg-porta-olive z-[4]"
        style={{ opacity: accentOp }}
      />

      {/* Index + kicker */}
      <div className="absolute top-10 left-6 md:left-12 z-10 flex flex-col gap-3">
        <motion.span
          className="font-display text-5xl md:text-7xl font-light text-white/20 leading-none select-none"
          style={{ rotate: indexRotate }}
        >
          —
        </motion.span>
        <h2 className="text-xs tracking-widest uppercase font-medium text-white/60">Philosophy</h2>
      </div>

      {/* Counter-parallax headline */}
      <motion.div className="absolute inset-0 z-[5] flex items-center" style={{ y: textY }}>
        <div className="px-6 md:px-12 w-full">
          <h3 className="font-display text-[11vw] md:text-[7.5vw] font-medium uppercase tracking-tighter leading-[0.88]">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className={`inline-block ${line.indent ?? ''} ${line.muted ? 'text-white/40 italic' : ''}`}
                  initial={{ y: '115%', skewY: 4 }}
                  whileInView={{ y: '0%', skewY: 0 }}
                  transition={{ duration: 1.1, delay: i * 0.12, ease: [0.76, 0, 0.24, 1] }}
                  viewport={{ once: true, margin: '-15%' }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h3>
        </div>
      </motion.div>

      {/* Caption */}
      {caption && (
        <motion.div
          className="absolute bottom-14 right-6 md:right-12 z-10 max-w-xs text-right"
          style={{ y: captionY, opacity: captionOp }}
        >
          <p className="text-sm font-light text-white/60 leading-relaxed">{caption}</p>
        </motion.div>
      )}

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 overflow-hidden py-3">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: [0, -1200] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          {Array(8).fill(null).map((_, i) => (
            <span key={i} className="text-[10px] tracking-[0.3em] uppercase text-white/20">
              Crafting Digital Experiences &nbsp;·&nbsp; User-Centered Design &nbsp;·&nbsp; Built to Perform &nbsp;·&nbsp;
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
