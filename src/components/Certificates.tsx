import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
import globalConnectionImg from '../assets/GlobalConnectionAward.jpeg';
import codefest2021Img from '../assets/CODEFEST2021.jpeg';
import codefest2020Img from '../assets/CODEFEST2020.jpeg';

const certificates = [
{
  award: 'Global Connection Award',
  event: 'NASA Space Apps Challenge',
  year: '2021',
  image: globalConnectionImg
},
{
  award: 'SLIIT Merit Award — Top 10 Finalist',
  event: 'Designathon 2021',
  year: '2021',
  image: codefest2021Img
},
{
  award: 'SLIIT Merit Award — Top 10 Finalist',
  event: 'Designathon 2020',
  year: '2020',
  image: codefest2020Img
}];

export function Certificates() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<{
    src: string;
    label: string;
  } | null>(null);
  const [cursor, setCursor] = useState({
    x: 0,
    y: 0
  });
  // Esc to close + scroll lock while lightbox open
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-porta-bg text-porta-text relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 mb-24">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            06
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">
            Certificates
          </h2>
        </div>
        <div className="md:col-span-8 md:col-start-4 flex items-end">
          <p className="text-sm font-light text-porta-text/50 hidden md:block">
            Hover to preview — click to view full screen.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-10 md:col-start-3">
          <div className="flex flex-col">
            {certificates.map((cert, index) =>
            <motion.button
              key={index}
              type="button"
              onClick={() =>
              setLightbox({
                src: cert.image,
                label: `${cert.award} — ${cert.event}`
              })
              }
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onMouseMove={(e) =>
              setCursor({
                x: e.clientX,
                y: e.clientY
              })
              }
              className="text-left w-full flex flex-col md:flex-row md:items-center justify-between py-8 md:py-12 border-b border-porta-text/10 group focus:outline-none focus-visible:bg-porta-text/[0.03] transition-colors"
              aria-label={`View ${cert.award} certificate full screen`}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1
              }}
              viewport={{
                once: true
              }}>
              
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                  <h3 className="font-display text-2xl md:text-3xl font-medium group-hover:text-porta-olive transition-colors duration-300">
                    {cert.award}
                  </h3>
                  <span className="text-sm md:text-base font-light text-porta-text/60">
                    {cert.event}
                  </span>
                </div>
                <div className="mt-4 md:mt-0 flex items-center gap-4">
                  {/* Mobile inline preview */}
                  <img
                  src={cert.image}
                  alt=""
                  aria-hidden="true"
                  className="md:hidden w-16 h-12 object-cover rounded-sm opacity-80" />
                
                  <span className="text-xs tracking-widest uppercase text-porta-text/40 whitespace-nowrap group-hover:text-porta-olive transition-colors">
                    {cert.year}
                  </span>
                </div>
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* Cursor-following hover preview (desktop) */}
      <AnimatePresence>
        {hovered !== null &&
        <motion.div
          className="hidden md:block fixed z-40 pointer-events-none w-72 aspect-[4/3] overflow-hidden shadow-2xl"
          style={{
            left: cursor.x + 24,
            top: cursor.y - 100
          }}
          initial={{
            opacity: 0,
            scale: 0.92
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 0.92
          }}
          transition={{
            duration: 0.3,
            ease: [0.25, 0.1, 0.25, 1]
          }}>
          
            <img
            src={certificates[hovered].image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover" />
          
          </motion.div>
        }
      </AnimatePresence>

      {/* Full-screen lightbox */}
      <AnimatePresence>
        {lightbox &&
        <motion.div
          className="fixed inset-0 z-[90] bg-black/90 flex items-center justify-center p-6 md:p-16"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.3
          }}
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.label}>
          
            <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 md:top-12 md:right-12 z-10 w-12 h-12 flex items-center justify-center border border-white/30 rounded-full text-white hover:bg-white hover:text-black transition-colors"
            aria-label="Close image">
            
              <XIcon size={20} />
            </button>

            <motion.figure
            className="max-w-5xl w-full"
            initial={{
              scale: 0.94,
              y: 20
            }}
            animate={{
              scale: 1,
              y: 0
            }}
            exit={{
              scale: 0.94,
              y: 20
            }}
            transition={{
              duration: 0.4,
              ease: [0.25, 0.1, 0.25, 1]
            }}
            onClick={(e) => e.stopPropagation()}>
            
              {/* TODO: replace with your real certificate image */}
              <img
              src={lightbox.src}
              alt={lightbox.label}
              className="w-full h-auto max-h-[80vh] object-contain" />
            
              <figcaption className="mt-6 text-center text-xs tracking-widest uppercase text-white/60">
                {lightbox.label}
              </figcaption>
            </motion.figure>
          </motion.div>
        }
      </AnimatePresence>
    </section>);

}