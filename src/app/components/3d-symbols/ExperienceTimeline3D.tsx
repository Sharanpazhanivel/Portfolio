import { motion } from 'motion/react';

export function ExperienceTimeline3D() {
  return (
    <div className="relative w-56 h-56" style={{ perspective: '1000px' }}>
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: [0, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* Central vertical line */}
        <div
          className="absolute left-1/2 top-0 w-1 h-full bg-gradient-to-b from-[#00ff88] via-[#00d9ff] to-[#a855f7]"
          style={{
            transform: 'translateX(-50%) translateZ(20px)',
            boxShadow: '0 0 20px rgba(0, 255, 136, 0.6)',
          }}
        />

        {/* Timeline nodes */}
        {[0, 1, 2, 3, 4].map((i) => {
          const colors = ['#00ff88', '#00d9ff', '#a855f7', '#00ff88', '#00d9ff'];
          const positions = [10, 30, 50, 70, 90];
          
          return (
            <motion.div
              key={i}
              className="absolute left-1/2"
              style={{
                top: `${positions[i]}%`,
                transform: `translateX(-50%) translateZ(${40 + i * 10}px)`,
                transformStyle: 'preserve-3d',
              }}
              animate={{
                scale: [1, 1.3, 1],
                rotateZ: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.6,
              }}
            >
              {/* Node center */}
              <div
                className="w-6 h-6 rounded-full border-2"
                style={{
                  borderColor: colors[i],
                  background: `rgba(${colors[i] === '#00ff88' ? '0, 255, 136' : colors[i] === '#00d9ff' ? '0, 217, 255' : '168, 85, 247'}, 0.3)`,
                  boxShadow: `0 0 15px ${colors[i]}`,
                }}
              />
              
              {/* Orbiting ring */}
              <motion.div
                className="absolute inset-0 rounded-full border"
                style={{
                  borderColor: colors[i],
                  transform: 'translateZ(10px)',
                }}
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [1, 0, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.4,
                }}
              />
            </motion.div>
          );
        })}

        {/* Connecting dots */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              left: '50%',
              background: '#00ff88',
              boxShadow: '0 0 8px rgba(0, 255, 136, 0.8)',
            }}
            animate={{
              top: ['0%', '100%'],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'linear',
            }}
            initial={{
              transform: `translateX(-50%) translateZ(${30 + i * 5}px)`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
