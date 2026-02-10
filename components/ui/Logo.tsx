import React from "react";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
        <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg blur opacity-40 animate-pulse"></div>
            <div className="relative bg-black p-1 rounded-lg border border-white/10 shadow-2xl">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 text-white"
                >
                    {/* Abstract Layers/Stack representing generation */}
                    <path d="M4 7l2-2h12l2 2" className="text-neutral-500" />
                    <rect x="3" y="7" width="18" height="14" rx="2" className="fill-white/10" />
                    
                    {/* Central Magic/AI Element */}
                    <path d="M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" className="text-indigo-400 fill-indigo-400 animate-pulse" style={{ animationDuration: '3s' }} stroke="none" />
                    
                    {/* Corner Accents */}
                    <path d="M7 11v2" className="text-neutral-600" />
                    <path d="M17 11v2" className="text-neutral-600" />
                    
                    {/* Bottom shine */}
                    <path d="M5 18h14" className="text-white/20" />
                </svg>
            </div>
        </div>
        <span className="font-bold text-3xl text-white font-[family-name:var(--font-dongle)]">Thumbnail Ai</span>
    </div>
  );
};
