import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ParallaxImage } from '../components/ParallaxImage';
import { useScreenInit } from '../useScreenInit.js';
import { getProjectBySlug, projects } from '../data/projects';

export function ProjectDetail() {
  useScreenInit();
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = id ? getProjectBySlug(id) : undefined;
  const currentIndex = project ? projects.findIndex((p) => p.slug === project.slug) : -1;
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  if (!project) {
    return (
      <div className="min-h-screen bg-porta-bg text-porta-text flex flex-col items-center justify-center gap-6">
        <h1 className="font-display text-4xl font-medium">Project not found</h1>
        <Link
          to="/"
          className="text-xs tracking-widest uppercase text-porta-text/50 hover:text-porta-olive transition-colors"
        >
          ← Back to Home
        </Link>
      </div>
    );
  }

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
            {project.category}
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-5xl md:text-8xl font-medium tracking-tighter uppercase mb-12 leading-[0.9]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {project.title}
        </motion.h1>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-porta-text/10 pt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div>
            <h3 className="text-xs tracking-widest uppercase text-porta-text/50 mb-2">Client</h3>
            <p className="text-sm font-light leading-relaxed">{project.client}</p>
          </div>
          <div>
            <h3 className="text-xs tracking-widest uppercase text-porta-text/50 mb-2">Timeline</h3>
            <p className="text-sm font-light">{project.timeline}</p>
          </div>
          <div>
            <h3 className="text-xs tracking-widest uppercase text-porta-text/50 mb-2">Role</h3>
            <p className="text-sm font-light">{project.role}</p>
          </div>
          <div>
            <h3 className="text-xs tracking-widest uppercase text-porta-text/50 mb-2">Deliverables</h3>
            <p className="text-sm font-light">{project.deliverables}</p>
          </div>
        </motion.div>
      </div>

      {/* Hero Image */}
      <div className="w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-porta-text/5 mb-24 relative">
        {project.heroImage ? (
          <ParallaxImage
            src={project.heroImage}
            alt={project.title}
            strength={15}
            className="w-full h-full"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 border border-porta-text/10">
            <span className="text-xs tracking-widest uppercase text-porta-text/30">Images Coming Soon</span>
            <span className="font-display text-2xl md:text-4xl font-light text-porta-text/15">{project.title}</span>
          </div>
        )}
      </div>

      {/* Challenge */}
      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
        <div className="md:col-span-4">
          <h2 className="font-display text-3xl md:text-4xl font-medium sticky top-32">
            The Challenge
          </h2>
        </div>
        <div className="md:col-span-8 text-lg font-light leading-relaxed text-porta-text/80">
          <p>{project.challenge}</p>
        </div>
      </div>

      {/* Gallery — after Challenge */}
      {project.galleryImages.length > 0 && (
        <div className="px-6 md:px-12 lg:px-24 mb-24">
          <div className={`grid gap-6 ${project.galleryImages.length === 1 ? 'grid-cols-1' : project.galleryImages.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2'}`}>
            {project.galleryImages.map((img, i) => (
              <motion.div
                key={i}
                className="overflow-hidden bg-porta-text/5"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true, margin: '-80px' }}
              >
                <img
                  src={img.src}
                  alt={img.caption ?? `${project.title} — view ${i + 1}`}
                  className="w-full h-auto object-cover"
                />
                {img.caption && (
                  <p className="mt-3 text-xs tracking-widest uppercase text-porta-text/40">
                    {img.caption}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Solution */}
      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
        <div className="md:col-span-4">
          <h2 className="font-display text-3xl md:text-4xl font-medium sticky top-32">
            The Solution
          </h2>
        </div>
        <div className="md:col-span-8 text-lg font-light leading-relaxed text-porta-text/80">
          <p>{project.solution}</p>
        </div>
      </div>


      {/* Outcome */}
      {project.outcome && (
        <div className="px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
          <div className="md:col-span-4">
            <h2 className="font-display text-3xl md:text-4xl font-medium sticky top-32">
              Outcome
            </h2>
          </div>
          <div className="md:col-span-8 text-lg font-light leading-relaxed text-porta-text/80">
            <p>{project.outcome}</p>
          </div>
        </div>
      )}

      {/* Technologies */}
      <div className="px-6 md:px-12 lg:px-24 mb-32 border-t border-porta-text/10 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-widest uppercase text-porta-text/50 mb-2">
              Technologies & Tools
            </h3>
          </div>
          <div className="md:col-span-8 flex flex-wrap gap-2">
            {project.technologies.split(', ').map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 border border-porta-text/20 rounded-full text-sm font-light text-porta-text/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Prev / Next navigation */}
      <div className="px-6 md:px-12 lg:px-24 border-t border-porta-text/10 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 items-center">
          {/* Prev */}
          <div>
            {prevProject && (
              <Link to={`/project/${prevProject.slug}`} className="group flex flex-col gap-2">
                <span className="text-xs tracking-widest uppercase text-porta-text/40">← Previous</span>
                <p className="font-display text-xl md:text-2xl font-medium group-hover:text-porta-olive transition-colors duration-300 truncate">
                  {prevProject.title}
                </p>
              </Link>
            )}
          </div>

          {/* All projects — centre */}
          <div className="hidden md:flex justify-center">
            <Link
              to="/projects"
              className="text-xs tracking-widest uppercase text-porta-text/40 hover:text-porta-olive transition-colors border border-porta-text/15 px-4 py-2 hover:border-porta-olive"
            >
              All Projects
            </Link>
          </div>

          {/* Next */}
          <div className="text-right">
            {nextProject && (
              <Link to={`/project/${nextProject.slug}`} className="group flex flex-col gap-2 items-end">
                <span className="text-xs tracking-widest uppercase text-porta-text/40">Next →</span>
                <p className="font-display text-xl md:text-2xl font-medium group-hover:text-porta-olive transition-colors duration-300 truncate">
                  {nextProject.title}
                </p>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
