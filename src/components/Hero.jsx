import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Trophy, Briefcase, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = [
    "Full-Stack Web Developer",
    "React & Next.js Engineer",
    "AI Solution Integrator",
    "Problem Solver (1400+ LeetCode)"
  ];
  
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delayBetweenWords = 2000;

  useEffect(() => {
    let timer;
    const currentWord = roles[index];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delayBetweenWords);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, index]);

  const handleScrollTo = (id) => {
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-12 md:pt-24 md:pb-24 overflow-hidden bg-grid-pattern">
      {/* Visual Floating Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-accent rounded-full blob-glow -translate-x-1/2 -translate-y-1/2 animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 md:w-[450px] h-80 md:h-[450px] bg-brand-500 rounded-full blob-glow translate-x-1/2 translate-y-1/2 animate-float pointer-events-none" style={{ animationDelay: '3s' }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        {/* Top Badges */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6">
          <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wide bg-brand-500/10 border border-brand-500/30 text-brand-200">
            <Briefcase className="h-3.5 w-3.5 text-accent" />
            <span>ApexPlanet Web Intern</span>
          </span>
          <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wide bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
            <Trophy className="h-3.5 w-3.5 text-emerald-400" />
            <span>1400+ LeetCode Rating</span>
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight font-sans text-white mb-6">
          Hi, I am{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-400 to-emerald-400">
            {personalInfo.name}
          </span>
        </h1>

        {/* Dynamic Subheading */}
        <div className="h-16 sm:h-12 md:h-14 mb-6">
          <p className="text-lg sm:text-xl md:text-3xl text-slate-300 font-medium leading-relaxed px-4">
            I am a <span className="text-white border-r-2 border-accent animate-pulse px-1 font-semibold">{text}</span>
          </p>
        </div>

        {/* Short value proposition */}
        <p className="max-w-2xl text-slate-400 text-sm sm:text-base md:text-lg mb-10 leading-relaxed">
          Specializing in React, Next.js, and Node.js with Supabase backend architectures. I design highly responsive, interactive interfaces, serverless form processing, and custom AI concierge engines.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-xs sm:max-w-md">
          <button
            onClick={() => handleScrollTo('#projects')}
            className="group flex items-center justify-center space-x-2 px-6 py-3.5 bg-accent text-white font-semibold rounded-xl hover:bg-accent-600 transition-all duration-300 shadow-lg shadow-accent/20 animate-glow-pulse text-sm"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => handleScrollTo('#contact')}
            className="flex items-center justify-center space-x-2 px-6 py-3.5 glass-panel border border-white/10 text-slate-200 hover:text-white hover:bg-white/5 font-semibold rounded-xl transition-all duration-300 text-sm"
          >
            <Mail className="h-4 w-4 text-slate-400" />
            <span>Let's Connect</span>
          </button>
        </div>

        {/* Embedded micro stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-16 sm:mt-20 pt-8 sm:pt-10 border-t border-white/5 w-full max-w-xl text-center">
          <div>
            <h4 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">4+</h4>
            <p className="text-[9px] sm:text-xs text-slate-400 uppercase tracking-widest mt-1">AI Projects</p>
          </div>
          <div>
            <h4 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">100+</h4>
            <p className="text-[9px] sm:text-xs text-slate-400 uppercase tracking-widest mt-1">DSA Solved</p>
          </div>
          <div>
            <h4 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">Top 10</h4>
            <p className="text-[9px] sm:text-xs text-slate-400 uppercase tracking-widest mt-1">Hackathon</p>
          </div>
        </div>
      </div>
    </section>
  );
}
