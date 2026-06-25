import React, { useEffect, useState, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navigation } from './components/Navigation';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { AllProjects } from './pages/AllProjects';
import { NotFound } from './pages/NotFound';
const sections = [
{
  id: 'cover',
  name: 'Intro'
},
{
  id: 'about',
  name: 'About'
},
{
  id: 'works',
  name: 'Selected Works'
},
{
  id: 'statement',
  name: 'Philosophy'
},
{
  id: 'skills',
  name: 'Skills'
},
{
  id: 'experience',
  name: 'Experience'
},
{
  id: 'education',
  name: 'Education'
},
{
  id: 'certificates',
  name: 'Certificates'
},
{
  id: 'recommendations',
  name: 'Recommendations'
},
{
  id: 'contact',
  name: 'Contact'
}];

function AppContent() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [activeSection, setActiveSection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  // Track active section via scroll position (only on Home)
  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      const sectionElements = sections.map((s) => document.getElementById(s.id));
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(i);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);
  // Lock scroll during preloader
  useEffect(() => {
    if (showPreloader) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [showPreloader]);
  return (
    <>
      <AnimatePresence>
        {showPreloader &&
        <Preloader onComplete={() => setShowPreloader(false)} />
        }
      </AnimatePresence>

      <div
        ref={containerRef}
        className="min-h-screen bg-porta-bg text-porta-text font-sans selection:bg-porta-olive selection:text-white relative">
        
        <Navigation />

        {/* Fixed Editorial Rail */}
        <div className="fixed top-0 left-0 h-full w-12 md:w-20 border-r border-white/20 z-50 pointer-events-none mix-blend-difference text-white flex flex-col justify-between py-8 items-center">
          <div className="font-display font-bold text-xl tracking-widest uppercase whitespace-nowrap mt-12 [writing-mode:vertical-rl] rotate-180">
            SACHIN SILVA
          </div>

          {isHome ?
          <>
              {/* Live Section Indicator */}
              <div className="flex flex-col items-center gap-4">
                <motion.div
                key={activeSection}
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 0.7,
                  y: 0
                }}
                transition={{
                  duration: 0.3
                }}>
                  <div className="text-xs tracking-widest uppercase whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                    {String(activeSection + 1).padStart(2, '0')} —{' '}
                    {sections[activeSection].name}
                  </div>
                </motion.div>
              </div>

              {/* Scroll Progress Bar */}
              <div className="w-[1px] h-48 bg-white/20 relative mb-16 overflow-hidden">
                <motion.div
                className="absolute top-0 left-0 w-full bg-white"
                style={{
                  scaleY: scrollYProgress,
                  transformOrigin: 'top'
                }} />
              
              </div>
            </> :

          <div className="text-xs tracking-widest uppercase whitespace-nowrap opacity-50 mb-16 [writing-mode:vertical-rl] rotate-180">
              Case Study
            </div>
          }
        </div>

        {/* Main Content */}
        <main className="pl-12 md:pl-20 overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <ScrollToTop />

        {/* Footer */}
        <footer className="w-full py-12 px-6 md:px-12 pl-16 md:pl-32 bg-black text-white/50 flex flex-col md:flex-row justify-between items-start md:items-center text-xs tracking-widest uppercase border-t border-white/10">
          <div>© 2026 Sachin Silva</div>
          <div className="mt-4 md:mt-0">Galle, Sri Lanka</div>
          <div className="mt-4 md:mt-0 flex gap-6">
            <a
              href="https://github.com/SachinRasangika"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors pointer-events-auto">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sachin-rasangika-94338a191/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors pointer-events-auto">
              LinkedIn
            </a>
            <a
              href="https://www.behance.net/sanchezii"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors pointer-events-auto">
              Behance
            </a>
          </div>
        </footer>
      </div>
    </>);

}
export function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>);

}