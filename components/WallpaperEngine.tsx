'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';

export default function WallpaperEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { wallpaperSettings, appState, motionIntensity } = useAppStore();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || wallpaperSettings.type !== 'particles') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5 * motionIntensity;
        this.vy = (Math.random() - 0.5) * 0.5 * motionIntensity;
        this.radius = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.fill();
      }
    }

    const particleCount = appState === 'focus' ? 30 : 50;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [wallpaperSettings.type, appState, motionIntensity]);

  // Render based on wallpaper type
  if (wallpaperSettings.type === 'static' && wallpaperSettings.imageUrl) {
    return (
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url(${wallpaperSettings.imageUrl})` }}
      />
    );
  }

  if (wallpaperSettings.type === 'gradient') {
    const colors = wallpaperSettings.gradientColors || ['#667eea', '#764ba2'];
    return (
      <motion.div
        className="fixed inset-0 -z-10"
        style={{
          background: `linear-gradient(135deg, ${colors.join(', ')})`,
        }}
        animate={{
          background: [
            `linear-gradient(135deg, ${colors.join(', ')})`,
            `linear-gradient(225deg, ${colors.join(', ')})`,
            `linear-gradient(135deg, ${colors.join(', ')})`,
          ],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    );
  }

  if (wallpaperSettings.type === 'particles') {
    return (
      <>
        <div
          className="fixed inset-0 -z-20"
          style={{
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          }}
        />
        <canvas
          ref={canvasRef}
          className="fixed inset-0 -z-10"
          style={{ opacity: appState === 'focus' ? 0.3 : 0.6 }}
        />
      </>
    );
  }

  return null;
}
