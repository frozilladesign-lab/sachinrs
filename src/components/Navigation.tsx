import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export function Navigation() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMenuOpen(false);
    if (isHome) {
      e.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', to: '/', isLink: true },
    { label: 'Work', href: '/#works', id: 'works', isLink: false },
    { label: 'Projects', to: '/projects', isLink: true },
    { label: 'Contact', href: '/#contact', id: 'contact', isLink: false },
  ];

  return (
    <>
      {/* Desktop nav */}
      <nav className="fixed top-0 right-0 z-[70] p-6 md:p-12 flex items-center gap-6 mix-blend-difference text-white">
        {navLinks.map((item) =>
          item.isLink ? (
            <Link
              key={item.label}
              to={item.to!}
              className="text-xs tracking-widest uppercase hover:text-white/70 transition-colors hidden md:block"
            >
              {item.label}
            </Link>
          ) : (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScroll(e, item.id!)}
              className="text-xs tracking-widest uppercase hover:text-white/70 transition-colors hidden md:block"
            >
              {item.label}
            </a>
          )
        )}

        <a
          href="/Sachin_Silva_UIUX.pdf"
          download
          className="text-xs tracking-widest uppercase border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors hidden md:block"
        >
          Download CV
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] w-6 h-5 justify-center items-center"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <motion.span
            className="block w-6 h-[1.5px] bg-white origin-center"
            animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-[1.5px] bg-white"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-6 h-[1.5px] bg-white origin-center"
            animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed top-0 right-0 bottom-0 left-12 md:left-20 z-[60] bg-porta-bg text-porta-text flex flex-col justify-between px-8 py-24"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Links */}
            <div className="flex flex-col gap-2 mt-8">
              {navLinks.map((item, i) =>
                item.isLink ? (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.07, duration: 0.4 }}
                  >
                    <Link
                      to={item.to!}
                      onClick={() => setMenuOpen(false)}
                      className="font-display text-5xl font-medium tracking-tight hover:text-porta-olive transition-colors block py-2"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.07, duration: 0.4 }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleScroll(e, item.id!)}
                      className="font-display text-5xl font-medium tracking-tight hover:text-porta-olive transition-colors block py-2"
                    >
                      {item.label}
                    </a>
                  </motion.div>
                )
              )}
            </div>

            {/* Bottom — CV + socials */}
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <a
                href="/Sachin_Silva_UIUX.pdf"
                download
                className="text-xs tracking-widest uppercase border border-porta-text/30 px-5 py-3 text-center hover:bg-porta-text hover:text-white transition-colors"
              >
                Download CV
              </a>
              <div className="flex gap-6 text-xs tracking-widest uppercase text-porta-text/50">
                <a href="https://github.com/SachinRasangika" target="_blank" rel="noreferrer" className="hover:text-porta-text transition-colors">GitHub</a>
                <a href="https://www.linkedin.com/in/sachin-rasangika-94338a191/" target="_blank" rel="noreferrer" className="hover:text-porta-text transition-colors">LinkedIn</a>
                <a href="https://www.behance.net/sanchezii" target="_blank" rel="noreferrer" className="hover:text-porta-text transition-colors">Behance</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
