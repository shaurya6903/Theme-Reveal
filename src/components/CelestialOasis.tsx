import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GiftConfig } from '../types';
import { Sparkles, ArrowLeft, Volume2, VolumeX, Music, Heart } from 'lucide-react';

interface CelestialOasisProps {
  config: GiftConfig;
  onReturn: () => void;
}

export default function CelestialOasis({ config, onReturn }: CelestialOasisProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [synthActive, setSynthActive] = useState(false);
  const [synthOscillators, setSynthOscillators] = useState<any[]>([]);
  const [canvasInited, setCanvasInited] = useState(false);

  // Sparkle embers floating upward
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = 140;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      alpha: number;
      fadeSpeed: number;
      color: string;
    }> = [];

    const colors = ['#fef08a', '#fde047', '#fbcfe8', '#f472b6', '#a7f3d0', '#c084fc'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height, // Start from or off floor
        size: Math.random() * 2.5 + 0.5,
        speedY: -(Math.random() * 0.8 + 0.3),
        speedX: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.7 + 0.2,
        fadeSpeed: Math.random() * 0.003 + 0.001,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const run = () => {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, width, height);

      // Deep color ambience background gradients
      const bgGrad = ctx.createRadialGradient(
        width / 2, height * 0.4, 50,
        width / 2, height * 0.4, Math.max(width, height) * 0.8
      );
      bgGrad.addColorStop(0, '#1e1b4b'); // indigo-950
      bgGrad.addColorStop(0.4, '#0f172a'); // slate-900
      bgGrad.addColorStop(1, '#09090b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Render floating embers
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX;

        // Oscillate horizontal drifting
        p.x += Math.sin(p.y * 0.008) * 0.2;

        // Slow fade or wrap around
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        ctx.shadowBlur = p.size * 2;
        ctx.shadowColor = p.color;
        
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0; // Reset shadow for next drawings
      }

      animId = requestAnimationFrame(run);
    };

    run();
    setCanvasInited(true);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Synthesize beautiful harmonic ambient drone
  const toggleCelestialMusic = () => {
    if (synthActive) {
      // Turn off
      synthOscillators.forEach(osc => {
        try {
          osc.gainNode.gain.exponentialRampToValueAtTime(0.001, osc.ctx.currentTime + 1.2);
          setTimeout(() => osc.oscillator.stop(), 1500);
        } catch {}
      });
      setSynthOscillators([]);
      setSynthActive(false);
    } else {
      // Turn on
      try {
        const ctxClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new ctxClass();
        const pentatonicNotes = [130.81, 164.81, 196.00, 220.00, 261.63, 329.63, 392.00]; // Pentatonic chord
        const list: any[] = [];

        pentatonicNotes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Slow swell volume
          gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
          gainNode.gain.linearRampToValueAtTime(0.04 - (idx * 0.003), ctx.currentTime + 2.5); // faint background layer
          
          osc.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          osc.start(ctx.currentTime);
          list.push({ ctx, oscillator: osc, gainNode });
        });

        // Add soft shimmering chime generator
        const intervalId = setInterval(() => {
          if (ctx.state === 'closed') return;
          const chimeOsc = ctx.createOscillator();
          const chimeGain = ctx.createGain();
          
          // Random premium frequencies
          const chimeFreqs = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
          const chosen = chimeFreqs[Math.floor(Math.random() * chimeFreqs.length)];
          
          chimeOsc.type = 'sine';
          chimeOsc.frequency.setValueAtTime(chosen, ctx.currentTime);
          
          chimeGain.gain.setValueAtTime(0.001, ctx.currentTime);
          chimeGain.gain.linearRampToValueAtTime(0.012, ctx.currentTime + 0.15);
          chimeGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
          
          chimeOsc.connect(chimeGain);
          chimeGain.connect(ctx.destination);
          
          chimeOsc.start(ctx.currentTime);
          chimeOsc.stop(ctx.currentTime + 2.1);
        }, 1800);

        // Keep direct interval tracker
        const killerObj = {
          ctx, 
          gainNode: { gain: { exponentialRampToValueAtTime: () => {} } },
          oscillator: { stop: () => { clearInterval(intervalId); ctx.close(); } }
        };
        list.push(killerObj);

        setSynthOscillators(list);
        setSynthActive(true);
      } catch (err) {
        console.warn("Could not boot synth", err);
      }
    }
  };

  // Turn off music on component unmount
  useEffect(() => {
    return () => {
      synthOscillators.forEach(osc => {
        try {
          osc.oscillator.stop();
        } catch {}
      });
    };
  }, [synthOscillators]);

  return (
    <div className="absolute inset-0 bg-black overflow-hidden flex flex-col items-center justify-between p-4 md:p-8">
      {/* Background magical Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full pointer-events-none" />

      {/* Floating Zen ambient Header */}
      <div className="relative z-10 w-full max-w-5xl flex items-center justify-between mt-2 select-none">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReturn}
          className="flex items-center space-x-2 bg-[#0F0F0F] border-2 border-white p-3 md:px-5 md:py-3 text-white font-black text-[10px] tracking-[0.2em] uppercase transition-all cursor-pointer rounded-none hover:bg-white hover:text-black"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Sanctuary</span>
        </motion.button>

        {/* Ambient music switch button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleCelestialMusic}
          className={`flex items-center space-x-2 border-2 px-4 py-3 md:px-6 md:py-4 font-black text-[10px] tracking-[0.2em] uppercase transition-all cursor-pointer rounded-none ${
            synthActive 
              ? 'bg-white border-white text-black'
              : 'bg-transparent border-white/20 text-white/50 hover:text-white'
          }`}
        >
          {synthActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span className="hidden sm:inline">{synthActive ? 'Audio Active' : 'Enable Audio'}</span>
        </motion.button>
      </div>

      {/* Central Interactive Content Display */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col lg:flex-row items-center justify-center gap-8 md:gap-12 my-auto">
        
        {/* Left Side: Glowing Levitative Core */}
        <div className="flex flex-col items-center justify-center relative w-[240px] h-[240px] md:w-[320px] md:h-[320px] shrink-0">
          <motion.div
            animate={{
              y: [-15, 15, -15],
              rotateY: [0, 180, 360],
              rotateX: [10, -10, 10]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative w-44 h-44 md:w-56 md:h-56 flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Spinning Rings */}
            <div className="absolute inset-0 rounded-full border-4 border-amber-400/20 border-dashed animate-spin duration-10000" />
            <div className="absolute inset-4 rounded-full border-2 border-purple-500/30 border-dotted animate-reverse-spin duration-6000" />
            <div className="absolute inset-8 rounded-full border border-pink-400/40 animate-spin duration-300" style={{ animationDuration: '4s' }} />

            {/* Glowing Crystal Diamond (constructed using pure CSS) */}
            <div className="relative w-24 h-40 flex items-center justify-center cursor-pointer group active:scale-95 transition-transform">
              {/* Inner glowing cores */}
              <div 
                className="absolute w-24 h-24 rounded-full blur-[40px] opacity-70 group-hover:scale-125 transition-all"
                style={{
                  background: 'radial-gradient(circle, #fde047 0%, #d946ef 50%, #6366f1 100%)'
                }}
              />
              
              {/* Top triangular pyramid */}
              <div className="absolute top-0 w-0 h-0 border-l-[45px] border-l-transparent border-r-[45px] border-r-transparent border-b-[80px] border-b-fuchsia-500/80 drop-shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all group-hover:border-b-fuchsia-400" />
              {/* Bottom inverted pyramid */}
              <div className="absolute bottom-0 w-0 h-0 border-l-[45px] border-l-transparent border-r-[45px] border-r-transparent border-t-[80px] border-t-violet-600/80 drop-shadow-[0_0_20px_rgba(124,58,237,0.5)] transition-all group-hover:border-t-violet-500" />
              
              {/* Star sparkles */}
              <Sparkles className="absolute w-6 h-6 text-white animate-pulse" />
            </div>
          </motion.div>
          
          {/* Base Platform Glow shadow */}
          <div className="absolute bottom-2 w-40 h-4 bg-purple-950/40 rounded-full blur-xl scale-x-150 animate-pulse" />
        </div>

        {/* Right Side: Elegant Plaque Message */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-md bg-[#0F0F0F] border-2 border-white rounded-none p-6 md:p-10 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle cosmic energy corners */}
          <div className="absolute -top-12 -left-12 w-24 h-24 bg-purple-500/10 rounded-full blur-xl" />
          <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-amber-500/10 rounded-full blur-xl" />

          <div className="space-y-8 relative z-10">
            <div className="flex items-center space-x-3 border-b-2 border-white/20 pb-4">
              <div className="p-2 border-2 border-white">
                <Music className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white font-bold">Dimension Landing</div>
                <div className="text-xs text-white/50 font-mono">Celestial Sanctuary Matrix</div>
              </div>
            </div>

            {/* Custom Gift Message Card details */}
            <div className="space-y-6">
              <div className="flex flex-col">
                <span className="text-[10px] text-white/50 font-mono uppercase tracking-[0.2em]">TO TRAVELER</span>
                <span className="text-3xl font-black text-white font-sans tracking-tight uppercase">
                  {config.toName || 'Honored guest'}
                </span>
              </div>

              <div className="border-2 border-white p-6 relative bg-transparent">
                <div className="absolute top-3 right-3 text-white/20">
                  <Heart className="w-5 h-5 fill-current" />
                </div>
                
                <p className="text-white text-base md:text-lg italic font-sans leading-relaxed tracking-wide font-black uppercase">
                  "{config.personalMessage || 'Welcome to this pocket dimension sanctuary! Take a deep breath, listen to the crystal frequency, and enjoy the peace.'}"
                </p>
              </div>

              <div className="flex flex-col items-end pt-2">
                <span className="text-[10px] text-white/50 font-mono uppercase tracking-[0.2em]">With Love From</span>
                <span className="text-lg font-black text-white font-sans uppercase">
                  {config.fromName || 'Your AI Companion'}
                </span>
              </div>
            </div>

            <div className="text-center pt-4 border-t-2 border-white/10">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em]">
                Displacement Coordinate: 0x9812-SANCTUARY
              </span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer copyright / info */}
      <div className="relative z-10 text-center select-none py-2 text-[10px] font-mono text-zinc-600 tracking-wider">
        CELESTIAL TEMPLATE PORTAL // POWERED BY AI STUDIO BUILD
      </div>
    </div>
  );
}
