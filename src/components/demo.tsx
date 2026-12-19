"use client";

import { motion } from "motion/react";
import { Component } from "@/components/ui/hover-link-animation";

interface HighlightDemoProps {
  onConnect?: () => void;
}

export default function HighlightDemo({ onConnect }: HighlightDemoProps) {
  const fadeGroup = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.6, staggerChildren: 0.12 },
    },
  };

  const itemFade = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
  };

  const message =
    "sofyan.site — a central hub for my work, professional profile, and digital presence.".split(
      " "
    );

  return (
    <main className="w-full min-h-screen min-h-dvh flex items-center justify-center bg-transparent">
      <motion.h2
        className="text-2xl md:text-2xl font-extrabold tracking-wide text-[#ffffff] font-mono p-6 bg-transparent"
        variants={fadeGroup}
        initial="hidden"
        animate="show"
      >
        {message.map((word, idx) => (
          <motion.span
            key={idx}
            variants={itemFade}
            className="inline-block mr-2"
          >
            {word}
          </motion.span>
        ))}
        <motion.span variants={itemFade} className="inline-block">
          <Component
            as="button"
            type="button"
            onClick={onConnect}
            highlightColor="#000000"
            autoPeekOnTouch
            tapDelayMs={220}
            className="cursor-pointer text-[#00ff88]"
          >
            connect
          </Component>
        </motion.span>
      </motion.h2>
    </main>
  );
}
