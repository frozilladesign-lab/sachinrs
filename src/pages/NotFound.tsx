import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function NotFound() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-porta-bg text-porta-text flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Giant 404 */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <span className="font-display font-bold text-[30vw] text-porta-text/[0.04] leading-none">
          404
        </span>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center gap-8">
        <motion.p
          className="text-xs tracking-widest uppercase text-porta-text/40"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Page not found
        </motion.p>

        <motion.h1
          className="font-display text-5xl md:text-7xl font-medium tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          Lost in the pixels.
        </motion.h1>

        <motion.p
          className="text-base font-light text-porta-text/50 max-w-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          The page you're looking for doesn't exist or has been moved.
        </motion.p>

        <motion.div
          className="flex gap-4 mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link
            to="/"
            className="px-6 py-3 bg-porta-text text-white text-xs tracking-widest uppercase hover:bg-porta-olive transition-colors duration-300"
          >
            Go Home
          </Link>
          <Link
            to="/projects"
            className="px-6 py-3 border border-porta-text/20 text-xs tracking-widest uppercase hover:border-porta-text transition-colors duration-300"
          >
            View Projects
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
