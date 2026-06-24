import React from 'react';
import { motion } from 'framer-motion';
const skillCategories = [
{
  title: 'UI/UX',
  skills: [
  'User Research',
  'Wireframing',
  'Prototyping',
  'Design Systems',
  'Responsive Design',
  'Usability Testing',
  'Interaction Design']

},
{
  title: 'Frontend',
  skills: [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Vue.js',
  'Tailwind CSS',
  'Bootstrap']

},
{
  title: 'Backend / Full-Stack',
  skills: [
  'Node.js',
  'PostgreSQL',
  'Prisma ORM',
  'Supabase',
  'MySQL',
  'MongoDB',
  'REST APIs']

},
{
  title: 'Tools',
  skills: [
  'Figma',
  'Adobe XD',
  'Photoshop',
  'Krita',
  'Git',
  'GitHub',
  'GitHub Actions']

},
{
  title: 'AI Tools',
  skills: [
  'Cursor AI',
  'Claude AI',
  'Builder.io',
  'Stitch AI',
  'Gemini Image Generation']

}];

export function Skills() {
  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-white text-porta-text">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 mb-24">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            03
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">
            Skills
          </h2>
        </div>
        <div className="md:col-span-8 md:col-start-4">
          <h3 className="font-display text-3xl md:text-5xl font-medium tracking-tight">
            Technical Expertise
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-10 md:col-start-3">
          <div className="flex flex-col">
            {skillCategories.map((category, index) =>
            <motion.div
              key={index}
              className="flex flex-col md:flex-row md:items-start py-8 md:py-12 border-b border-porta-text/10 group"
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
              
                <div className="md:w-1/3 mb-4 md:mb-0">
                  <h4 className="font-display text-xl md:text-2xl font-medium group-hover:text-porta-olive transition-colors duration-300">
                    {category.title}
                  </h4>
                </div>
                <div className="md:w-2/3 flex flex-wrap gap-2">
                  {category.skills.map((skill, i) =>
                <span
                  key={i}
                  className="px-4 py-2 border border-porta-text/20 rounded-full text-sm font-light text-porta-text/80 hover:bg-black hover:text-white hover:border-black transition-colors duration-200 cursor-default">
                  
                      {skill}
                    </span>
                )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}