import { Download, FileText, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedBackground } from './AnimatedBackground';
import { MagneticButton } from './MagneticButton';

export function Resume() {
  // The PDF file should be placed in the /public folder
  // It will be served from the root path in production
  const RESUME_FILENAME = 'Sharan-Pazhanivel-Resume (2).pdf';
  const RESUME_PATH = `/${encodeURIComponent(RESUME_FILENAME)}`;
  const RESUME_VIEW_URL = 'https://drive.google.com/file/d/1vBKACOfIpyqNqK5Hudr92uWKo-hnri_J/view?usp=sharing';

  const handleDownload = () => {
    // Open in new tab - browser will display the PDF
    // User can download from there using browser's download button
    window.open(RESUME_PATH, '_blank');
  };

  const handleView = () => {
    window.open(RESUME_VIEW_URL, '_blank');
  };

  return (
    <section id="resume" className="min-h-screen px-6 py-32 bg-zinc-950 relative overflow-hidden">
      <AnimatedBackground variant="gradient" opacity={0.8} />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">Resume</h2>
          <p className="text-zinc-400 text-lg">
            Download or view my complete professional resume.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Resume Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="flex-shrink-0"
            >
              <div className="w-32 h-40 bg-zinc-800 border border-zinc-700 rounded-lg flex items-center justify-center">
                <FileText size={48} className="text-zinc-400" />
              </div>
            </motion.div>

            {/* Resume Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex-1 text-center md:text-left"
            >
              <h3 className="text-2xl mb-3">Sharan_Pazhanivel_Resume.pdf</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Comprehensive overview of my professional experience, technical skills, education,
                and certifications. Updated January 2026.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <MagneticButton
                  onClick={handleDownload}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-lg hover:bg-zinc-200 transition-colors"
                >
                  <Download size={20} />
                  <span>Download PDF</span>
                </MagneticButton>

                <MagneticButton
                  onClick={handleView}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-zinc-800 border border-zinc-700 rounded-lg hover:bg-zinc-700 transition-colors"
                >
                  <Eye size={20} />
                  <span>View Online</span>
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 pt-8 border-t border-zinc-800"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <motion.div whileHover={{ scale: 1.05 }}>
                <p className="text-sm text-zinc-500 mb-1">File Size</p>
                <p className="text-zinc-300">248 KB</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <p className="text-sm text-zinc-500 mb-1">Last Updated</p>
                <p className="text-zinc-300">Jan 8, 2026</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <p className="text-sm text-zinc-500 mb-1">Format</p>
                <p className="text-zinc-300">PDF Document</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl"
        >
          <p className="text-sm text-zinc-400 text-center">
            Looking for specific information? Jump to{' '}
            <button
              onClick={() => {
                const element = document.getElementById('experience');
                if (element) {
                  const offset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - offset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
              className="text-white hover:underline"
            >
              Experience
            </button>
            ,{' '}
            <button
              onClick={() => {
                const element = document.getElementById('education');
                if (element) {
                  const offset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - offset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
              className="text-white hover:underline"
            >
              Education
            </button>
            , or{' '}
            <button
              onClick={() => {
                const element = document.getElementById('projects');
                if (element) {
                  const offset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - offset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
              className="text-white hover:underline"
            >
              Projects
            </button>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}