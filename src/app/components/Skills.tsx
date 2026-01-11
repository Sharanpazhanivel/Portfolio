import { motion } from 'motion/react';
import { skills } from '../data/skills';
import { AnimatedBackground } from './AnimatedBackground';
import { Terminal, Brain, Code, Database, Cloud, BarChart, Palette, Wrench, Sparkles } from 'lucide-react';

export function Skills() {
  return (
    <section id="skills" className="min-h-screen px-6 py-32 bg-zinc-950 relative overflow-hidden">
      <AnimatedBackground variant="circuit" opacity={1} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 
            style={{ 
              fontSize: '48px',
              fontWeight: '600',
              marginBottom: '16px',
              letterSpacing: '-0.02em'
            }}
          >
            Skills & Expertise
          </h2>
          <p 
            style={{ 
              color: '#a0a0a0',
              fontSize: '18px',
              maxWidth: '42rem'
            }}
          >
            A comprehensive overview of my technical skills and areas of expertise across various domains.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Programming & Scripting */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Terminal size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                Programming & Scripting
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Java', 'SQL', 'R', 'MATLAB', 'C++', 'JavaScript', 'TypeScript', 'Bash', 'Linux/Unix'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Machine Learning & AI */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Brain size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                Machine Learning & AI
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Deep Learning', 'Transformers', 'LLMs', 'Diffusion Models', 'GANs', 'Reinforcement Learning', 'PPO', 'DQN', 'SAC', 'Time-Series Forecasting', 'Anomaly Detection', 'PCA', 'Autoencoders', 'Statistical Modeling'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* ML Frameworks & Libraries */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Code size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                ML Frameworks & Libraries
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'Hugging Face', 'XGBoost', 'LightGBM', 'OpenCV', 'spaCy', 'NLTK'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Data Engineering & MLOps */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Database size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                Data Engineering & MLOps
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['ETL Pipelines', 'Pandas', 'NumPy', 'SciPy', 'MLflow', 'Snowflake'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Cloud & DevOps */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Cloud size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                Cloud & DevOps
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['AWS EC2', 'AWS S3', 'AWS Lambda', 'API Gateway', 'Azure VMs', 'Azure ML', 'Blob Storage', 'GCP', 'Jenkins', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD Pipelines'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Data Visualization & Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <BarChart size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                Data Visualization & Analytics
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Power BI', 'Tableau', 'Plotly', 'Matplotlib', 'Streamlit', 'Advanced Excel'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Frontend Development */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Palette size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                Frontend Development
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML/CSS', 'JavaScript', 'Vue.js', 'Redux', 'Material UI', 'Responsive Design'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Backend Development */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.7 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Wrench size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                Backend Development
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Node.js', 'Express', 'Python', 'Django', 'FastAPI', 'REST APIs', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Redis'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* UI/UX Design */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.8 }}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 20px 40px rgba(0, 217, 255, 0.6)' }}
            layout
            style={{
              background: '#252525',
              border: '1px solid #333333',
              borderRadius: '16px',
              padding: '24px'
            }}
          >
            <div className="mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '8px',
                  border: '2px solid #00d9ff',
                  padding: '10px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#00d9ff'
                }}
              >
                <Sparkles size={24} strokeWidth={2} />
              </motion.div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', fontWeight: '600' }}>
                UI/UX Design
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Figma', 'Adobe XD', 'Sketch', 'Wireframing', 'Prototyping', 'User Research', 'Design Systems', 'Accessibility', 'Responsive Design', 'Design Thinking'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  style={{
                    padding: '6px 12px',
                    background: '#2a2a2a',
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#cccccc',
                    cursor: 'pointer'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Proficiency Levels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ marginTop: '64px' }}
        >
          <h3 style={{ fontSize: '28px', marginBottom: '32px', fontWeight: '600', letterSpacing: '-0.02em' }}>
            Proficiency Overview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { skill: 'Programming & Scripting', level: 95 },
              { skill: 'Machine Learning & AI', level: 90 },
              { skill: 'Data Engineering & MLOps', level: 85 },
              { skill: 'Cloud & DevOps', level: 80 },
              { skill: 'Data Visualization', level: 85 },
              { skill: 'Full Stack Development', level: 88 },
              { skill: 'UI/UX Design', level: 82 },
            ].map((item, index) => (
              <motion.div
                key={item.skill}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span style={{ color: '#cccccc' }}>{item.skill}</span>
                  <span style={{ fontSize: '14px', color: '#a0a0a0' }}>{item.level}%</span>
                </div>
                <div style={{ height: '8px', background: '#2a2a2a', borderRadius: '9999px', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.2, ease: 'easeOut' }}
                    style={{ height: '100%', background: 'linear-gradient(to right, #00d9ff, #0891b2)', borderRadius: '9999px' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            marginTop: '64px',
            padding: '32px',
            background: 'rgba(37, 37, 37, 0.5)',
            border: '1px solid #333333',
            borderRadius: '16px'
          }}
        >
          <div className="text-center">
            <p style={{ color: '#a0a0a0', lineHeight: '1.6' }}>
              I'm constantly learning and adapting to new technologies. My approach combines strong
              fundamentals with practical experience, allowing me to quickly master new tools and
              frameworks as needed.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}