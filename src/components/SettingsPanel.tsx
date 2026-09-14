import React from 'react';
import { GiftConfig, BoxThemeId, PortalThemeId } from '../types';
import { BOX_THEMES, PORTAL_THEMES } from './ThemeDatabase';
import { Volume2, VolumeX, Sparkles, Send, Gift, Info, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsPanelProps {
  config: GiftConfig;
  onChange: (updated: GiftConfig) => void;
  onWrap: () => void;
}

export default function SettingsPanel({ config, onChange, onWrap }: SettingsPanelProps) {
  const handleThemeChange = (boxThemeId: BoxThemeId) => {
    onChange({ ...config, boxThemeId });
  };

  const handlePortalChange = (portalThemeId: PortalThemeId) => {
    onChange({ ...config, portalThemeId });
  };

  return (
    <div className="w-full max-w-[420px] bg-[#22242a] border-[3px] border-[#16171b] rounded-[28px] p-5 md:p-6 shadow-2xl relative overflow-hidden text-white select-none">
      {/* Halftone subtle dot texture over card */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 z-0"
        style={{
          backgroundImage: "radial-gradient(#000000 1.2px, transparent 1.2px)",
          backgroundSize: "6px 6px"
        }}
      />

      <div className="relative z-10 space-y-4">
        {/* Header section: Capsule Bezel */}
        <div className="w-full flex items-center justify-center py-2 px-6 rounded-full border-2 border-white/20 bg-[#141519] shadow-inner">
          <h2 className="text-white font-black italic tracking-widest text-lg md:text-xl uppercase font-sans">
            CONFIGURATION
          </h2>
        </div>

        <div className="space-y-4 overflow-y-auto max-h-[62vh] pr-1.5 scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
          {/* Custom Message */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-white font-sans">
              GIFT TAG MESSAGE
            </label>
            <input
              type="text"
              value={config.personalMessage}
              onChange={(e) => onChange({ ...config, personalMessage: e.target.value })}
              placeholder="INITIATE JUMP PROTOCOL"
              className="w-full bg-[#141519] border-2 border-black/80 rounded-xl text-white text-xs px-3.5 py-2.5 font-mono focus:outline-none focus:border-white/60 shadow-inner"
            />
          </div>

          {/* Box Theme Picker (Appearance) */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-white font-sans">
              APPEARANCE
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {/* Critical Red */}
              <button
                type="button"
                onClick={() => handleThemeChange('brutal-red')}
                className={`flex flex-col items-start p-3 border-2 rounded-xl text-left transition-all ${
                  config.boxThemeId === 'brutal-red'
                    ? 'bg-[#1b1c22] border-white shadow-md'
                    : 'bg-[#141519] border-black/80 hover:border-zinc-700'
                }`}
              >
                <span className="text-[10px] font-bold text-white mb-2 uppercase tracking-wider">
                  CRITICAL RED
                </span>
                <div className="w-7 h-7 rounded-sm bg-[#E52521] border border-black flex items-center justify-center relative overflow-hidden shadow-sm">
                  <div className="absolute w-2 h-full bg-white" />
                  <div className="absolute h-2 w-full bg-white" />
                </div>
              </button>

              {/* Pitch Black */}
              <button
                type="button"
                onClick={() => handleThemeChange('brutal-black')}
                className={`flex flex-col items-start p-3 border-2 rounded-xl text-left transition-all ${
                  config.boxThemeId === 'brutal-black'
                    ? 'bg-[#1b1c22] border-white shadow-md'
                    : 'bg-[#141519] border-black/80 hover:border-zinc-700'
                }`}
              >
                <span className="text-[10px] font-bold text-white mb-2 uppercase tracking-wider">
                  PITCH BLACK
                </span>
                <div className="w-7 h-7 rounded-sm bg-[#121214] border border-zinc-800 flex items-center justify-center relative overflow-hidden shadow-sm">
                  <div className="absolute w-2 h-full bg-[#E52521]" />
                  <div className="absolute h-2 w-full bg-[#E52521]" />
                </div>
              </button>

              {/* Blizzard White */}
              <button
                type="button"
                onClick={() => handleThemeChange('brutal-white')}
                className={`flex flex-col items-start p-3 border-2 rounded-xl text-left transition-all ${
                  config.boxThemeId === 'brutal-white'
                    ? 'bg-[#1b1c22] border-white shadow-md'
                    : 'bg-[#141519] border-black/80 hover:border-zinc-700'
                }`}
              >
                <span className="text-[10px] font-bold text-white mb-2 uppercase tracking-wider">
                  BLIZZARD WHITE
                </span>
                <div className="grid grid-cols-2 gap-1 w-6 h-6 items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-white rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-white rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-white rounded-[1px]" />
                </div>
              </button>

              {/* Hazard Yellow */}
              <button
                type="button"
                onClick={() => handleThemeChange('brutal-neon')}
                className={`flex flex-col items-start p-3 border-2 rounded-xl text-left transition-all ${
                  config.boxThemeId === 'brutal-neon'
                    ? 'bg-[#1b1c22] border-white shadow-md'
                    : 'bg-[#141519] border-black/80 hover:border-zinc-700'
                }`}
              >
                <span className="text-[10px] font-bold text-white mb-2 uppercase tracking-wider">
                  HAZARD YELLOW
                </span>
                <div className="grid grid-cols-2 gap-1 w-6 h-6 items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-[#FFE600] rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-[#FFE600] rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-[#FFE600] rounded-[1px]" />
                  <div className="w-2.5 h-2.5 bg-[#FFE600] rounded-[1px]" />
                </div>
              </button>
            </div>
          </div>

          {/* Wormhole Theme Picker */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-white font-sans">
              WORMHOLE THEME
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PORTAL_THEMES.map((theme) => {
                const isSelected = config.portalThemeId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => handlePortalChange(theme.id)}
                    className={`flex items-center space-x-2.5 p-2.5 border-2 rounded-xl text-left transition-all ${
                      isSelected
                        ? 'bg-[#1b1c22] border-white'
                        : 'bg-[#141519] border-black/80 hover:border-zinc-700'
                    }`}
                  >
                    <div
                      className="w-4 h-4 rounded-full relative shrink-0"
                      style={{
                        background: `radial-gradient(circle, ${theme.secondaryColor} 0%, ${theme.primaryColor} 100%)`,
                        boxShadow: `0 0 8px ${theme.primaryColor}`,
                      }}
                    />
                    <span className="text-[9px] font-bold text-white uppercase tracking-wider truncate">
                      {theme.name.replace(/[^a-zA-Z &]/g, '')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audio & Redirect controls */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/40">
            <button
              type="button"
              onClick={() => onChange({ ...config, soundEnabled: !config.soundEnabled })}
              className={`flex items-center justify-between px-3 py-2 border-2 rounded-xl font-bold text-[10px] transition-all ${
                config.soundEnabled
                  ? 'bg-[#1b1c22] border-white text-white'
                  : 'bg-[#141519] border-black/80 text-white/50'
              }`}
            >
              <span>AUDIO</span>
              {config.soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            <div
              className="flex items-center justify-between px-3 py-2 border-2 rounded-xl font-bold text-[10px] bg-[#1b1c22] border-white/40 text-white"
            >
              <span>TELEPORT</span>
              <span className="text-[9px] font-mono text-emerald-400">EMBEDDED</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={onWrap}
          className="w-full bg-white text-black font-black uppercase tracking-widest text-xs py-3 rounded-xl hover:bg-zinc-200 transition-all border-2 border-black flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
        >
          <span>INITIATE SEQUENCE</span>
          <div className="w-2 h-2 bg-black rounded-none"></div>
        </button>
      </div>
    </div>
  );
}
