import { motion } from 'motion/react';

export function SkillsGear3D() {
  return (
    <div className="relative w-64 h-64" style={{ perspective: '1000px' }}>
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Large outer gear */}
        <motion.div
          className="absolute w-48 h-48"
          style={{
            transformStyle: 'preserve-3d',
          }}
          animate={{
            rotateZ: [0, 360],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(0, 255, 136, 0.6))',
            }}
          >
            <path
              d="M50,10 L55,20 L65,15 L60,25 L70,25 L65,35 L75,40 L65,45 L70,55 L60,50 L65,60 L55,55 L50,65 L45,55 L35,60 L40,50 L30,55 L35,45 L25,40 L35,35 L30,25 L40,25 L35,15 L45,20 Z"
              fill="none"
              stroke="#00ff88"
              strokeWidth="2"
            />
            <circle cx="50" cy="50" r="15" fill="rgba(0, 255, 136, 0.2)" stroke="#00ff88" strokeWidth="2" />
          </svg>
        </motion.div>

        {/* Medium middle gear */}
        <motion.div
          className="absolute w-28 h-28"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'translateX(60px) translateY(-30px) translateZ(30px)',
          }}
          animate={{
            rotateZ: [360, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            style={{
              filter: 'drop-shadow(0 0 15px rgba(0, 217, 255, 0.6))',
            }}
          >
            <path
              d="M50,15 L55,25 L60,20 L58,30 L68,30 L63,38 L72,42 L63,46 L68,54 L58,50 L60,60 L55,55 L50,65 L45,55 L40,60 L42,50 L32,54 L37,46 L28,42 L37,38 L32,30 L42,30 L40,20 L45,25 Z"
              fill="none"
              stroke="#00d9ff"
              strokeWidth="2"
            />
            <circle cx="50" cy="50" r="12" fill="rgba(0, 217, 255, 0.2)" stroke="#00d9ff" strokeWidth="2" />
          </svg>
        </motion.div>

        {/* Small inner gear */}
        <motion.div
          className="absolute w-20 h-20"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'translateX(-50px) translateY(40px) translateZ(50px)',
          }}
          animate={{
            rotateZ: [0, 360],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            style={{
              filter: 'drop-shadow(0 0 12px rgba(168, 85, 247, 0.6))',
            }}
          >
            <path
              d="M50,20 L54,30 L58,26 L56,36 L64,36 L60,44 L68,48 L60,52 L64,60 L56,56 L58,66 L54,62 L50,72 L46,62 L42,66 L44,56 L36,60 L40,52 L32,48 L40,44 L36,36 L44,36 L42,26 L46,30 Z"
              fill="none"
              stroke="#a855f7"
              strokeWidth="2"
            />
            <circle cx="50" cy="50" r="10" fill="rgba(168, 85, 247, 0.2)" stroke="#a855f7" strokeWidth="2" />
          </svg>
        </motion.div>

        {/* Tool icons floating around */}
        {['🔧', '⚙️', '🛠️', '⚡'].map((icon, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(0, 255, 136, 0.6))',
            }}
            animate={{
              x: [
                Math.cos((i / 4) * Math.PI * 2) * 120,
                Math.cos(((i + 0.5) / 4) * Math.PI * 2) * 120,
                Math.cos(((i + 1) / 4) * Math.PI * 2) * 120,
              ],
              y: [
                Math.sin((i / 4) * Math.PI * 2) * 120,
                Math.sin(((i + 0.5) / 4) * Math.PI * 2) * 120,
                Math.sin(((i + 1) / 4) * Math.PI * 2) * 120,
              ],
              rotateZ: [0, 180, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          >
            {icon}
          </motion.div>
        ))}

        {/* Central glow */}
        <motion.div
          className="absolute w-32 h-32 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 255, 136, 0.3) 0%, transparent 70%)',
            filter: 'blur(20px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        />
      </motion.div>
    </div>
  );
}
