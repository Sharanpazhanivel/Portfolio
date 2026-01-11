import { motion } from 'motion/react';

interface AnimatedBackgroundProps {
  variant?: 'dots' | 'grid' | 'waves' | 'particles' | 'gradient' | 'circuit';
  opacity?: number;
}

export function AnimatedBackground({ variant = 'dots', opacity = 0.03 }: AnimatedBackgroundProps) {
  if (variant === 'dots') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating dots pattern */}
        {[...Array(50)].map((_, i) => {
          const size = Math.random() * 4 + 1;
          const delay = Math.random() * 5;
          return (
            <motion.div
              key={`dot-${i}`}
              className="absolute rounded-full bg-white"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                opacity: opacity * (Math.random() * 5 + 3),
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [opacity * 3, opacity * 8, opacity * 3],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: delay,
                ease: 'easeInOut',
              }}
            />
          );
        })}
      </div>
    );
  }

  if (variant === 'grid') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity }}>
        {/* Animated grid pattern */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        {/* Glowing grid lines */}
        <motion.div
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"
          animate={{
            top: ['0%', '100%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>
    );
  }

  if (variant === 'waves') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated wave patterns */}
        {[0, 1, 2].map((index) => (
          <motion.div
            key={`wave-${index}`}
            className="absolute w-full h-full"
            style={{
              background: `radial-gradient(ellipse at 50% 50%, rgba(0, 217, 255, ${opacity * 3}) 0%, transparent 50%)`,
              filter: 'blur(40px)',
            }}
            animate={{
              x: ['-50%', '150%'],
              y: ['0%', '100%', '0%'],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 15 + index * 5,
              repeat: Infinity,
              delay: index * 2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'particles') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating particles */}
        {[...Array(40)].map((_, i) => {
          const size = Math.random() * 3 + 2;
          const startX = Math.random() * 100;
          const startY = Math.random() * 100;
          return (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                background: i % 3 === 0 
                  ? 'rgba(0, 217, 255, 0.3)' 
                  : i % 3 === 1 
                  ? 'rgba(0, 255, 136, 0.3)' 
                  : 'rgba(168, 85, 247, 0.3)',
                left: `${startX}%`,
                top: `${startY}%`,
                filter: 'blur(2px)',
              }}
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, -100 - Math.random() * 100],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: 'easeOut',
              }}
            />
          );
        })}
      </div>
    );
  }

  if (variant === 'gradient') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Multiple animated gradient orbs */}
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 217, 255, 0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: ['0%', '80%', '0%'],
            y: ['0%', '60%', '0%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 255, 136, 0.06) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: ['100%', '20%', '100%'],
            y: ['100%', '40%', '100%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.05) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
          animate={{
            x: ['50%', '30%', '50%'],
            y: ['50%', '80%', '50%'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    );
  }

  if (variant === 'circuit') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity }}>
        {/* Circuit board pattern */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="circuit" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              {/* Horizontal lines */}
              <motion.line
                x1="0"
                y1="50"
                x2="200"
                y2="50"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-white/10"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.line
                x1="0"
                y1="150"
                x2="200"
                y2="150"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-white/10"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: 'linear' }}
              />
              {/* Vertical lines */}
              <motion.line
                x1="50"
                y1="0"
                x2="50"
                y2="200"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-white/10"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1, repeat: Infinity, ease: 'linear' }}
              />
              <motion.line
                x1="150"
                y1="0"
                x2="150"
                y2="200"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-white/10"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1.5, repeat: Infinity, ease: 'linear' }}
              />
              {/* Circuit nodes */}
              <circle cx="50" cy="50" r="2" fill="currentColor" className="text-cyan-500/30" />
              <circle cx="150" cy="50" r="2" fill="currentColor" className="text-green-500/30" />
              <circle cx="50" cy="150" r="2" fill="currentColor" className="text-purple-500/30" />
              <circle cx="150" cy="150" r="2" fill="currentColor" className="text-cyan-500/30" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
        
        {/* Glowing pulse effect */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`pulse-${i}`}
            className="absolute w-2 h-2 rounded-full bg-cyan-400"
            style={{
              left: `${20 + i * 20}%`,
              top: `${30 + (i % 2) * 40}%`,
              filter: 'blur(2px)',
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}