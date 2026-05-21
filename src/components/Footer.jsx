import React from 'react';
import { ArrowUp, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-dark-950 py-12 border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Tag */}
        <div className="flex items-center space-x-2">
          <Code2 className="h-5 w-5 text-accent" />
          <span className="font-semibold text-sm tracking-tight text-white">
            {personalInfo.name} <span className="text-slate-500 font-normal">| Portfolio</span>
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-500 text-center md:text-left">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved. Built with React & Tailwind CSS.
        </p>

        {/* Scroll back to top */}
        <a
          href="#hero"
          onClick={handleScrollToTop}
          className="p-2.5 bg-white/5 border border-white/10 hover:border-accent/40 rounded-lg text-slate-400 hover:text-accent transition-all duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
