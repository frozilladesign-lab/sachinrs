import React from 'react';
import { motion } from 'framer-motion';
const references = [
{
  name: 'Padula Guruge',
  title: 'Associate Technical Lead',
  company: 'Gapstars',
  quote: 'The UI/UX design is clean, modern, and user-friendly. Sachin\'s attention to detail and focus on user experience are outstanding.'
},
{
  name: 'Saneth Mahadoowage',
  title: 'Senior Software Engineer',
  company: 'Sysco Labs',
  quote: ''
}];

export function References() {
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-white text-porta-text">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 mb-24">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            07
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">
            References
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-10 md:col-start-3 grid grid-cols-1 md:grid-cols-2 gap-12">
          {references.map((ref, index) =>
          <motion.div
            key={index}
            className="flex flex-col py-8 border-t border-porta-text/20"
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
            
              <h3 className="font-display text-2xl md:text-3xl font-medium mb-2">
                {ref.name}
              </h3>
              <p className="text-base font-light text-porta-text/80">
                {ref.title}
              </p>
              <p className="text-sm tracking-widest uppercase text-porta-text/50 mt-2">
                {ref.company}
              </p>
              {'quote' in ref && (ref as any).quote && (
                <p className="mt-4 text-sm font-light text-porta-text/60 leading-relaxed italic">
                  "{(ref as any).quote}"
                </p>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}