import React from 'react';
import { motion } from 'motion/react';
import { GiftConfig, PortalTheme } from '../types';
import { PORTAL_THEMES } from './ThemeDatabase';
import { ExternalLink, RefreshCw, Copy, Check, ShieldCheck } from 'lucide-react';
import { playHoverChime } from '../utils/audio';

interface PortalGateProps {
  config: GiftConfig;
  onReset: () => void;
}

export default function PortalGate({ config, onReset }: PortalGateProps) {
  const portalTheme = PORTAL_THEMES.find(p => p.id === config.portalThemeId) || PORTAL_THEMES[0];
  const [copied, setCopied] = React.useState(false);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(config.targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    playHoverChime(config.soundEnabled);
  };

  const cleanDisplayUrl = () => {
    try {
      const url = new URL(config.targetUrl);
      return url.hostname + url.pathname.slice(0, 16) + (url.pathname.length > 16 ? '...' : '');
    } catch {
      return config.targetUrl;
    }
  };

  return (
    <div className="w-full max-w-lg bg-[#0F0F0F] border-2 border-white/20 p-6 md:p-10 shadow-2xl relative overflow-hidden space-y-8 rounded-none">
      
      {/* Background flare */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[80px] opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${portalTheme.primaryColor} 0%, ${portalTheme.secondaryColor} 100%)`
        }}
      />

      {/* Pulsing Event Horizon gateway in the middle */}
      <div className="flex flex-col items-center justify-center py-4 relative z-10">
        <motion.div
          animate={{
            scale: [0.96, 1.04, 0.96],
            rotate: 360
          }}
          transition={{
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 25, repeat: Infinity, ease: "linear" }
          }}
          className="w-40 h-40 rounded-full flex items-center justify-center relative shadow-2xl shrink-0 border-4 border-black"
          style={{
            background: `radial-gradient(circle, #ffffff 0%, ${portalTheme.primaryColor} 40%, ${portalTheme.secondaryColor} 80%, black 100%)`,
            boxShadow: portalTheme.portalGlow
          }}
        >
          {/* Internal spiral lines */}
          <div className="absolute inset-2 border-2 border-dashed border-white/30 rounded-full animate-spin duration-3000" />
          <div className="absolute inset-5 border-2 border-dotted border-white/20 rounded-full animate-reverse-spin" />
        </motion.div>
      </div>

      {/* Dashboard metadata and controls */}
      <div className="space-y-6 text-center relative z-10">
        <div className="inline-flex items-center space-x-2 border-b-2 border-white pb-1 text-white text-[10px] font-mono font-bold uppercase tracking-[0.3em] bg-transparent">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Dimension Lock Secured</span>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black font-sans tracking-tighter text-white uppercase italic">
            Wormhole Gate Matrix
          </h2>
          <p className="text-xs text-white/50 font-mono tracking-wide max-w-xs mx-auto uppercase leading-relaxed">
            The unboxing was successful. A stable cosmic wormhole is actively holding coordinates for your recipient.
          </p>
        </div>

        {/* Target display card */}
        <div className="bg-transparent border-2 border-white/20 p-4 flex items-center justify-between font-mono text-sm group transition-all hover:border-white/40">
          <div className="flex flex-col items-start space-y-1 truncate pr-2">
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">DESTINATION LOCK</span>
            <span className="text-white text-xs font-bold truncate tracking-tight text-left max-w-[200px] sm:max-w-xs block">
              {config.targetUrl}
            </span>
          </div>
          <button
            onClick={handleCopyUrl}
            className="p-3 bg-transparent hover:bg-white/10 border-2 border-white/20 text-white transition-all cursor-pointer inline-flex shrink-0 items-center justify-center rounded-none"
            title="Copy URL"
          >
            {copied ? <Check className="w-5 h-5 text-white" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* CTA buttons */}
      <div className="space-y-4 relative z-10">
        {/* Step Through wormhole */}
        <a
          href={config.targetUrl.startsWith("http") ? config.targetUrl : "https://" + config.targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white text-black border-2 border-white hover:bg-transparent hover:text-white py-5 font-black text-xs tracking-[0.2em] transition-all cursor-pointer uppercase flex items-center justify-center space-x-3 rounded-none"
        >
          <ExternalLink className="w-5 h-5" />
          <span>Step Through Portal</span>
        </a>

        {/* Box Reset fold up */}
        <button
          onClick={onReset}
          className="w-full bg-transparent hover:bg-white/5 border-2 border-white/20 text-white/50 hover:text-white py-4 font-black text-[10px] tracking-[0.2em] flex items-center justify-center space-x-2 transition-all cursor-pointer uppercase rounded-none"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Fold Up & Re-Wrap</span>
        </button>
      </div>

      {/* Custom footer disclaimer */}
      <div className="text-center relative z-10 pt-2 border-t-2 border-white/10">
        <span className="text-[9px] font-mono text-white/30 uppercase tracking-[0.3em] block">
          PORTAL RE-ALIGNMENT READY // TO: {config.toName || 'USER'}
        </span>
      </div>
    </div>
  );
}
