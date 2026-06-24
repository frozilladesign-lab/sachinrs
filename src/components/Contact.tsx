import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import emailjs from '@emailjs/browser';
import meImage from '../assets/branding/sachin-smiling.jpg';

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    emailjs.send(
      'service_g1c8b29',
      'template_mxl0pga',
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: 'sachinrasangika@gmail.com',
      },
      'wYhC8Z4NKrrRPs_yQ'
    )
      .then(() => {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      })
      .catch(() => {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      });
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent('Hi Sachin! I came across your portfolio and would like to discuss a potential opportunity/collaboration with you.');
    window.open(`https://wa.me/94774698175?text=${msg}`, '_blank');
  };

  return (
    <section ref={containerRef} id="contact" className="relative w-full overflow-hidden bg-black text-white">

      {/* ── Top half: cinematic banner ── */}
      <div className="relative h-[60vh] md:h-screen flex flex-col justify-end px-6 md:px-12 py-12 md:py-24 overflow-hidden">
        {/* Parallax bg */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/65 z-10" />
          <motion.img
            src={meImage}
            alt="Sachin Silva"
            className="w-full h-[140%] object-cover object-top absolute top-[-20%] grayscale"
            style={{ y: imageY }}
          />
        </div>

        {/* Section label */}
        <div className="absolute top-12 left-6 md:left-12 flex flex-col gap-4 z-20">
          <span className="font-display text-4xl md:text-6xl font-light text-white/30 leading-none">08</span>
          <h2 className="text-xs tracking-widest uppercase font-medium mt-2 text-white">Contact</h2>
        </div>

        {/* Headline */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-11 md:col-start-2">
            <h2 className="font-display text-[10vw] md:text-[8vw] font-medium text-white tracking-tighter leading-[0.9] uppercase">
              <div className="overflow-hidden pb-2">
                <motion.div
                  initial={{ y: '100%' }}
                  whileInView={{ y: '0%' }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                  viewport={{ once: true }}
                >
                  Let's Work
                </motion.div>
              </div>
              <div className="overflow-hidden pb-2">
                <motion.div
                  initial={{ y: '100%' }}
                  whileInView={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
                  viewport={{ once: true }}
                >
                  <span className="ml-[10%] md:ml-[20%] italic text-white/70">Together.</span>
                </motion.div>
              </div>
            </h2>
          </div>
        </div>
      </div>

      {/* ── Bottom half: form + info ── */}
      <div className="bg-[#0a0a0a] px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

          {/* Left — contact info */}
          <motion.div
            className="flex flex-col gap-10"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="text-xs tracking-widest uppercase text-white/40 mb-6">Get in touch</p>
              <p className="text-base font-light text-white/60 leading-relaxed max-w-sm">
                I'm open to new opportunities and collaborations. Whether you're a startup, agency, or
                established company — I'd love to hear about your project.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <span className="text-xs tracking-widest uppercase text-white/30 block mb-1">Email</span>
                <a href="mailto:sachinrasangika@gmail.com" className="text-lg text-white hover:text-porta-olive transition-colors">
                  sachinrasangika@gmail.com
                </a>
              </div>
              <div>
                <span className="text-xs tracking-widest uppercase text-white/30 block mb-1">Phone</span>
                <a href="tel:+94774698175" className="text-lg text-white hover:text-porta-olive transition-colors">
                  +94 77 469 8175
                </a>
              </div>
              <div>
                <span className="text-xs tracking-widest uppercase text-white/30 block mb-1">Location</span>
                <p className="text-base font-light text-white/70">Galle, Sri Lanka</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <button
              onClick={handleWhatsApp}
              className="group flex items-center gap-3 px-6 py-4 border border-white/20 hover:border-porta-olive hover:bg-porta-olive transition-all duration-300 text-xs tracking-widest uppercase w-fit"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>

            {/* Socials */}
            <div className="flex gap-6 text-xs tracking-widest uppercase text-white/40 pt-4 border-t border-white/10">
              <a href="https://github.com/SachinRasangika" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
              <a href="https://www.linkedin.com/in/sachin-rasangika-94338a191/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="https://www.behance.net/sanchezii" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Behance</a>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-white/40">Name <span className="text-porta-olive">*</span></label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-porta-olive transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase text-white/40">Email <span className="text-porta-olive">*</span></label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-porta-olive transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-white/40">Subject <span className="text-porta-olive">*</span></label>
              <select
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="bg-white/5 border border-white/10 text-white px-4 py-3 text-sm focus:outline-none focus:border-porta-olive transition-colors appearance-none"
              >
                <option value="" className="bg-black">Select inquiry type</option>
                <option value="job-opportunity" className="bg-black">Job Opportunity</option>
                <option value="freelance-project" className="bg-black">Freelance Project</option>
                <option value="collaboration" className="bg-black">Collaboration</option>
                <option value="portfolio-inquiry" className="bg-black">Portfolio Inquiry</option>
                <option value="general" className="bg-black">General Question</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs tracking-widest uppercase text-white/40">Message <span className="text-porta-olive">*</span></label>
              <textarea
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className="bg-white/5 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-porta-olive transition-colors resize-none"
              />
            </div>

            {status === 'success' && (
              <div className="px-4 py-3 border border-porta-olive/40 bg-porta-olive/10 text-sm text-porta-olive">
                ✓ Message sent! I'll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="px-4 py-3 border border-red-500/40 bg-red-500/10 text-sm text-red-400">
                ✗ Failed to send. Please try again or email me directly.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-8 py-4 bg-white text-black text-xs tracking-widest uppercase hover:bg-porta-olive hover:text-white transition-colors duration-300 disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {status === 'loading' ? (
                <>
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Message →'
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
