import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import hashbazeImg from '../assets/Hashbaze.JPG';
import taurgoImg from '../assets/taurgo.png';

const roles = [
{
  title: 'UI/UX Designer & Front-End Developer',
  company: 'Taurgo',
  location: 'UK Remote',
  year: 'Mar 2026 — Present',
  image: taurgoImg
},
{
  title: 'Associate UI/UX Engineer',
  company: 'HashBaze',
  location: 'Sri Lanka Remote',
  year: 'Oct 2025 — May 2026',
  image: hashbazeImg
},
{
  title: 'UI/UX Engineer Intern',
  company: 'HashBaze',
  location: 'Sri Lanka',
  year: 'Mar 2025 — Oct 2025',
  image: hashbazeImg
},
{
  title: 'UX/UI Designer',
  company: 'Taurgo',
  location: 'UK Remote',
  year: 'Aug 2024 — Feb 2025',
  image: taurgoImg
},
{
  title: 'UI/UX Engineer',
  company: 'Freelance',
  location: 'Global',
  year: 'Mar 2023 — Dec 2024',
  image: null
}];

export function Experience() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-porta-bg text-porta-text relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 mb-24">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            04
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">
            Experience
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-10 md:col-start-3">
          <div className="flex flex-col">
            {roles.map((role, index) =>
            <motion.div
              key={index}
              className="flex flex-col md:flex-row md:items-center justify-between py-8 md:py-12 border-b border-porta-text/10 group cursor-default"
              onMouseEnter={() => role.image && setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}>

                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                  <h3 className="font-display text-2xl md:text-3xl font-medium group-hover:text-porta-olive transition-colors duration-300">
                    {role.title}
                  </h3>
                  <span className="text-sm md:text-base font-light text-porta-text/60">
                    {role.company}{' '}
                    <span className="opacity-50">({role.location})</span>
                  </span>
                </div>
                <div className="mt-4 md:mt-0 text-xs tracking-widest uppercase text-porta-text/40 whitespace-nowrap">
                  {role.year}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Cursor-following hover preview (desktop only) */}
      <AnimatePresence>
        {hovered !== null && roles[hovered].image && (
          <motion.div
            className="hidden md:block fixed z-40 pointer-events-none w-72 aspect-[4/3] overflow-hidden shadow-2xl"
            style={{ left: cursor.x + 24, top: cursor.y - 100 }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}>
            <img
              src={roles[hovered].image!}
              alt={roles[hovered].company}
              className="w-full h-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
