import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AppState, GiftConfig } from "./types";
import SettingsPanel from "./components/SettingsPanel";
import GiftBox from "./components/GiftBox";
import PortalWarp from "./components/PortalWarp";
import PortalGate from "./components/PortalGate";
import CelestialOasis from "./components/CelestialOasis";
import EmbeddedPortal from "./components/EmbeddedPortal";
import { playOpeningWindup, playTeleportWarp } from "./utils/audio";
import { Settings, Sparkles, Wand2, ArrowLeftRight } from "lucide-react";
import { PORTAL_THEMES } from "./components/ThemeDatabase";

const DEFAULT_CONFIG: GiftConfig = {
  targetUrl: "https://bros-theme-reveal.vercel.app/",
  toName: "Traveler",
  fromName: "System",
  personalMessage: "INITIATE JUMP PROTOCOL",
  boxThemeId: "brutal-red",
  portalThemeId: "supernova",
  soundEnabled: true,
  instantRedirectEnabled: true,
};

export default function App() {
  const [config, setConfig] = useState<GiftConfig>(DEFAULT_CONFIG);
  const [appState, setAppState] = useState<AppState>("CONFIGURING");

  const portalTheme =
    PORTAL_THEMES.find((p) => p.id === config.portalThemeId) ||
    PORTAL_THEMES[0];

  // Starts the interactive mechanical opening timeline
  const handleOpenStart = () => {
    setAppState("OPENING");
    // Synthesize physical bow unwind and lid blast audio
    playOpeningWindup(config.soundEnabled);

    // The opening animation is exactly 3 seconds long, with portal flash.
    // Use a reliable timeout to transition to WARPING.
    setTimeout(() => {
      handleOpenComplete();
    }, 3200); 
  };

  // Reached core expansion peak -> launch star tunnel accelerator
  const handleOpenComplete = () => {
    setAppState("WARPING");
    // Start interstellar warp rush synthesize audio
    playTeleportWarp(config.soundEnabled);
  };

  // Countdown complete -> resolve embedded portal or celestial oasis
  const handleWarpComplete = () => {
    setAppState("TELEPORTED");
  };

  const handleReset = () => {
    setAppState("CONFIGURING");
  };

  return (
    <div className="relative min-h-[100svh] bg-[#0c0d10] text-[#E0E0E0] font-sans overflow-x-hidden flex flex-col justify-between">
      {/* Background Giant Halftone Dot "OPEN" Watermark */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden z-0">
        <h1
          className="text-[34vw] font-black tracking-tighter leading-none select-none text-transparent scale-105"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255, 255, 255, 0.22) 1.5px, transparent 1.5px)",
            backgroundSize: "6px 6px",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          OPEN
        </h1>
      </div>

      {/* Right Edge Halftone Texture Vignette */}
      <div
        className="absolute top-0 right-0 bottom-0 w-80 pointer-events-none z-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255, 255, 255, 0.2) 1.5px, transparent 1.5px)",
          backgroundSize: "8px 8px",
          maskImage: "linear-gradient(to right, transparent, black)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black)",
        }}
      />

      {/* Subtle Structural Center Divider Line */}
      <div className="absolute top-0 left-1/2 w-[1px] h-12 bg-white/20 select-none pointer-events-none z-10" />

      {/* Persistent Clean Header */}
      <AnimatePresence>
        {(appState === "CONFIGURING" || appState === "READY") && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 w-full px-6 py-6 md:px-10 md:py-8 flex items-start justify-between bg-transparent"
          >
            <div className="flex flex-col">
              <span className="text-[11px] tracking-[0.25em] uppercase font-bold text-white/50 mb-1 font-mono">
                PROJECT GENEDIO
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-none italic text-white drop-shadow-md">
                THEME
                <br />
                ANNOUNCEMENT
              </h2>
            </div>

            {appState === "READY" && (
              <div className="text-right flex flex-col items-end">
                <button
                  onClick={() => setAppState("CONFIGURING")}
                  className="text-xs tracking-[0.2em] font-mono border-2 border-white px-3 py-1.5 hover:bg-white hover:text-black transition-colors uppercase font-bold"
                >
                  RECONFIGURE
                </button>
              </div>
            )}
          </motion.header>
        )}
      </AnimatePresence>

      {/* Main Container Viewport */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 md:p-8">
        <AnimatePresence mode="wait">
          {appState === "CONFIGURING" && (
            <motion.div
              key="configuring"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16"
            >
              {/* Creator Live Canvas Preview (Left Column) */}
              <div className="flex-1 flex flex-col items-center justify-center min-h-[300px] lg:min-h-[450px] relative select-none">
                {/* 3D Box live color change demonstration */}
                <div className="relative z-10 scale-105">
                  <GiftBox
                    config={config}
                    onOpenStart={handleOpenStart}
                    onOpenComplete={handleOpenComplete}
                    gameState={appState}
                  />
                </div>

                {/* Pill Badge matching screenshot */}
                <div className="mt-8 flex items-center space-x-2 bg-[#1b1a27] px-4 py-1.5 rounded-full border border-[#3e385e] shadow-lg text-[11px] font-mono text-[#b3a8d9]">
                  <Wand2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Interactive Real-Time Preview Panel</span>
                </div>
              </div>

              {/* Settings Configuration Module (Right Column) */}
              <div className="w-full lg:w-auto shrink-0 flex justify-center">
                <SettingsPanel
                  config={config}
                  onChange={setConfig}
                  onWrap={() => setAppState("READY")}
                />
              </div>
            </motion.div>
          )}

          {appState === "READY" && (
            <motion.div
              key="ready-pedestal"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex items-center justify-center py-6 w-full max-w-xl"
            >
              {/* Present box locked into place, centring pedestal */}
              <GiftBox
                config={config}
                onOpenStart={handleOpenStart}
                onOpenComplete={handleOpenComplete}
                gameState={appState}
              />
            </motion.div>
          )}

          {appState === "OPENING" && (
            <motion.div
              key="opening-burst"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center w-full max-w-xl"
            >
              {/* Box unwrap physics timeline */}
              <GiftBox
                config={config}
                onOpenStart={handleOpenStart}
                onOpenComplete={handleOpenComplete}
                gameState={appState}
              />
            </motion.div>
          )}

          {appState === "WARPING" && (
            <motion.div
              key="star-warp"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50"
            >
              <PortalWarp config={config} onWarpComplete={handleWarpComplete} />
            </motion.div>
          )}

          {appState === "TELEPORTED" && (
            <motion.div
              key="portal-embedded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
            >
              {config.targetUrl === "portal-oasis" ? (
                <CelestialOasis config={config} onReturn={handleReset} />
              ) : (
                <EmbeddedPortal config={config} onReset={handleReset} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom spacer */}
      <div className="relative z-10 w-full h-6 pointer-events-none" />
    </div>
  );
}
