import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ParallaxImage } from './ParallaxImage';

// 3-D tilt card wrapper
function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-150, 150], [6, -6]), { stiffness: 100, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-8, 8]), { stiffness: 100, damping: 25 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
import taurgoImage from '../assets/images/taurgo.png';
import wvwImage from '../assets/images/wvw.png';
import exmindPoster from '../assets/projects/exmind/poster.jpg';
import bradfordAfterImage from '../assets/images/redesign_by_Sachin_RS.jpg';

// Only 4 featured projects shown on home page
const featured = [
  {
    title: 'ExMind',
    slug: 'exmind',
    category: 'AI expiry & renewal management system',
    tags: 'AI, SaaS, UI/UX',
    image: exmindPoster,
    span: 'md:col-span-8 md:col-start-2',
    aspect: 'aspect-[16/9]',
  },
  {
    title: 'Taurgo',
    slug: 'taurgo',
    category: 'AI-powered RICS survey & inventory report platforms',
    tags: 'PropTech, AI, UI/UX',
    image: taurgoImage,
    span: 'md:col-span-5 md:col-start-7',
    aspect: 'aspect-[4/5]',
  },
  {
    title: 'Water Villa World',
    slug: 'water-villa-world',
    category: 'Luxury villa booking platform',
    tags: 'Web, Booking, UI/UX',
    image: wvwImage,
    span: 'md:col-span-6 md:col-start-2',
    aspect: 'aspect-[16/9]',
  },
  {
    title: 'Dr. Perkins Homepage Redesign',
    slug: 'dr-perkins-redesign',
    category: 'Website Redesign — premium wellness brand',
    tags: 'Website Redesign, Figma, React',
    image: bradfordAfterImage,
    span: 'md:col-span-7 md:col-start-5',
    aspect: 'aspect-[16/9]',
  },
];

export function SelectedWorks() {
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-porta-bg text-porta-text">
      {/* Section header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 mb-32">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            02
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">
            Selected Works
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-4">
          <h3 className="font-display text-4xl md:text-6xl font-medium tracking-tight">
            Featured Projects
          </h3>
        </div>
        {/* See all — top right */}
        <div className="md:col-span-2 md:col-start-11 flex items-end justify-end">
          <Link
            to="/projects"
            className="group flex items-center gap-2 text-xs tracking-widest uppercase text-porta-text/50 hover:text-porta-text transition-colors duration-300"
          >
            See All
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* 4 featured cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-32 md:gap-x-8">
        {featured.map((project, index) => (
          <motion.div
            key={index}
            className={`${project.span} relative group cursor-pointer`}
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.1, delay: index * 0.08, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true, margin: '-80px' }}
          >
            <TiltCard className="block w-full h-full">
              <Link to={`/project/${project.slug}`} className="block w-full h-full">
                <div className={`w-full ${project.aspect} overflow-hidden bg-porta-text/5 relative`}>
                  <ParallaxImage
                    src={project.image}
                    alt={project.title}
                    strength={12}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  {/* Hover overlay shimmer */}
                  <div className="absolute inset-0 bg-porta-olive/0 group-hover:bg-porta-olive/5 transition-colors duration-500 pointer-events-none" />
                </div>

                <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h4 className="font-display text-3xl md:text-4xl font-medium mb-2 group-hover:translate-x-1 transition-transform duration-300">
                      {project.title}
                    </h4>
                    <p className="text-sm font-light text-porta-text/70 mb-2 max-w-md">
                      {project.category}
                    </p>
                    <p className="text-xs tracking-widest uppercase text-porta-text/40">
                      {project.tags}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end gap-2">
                    <span className="text-xs tracking-widest uppercase font-medium border-b border-porta-text pb-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all duration-300">
                      View Project →
                    </span>
                  </div>
                </div>
              </Link>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* See All Projects CTA */}
      <motion.div
        className="mt-32 flex justify-center border-t border-porta-text/10 pt-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Link to="/projects" className="group flex flex-col items-center gap-4">
          <span className="text-xs tracking-widest uppercase text-porta-text/50">
            View all projects
          </span>
          <h3 className="font-display text-4xl md:text-6xl font-medium group-hover:text-porta-olive transition-colors duration-300">
            See All Projects →
          </h3>
        </Link>
      </motion.div>
    </section>
  );
}
