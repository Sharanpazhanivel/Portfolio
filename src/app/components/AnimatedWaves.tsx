import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';

export function AnimatedWaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Wave parameters
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw multiple waves
      const waves = [
        { amplitude: 50, frequency: 0.003, speed: 0.02, yOffset: canvas.height * 0.3, color: 'rgba(0, 217, 255, 0.1)' },
        { amplitude: 40, frequency: 0.004, speed: 0.015, yOffset: canvas.height * 0.5, color: 'rgba(0, 217, 255, 0.08)' },
        { amplitude: 60, frequency: 0.002, speed: 0.025, yOffset: canvas.height * 0.7, color: 'rgba(0, 217, 255, 0.06)' },
      ];

      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 2;

        for (let x = 0; x < canvas.width; x += 5) {
          const y = wave.yOffset + Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();

        // Add glow effect
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'rgba(0, 217, 255, 0.5)';
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      time++;
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-40"
    />
  );
}
