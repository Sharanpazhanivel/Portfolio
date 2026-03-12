import { Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedBackground } from './AnimatedBackground';

const experiences = [
  {
    id: 1,
    title: 'Software Engineer (Data & AI)',
    company: 'Accenture',
    location: 'Mumbai, India',
    period: 'Aug 2022 – Jul 2024',
    description:
      'Developed full-stack web applications and data engineering solutions using MERN stack, supporting 1,000+ daily operations with optimized performance and scalability.',
    sections: [
      {
        title: 'Frontend Development',
        achievements: [
          'Developed modular, reusable, and responsive frontend components using React.js, leveraging hooks and component-based architecture to improve page load time by 25%',
          'Integrated React.js frontend with RESTful APIs, implementing secure authentication, authorization, and real-time data handling',
          'Designed and developed a full-stack task management system supporting 1,000+ daily operations with real-time updates',
        ],
      },
      {
        title: 'Backend Development',
        achievements: [
          'Built and maintained RESTful APIs using Node.js and Express, improving data processing efficiency by 30%',
          'Implemented JWT-based authentication with bcrypt for secure access control and session management',
          'Integrated WebSocket-based real-time notifications to support concurrent users',
          'Optimized MongoDB schema design and indexing strategies to reduce query latency and improve scalability',
        ],
      },
      {
        title: 'Data Engineering',
        achievements: [
          'Developed end-to-end ETL pipelines using SQL and Pandas to extract data from APIs and databases, perform data cleaning and transformation, and load analytics-ready datasets for reporting and ML workflows',
        ],
      },
      {
        title: 'Collaboration',
        achievements: [
          'Collaborated with cross-functional stakeholders to deliver scalable, production-ready software solutions',
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Data Scientist Intern',
    company: 'Perfect Computer Services',
    location: 'Chennai, India',
    period: 'Jan 2020 - Dec 2021',
    description:
      'Built and evaluated machine learning solutions on large datasets, improving data quality and predictive performance through robust preprocessing and feature engineering.',
    sections: [
      {
        title: 'Key Contributions',
        achievements: [
          'Developed and evaluated machine learning models using Python and Scikit-learn, improving prediction accuracy through feature engineering and hyperparameter tuning',
          'Conducted exploratory data analysis (EDA) on large datasets using Pandas, NumPy, and SQL to identify trends and insights',
          'Preprocessed datasets by handling missing values, outliers, and categorical encoding to improve data quality and model performance',
        ],
      },
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="min-h-screen px-6 py-32 bg-zinc-950 relative overflow-hidden">
      <AnimatedBackground variant="waves" opacity={0.3} />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">Work Experience</h2>
          <p className="text-zinc-400 text-lg">
            My professional journey building impactful software solutions.
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 hover:border-zinc-700 hover:shadow-[0_0_40px_rgba(0,217,255,0.4)] transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="p-2 bg-zinc-800 rounded-lg"
                  >
                    <Briefcase size={20} className="text-zinc-400" />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl mb-1">{exp.title}</h3>
                    <p className="text-zinc-400">{exp.company}</p>
                    <p className="text-sm text-zinc-500 mt-1">{exp.period}</p>
                    <p className="text-sm text-zinc-500">{exp.location}</p>
                  </div>
                </div>

                <p className="text-zinc-300 mb-6 leading-relaxed">{exp.description}</p>

                <div className="space-y-6">
                  {exp.sections.map((section, i) => (
                    <div key={i} className="space-y-2">
                      <h4 className="text-base font-semibold text-zinc-200 mb-3">{section.title}</h4>
                      {section.achievements.map((achievement, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 + j * 0.02 }}
                          className="flex items-start gap-3"
                        >
                          <span className="text-cyan-400 mt-1">▸</span>
                          <span className="text-sm text-zinc-400 leading-relaxed">{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}