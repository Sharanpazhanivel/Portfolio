import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { projects, Project } from '../data/projects';
import { AnimatedBackground } from './AnimatedBackground';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProjectsProps {
  onProjectClick: (project: Project) => void;
}

const categories = [
  { id: 'all', name: 'All Projects' },
  { id: 'data-science', name: 'Data Science' },
  { id: 'deep-learning', name: 'Deep Learning' },
  { id: 'finance', name: 'Finance' },
];

const categoryKeywords: Record<string, string[]> = {
  'data-science': ['Data Science', 'Pandas', 'Scikit-learn', 'PCA', 'Python', 'Data Visualization', 'Plotly'],
  'deep-learning': ['Deep Learning', 'PyTorch', 'Transformers', 'GANs', 'Diffusion Models', 'U-Net', 'Autoencoders'],
  'finance': ['Financial', 'ARIMA', 'Time-Series'],
};

interface CardLightPosition {
  x: number;
  y: number;
}

export function Projects({ onProjectClick }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [lightPosition, setLightPosition] = useState<Record<number, CardLightPosition>>({});

  const filterProjects = (categoryId: string) => {
    if (categoryId === 'all') return projects;

    const keywords = categoryKeywords[categoryId] || [];
    return projects.filter((project) => 
      project.tags.some((tag) => 
        keywords.some((keyword) => 
          tag.toLowerCase().includes(keyword.toLowerCase()) ||
          keyword.toLowerCase().includes(tag.toLowerCase())
        )
      )
    );
  };

  const filteredProjects = filterProjects(selectedCategory);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, projectId: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setLightPosition({ ...lightPosition, [projectId]: { x, y } });
  };

  return (
    <section id="projects" className="min-h-screen px-6 py-32 relative overflow-hidden">
      <AnimatedBackground variant="particles" opacity={0.4} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 tracking-tight" style={{ fontWeight: 600 }}>Featured Projects</h2>
          <p className="text-zinc-400 text-lg max-w-2xl" style={{ fontSize: '18px' }}>
            A selection of recent work showcasing my approach to solving real-world problems
            through code.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12 flex flex-wrap gap-3"
          style={{ marginBottom: '48px', gap: '12px' }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 rounded-lg transition-all duration-300"
              style={{
                padding: '8px 24px',
                borderRadius: '8px',
                backgroundColor: selectedCategory === category.id ? '#00d9ff' : '#27272a',
                color: selectedCategory === category.id ? '#0a0a0a' : '#a1a1aa',
                border: `1px solid ${selectedCategory === category.id ? '#00d9ff' : '#3f3f46'}`,
                fontWeight: selectedCategory === category.id ? 600 : 400,
                fontSize: '14px',
                transitionDuration: '0.3s',
                transitionTimingFunction: 'ease-in-out',
                boxShadow: selectedCategory === category.id ? '0 4px 12px rgba(0, 217, 255, 0.3)' : 'none',
              }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 text-zinc-500"
          style={{ marginBottom: '24px', fontSize: '14px' }}
        >
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            style={{ gap: '32px' }}
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layoutId={`project-${project.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all duration-300 cursor-pointer"
                style={{
                  borderColor: '#333333',
                  borderRadius: '16px',
                  transitionDuration: '0.3s',
                  transitionTimingFunction: 'ease-in-out',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  setHoveredCard(project.id);
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 217, 255, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)';
                  e.currentTarget.style.borderColor = '#00d9ff';
                }}
                onMouseLeave={(e) => {
                  setHoveredCard(null);
                  e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                  e.currentTarget.style.borderColor = '#333333';
                }}
                onClick={() => onProjectClick(project)}
                onMouseMove={(e) => handleMouseMove(e, project.id)}
              >
                {/* Light effect overlay */}
                {hoveredCard === project.id && lightPosition[project.id] && (
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(600px circle at ${lightPosition[project.id].x}px ${lightPosition[project.id].y}px, rgba(0, 217, 255, 0.15), transparent 40%)`,
                      zIndex: 1,
                      borderRadius: '16px',
                    }}
                  />
                )}
                
                <div className="relative overflow-hidden aspect-video" style={{ zIndex: 2 }}>
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent opacity-60" />
                </div>

                <div className="p-6" style={{ padding: '24px' }}>
                  <h3 className="text-2xl mb-3 tracking-tight" style={{ fontWeight: 600, fontSize: '24px', marginBottom: '12px' }}>{project.title}</h3>
                  <p className="text-zinc-400 mb-4 leading-relaxed" style={{ marginBottom: '16px', fontSize: '16px', lineHeight: '1.6' }}>{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6" style={{ gap: '8px', marginBottom: '24px' }}>
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-md text-xs text-zinc-300"
                        style={{
                          padding: '4px 12px',
                          backgroundColor: '#27272a',
                          borderColor: '#3f3f46',
                          borderRadius: '6px',
                          fontSize: '12px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-md text-xs text-zinc-300"
                        style={{
                          padding: '4px 12px',
                          backgroundColor: '#27272a',
                          borderColor: '#3f3f46',
                          borderRadius: '6px',
                          fontSize: '12px',
                        }}
                      >
                        +{project.tags.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4" style={{ gap: '16px' }}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
                      style={{ gap: '8px', fontSize: '14px', transitionDuration: '0.3s', transitionTimingFunction: 'ease-in-out' }}
                    >
                      <Github size={18} />
                      <span>Code</span>
                    </a>
                    <span className="ml-auto text-sm text-zinc-500" style={{ fontSize: '14px' }}>View details →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* No Results Message */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
            style={{ padding: '64px 0' }}
          >
            <p className="text-zinc-400 text-lg" style={{ fontSize: '18px' }}>
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}