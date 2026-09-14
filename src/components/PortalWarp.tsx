import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GiftConfig, PortalTheme } from '../types';
import { PORTAL_THEMES } from './ThemeDatabase';

interface PortalWarpProps {
  config: GiftConfig;
  onWarpComplete: () => void;
}

interface TravelStar {
  x: number;
  y: number;
  z: number;
  prevZ: number;
  color: string;
}

export default function PortalWarp({ config, onWarpComplete }: PortalWarpProps) {
  const portalTheme = PORTAL_THEMES.find(p => p.id === config.portalThemeId) || PORTAL_THEMES[0];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [countdown, setCountdown] = useState(3);
  
  // Handle stars coordinate update and animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Dynamic resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const starCount = 380;
    const stars: TravelStar[] = [];
    const colors = portalTheme.particles;

    // Initialize stars at random 3D space positions
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: (Math.random() - 0.5) * 1500,
        y: (Math.random() - 0.5) * 1500,
        z: Math.random() * 1000,
        prevZ: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
      stars[i].prevZ = stars[i].z;
    }

    const fov = 350;
    const speed = 80; // Interstellar Velocity down the tunnel

    // Main Canvas Render loop
    const render = () => {
      // Clear with slight alpha to create trail lines
      ctx.fillStyle = `rgba(10, 10, 12, 0.16)`;
      ctx.fillRect(0, 0, width, height);

      // Draw portal core glow radiating in the middle
      const gradient = ctx.createRadialGradient(
        width / 2, height / 2, 5,
        width / 2, height / 2, width * 0.4
      );
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(0.1, `${portalTheme.primaryColor}55`);
      gradient.addColorStop(0.35, `${portalTheme.secondaryColor}22`);
      gradient.addColorStop(1, 'transparent');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw star lines
      for (let i = 0; i < starCount; i++) {
        const star = stars[i];
        
        star.prevZ = star.z;
        star.z -= speed;

        // Reset star to back of tunnel if it flies past the user
        if (star.z <= 0) {
          star.z = 1000;
          star.prevZ = star.z;
          star.x = (Math.random() - 0.5) * 1500;
          star.y = (Math.random() - 0.5) * 1500;
        }

        // Project 3D coordinates onto 2D viewport
        const px = (star.x / star.prevZ) * fov + width / 2;
        const py = (star.y / star.prevZ) * fov + height / 2;
        const cx = (star.x / star.z) * fov + width / 2;
        const cy = (star.y / star.z) * fov + height / 2;

        // Draw streak tail
        if (cx >= 0 && cx <= width && cy >= 0 && cy <= height) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(cx, cy);
          
          ctx.strokeStyle = star.color;
          // Thicker lines closer to observer
          ctx.lineWidth = Math.max(0.6, (1 - star.z / 1000) * 4); 
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [portalTheme]);

  // Handle countdown timer
  useEffect(() => {
    if (countdown <= 0) {
      onWarpComplete();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, onWarpComplete]);

  // Clean, literal destination description label
  const getDestinationLabel = () => {
    if (config.targetUrl === 'portal-oasis') {
      return 'Celestial Oasis sanctuary';
    }
    try {
      const url = new URL(config.targetUrl);
      return url.hostname;
    } catch {
      return config.targetUrl;
    }
  };

  return (
    <div className="absolute inset-0 bg-[#0F0F0F] overflow-hidden flex flex-col items-center justify-center">
      {/* 60fps Tunnel Screen canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Center Warp Core Flash */}
      <div 
        className="absolute w-60 h-60 rounded-full blur-[90px] opacity-70 animate-pulse pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${portalTheme.primaryColor} 0%, ${portalTheme.secondaryColor} 100%)`
        }}
      />

      {/* Overlay Information HUD with cinematic simplicity */}
      <div className="relative z-10 text-center space-y-6 max-w-md px-4 select-none">
        
        {/* Simple Countdown indicator */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={countdown}
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 15 }}
            className="text-[180px] md:text-[240px] leading-none font-black font-sans tracking-tighter italic text-white drop-shadow-[0_0_60px_white]"
          >
            {countdown > 0 ? countdown : 'JUMP'}
          </motion.div>
        </AnimatePresence>

        {/* Info panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 bg-transparent border-2 border-white px-8 py-6 shadow-2xl"
        >
          <div className="text-[10px] font-mono tracking-[0.3em] text-white font-bold uppercase animate-pulse border-b-2 border-white/20 pb-2">
            Space-Displacement Engaged
          </div>
          
          <div className="text-xs font-mono text-white/50 uppercase tracking-widest">
            Transporting <span className="text-white font-black">{config.toName || 'User'}</span> to
          </div>
          
          <div className="text-2xl font-black font-sans text-white uppercase tracking-tighter truncate leading-none">
            "{getDestinationLabel()}"
          </div>

          <div className="text-[10px] text-white/30 font-mono uppercase tracking-[0.2em] pt-4 border-t border-white/10 mt-2">
            Reconfiguring dimension matrix...
          </div>
        </motion.div>
      </div>
    </div>
  );
}
