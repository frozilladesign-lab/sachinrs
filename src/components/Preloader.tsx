import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface PreloaderProps {
  onComplete: () => void;
}
export function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  useEffect(() => {
    // Counter animation
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsExiting(true), 300);
          return 100;
        }
        return prev + 2;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (isExiting) {
      setTimeout(onComplete, 800);
    }
  }, [isExiting, onComplete]);
  return (
    <AnimatePresence>
      {!isExiting &&
      <motion.div
        className="fixed inset-0 z-[100] bg-porta-bg flex flex-col items-center justify-center"
        exit={{
          y: '-100%'
        }}
        transition={{
          duration: 0.8,
          ease: [0.76, 0, 0.24, 1]
        }}>
        
          {/* Wordmark with clip-path reveal */}
          <motion.div
          className="font-display text-4xl md:text-6xl lg:text-8xl font-bold tracking-widest uppercase text-porta-text mb-12 overflow-hidden text-center"
          initial={{
            clipPath: 'inset(0 100% 0 0)'
          }}
          animate={{
            clipPath: 'inset(0 0% 0 0)'
          }}
          transition={{
            duration: 1.2,
            delay: 0.2,
            ease: [0.76, 0, 0.24, 1]
          }}>
          
            SACHIN SILVA
          </motion.div>

          {/* Counter */}
          <motion.div
          className="flex items-baseline gap-2"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 0.4,
            delay: 0.6
          }}>
          
            <span className="font-display text-2xl text-porta-text/40 tabular-nums">
              {count.toString().padStart(2, '0')}
            </span>
            <span className="text-xs tracking-widest uppercase text-porta-text/30">
              %
            </span>
          </motion.div>

          {/* Progress Line */}
          <motion.div className="w-48 h-[1px] bg-porta-text/10 mt-8 overflow-hidden">
            <motion.div
            className="h-full bg-porta-text"
            initial={{
              scaleX: 0
            }}
            animate={{
              scaleX: count / 100
            }}
            style={{
              transformOrigin: 'left'
            }}
            transition={{
              duration: 0.1,
              ease: 'linear'
            }} />
          
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}