export type PortalThemeId = 'cosmic-rift' | 'supernova' | 'cyber-matrix' | 'neon-glitch';

export interface PortalTheme {
  id: PortalThemeId;
  name: string;
  primaryColor: string; // e.g. '#a855f7'
  secondaryColor: string; // e.g. '#ec4899'
  ambientBg: string; // Tailwind class
  particles: string[]; // Tailwind color names
  portalGlow: string; // CSS Filter / box-shadow style
}

export type BoxThemeId = 'brutal-red' | 'brutal-black' | 'brutal-white' | 'brutal-neon';

export interface BoxTheme {
  id: BoxThemeId;
  name: string;
  boxColor: string; // main box color class (e.g., bg-red-600)
  lidColor: string; // lid color class (e.g., bg-red-700)
  ribbonColor: string; // ribbon/bow color class (e.g., bg-amber-400)
  highlightColor: string; // outline / light glow color (e.g., border-amber-300 text-amber-300)
  patternClass: string; // pattern accent class
}

export interface GiftConfig {
  targetUrl: string;
  toName: string;
  fromName: string;
  personalMessage: string;
  boxThemeId: BoxThemeId;
  portalThemeId: PortalThemeId;
  soundEnabled: boolean;
  instantRedirectEnabled: boolean;
}

export type AppState = 'CONFIGURING' | 'READY' | 'OPENING' | 'WARPING' | 'TELEPORTED';
