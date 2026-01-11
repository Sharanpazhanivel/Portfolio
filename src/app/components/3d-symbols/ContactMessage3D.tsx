import { motion } from 'motion/react';
import { useState } from 'react';

export function ContactMessage3D() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-64 h-64"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: isHovered ? 0 : [0, 360],
        }}
        transition={{
          duration: 20,
          repeat: isHovered ? 0 : Infinity,
          ease: 'linear',
        }}
      >
        {/* Envelope body */}
        <motion.div
          className="relative w-48 h-32"
          style={{
            transformStyle: 'preserve-3d',
          }}
          animate={{
            rotateX: isHovered ? -20 : 0,
          }}
          transition={{ duration: 0.4 }}
        >
          {/* Envelope back */}
          <div
            className="absolute inset-0 border-2 border-[#00ff88] rounded-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(0, 255, 136, 0.15), rgba(0, 217, 255, 0.1))',
              backdropFilter: 'blur(10px)',
              transform: 'translateZ(-10px)',
              boxShadow: '0 0 20px rgba(0, 255, 136, 0.3)',
            }}
          />

          {/* Envelope flap */}
          <motion.div
            className="absolute inset-x-0 top-0 h-20 border-2 border-[#00d9ff] rounded-t-lg"
            style={{
              transformOrigin: 'bottom',
              background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.2), rgba(0, 255, 136, 0.15))',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 0 20px rgba(0, 217, 255, 0.4)',
            }}
            animate={{
              rotateX: isHovered ? -120 : 0,
            }}
            transition={{ duration: 0.5 }}
          >
            {/* Flap triangle */}
            <div
              className="absolute inset-x-0 bottom-0 h-0"
              style={{
                borderLeft: '96px solid transparent',
                borderRight: '96px solid transparent',
                borderTop: '40px solid rgba(0, 217, 255, 0.3)',
              }}
            />
          </motion.div>

          {/* Message/Letter inside */}
          <motion.div
            className="absolute inset-4 bg-gradient-to-br from-[#1a1a1a] to-[#252525] border border-[#00ff88] rounded flex flex-col items-center justify-center"
            style={{
              transform: 'translateZ(5px)',
              boxShadow: '0 0 10px rgba(0, 255, 136, 0.2)',
            }}
            animate={{
              y: isHovered ? -30 : 0,
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="text-4xl mb-2"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              💌
            </motion.div>
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-1 bg-[#00ff88] rounded"
                  style={{
                    boxShadow: '0 0 5px rgba(0, 255, 136, 0.5)',
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Flying message particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-xl"
            animate={{
              x: [0, 150 * Math.cos((i / 6) * Math.PI * 2), 0],
              y: [0, 150 * Math.sin((i / 6) * Math.PI * 2), 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.7,
            }}
          >
            ✉️
          </motion.div>
        ))}

        {/* Orbiting connection lines */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute w-1 h-24 rounded-full"
            style={{
              background: `linear-gradient(to bottom, transparent, ${i === 0 ? '#00ff88' : i === 1 ? '#00d9ff' : '#a855f7'}, transparent)`,
              boxShadow: `0 0 10px ${i === 0 ? '#00ff88' : i === 1 ? '#00d9ff' : '#a855f7'}`,
            }}
            animate={{
              rotateZ: [i * 120, i * 120 + 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
            initial={{
              x: 100,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
