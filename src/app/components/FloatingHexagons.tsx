import { motion } from 'motion/react';

export function FloatingHexagons() {
  const hexagons = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 40,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hexagons.map((hex) => (
        <motion.div
          key={hex.id}
          className="absolute"
          style={{
            left: hex.left,
            top: hex.top,
            width: hex.size,
            height: hex.size,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: hex.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: hex.delay,
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(0, 217, 255, 0.3))',
            }}
          >
            <motion.polygon
              points="50 1 95 25 95 75 50 99 5 75 5 25"
              fill="none"
              stroke="rgba(0, 217, 255, 0.2)"
              strokeWidth="2"
              animate={{
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.polygon
              points="50 15 80 32 80 68 50 85 20 68 20 32"
              fill="rgba(0, 217, 255, 0.05)"
              stroke="rgba(0, 217, 255, 0.3)"
              strokeWidth="1"
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
