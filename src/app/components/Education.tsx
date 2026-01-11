import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedBackground } from './AnimatedBackground';

const education = [
  {
    id: 1,
    degree: 'Master of Science in Data Science',
    school: 'University of Arizona',
    location: 'Tucson, AZ',
    period: 'Aug 2024 – May 2026',
    gpa: '4.0 / 4.0',
    courses: [
      'Deep Learning',
      'Neural Networks',
      'Data Visualization',
      'Data Ethics',
      'Statistical Machine Learning',
      'Applied NLP',
      'Foundation of Data Science',
      'Cloud Computing',
    ],
  },
  {
    id: 2,
    degree: 'Bachelor of Technology in Computer Science',
    school: 'SRM University',
    location: 'Chennai, India',
    period: 'Jun 2018 – May 2022',
    gpa: '8.15 / 10.0',
    courses: [
      'Programming for Problem Solving',
      'Data Structures and Algorithms',
      'Object Oriented Design and Programming',
      'Computer Organization and Architecture',
      'Design and Analysis of Algorithms',
      'Operating Systems',
      'Computer Communications',
      'Computer Networks',
      'Database Management Systems',
      'Compiler Design',
      'Artificial Intelligence',
      'Analog and Digital Electronics',
      'Discrete Mathematics for Engineers',
      'Formal Language and Automata',
      'Computational Logic',
      'Data Mining and Analytics',
      'Network Security',
      'Information Storage and Management',
      'Database Security and Privacy',
      'Wireless and Mobile Communication',
      'Software Engineering and Project Management',
      'Advanced Programming Practice',
    ],
  },
];

export function Education() {
  return (
    <section id="education" className="min-h-screen px-6 py-32 relative overflow-hidden">
      <AnimatedBackground variant="dots" opacity={0.05} />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">Education</h2>
          <p className="text-zinc-400 text-lg">
            Academic background and continuous learning journey.
          </p>
        </motion.div>

        {/* Degrees */}
        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 hover:border-zinc-700 hover:shadow-[0_0_40px_rgba(0,217,255,0.4)] transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="p-2 bg-zinc-800 rounded-lg"
                >
                  <GraduationCap size={24} className="text-zinc-400" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl mb-1">{edu.degree}</h3>
                  <p className="text-zinc-400">{edu.school}</p>
                  <p className="text-sm text-zinc-500 mt-1">{edu.period} | {edu.location}</p>
                  <p className="text-sm text-cyan-400 mt-2">GPA: {edu.gpa}</p>
                </div>
              </div>

              {edu.courses && (
                <div className="mt-6">
                  <h4 className="text-base font-semibold text-zinc-200 mb-3">Relevant Coursework</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {edu.courses.map((course, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-cyan-400 mt-1">▸</span>
                        <span className="text-sm text-zinc-400">{course}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}