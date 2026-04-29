import { motion } from 'motion/react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Hostel Management System',
    description: 'A comprehensive management platform for hostel administration. Handles student profiles, room allocations, and bed management with dedicated dashboards for admins, wardens, and students.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: '#',
    live: '#',
    image: '/hostel_logo.png'
  },
  {
    title: 'AI Learning Quiz',
    description: 'An intelligent quiz application that generates questions based on selected categories and difficulty levels. Features real-time score tracking and an intuitive user interface.',
    tech: ['React.js', 'Gemini API', 'Tailwind CSS'],
    github: '#',
    live: '#',
    image: '/ai_quiz_logo.png'
  },
  {
    title: 'Expense Tracker',
    description: 'A real-time financial tracking tool with user authentication and category-based expense management. Helps users visualize their spending habits and maintain balance.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'JWT'],
    github: '#',
    live: '#',
    image: '/expense_logo.png'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
          <p className="text-slate-600">A collection of my recent professional work and personal experiments.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-200 transition-all hover:shadow-xl hover:shadow-blue-500/5 flex flex-col"
          >
            {/* Project Title at Top */}
            <div className="p-6 pb-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors flex items-center gap-2">
                {project.title}
                <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-blue-600" />
              </h3>
            </div>

            <div className="relative h-48 overflow-hidden bg-slate-100 flex items-center justify-center p-6">
              <img
                src={project.image}
                alt={project.title}
                className="w-32 h-32 object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-md rounded-2xl"
              />
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                 <a href={project.github} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
                   <Github size={20} />
                 </a>
                 <a href={project.live} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
                   <ExternalLink size={20} />
                 </a>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col">
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>
              
              <div className="mt-8 flex items-center justify-between">
                <a href={project.github} className="text-sm font-semibold text-slate-900 hover:text-blue-600 flex items-center gap-2">
                  Source Code
                </a>
                <a href={project.live} className="text-sm font-semibold text-slate-900 hover:text-blue-600 flex items-center gap-2">
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
