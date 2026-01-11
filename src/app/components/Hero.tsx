import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { MagneticButton } from './MagneticButton';
import { AnimatedWaves } from './AnimatedWaves';
import { ParticleNetwork } from './ParticleNetwork';
import { FloatingHexagons } from './FloatingHexagons';
import { ScanningLines } from './ScanningLines';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  // Rotating roles
  const roles = ['Software Developer', 'Data Scientist'];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  // Rotating greetings (only "Hi" changes)
  const greetings = [
    "Hi",           // English
    "வணக்கம்",      // Tamil
    "నమస్కారం",     // Telugu
    "Hola",         // Spanish
    "Bonjour",      // French
    "こんにちは",     // Japanese
    "안녕하세요",     // Korean
    "你好",         // Chinese
    "Hallo",        // German
    "Ciao",         // Italian
    "नमस्ते",        // Hindi
    "مرحبا",        // Arabic
    "Olá",          // Portuguese
    "Привет",       // Russian
  ];
  const [currentGreetingIndex, setCurrentGreetingIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [roles.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGreetingIndex((prev) => (prev + 1) % greetings.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [greetings.length]);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section ref={ref} id="about" className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      
      {/* NEW: Animated Waves */}
      <AnimatedWaves />
      
      {/* NEW: Particle Network */}
      <ParticleNetwork />
      
      {/* NEW: Floating Hexagons */}
      <FloatingHexagons />
      
      {/* NEW: Scanning Lines */}
      <ScanningLines />
      
      {/* Animated gradient orbs background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 217, 255, 0.15) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: ['-20%', '120%'],
            y: ['0%', '80%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 255, 136, 0.12) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            x: ['100%', '-20%'],
            y: ['80%', '0%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
          animate={{
            x: ['50%', '10%'],
            y: ['10%', '70%'],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '50px 50px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Floating code symbols background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        {[...Array(10)].map((_, i) => {
          const initialX = typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000;
          const initialY = typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 1000;
          const animateX = typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000;
          const animateY = typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 1000;
          
          return (
            <motion.div
              key={i}
              className="absolute text-6xl font-mono text-white z-10"
              initial={{
                x: initialX,
                y: initialY,
              }}
              animate={{
                y: [null, animateY],
                x: [null, animateX],
              }}
              transition={{
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              {['{}', '[]', '<>', '/>', '()', '=>', '&&', '||'][Math.floor(Math.random() * 8)]}
            </motion.div>
          );
        })}
      </div>

      {/* Particle dots effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => {
          const size = Math.random() * 3 + 1;
          return (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full bg-white"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                opacity: Math.random() * 0.3 + 0.1,
              }}
              initial={{
                x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000,
                y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 1000,
              }}
              animate={{
                x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000,
                y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 1000,
              }}
              transition={{
                duration: 15 + Math.random() * 20,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'linear',
              }}
            />
          );
        })}
      </div>

      <motion.div style={{ y, opacity }} className="max-w-7xl w-full z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 flex items-center gap-2 h-7"
        >
          <Terminal size={20} className="text-[#00d9ff]" />
          <AnimatePresence mode="wait">
            <motion.span
              key={currentRoleIndex}
              initial={{ opacity: 0, y: 20, filter: 'brightness(3) blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'brightness(1.8) blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'brightness(3) blur(6px)' }}
              transition={{ duration: 0.5 }}
              className="font-mono text-lg md:text-xl text-[#00d9ff]"
              style={{
                textShadow: '0 0 30px rgba(0, 217, 255, 1), 0 0 60px rgba(0, 217, 255, 0.6)',
              }}
            >
              {roles[currentRoleIndex]}
            </motion.span>
          </AnimatePresence>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-5xl md:text-7xl mb-6 tracking-tight"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={currentGreetingIndex}
              initial={{ 
                opacity: 0, 
                y: 30,
                scale: 0.8,
                rotateX: -45,
                filter: 'brightness(2) blur(8px)'
              }}
              animate={{ 
                opacity: 1, 
                y: 0,
                scale: 1,
                rotateX: 0,
                filter: 'brightness(1) blur(0px)'
              }}
              exit={{ 
                opacity: 0, 
                y: -30,
                scale: 0.8,
                rotateX: 45,
                filter: 'brightness(2) blur(8px)'
              }}
              transition={{ 
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="inline-block bg-gradient-to-r from-[#00d9ff] via-white to-[#00d9ff] bg-clip-text text-transparent"
              style={{
                backgroundSize: '200% 100%',
                textShadow: '0 0 40px rgba(0, 217, 255, 0.5)',
                transformStyle: 'preserve-3d',
              }}
            >
              {greetings[currentGreetingIndex]}
            </motion.span>
          </AnimatePresence>
          , I'm <motion.span 
            className="inline-block relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.span
              className="relative inline-block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
              style={{
                backgroundSize: '200% 200%',
                filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))',
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                filter: [
                  'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))',
                  'drop-shadow(0 0 30px rgba(168, 85, 247, 0.6))',
                  'drop-shadow(0 0 20px rgba(236, 72, 153, 0.5))',
                  'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))',
                ],
              }}
              transition={{
                backgroundPosition: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'linear',
                },
                filter: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            >
              Sharan Pazhanivel
              {/* Glowing aura effect */}
              <motion.span
                className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-pink-500/30 blur-2xl"
                animate={{
                  opacity: [0.4, 0.8, 0.4],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              {/* Sparkle effects */}
              {[...Array(3)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-cyan-400"
                  style={{
                    fontSize: '8px',
                    left: `${20 + i * 30}%`,
                    top: `${-10 + i * 5}px`,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    y: [0, -10, -20],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.6,
                    ease: 'easeOut',
                  }}
                >
                  ✦
                </motion.span>
              ))}
            </motion.span>
          </motion.span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl md:text-2xl text-zinc-400 mb-8 leading-relaxed max-w-3xl"
        >
          Full-stack developer and data scientist specializing in AI/ML solutions—building intelligent applications from model to deployment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-6"
        >
          <MagneticButton
            onClick={scrollToContact}
            className="px-8 py-3 bg-white text-black rounded-lg hover:bg-zinc-200 transition-colors"
          >
            Get in touch
          </MagneticButton>
          
          <div className="flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/sharan-pazhanivel-91082a237/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:alex@example.com"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail size={24} />
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}