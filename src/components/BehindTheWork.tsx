import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import meImage from '../assets/me.jpeg';
import heropp from '../assets/heropp.png';
import hashbazeImg from '../assets/Hashbaze.JPG';
import nasaAward from '../assets/GlobalConnectionAward.jpeg';

export function BehindTheWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const col2Y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const col3Y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const textX  = useTransform(scrollYProgress, [0, 1], ['-3%', '0%']);
  const textOp = useTransform(scrollYProgress, [0.1, 0.35], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 md:py-40 px-6 md:px-12 bg-porta-bg text-porta-text overflow-hidden"
    >
      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-8 mb-16 md:mb-24">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/20 leading-none">
            ✦
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">Behind the Work</h2>
        </div>
        <motion.div
          className="md:col-span-7 md:col-start-4"
          style={{ x: textX, opacity: textOp }}
        >
          <h3 className="font-display text-3xl md:text-5xl font-medium tracking-tight leading-tight">
            Designing from{' '}
            <span className="text-porta-text/40 italic">Galle, Sri Lanka</span>
            {' '}— coffee in hand, problem to solve.
          </h3>
        </motion.div>
      </div>

      {/* Photo grid — 3 column staggered parallax */}
      <div className="grid grid-cols-2 md:grid-cols-12 gap-4 md:gap-6 items-start">

        {/* Column 1 — studio portrait */}
        <motion.div
          className="col-span-2 md:col-span-4 md:col-start-2"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <div className="aspect-[3/4] overflow-hidden bg-porta-text/5 relative group">
            <img
              src={meImage}
              alt="Sachin Silva — studio portrait"
              className="w-full h-full object-cover object-top grayscale-[15%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <p className="mt-3 text-xs tracking-widest uppercase text-porta-text/30">Sachin Silva</p>
        </motion.div>

        {/* Column 2 — cafe lifestyle + team, drifts up on scroll */}
        <motion.div
          className="col-span-1 md:col-span-3 md:col-start-6 flex flex-col gap-4 md:gap-6"
          style={{ y: col2Y }}
        >
          <motion.div
            className="aspect-[3/4] overflow-hidden bg-porta-text/5 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <img
              src={heropp}
              alt="Sachin working at Barista cafe"
              className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
            />
          </motion.div>

          <motion.div
            className="aspect-[4/3] overflow-hidden bg-porta-text/5 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <img
              src={hashbazeImg}
              alt="HashBaze team"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
            />
          </motion.div>
          <p className="text-xs tracking-widest uppercase text-porta-text/30">HashBaze team, Sri Lanka</p>
        </motion.div>

        {/* Column 3 — NASA award, drifts down on scroll */}
        <motion.div
          className="col-span-1 md:col-span-3 md:col-start-9"
          style={{ y: col3Y }}
        >
          <motion.div
            className="aspect-[3/4] overflow-hidden bg-porta-text/5 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <img
              src={nasaAward}
              alt="NASA Space Apps — Global Connection Award 2021"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
            />
          </motion.div>
          <p className="mt-3 text-xs tracking-widest uppercase text-porta-text/30">NASA Space Apps — Global Connection Award 2021</p>
        </motion.div>
      </div>

      {/* Pull quote */}
      <motion.div
        className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="md:col-span-8 md:col-start-3 border-l-2 border-porta-olive pl-6 md:pl-8">
          <p className="font-display text-xl md:text-3xl font-light leading-relaxed text-porta-text/70 italic">
            "I believe great design is invisible — it simply feels right. My goal is always to remove friction,
            not add decoration."
          </p>
          <p className="mt-4 text-xs tracking-widest uppercase text-porta-text/40">— Sachin Silva</p>
        </div>
      </motion.div>
    </section>
  );
}
