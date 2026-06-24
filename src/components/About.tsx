import React from 'react';
import { motion } from 'framer-motion';
import sachinBW from '../assets/branding/sachin-bw-portrait.png';

export function About() {
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-porta-bg text-porta-text border-b border-porta-text/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8">

        {/* Index & Kicker */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            01
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">About</h2>
        </div>

        {/* Bio Statement */}
        <motion.div
          className="md:col-span-5 md:col-start-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.1] font-medium tracking-tight">
            Creative UI/UX Designer & Web Developer{' '}
            <span className="text-porta-text/40">
              bridging design and implementation with full-stack knowledge —
              specialised in user-centered design, SaaS platforms, AI-powered
              systems, and intuitive digital products from concept to prototype.
            </span>
          </h3>

          {/* Meta */}
          <div className="mt-12 flex flex-col gap-8">
            {[
              { label: 'Location', value: 'Galle, Sri Lanka', accent: false },
              { label: 'Focus',    value: 'UI/UX • Front-End • Full-Stack', accent: false },
              { label: 'Status',   value: 'Open to opportunities', accent: true },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="border-t border-porta-text/15 pt-5"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              >
                <h4 className="text-xs tracking-widest uppercase text-porta-text/40 mb-2">{item.label}</h4>
                <p className={`text-base font-light ${item.accent ? 'text-porta-olive' : ''}`}>{item.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Portrait — right column */}
        <motion.div
          className="md:col-span-4 md:col-start-9 md:row-start-1 md:row-span-2"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="w-full aspect-square overflow-hidden group">
            <img
              src={sachinBW}
              alt="Sachin Silva"
              className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}