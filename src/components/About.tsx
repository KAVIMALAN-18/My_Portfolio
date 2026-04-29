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
          <h2 className="text-3xl font-bold text-slate-900 sticky top-32">About Me</h2>
        </div>
        <div className="md:col-span-2 space-y-6">
          <p className="text-lg text-slate-600 leading-relaxed">
            I am a passionate Web Developer with experience in building responsive and API-driven web applications using modern technologies. My focus is on creating clean, efficient, and scalable user interfaces that provide seamless user experiences.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            I specialize in developing frontend components with React.js and integrating them with backend services using Node.js and Express.js. I have a strong foundation in database management with MongoDB and MySQL, and I am adept at using tools like Git and Postman to streamline development workflows.
          </p>
          <div className="flex flex-wrap gap-8 pt-4">
            <div>
              <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">Location</p>
              <p className="text-slate-900 font-medium">Udumalpet, India</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 uppercase tracking-wider mb-1">Email</p>
              <a href="mailto:kavimalan06@gmail.com" className="text-slate-900 font-medium hover:text-blue-600 transition-colors">
                kavimalan06@gmail.com
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
