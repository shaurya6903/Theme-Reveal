import { BoxTheme, PortalTheme } from '../types';

export const BOX_THEMES: BoxTheme[] = [
  {
    id: 'brutal-red',
    name: '🔴 CRITICAL RED',
    boxColor: 'bg-[#FF0000]',
    lidColor: 'bg-[#CC0000]',
    ribbonColor: 'bg-white',
    highlightColor: 'border-white text-white',
    patternClass: ''
  },
  {
    id: 'brutal-black',
    name: '⚫ PITCH BLACK',
    boxColor: 'bg-black',
    lidColor: 'bg-zinc-900',
    ribbonColor: 'bg-[#FF0000]',
    highlightColor: 'border-red-500 text-red-500',
    patternClass: ''
  },
  {
    id: 'brutal-white',
    name: '⚪ BLIZZARD WHITE',
    boxColor: 'bg-white',
    lidColor: 'bg-zinc-100',
    ribbonColor: 'bg-black',
    highlightColor: 'border-black text-black',
    patternClass: ''
  },
  {
    id: 'brutal-neon',
    name: '⚡ HAZARD YELLOW',
    boxColor: 'bg-[#FFFF00]',
    lidColor: 'bg-[#CCCC00]',
    ribbonColor: 'bg-black',
    highlightColor: 'border-black text-black',
    patternClass: ''
  }
];

export const PORTAL_THEMES: PortalTheme[] = [
  {
    id: 'cosmic-rift',
    name: '🌌 Cosmic Purple Rift',
    primaryColor: '#a855f7', // purple-500
    secondaryColor: '#ec4899', // pink-500
    ambientBg: 'bg-gradient-to-br from-slate-950 via-purple-950/40 to-slate-950',
    particles: ['#a855f7', '#ec4899', '#6366f1', '#e9d5ff', '#3b82f6'],
    portalGlow: '0 0 50px rgba(168, 85, 247, 0.6), inset 0 0 40px rgba(236, 72, 153, 0.5)'
  },
  {
    id: 'supernova',
    name: '💥 Golden Supernova',
    primaryColor: '#f59e0b', // amber-500
    secondaryColor: '#ef4444', // red-500
    ambientBg: 'bg-gradient-to-br from-zinc-950 via-amber-950/20 to-zinc-950',
    particles: ['#f59e0b', '#ef4444', '#f97316', '#fef08a', '#ea580c'],
    portalGlow: '0 0 50px rgba(245, 158, 11, 0.6), inset 0 0 40px rgba(239, 68, 68, 0.5)'
  },
  {
    id: 'cyber-matrix',
    name: '⚡ Digital Matrix',
    primaryColor: '#10b981', // emerald-500
    secondaryColor: '#06b6d4', // cyan-500
    ambientBg: 'bg-gradient-to-br from-stone-950 via-emerald-950/20 to-stone-950',
    particles: ['#10b981', '#06b6d4', '#22c55e', '#a7f3d0', '#0891b2'],
    portalGlow: '0 0 50px rgba(16, 185, 129, 0.6), inset 0 0 40px rgba(6, 182, 212, 0.5)'
  },
  {
    id: 'neon-glitch',
    name: '🎨 Retro Vaporwave',
    primaryColor: '#06b6d4', // cyan-500
    secondaryColor: '#f43f5e', // rose-500
    ambientBg: 'bg-gradient-to-br from-zinc-950 via-rose-950/20 to-zinc-950',
    particles: ['#06b6d4', '#f43f5e', '#d946ef', '#38bdf8', '#fda4af'],
    portalGlow: '0 0 50px rgba(6, 182, 212, 0.6), inset 0 0 40px rgba(244, 63, 94, 0.5)'
  }
];

export const CURATED_LISTS = [
  { name: "BRO'S THEME REVEAL", url: 'https://bros-theme-reveal.vercel.app/' },
];
