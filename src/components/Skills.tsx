import { motion } from 'motion/react';
import { 
  Globe, Server, Cpu 
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: <Globe size={20} className="text-blue-600" />,
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML', 'CSS', 'Tailwind CSS']
  },
  {
    title: 'Backend & Database',
    icon: <Server size={20} className="text-emerald-600" />,
    skills: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'RESTful APIs']
  },
  {
    title: 'Tools & Platforms',
    icon: <Cpu size={20} className="text-purple-600" />,
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-slate-100/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Core Skills</h2>
          <p className="text-slate-600">Technologies and tools I use to bring ideas to life.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-50 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
