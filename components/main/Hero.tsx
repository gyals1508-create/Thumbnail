"use client";
import React from "react";
import { SparklesCore } from "./SparklesCore";
import { Spotlight } from "../ui/Spotlight";
import { BackgroundGrid } from "../ui/BackgroundGrid";
import ShimmerButton from "../ui/ShimmerButton";

/**
 * 2026-02-09: Spotlight Layout 적용 (Thumbnail AI)
 * 중앙 집중형 조명 효과와 글래스모피즘 UI를 적용한 고도화된 히어로 섹션
 */
export const Hero = () => {
  return (
    <div className="h-auto min-h-screen w-full rounded-md flex md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden py-20 mg:py-40">
      {/* 1. Spotlight Effect */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      {/* 2. Grid Background */}
      <div className="absolute inset-0 z-0">
        <BackgroundGrid />
      </div>

      {/* 3. Sparkles (Atmosphere) */}
      <div className="absolute inset-0 w-full h-full z-0">
         <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>


      {/* 4. Main Content */}
      <div className="p-4 max-w-7xl  mx-auto relative z-10  w-full pt-20 md:pt-0">
        <div className="flex flex-col items-center justify-center">
            {/* Logo Icon Floating */}
             <div className="relative mb-8">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg blur opacity-40"></div>
                <div className="relative bg-black p-4 rounded-2xl border border-white/10 shadow-2xl flex items-center justify-center aspect-square">
                    <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-12 h-12 text-white"
                    >
                    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                    </svg>
                </div>
            </div>

            <h1 className="text-6xl md:text-9xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50 font-[family-name:var(--font-dongle)] leading-none">
            상상하는 대로, <br /> 클릭을 부르는 썸네일
            </h1>
            <p className="mt-4 font-normal text-2xl md:text-3xl text-neutral-300 max-w-lg text-center mx-auto font-[family-name:var(--font-dongle)] leading-snug">
            복잡한 포토샵 없이 텍스트 한 줄이면 끝. <br/>
            AI가 분석한 '터지는' 썸네일로 조회수를 200% 올려보세요.
            </p>

            <div className="mt-8 flex flex-col md:flex-row gap-4 items-center">
                <ShimmerButton 
                    title="무료로 제작하기" 
                    position="right"
                    otherClasses="font-[family-name:var(--font-dongle)]"
                    titleClassName="text-3xl md:text-4xl font-bold"
                />
                <button className="px-8 py-3 rounded-full border border-neutral-700 bg-black text-neutral-300 text-3xl md:text-4xl font-[family-name:var(--font-dongle)] hover:bg-neutral-900 transition duration-200">
                    갤러리 둘러보기
                </button>
            </div>
            
        </div>
      </div>
    </div>
  );
};
