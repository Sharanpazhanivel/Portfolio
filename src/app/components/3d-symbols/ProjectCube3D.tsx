import { motion } from 'motion/react';
import { useState } from 'react';

export function ProjectCube3D() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-48 h-48"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateX: isHovered ? 25 : 15,
          rotateY: isHovered ? 360 : 0,
        }}
        transition={{
          rotateY: { duration: 2, ease: 'easeInOut' },
          rotateX: { duration: 0.3 },
        }}
      >
        {/* Front */}
        <motion.div
          className="absolute w-full h-full border-2 border-[#00ff88] rounded-lg flex items-center justify-center"
          style={{
            transform: 'translateZ(60px)',
            background: 'rgba(0, 255, 136, 0.1)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 0 20px rgba(0, 255, 136, 0.4)',
          }}
        >
          <span className="text-5xl">📁</span>
        </motion.div>

        {/* Back */}
        <div
          className="absolute w-full h-full border-2 border-[#00d9ff] rounded-lg"
          style={{
            transform: 'translateZ(-60px) rotateY(180deg)',
            background: 'rgba(0, 217, 255, 0.1)',
            backdropFilter: 'blur(10px)',
          }}
        />

        {/* Right */}
        <div
          className="absolute w-full h-full border-2 border-[#00ff88] rounded-lg"
          style={{
            transform: 'rotateY(90deg) translateZ(60px)',
            background: 'rgba(0, 255, 136, 0.08)',
            backdropFilter: 'blur(10px)',
          }}
        />

        {/* Left */}
        <div
          className="absolute w-full h-full border-2 border-[#00d9ff] rounded-lg"
          style={{
            transform: 'rotateY(-90deg) translateZ(60px)',
            background: 'rgba(0, 217, 255, 0.08)',
            backdropFilter: 'blur(10px)',
          }}
        />

        {/* Top */}
        <div
          className="absolute w-full h-full border-2 border-[#a855f7] rounded-lg"
          style={{
            transform: 'rotateX(90deg) translateZ(60px)',
            background: 'rgba(168, 85, 247, 0.08)',
            backdropFilter: 'blur(10px)',
          }}
        />

        {/* Bottom */}
        <div
          className="absolute w-full h-full border-2 border-[#a855f7] rounded-lg"
          style={{
            transform: 'rotateX(-90deg) translateZ(60px)',
            background: 'rgba(168, 85, 247, 0.08)',
            backdropFilter: 'blur(10px)',
          }}
        />
      </motion.div>

      {/* Floating particles */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-[#00ff88]"
          style={{ boxShadow: '0 0 8px rgba(0, 255, 136, 0.8)' }}
          animate={{
            x: [0, 100, 0, -100, 0],
            y: [0, -100, 0, 100, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: i * 2,
          }}
          initial={{
            x: 100,
            y: 100,
          }}
        />
      ))}
    </div>
  );
}
