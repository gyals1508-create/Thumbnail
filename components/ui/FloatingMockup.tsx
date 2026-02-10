"use client";
import React from "react";
import { motion } from "framer-motion";

export const FloatingMockup = () => {
  return (
    <div className="relative w-full max-w-2xl mx-auto h-[300px] md:h-[400px] flex items-center justify-center mt-10 perspective-1000">
      <motion.div
        initial={{ rotateX: 0, rotateY: 0, y: 0 }}
        animate={{
          rotateX: [0, 5, 0, -5, 0],
          rotateY: [0, 5, 0, -5, 0],
          y: [0, -10, 0, -5, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-[80%] aspect-video bg-neutral-900 rounded-xl border border-white/10 shadow-2xl overflow-hidden group"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Glass Reflection */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none" />

        {/* Mockup UI Header */}
        <div className="absolute top-4 left-4 right-4 h-2 bg-neutral-800 rounded-full z-10 w-1/3" />
        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-red-500 z-10" />
        <div className="absolute top-4 right-8 w-2 h-2 rounded-full bg-yellow-500 z-10" />
        <div className="absolute top-4 right-12 w-2 h-2 rounded-full bg-green-500 z-10" />

        {/* Content Placeholder (Will be replaced by Image) */}
        <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex items-center justify-center">
            {/* Abstract Shapes for fallback */}
            <div className="absolute inset-0 opacity-30">
                 <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500 rounded-full blur-[50px] animate-pulse" />
                 <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500 rounded-full blur-[60px] animate-pulse" style={{ animationDelay: "1s" }} />
            </div>
            <p className="text-white/20 font-bold text-4xl select-none z-10">AI THUMBNAIL</p>
            
             {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white ml-1">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </div>
            </div>
        </div>

        {/* Stacked Cards for Depth */}
        <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur-xl opacity-30 -z-10 translate-y-4" />
      </motion.div>
    </div>
  );
};
