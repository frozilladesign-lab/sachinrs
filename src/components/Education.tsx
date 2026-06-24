import React from 'react';
import { motion } from 'framer-motion';
const education = [
{
  degree: 'B.Sc. (Hons) Software Engineering',
  institution: 'University of Bedfordshire',
  year: 'Completed',
  note: 'Second Upper Division (2:1)'
},
{
  degree: 'Higher Diploma in Information Technology',
  institution: 'SLIIT City University',
  year: 'Completed',
  note: null
}];

export function Education() {
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-white text-porta-text">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 mb-24">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            05
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">
            Education
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-10 md:col-start-3">
          <div className="flex flex-col">
            {education.map((edu, index) =>
            <motion.div
              key={index}
              className="flex flex-col md:flex-row md:items-center justify-between py-8 md:py-12 border-b border-porta-text/10 group"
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
              
                <div className="flex flex-col gap-1">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6">
                    <h3 className="font-display text-2xl md:text-3xl font-medium group-hover:text-porta-olive transition-colors duration-300">
                      {edu.degree}
                    </h3>
                    <span className="text-sm md:text-base font-light text-porta-text/60">
                      {edu.institution}
                    </span>
                  </div>
                  {(edu as any).note && (
                    <p className="text-xs tracking-widest uppercase text-porta-olive">
                      {(edu as any).note}
                    </p>
                  )}
                </div>
                {edu.year &&
                <div className="mt-4 md:mt-0 text-xs tracking-widest uppercase text-porta-text/40 whitespace-nowrap">
                  {edu.year}
                </div>
                }
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}