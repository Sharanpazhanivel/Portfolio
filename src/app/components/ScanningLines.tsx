import { motion } from 'motion/react';

export function ScanningLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
      {/* Horizontal scanning line */}
      <motion.div
        className="absolute w-full h-[2px] left-0"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0, 217, 255, 0.8), transparent)',
          boxShadow: '0 0 20px rgba(0, 217, 255, 0.6), 0 0 40px rgba(0, 217, 255, 0.4)',
        }}
        animate={{
          top: ['0%', '100%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Vertical scanning line */}
      <motion.div
        className="absolute h-full w-[2px] top-0"
        style={{
          background: 'linear-gradient(180deg, transparent, rgba(0, 217, 255, 0.6), transparent)',
          boxShadow: '0 0 20px rgba(0, 217, 255, 0.5), 0 0 40px rgba(0, 217, 255, 0.3)',
        }}
        animate={{
          left: ['0%', '100%'],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Diagonal scanning line */}
      <motion.div
        className="absolute h-[200%] w-[2px] -rotate-45 origin-center"
        style={{
          background: 'linear-gradient(180deg, transparent, rgba(0, 217, 255, 0.5), transparent)',
          boxShadow: '0 0 15px rgba(0, 217, 255, 0.4)',
          left: '50%',
          top: '-50%',
        }}
        animate={{
          left: ['-10%', '110%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Pulsing corner accents */}
      {[
        { top: '10%', left: '10%' },
        { top: '10%', right: '10%' },
        { bottom: '10%', left: '10%' },
        { bottom: '10%', right: '10%' },
      ].map((position, i) => (
        <motion.div
          key={i}
          className="absolute w-20 h-20"
          style={position}
          animate={{
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M 0 30 L 0 0 L 30 0"
              stroke="rgba(0, 217, 255, 0.6)"
              strokeWidth="2"
              fill="none"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(0, 217, 255, 0.8))',
              }}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
