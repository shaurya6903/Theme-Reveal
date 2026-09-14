import React, { useState } from "react";
import { motion, useAnimation } from "motion/react";
import { GiftConfig, BoxTheme, PortalTheme } from "../types";
import { BOX_THEMES, PORTAL_THEMES } from "./ThemeDatabase";
import { playHoverChime } from "../utils/audio";

interface GiftBoxProps {
  config: GiftConfig;
  onOpenStart: () => void;
  onOpenComplete: () => void;
  gameState: "CONFIGURING" | "READY" | "OPENING" | "WARPING" | "TELEPORTED";
}

export default function GiftBox({
  config,
  onOpenStart,
  onOpenComplete,
  gameState,
}: GiftBoxProps) {
  const boxTheme =
    BOX_THEMES.find((t) => t.id === config.boxThemeId) || BOX_THEMES[0];
  const portalTheme =
    PORTAL_THEMES.find((t) => t.id === config.portalThemeId) ||
    PORTAL_THEMES[0];

  const [isHovered, setIsHovered] = useState(false);

  // Trigger hover audio chimes
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (gameState === "READY") {
      playHoverChime(config.soundEnabled);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Dimensional params for 3D box calculation
  const size = 185; // px width/height of the sides
  const halfSize = size / 2;
  const lidSize = size + 10; // lid is slightly wider
  const halfLidSize = lidSize / 2;

  // Animation timelines based on state
  const isOpeningOrLater = gameState !== "READY" && gameState !== "CONFIGURING";

  // Ribbon Untying transitions
  const ribbonBowVariants = {
    closed: { scale: 1, rotate: 0, y: 0, opacity: 1 },
    open: {
      scale: [1, 1, 1.2, 0],
      rotate: [0, 0, 45, -90],
      y: [0, 0, -60, -60],
      opacity: [1, 1, 1, 0],
      transition: { duration: 3, times: [0, 0.5, 0.55, 1], ease: "easeOut" },
    },
  };

  const ribbonVertVariants = {
    closed: { scaleY: 1, opacity: 1 },
    open: {
      scaleY: [1, 1, 0, 0],
      opacity: [1, 1, 0, 0],
      transition: { duration: 3, times: [0, 0.5, 0.55, 1], ease: "easeInOut" },
    },
  };

  const ribbonHorizVariants = {
    closed: { scaleX: 1, opacity: 1 },
    open: {
      scaleX: [1, 1, 0, 0],
      opacity: [1, 1, 0, 0],
      transition: { duration: 3, times: [0, 0.5, 0.55, 1], ease: "easeInOut" },
    },
  };

  // Lid variant: flies off high and rotates
  const lidVariants = {
    closed: {
      x: 0,
      y: 0,
      z: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      opacity: 1,
    },
    open: {
      x: [0, 0, 0, 0],
      y: [0, -50, -100, -200],  // tumbling away
      z: [0, 200, 400, 600],     // flying UP
      rotateX: [0, 180, 400, 720],
      rotateY: [0, 90, 180, 260],
      rotateZ: [0, 45, 90, 120],
      scale: [1, 1, 1.5, 2],
      opacity: [1, 1, 1, 0],
      transition: { duration: 3, times: [0, 0.4, 0.8, 1], ease: "easeOut" },
    },
  };

  // Unfolding side panels variants
  const foldVariants = {
    closed: { rotateX: 0, opacity: 1 },
    open: {
      rotateX: [0, 0, -105, -105],
      opacity: [1, 1, 1, 0],
      transition: { duration: 3, times: [0, 0.4, 0.7, 1], ease: "easeInOut" },
    },
  };

  // Glowing orb energy core in center bottom
  const energyCoreVariants = {
    closed: { scale: 0, opacity: 0 },
    open: {
      scale: [0, 0, 1, 150],
      opacity: [0, 0, 1, 1],
      transition: { duration: 3, times: [0, 0.5, 0.6, 1], ease: "easeIn" },
    },
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      {/* 3D Scene Wrapper */}
      <div
        className="perspective-[1000px] w-[350px] h-[350px] flex items-center justify-center select-none"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Floating, gently rotating physical box anchor */}
        <motion.div
          animate={
            isOpeningOrLater
              ? {
                  rotateY: [-15, 15, -20, 20, -25, 25, 0, 0],
                  rotateX: [12, 10, 14, 8, 16, 6, 12, 12],
                  x: [0, -10, 10, -15, 15, -20, 20, 0],
                  y: [0, 0, 0, 0, 0, 0, 0, 0],
                }
              : {
                  rotateY: isHovered ? [20, -10, 25] : [15, -15, 15],
                  rotateX: isHovered ? [14, 20, 14] : [12, 16, 12],
                  y: isHovered ? [-8, 2, -8] : [-15, 0, -15],
                }
          }
          transition={{
            duration: isOpeningOrLater ? 3 : isHovered ? 4 : 7,
            times: isOpeningOrLater
              ? [0, 0.1, 0.2, 0.3, 0.4, 0.45, 0.5, 1]
              : undefined,
            repeat: isOpeningOrLater ? 0 : Infinity,
            ease: "easeInOut",
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-[185px] h-[185px] cursor-pointer"
          onClick={() => {
            if (gameState === "READY") {
              onOpenStart();
            }
          }}
        >
          {/* ENERGY GATE CORE (Middle of the Cube) */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              transform: "translateZ(0px)",
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              variants={energyCoreVariants}
              initial="closed"
              animate={isOpeningOrLater ? "open" : "closed"}
              onAnimationComplete={(definition: any) => {
                // Trigger transition forward when the open animation completes
                if (definition === "open") {
                  onOpenComplete();
                }
              }}
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: `radial-gradient(circle, #ffffff 0%, ${portalTheme.primaryColor} 45%, ${portalTheme.secondaryColor} 90%)`,
                boxShadow: portalTheme.portalGlow,
              }}
            >
              {/* Spinning particle lines inside core */}
              <div className="absolute inset-0 rounded-full border-2 border-white/40 animate-spin border-dashed duration-3000" />
              <div className="absolute inset-2 rounded-full border border-pink-300/40 animate-reverse-spin border-dotted duration-1500" />
            </motion.div>
          </div>

          {/* FRONT FACE */}
          <div
            className="absolute inset-0"
            style={{
              transform: `rotateY(0deg) translateZ(${halfSize}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              variants={foldVariants}
              initial="closed"
              animate={isOpeningOrLater ? "open" : "closed"}
              className={`absolute inset-0 ${boxTheme.boxColor} border-[3px] border-black shadow-lg`}
              style={{
                transformOrigin: "bottom",
                backfaceVisibility: "hidden",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className={`absolute inset-0 ${boxTheme.patternClass} opacity-15`}
              />
              <motion.div
                variants={ribbonVertVariants}
                animate={isOpeningOrLater ? "open" : "closed"}
                className={`absolute top-0 bottom-0 left-[78px] w-[28px] ${boxTheme.ribbonColor} border-x-2 border-black`}
              />
              {!isOpeningOrLater && (
                <div
                  className="absolute top-[24%] left-[6%] right-[6%] bg-white border-2 border-black px-2.5 py-2 font-mono select-none flex flex-col justify-between shadow-md text-black"
                  style={{ transform: "translateZ(2px)" }}
                >
                  <div className="flex items-center justify-between text-[8.5px] uppercase tracking-wider text-black font-extrabold leading-none pb-1 border-b border-black/10">
                    <span className="truncate">BY: BRO'S JAM</span>
                    <span className="w-2 h-2.5 bg-black inline-block shrink-0 ml-1"></span>
                  </div>
                  <div className="pt-1 space-y-0.5">
                    <div className="text-[9px] font-extrabold uppercase tracking-wider text-black truncate leading-none">
                      TO: <span>{config.toName.toUpperCase() || "TRAVELER"}</span>
                    </div>
                    <div className="text-[8px] font-bold text-black/80 uppercase tracking-wider truncate leading-none">
                      FR: <span>{config.fromName.toUpperCase() || "SYSTEM"}</span>
                    </div>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* BACK FACE */}
          <div
            className="absolute inset-0"
            style={{
              transform: `rotateY(180deg) translateZ(${halfSize}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              variants={foldVariants}
              initial="closed"
              animate={isOpeningOrLater ? "open" : "closed"}
              className={`absolute inset-0 ${boxTheme.boxColor} border-[3px] border-black`}
              style={{
                transformOrigin: "bottom",
                backfaceVisibility: "hidden",
              }}
            >
              <div
                className={`absolute inset-0 ${boxTheme.patternClass} opacity-15`}
              />
              <motion.div
                variants={ribbonVertVariants}
                animate={isOpeningOrLater ? "open" : "closed"}
                className={`absolute top-0 bottom-0 left-[78px] w-[28px] ${boxTheme.ribbonColor} border-x-2 border-black`}
              />
            </motion.div>
          </div>

          {/* LEFT FACE */}
          <div
            className="absolute inset-0"
            style={{
              transform: `rotateY(-90deg) translateZ(${halfSize}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              variants={foldVariants}
              initial="closed"
              animate={isOpeningOrLater ? "open" : "closed"}
              className={`absolute inset-0 ${boxTheme.boxColor} border-[3px] border-black`}
              style={{
                transformOrigin: "bottom",
                backfaceVisibility: "hidden",
              }}
            >
              <div
                className={`absolute inset-0 ${boxTheme.patternClass} opacity-15`}
              />
              <motion.div
                variants={ribbonHorizVariants}
                animate={isOpeningOrLater ? "open" : "closed"}
                className={`absolute left-0 right-0 top-[78px] h-[28px] ${boxTheme.ribbonColor} border-y-2 border-black`}
              />
            </motion.div>
          </div>

          {/* RIGHT FACE */}
          <div
            className="absolute inset-0"
            style={{
              transform: `rotateY(90deg) translateZ(${halfSize}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              variants={foldVariants}
              initial="closed"
              animate={isOpeningOrLater ? "open" : "closed"}
              className={`absolute inset-0 ${boxTheme.boxColor} border-[3px] border-black`}
              style={{
                transformOrigin: "bottom",
                backfaceVisibility: "hidden",
              }}
            >
              <div
                className={`absolute inset-0 ${boxTheme.patternClass} opacity-15`}
              />
              <motion.div
                variants={ribbonHorizVariants}
                animate={isOpeningOrLater ? "open" : "closed"}
                className={`absolute left-0 right-0 top-[78px] h-[28px] ${boxTheme.ribbonColor} border-y-2 border-black`}
              />
            </motion.div>
          </div>

          {/* BOTTOM FACE */}
          <div
            className={`absolute inset-0 ${boxTheme.boxColor} border-[3px] border-black`}
            style={{ transform: `rotateX(-90deg) translateZ(${halfSize}px)` }}
          />

          {/* LID (Top Face and overreaching lip) */}
          <div
            className="absolute inset-0"
            style={{
              transform: `rotateX(90deg) translateZ(${halfSize + 2}px)`,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.div
              variants={lidVariants}
              initial="closed"
              animate={isOpeningOrLater ? "open" : "closed"}
              className="absolute"
              style={{
                width: `${lidSize}px`,
                height: `${lidSize}px`,
                top: "-5px",
                left: "-5px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Main Lid Sheet */}
              <div
                className={`absolute inset-0 ${boxTheme.lidColor} border-[3px] border-black flex items-center justify-center p-2`}
              >
                {/* Pattern */}
                <div
                  className={`absolute inset-0 ${boxTheme.patternClass} opacity-10`}
                />

                {/* Cross crossing ribbons on Lid */}
                <motion.div
                  variants={ribbonVertVariants}
                  animate={isOpeningOrLater ? "open" : "closed"}
                  className={`absolute top-0 bottom-0 left-[80px] w-[28px] ${boxTheme.ribbonColor} border-x-2 border-black`}
                />
                <motion.div
                  variants={ribbonHorizVariants}
                  animate={isOpeningOrLater ? "open" : "closed"}
                  className={`absolute left-0 right-0 top-[80px] h-[28px] ${boxTheme.ribbonColor} border-y-2 border-black`}
                />

                {/* Bow knot */}
                <motion.div
                  variants={ribbonBowVariants}
                  animate={isOpeningOrLater ? "open" : "closed"}
                  className="absolute w-8 h-8 flex items-center justify-center"
                  style={{ transform: "translateZ(8px)" }}
                >
                  <div className="w-5 h-5 rounded bg-white border-2 border-black shadow-md" />
                </motion.div>
              </div>

              {/* Lid margins (Overreaches 3d edges for realistic thickness) */}
              <div
                className={`absolute top-0 left-0 right-0 h-[10px] ${boxTheme.lidColor} border-[3px] border-b-0 border-black`}
                style={{ transform: "rotateX(-90deg)", transformOrigin: "top" }}
              />
              <div
                className={`absolute bottom-0 left-0 right-0 h-[10px] ${boxTheme.lidColor} border-[3px] border-t-0 border-black`}
                style={{ transform: "rotateX(90deg)", transformOrigin: "bottom" }}
              />
              <div
                className={`absolute top-0 bottom-0 left-0 w-[10px] ${boxTheme.lidColor} border-[3px] border-r-0 border-black`}
                style={{ transform: "rotateY(90deg)", transformOrigin: "left" }}
              />
              <div
                className={`absolute top-0 bottom-0 right-0 w-[10px] ${boxTheme.lidColor} border-[3px] border-l-0 border-black`}
                style={{ transform: "rotateY(-90deg)", transformOrigin: "right" }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Instructional Tag below the box */}
      {gameState === "READY" && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mt-12 select-none border-2 border-white px-8 py-5 bg-transparent text-white shadow-2xl max-w-md pointer cursor-pointer"
        >
          <div className="text-[10px] text-white font-mono uppercase tracking-[0.3em] font-black mb-2 animate-pulse">
            LOCKED & PRIMED
          </div>
          <div className="text-lg font-black uppercase tracking-tight">
            Init unboxing sequence
          </div>
          {config.personalMessage && (
            <div className="text-sm text-white/70 mt-3 border-t-2 border-white/20 pt-3 font-mono italic uppercase tracking-wider">
              "{config.personalMessage}"
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
