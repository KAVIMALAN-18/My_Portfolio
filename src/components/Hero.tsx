import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6 bg-linear-to-b from-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex justify-center">
            <img
              src="/profile-avatar.svg"
              alt="Kavimalan K"
              className="h-28 w-28 md:h-36 md:w-36 rounded-full border-4 border-slate-800 object-cover shadow-[0_0_40px_rgba(37,99,235,0.35)]"
            />
          </div>
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full">
            Open to professional opportunities
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Kavimalan K
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Software Developer creating modern, responsive, and scalable web applications with a strong focus on clean user experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)]"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-slate-900/50 text-slate-300 border border-slate-800 rounded-xl font-semibold hover:border-slate-700 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Mail size={18} />
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
