import { motion } from 'motion/react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const eduData = [
  {
    type: 'college',
    degree: 'B.E Computer Science and Engineering',
    institution: 'Bannari Amman Institute of Technology',
    period: '2023 – 2027',
    score: 'CGPA: 7.6',
    icon: <GraduationCap className="text-blue-600" />
  },
  {
    type: 'school',
    degree: 'Higher Secondary Education (12th Grade)',
    institution: 'State Board',
    period: 'Completed',
    score: 'Score: 86%',
    icon: <Award className="text-emerald-600" />
  }
];

export default function Education() {
  return (
    <section id="education" className="section-padding bg-slate-100/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Education</h2>
        
        <div className="space-y-6">
          {eduData.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center gap-6"
            >
              <div className="p-4 bg-slate-50 rounded-2xl shrink-0 w-max self-start md:self-center">
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{item.degree}</h3>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-500 mt-1 md:mt-0">
                    <Calendar size={14} />
                    {item.period}
                  </div>
                </div>
                <p className="text-slate-600 mb-2">{item.institution}</p>
                <span className="inline-block px-3 py-1 bg-slate-50 text-slate-900 font-bold border border-slate-100 rounded-lg text-sm">
                  {item.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
