import { motion } from 'motion/react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Hostel Management System',
    description: 'A comprehensive management platform for hostel administration. Handles student profiles, room allocations, and bed management with dedicated dashboards for admins, wardens, and students.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: '#',
    live: 'https://hostel-management-system-ruby-alpha.vercel.app/login',
    image: '/hostel_logo.png'
  },
  {
    title: 'StudySync',
    description: 'Developed a collaborative online study platform where users can create or join study rooms, collaborate through real-time chat, shared Pomodoro sessions, video calls, and file sharing. Integrated an AI-powered study assistant with productivity tracking, personalized analytics, user profiles, and secure room management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    live: 'https://studysync.example.com',
    image: '/studysync_logo.svg'
  },
  // AI Learning Quiz removed
  {
    title: 'Expense Tracker',
    description: 'A real-time financial tracking tool with user authentication and category-based expense management. Helps users visualize their spending habits and maintain balance.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'JWT'],
    github: '#',
    live: 'https://expense-tracker-frontend-chi-three.vercel.app',
    image: '/expense_logo.png'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-slate-400">A collection of my recent professional work and personal experiments.</p>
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
            className="group bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10 flex flex-col"
          >
            {/* Project Title at Top */}
            <div className="p-6 pb-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
              <h3 className="text-xl font-bold text-white group-hover:text-blue-600 transition-colors flex items-center gap-2">
                {project.title}
              </h3>
            </div>

            <div className="relative h-48 overflow-hidden bg-slate-800 flex items-center justify-center p-6">
              <img
                src={project.image}
                alt={project.title}
                className="w-32 h-32 object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-md rounded-2xl"
              />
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
                <p className="text-slate-400 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>
              
              <div className="mt-8 flex items-center justify-end gap-4">
                {project.github && project.github !== '#' && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-blue-600 flex items-center gap-2">
                    GitHub
                  </a>
                )}
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-blue-600 flex items-center gap-2">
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
