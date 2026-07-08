import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-12"
      >
        <div className="md:col-span-1">
          <h2 className="text-3xl font-bold text-white sticky top-32">About Me</h2>
        </div>
        <div className="md:col-span-2 space-y-6">
          <p className="text-lg text-slate-400 leading-relaxed">
            I am a dedicated web developer with experience building responsive, API-driven applications using modern technologies. My focus is on creating efficient, scalable, and user-centered digital experiences.
          </p>
          <p className="text-lg text-slate-400 leading-relaxed">
            I specialize in developing robust front-end interfaces with React.js and integrating them with back-end services using Node.js and Express.js, while leveraging tools such as Git and Postman to maintain a reliable and efficient workflow.
          </p>
          <div className="flex flex-wrap gap-8 pt-4">
            <div>
              <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">Location</p>
              <p className="text-white font-medium">Udumalpet, India</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">Email</p>
              <a href="mailto:kavimalan06@gmail.com" className="text-white font-medium hover:text-blue-600 transition-colors">
                kavimalan06@gmail.com
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
