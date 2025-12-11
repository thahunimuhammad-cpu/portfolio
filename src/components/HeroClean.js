"use client";

import React, { useState } from 'react';

export default function Hero() {
  const [imgError, setImgError] = useState(false);
  const [imgSrc, setImgSrc] = useState('/profile.jpg');

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-black dark:via-slate-950 dark:to-black text-white flex items-center justify-center px-4 sm:px-6 pt-12 sm:pt-12">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Left: Profile Photo */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-start">
            {!imgError ? (
              <img
                src={imgSrc}
                alt="Profile"
                onError={() => {
                  // try fallback SVG first, then fallback to initials
                  if (imgSrc !== '/profile.svg') {
                    setImgSrc('/profile.svg');
                  } else {
                    setImgError(true);
                  }
                }}
                className="w-40 h-40 md:w-56 md:h-56 rounded-2xl object-cover ring-2 ring-white/20 shadow-2xl"
              />
            ) : (
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center text-3xl md:text-4xl font-bold text-slate-900 shadow-2xl">
                MS
              </div>
            )}
          </div>

          {/* Right: Content */}
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h1 className="text-4xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Muhammad Shafqat
            </h1>

            <div className="mb-4 inline-block px-4 py-2 bg-transparent border border-white/10 rounded-md">
              <p className="text-white font-semibold"> Software Engineer</p>
            </div>

            <p className="text-lg sm:text-xl text-slate-300 mb-4 max-w-2xl leading-relaxed">
              Building scalable web solutions that impact of users
            </p>

            <p className="text-slate-400 mb-6 text-base">
              1 years of experience at companies
            </p>
              <div className="mt-4 opacity-80">
              <svg className="w-6 h-6 text-blue-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
