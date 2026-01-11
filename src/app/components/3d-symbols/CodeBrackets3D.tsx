import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function CodeBrackets3D() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-64 h-64" style={{ perspective: '1000px' }}>
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* Left bracket */}
        <motion.div
          className="absolute text-8xl font-bold text-[#00ff88]"
          style={{
            transform: 'translateZ(50px) translateX(-60px)',
            textShadow: '0 0 30px rgba(0, 255, 136, 0.8)',
          }}
          animate={{
            rotateY: mousePos.x,
            rotateX: -mousePos.y,
          }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          {'<'}
        </motion.div>

        {/* Right bracket */}
        <motion.div
          className="absolute text-8xl font-bold text-[#00ff88]"
          style={{
            transform: 'translateZ(50px) translateX(60px)',
            textShadow: '0 0 30px rgba(0, 255, 136, 0.8)',
          }}
          animate={{
            rotateY: mousePos.x,
            rotateX: -mousePos.y,
          }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          {'>'}
        </motion.div>

        {/* Slash */}
        <motion.div
          className="absolute text-7xl font-bold text-[#00d9ff]"
          style={{
            transform: 'translateZ(80px)',
            textShadow: '0 0 30px rgba(0, 217, 255, 0.8)',
          }}
          animate={{
            rotateY: mousePos.x,
            rotateX: -mousePos.y,
            rotateZ: [0, 360],
          }}
          transition={{
            rotateZ: { duration: 10, repeat: Infinity, ease: 'linear' },
            type: 'spring',
            stiffness: 100,
          }}
        >
          {'/'}
        </motion.div>

        {/* Orbiting dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-[#00ff88]"
            style={{
              boxShadow: '0 0 10px rgba(0, 255, 136, 0.8)',
            }}
            animate={{
              rotateY: [0, 360],
              rotateX: [0, 360 * (i % 2 === 0 ? 1 : -1)],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: 'linear',
            }}
            initial={{
              x: Math.cos((i / 6) * Math.PI * 2) * 100,
              y: Math.sin((i / 6) * Math.PI * 2) * 100,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
