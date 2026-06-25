import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const recommendations = [
  {
    name: 'Padula Guruge',
    title: 'Senior Software Engineer',
    company: 'Ascentic',
    avatar: 'https://media.licdn.com/dms/image/v2/D5603AQFxotWcQJiQ2g/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1683976965433?e=1759363200&v=beta&t=tzHp0fmqcGtzHCHk1PvLjTO8VYt7RQ96W6sTOMBqTUk',
    text: 'Working with Sachin on the Water Villa World project has been excellent. The UI/UX design is clean, modern, and user-friendly, making it easy for travelers to navigate and book their stays. The visuals and color scheme effectively convey luxury and tranquility. The booking process is seamless, and the site is responsive and accessible across various devices. Sachin\'s attention to detail and focus on user experience are outstanding.',
  },
  {
    name: 'Hoshan Kalana Abeysiriwardana',
    title: 'Senior Web Developer',
    company: 'Enfection',
    avatar: 'https://media.licdn.com/dms/image/v2/D5635AQGiLFnVES2U6g/profile-framedphoto-shrink_800_800/B56ZX3Q6zzHQAg-/0/1743610163203?e=1758488400&v=beta&t=wNKh26fE7oVJaeG-0-Z2UOOTv3ydA9DhNjSTE1Bk_Dg',
    text: 'Sachin\'s redesign of our website has greatly enhanced its functionality and appeal. As a UK-based non-profit working with Theravada Buddhist monks, academics, and scholars, our mission is now more effectively realized. The new design is user-friendly and visually appealing, making our resources more accessible to the public. Sachin\'s work has been invaluable in advancing our mission.',
  },
  {
    name: 'Shehan Thilakarathna',
    title: 'UI/UX Designer | UED | Framer',
    company: 'HashBaze',
    avatar: 'https://media.licdn.com/dms/image/v2/D5603AQEXghLtwS_R6g/profile-displayphoto-shrink_800_800/B56ZO6IRSXHoAk-/0/1733994552175?e=1759968000&v=beta&t=91w-82vdmOokntpgPBBwfFYVUtZ1F9GGUxOMN05nZrw',
    text: 'I had the pleasure of working with Sachin at HashBaze. He is creative, hardworking, and always willing to support the team. His problem-solving skills and eye for detail made a big impact on our projects. I highly recommend him!',
  },
  {
    name: 'Umesha Anjani',
    title: 'UI/UX Designer | Google UX Certified',
    company: 'HashBaze',
    avatar: 'https://mir-s3-cdn-cf.behance.net/user/276/0d64d1508151005.66fff1e2a326d.jpg',
    text: 'I have the pleasure of working with Sachin at Hashbaze, and I am impressed by his creative and very innovative mindset. He approaches challenges with problem-solving skills and consistently delivers clean UI designs that bring real value to company process. I wish him all the very best in his future career.',
  },
  {
    name: 'Bashan Sandeepa',
    title: 'UI UX Designer | Frontend Developer',
    company: 'Freelance',
    avatar: 'https://media.licdn.com/dms/image/v2/D5603AQHzsh2tG6woig/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1723453543747?e=1760572800&v=beta&t=u9YBeub6yPM5RbIfKY-ZlPkzR_3t4pNnVmpX_grpBIY',
    text: 'Sachin Rasangika is a creative and detail-oriented UI designer who always delivers engaging user experiences. He is collaborative, professional, and a great team player.',
  },
  {
    name: 'Ravindu Kanishka',
    title: 'Freelance Video Editor',
    company: 'Freelance',
    avatar: 'https://media.licdn.com/dms/image/v2/D5603AQFWa0KUCS2PGA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1684086857448?e=1759363200&v=beta&t=Ai03ABsyKIP6JwBdMdihTa6TED5OL2F3VMavjZODscQ',
    text: 'Sachin\'s assistance in creating social media posts has been outstanding. As a freelance video editor, having visually engaging and professional posts is crucial, and Sachin delivered exactly that. His creativity and attention to detail have significantly improved my online presence. I highly recommend his work.',
  },
];

export function Recommendations() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="w-full py-32 md:py-48 px-6 md:px-12 bg-white text-porta-text relative">
      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-8 mb-24">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display text-4xl md:text-6xl font-light text-porta-text/30 leading-none">
            07
          </span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2">
            Recommendations
          </h2>
        </div>
        <div className="md:col-span-8 md:col-start-4">
          <h3 className="font-display text-3xl md:text-5xl font-medium tracking-tight">
            What colleagues & clients say
          </h3>
        </div>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-10 md:col-start-3 flex flex-col">
          {recommendations.map((rec, index) => (
            <div key={index} className="border-b border-porta-text/10">
              <div
                className="w-full flex items-center gap-5 py-7 md:py-10 group cursor-pointer md:cursor-default"
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
                onClick={() => setExpanded((v) => (v === index ? null : index))}
              >
                {/* Avatar */}
                <img
                  src={rec.avatar}
                  alt={rec.name}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover flex-shrink-0 grayscale group-hover:grayscale-0 transition-all duration-500"
                />

                {/* Name + role */}
                <div className="flex-1 min-w-0">
                  <p className="font-display text-xl md:text-2xl font-medium group-hover:text-porta-olive transition-colors duration-300 truncate">
                    {rec.name}
                  </p>
                  <p className="text-xs tracking-widest uppercase text-porta-text/40 mt-1 truncate">
                    {rec.title} — {rec.company}
                  </p>
                </div>

                {/* Mobile expand indicator */}
                <span className="md:hidden text-porta-text/40 text-xl flex-shrink-0 transition-transform duration-300" style={{ transform: expanded === index ? 'rotate(45deg)' : 'none' }}>
                  +
                </span>
              </div>

              {/* Mobile tap-to-expand quote */}
              <AnimatePresence>
                {expanded === index && (
                  <motion.div
                    className="md:hidden overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-sm font-light leading-relaxed text-porta-text/70 italic border-l-2 border-porta-olive pl-4 pb-7">
                      "{rec.text}"
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* Cursor-following hover preview (desktop only) */}
      <AnimatePresence>
        {hovered !== null && (
          <motion.div
            className="hidden md:flex fixed z-40 pointer-events-none w-80 flex-col gap-4 bg-white border border-porta-text/10 shadow-2xl p-6 rounded-sm"
            style={{ left: cursor.x + 28, top: cursor.y - 120 }}
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Avatar + name row */}
            <div className="flex items-center gap-3">
              <img
                src={recommendations[hovered].avatar}
                alt={recommendations[hovered].name}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
              <div>
                <p className="text-sm font-medium leading-tight">{recommendations[hovered].name}</p>
                <p className="text-xs text-porta-text/50 mt-0.5">{recommendations[hovered].company}</p>
              </div>
            </div>

            {/* Quote */}
            <p className="text-sm font-light leading-relaxed text-porta-text/70 italic border-l-2 border-porta-olive pl-4">
              "{recommendations[hovered].text}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
