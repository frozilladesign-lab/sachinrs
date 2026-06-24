import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useScreenInit } from '../useScreenInit.js';

// All images
import exmindPoster from '../assets/projects/exmind/poster.jpg';
import taurgoImage from '../assets/images/taurgo.png';
import wvwImage from '../assets/images/wvw.png';
import bradfordAfterImage from '../assets/images/redesign_by_Sachin_RS.jpg';
import saralImage from '../assets/images/saral.png';
import redesignImage from '../assets/images/redesignview.png';
import waterWorldImage from '../assets/images/screencapture-localhost-3000-2024-12-08-03_31_59.png';
import fit4LifeImage from '../assets/images/fit4life.png';
import lotteryGameImage from '../assets/images/LotteryGameApp.png';

const allProjects = [
  {
    title: 'ExMind',
    slug: 'exmind',
    category: 'AI SaaS',
    tags: 'AI, SaaS, UI/UX',
    image: exmindPoster,
    year: '2026',
  },
  {
    title: 'Taurgo',
    slug: 'taurgo',
    category: 'SaaS — PropTech',
    tags: 'PropTech, AI, UI/UX',
    image: taurgoImage,
    year: '2024 — 2025',
  },
  {
    title: 'Water Villa World',
    slug: 'water-villa-world',
    category: 'Travel & Hospitality',
    tags: 'Web, Booking, UI/UX',
    image: wvwImage,
    year: '2024',
  },
  {
    title: 'Dr. Perkins Homepage Redesign',
    slug: 'dr-perkins-redesign',
    category: 'Website Redesign',
    tags: 'Website Redesign, Figma, React',
    image: bradfordAfterImage,
    year: '2025',
  },
  {
    title: 'Apple Tree Tots',
    slug: 'apple-tree-tots',
    category: 'Web Application',
    tags: 'Web App, UX',
    image: null,
    year: '2025',
  },
  {
    title: 'Feldenkrais Institute',
    slug: 'feldenkrais-institute',
    category: 'Learning & Wellness',
    tags: 'Web, UI/UX',
    image: null,
    year: '2025',
  },
  {
    title: 'AI Automation Platform',
    slug: 'ai-automation-platform',
    category: 'Full-Stack Application',
    tags: 'AI, Full-Stack',
    image: null,
    year: '2025 — 2026',
  },
  {
    title: 'Saral.edu',
    slug: 'saral-edu',
    category: 'Education',
    tags: 'Education, UI/UX, React',
    image: saralImage,
    year: '2024',
  },
  {
    title: 'Web Design & Development',
    slug: 'web-design-development',
    category: 'Non-profit',
    tags: 'Non-profit, Web, UI/UX',
    image: redesignImage,
    year: '2024',
  },
  {
    title: 'Water World Kelaniya',
    slug: 'water-world-kelaniya',
    category: 'Homepage Recreation',
    tags: 'Web, UI/UX, HTML/CSS',
    image: waterWorldImage,
    year: '2024',
  },
  {
    title: 'Fit4Life Fitness Tracker',
    slug: 'fit4life',
    category: 'Web Application',
    tags: 'Web App, React, Full-Stack',
    image: fit4LifeImage,
    year: '2024',
  },
  {
    title: 'Lottery Game App Concept',
    slug: 'lottery-game-app',
    category: 'Concept Design',
    tags: 'Concept Design, Figma, Illustration',
    image: lotteryGameImage,
    year: '2025',
  },
];

export function AllProjects() {
  useScreenInit();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-porta-bg text-porta-text pt-32 md:pt-48 pb-24">

      {/* Header */}
      <div className="px-6 md:px-12 lg:px-24 mb-24">
        <Link
          to="/"
          className="text-xs tracking-widest uppercase text-porta-text/50 hover:text-porta-olive transition-colors mb-12 inline-block"
        >
          ← Back to Home
        </Link>

        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs tracking-widest uppercase text-porta-text/40">
            All Work
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-5xl md:text-8xl font-medium tracking-tighter uppercase leading-[0.9] mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Projects
        </motion.h1>

        <motion.p
          className="text-sm font-light text-porta-text/50 border-t border-porta-text/10 pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {allProjects.length} projects — UI/UX Design, Front-End & Full-Stack Development
        </motion.p>
      </div>

      {/* Project list — editorial row style */}
      <div className="px-6 md:px-12 lg:px-24">
        {allProjects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.04 }}
            viewport={{ once: true, margin: '-60px' }}
          >
            <Link
              to={`/project/${project.slug}`}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-8 md:py-10 border-b border-porta-text/10 hover:pl-2 transition-all duration-300"
            >
              {/* Left — image thumbnail + title */}
              <div className="flex items-center gap-6">
                {/* Thumbnail */}
                <div className="w-20 h-14 md:w-24 md:h-16 flex-shrink-0 overflow-hidden bg-porta-text/[0.05] border border-porta-text/10">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-[9px] tracking-widest uppercase text-porta-text/20">TBC</span>
                    </div>
                  )}
                </div>

                {/* Title + category */}
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-medium group-hover:text-porta-olive transition-colors duration-300">
                    {project.title}
                  </h2>
                  <p className="text-sm font-light text-porta-text/50 mt-1">
                    {project.category}
                  </p>
                </div>
              </div>

              {/* Right — tags + year + arrow */}
              <div className="flex items-center gap-8 md:gap-12 pl-[104px] md:pl-0">
                <span className="text-xs tracking-widest uppercase text-porta-text/30 hidden md:block">
                  {project.tags}
                </span>
                <span className="text-xs tracking-widest uppercase text-porta-text/40 whitespace-nowrap">
                  {project.year}
                </span>
                <span className="text-porta-text/30 group-hover:text-porta-olive group-hover:translate-x-1 transition-all duration-300">
                  →
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
