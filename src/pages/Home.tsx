import React from 'react';
import { CoverHero } from '../components/CoverHero';
import { About } from '../components/About';
import { Marquee } from '../components/Marquee';
import { SelectedWorks } from '../components/SelectedWorks';
import { ParallaxStatement } from '../components/ParallaxStatement';
import { Skills } from '../components/Skills';
import { Experience } from '../components/Experience';
import { Education } from '../components/Education';
import { Certificates } from '../components/Certificates';
import { Recommendations } from '../components/Recommendations';
import { Contact } from '../components/Contact';
import { useScreenInit } from '../useScreenInit.js';
import heroImg from '../assets/hero.png';
export function Home() {
  useScreenInit();
  return (
    <>
      <div id="cover">
        <CoverHero />
      </div>
      <div id="about">
        <About />
      </div>

      {/* Marquee Band — scroll-driven only, stops when you stop */}
      <div className="border-y border-porta-text/10 bg-porta-bg overflow-hidden">
        <div className="py-5">
          <Marquee
            text="UI/UX DESIGN — FRONT-END — FULL-STACK — DESIGN SYSTEMS — REACT — NEXT.JS —"
            speed={2500}
            className="font-display text-2xl md:text-4xl text-porta-text/25 uppercase tracking-wider"
            direction="left"
          />
        </div>
        <div className="pb-5 border-t border-porta-text/5">
          <Marquee
            text="FIGMA — TAILWIND CSS — NODE.JS — SUPABASE — AI TOOLS — TYPESCRIPT — FRAMER MOTION —"
            speed={2000}
            className="font-display text-lg md:text-2xl text-porta-text/15 uppercase tracking-widest"
            direction="right"
          />
        </div>
      </div>

      <div id="works">
        <SelectedWorks />
      </div>

      <div id="statement">
        <ParallaxStatement
          index="—"
          kicker="Philosophy"
          image={heroImg}
          imageAlt="Sachin Silva — hero background"
          lines={[
          {
            text: 'Crafting digital'
          },
          {
            text: 'experiences that merge',
            indent: 'ml-[5%] md:ml-[10%]'
          },
          {
            text: 'intuitive design with',
            indent: 'ml-[10%] md:ml-[20%]',
            muted: true
          },
          {
            text: 'robust engineering.',
            indent: 'ml-[15%] md:ml-[30%]'
          }]
          } />
        
      </div>

      <div id="skills">
        <Skills />
      </div>
      <div id="experience">
        <Experience />
      </div>
      <div id="education">
        <Education />
      </div>
      <div id="certificates">
        <Certificates />
      </div>
      <div id="recommendations">
        <Recommendations />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </>);

}