import React, { useState } from 'react';
import { GiftConfig } from '../types';
import { RotateCcw } from 'lucide-react';

interface EmbeddedPortalProps {
  config: GiftConfig;
  onReset: () => void;
}

export default function EmbeddedPortal({ config, onReset }: EmbeddedPortalProps) {
  const [isLoading, setIsLoading] = useState(true);

  const targetUrl = config.targetUrl.startsWith('http')
    ? config.targetUrl
    : `https://${config.targetUrl}`;

  return (
    <div className="fixed inset-0 z-50 w-full h-full bg-black overflow-hidden">
      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0c0d10] space-y-3">
          <div className="w-10 h-10 rounded-full border-4 border-white/20 border-t-white animate-spin" />
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-white uppercase">
            LOADING...
          </span>
        </div>
      )}

      {/* Discrete floating re-wrap button in bottom-right corner */}
      <button
        type="button"
        onClick={onReset}
        title="Wrap present again"
        className="absolute bottom-4 right-4 z-20 flex items-center space-x-1.5 bg-black/60 hover:bg-black/90 text-white/70 hover:text-white border border-white/20 hover:border-white/60 px-3 py-1.5 rounded-full text-xs font-mono transition-all backdrop-blur-sm shadow-lg cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>RE-WRAP</span>
      </button>

      {/* Fullscreen clean iframe */}
      <iframe
        src={targetUrl}
        title="Teleported Website"
        onLoad={() => setIsLoading(false)}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="w-full h-full border-0 block"
      />
    </div>
  );
}
