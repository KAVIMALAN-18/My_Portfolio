import { motion } from 'motion/react';
import { CheckCircle2, TrendingUp, Users, Trophy } from 'lucide-react';

const achievements = [
  {
    title: 'NSS Volunteer',
    description: 'Active contribution to National Service Scheme initiatives.',
    icon: <Users className="text-blue-600" size={20} />
  },
  {
    title: 'IEEE Member',
    description: 'Engaged member of the Institute of Electrical and Electronics Engineers.',
    icon: <Trophy className="text-amber-600" size={20} />
  },
  {
    title: 'Event Coordination',
    description: 'Lead coordinator for Lumino 2K24 and ElFuturix 2K25.',
    icon: <TrendingUp className="text-emerald-600" size={20} />
  },
  {
    title: 'IEEE Congress Participant',
    description: 'Participated in the IEEE Congress 2024 held at professional level.',
    icon: <CheckCircle2 className="text-purple-600" size={20} />
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Achievements & Certifications</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-slate-50 rounded-xl w-max mb-5">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
