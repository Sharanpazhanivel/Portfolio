import { motion } from 'motion/react';
import { useState } from 'react';

export function EducationBook3D() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative w-64 h-48"
      style={{ perspective: '1200px' }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: [-10, 10, -10],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Book base */}
        <div
          className="absolute w-full h-full"
          style={{
            transform: 'rotateY(-15deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Left page */}
          <motion.div
            className="absolute left-0 w-1/2 h-full border-2 border-[#00ff88] rounded-l-lg"
            style={{
              transformOrigin: 'right center',
              background: 'linear-gradient(135deg, rgba(0, 255, 136, 0.15), rgba(0, 217, 255, 0.1))',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 0 20px rgba(0, 255, 136, 0.3)',
            }}
            animate={{
              rotateY: isOpen ? -120 : 0,
            }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-4 flex flex-col justify-center items-center h-full">
              <motion.span
                className="text-3xl mb-2"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                🎓
              </motion.span>
              <span className="text-xs font-mono text-[#00ff88]">Learn</span>
            </div>
          </motion.div>

          {/* Right page */}
          <motion.div
            className="absolute right-0 w-1/2 h-full border-2 border-[#00d9ff] rounded-r-lg"
            style={{
              transformOrigin: 'left center',
              background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.15), rgba(168, 85, 247, 0.1))',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 0 20px rgba(0, 217, 255, 0.3)',
            }}
            animate={{
              rotateY: isOpen ? 120 : 0,
            }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-4 flex flex-col justify-center items-center h-full">
              <motion.span
                className="text-3xl mb-2"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5,
                }}
              >
                💡
              </motion.span>
              <span className="text-xs font-mono text-[#00d9ff]">Grow</span>
            </div>
          </motion.div>

          {/* Spine */}
          <div
            className="absolute left-1/2 top-0 w-2 h-full bg-gradient-to-b from-[#00ff88] to-[#00d9ff]"
            style={{
              transform: 'translateX(-50%) translateZ(5px)',
              boxShadow: '0 0 15px rgba(0, 255, 136, 0.6)',
            }}
          />
        </div>

        {/* Floating knowledge symbols */}
        {['∫', 'π', '∑', 'λ', 'α'].map((symbol, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl text-[#00ff88] font-bold"
            style={{
              textShadow: '0 0 10px rgba(0, 255, 136, 0.8)',
            }}
            animate={{
              x: [0, 50 * Math.cos((i / 5) * Math.PI * 2), 0],
              y: [0, 50 * Math.sin((i / 5) * Math.PI * 2), 0],
              z: [0, 30, 0],
              opacity: [0.3, 1, 0.3],
              rotateZ: [0, 360],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: i * 1.2,
            }}
            initial={{
              x: 130,
              y: 100,
            }}
          >
            {symbol}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
