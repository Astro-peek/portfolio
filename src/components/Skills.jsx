import React from 'react';
import { Cpu, Award, BadgeCheck, Code } from 'lucide-react';
import { skillsData, certificationsData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Visual Ambient Glow Blob */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-emerald-500/5 rounded-full blob-glow pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">03 / Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">
            Technical Skillset & Certifications
          </h2>
          <div className="h-[2px] w-20 bg-accent mt-4" />
        </div>

        {/* Skills Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: Skill Category Grids */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillsData.map((cat, idx) => (
              <div 
                key={idx} 
                className="glass-panel p-5 sm:p-8 rounded-2xl border-white/5 space-y-6 md:col-span-1"
              >
                <h3 className="text-base font-bold text-white flex items-center border-b border-white/5 pb-3">
                  <Code className="h-4.5 w-4.5 mr-2 text-accent" />
                  {cat.category}
                </h3>
                
                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-300">{skill.name}</span>
                        <span className="text-accent">{skill.level}%</span>
                      </div>
                      {/* Visual progress bar */}
                      <div className="h-2 bg-dark-950 rounded-full overflow-hidden border border-white/5">
                        <div 
                          className="h-full bg-gradient-to-r from-accent to-cyan-400 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: CS Fundamentals & Contests */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass-panel p-5 sm:p-8 rounded-2xl border-white/5 space-y-6">
              <h3 className="text-base font-bold text-white flex items-center border-b border-white/5 pb-3">
                <Cpu className="h-4.5 w-4.5 mr-2 text-accent" />
                CS Core Competencies
              </h3>
              
              <div className="flex flex-wrap gap-2">
                {[
                  "Data Structures", "Algorithms", "Object-Oriented Programming (OOP)",
                  "Database Management System (DBMS)", "Operating Systems (OS)",
                  "Computer Networks (CN)", "REST APIs", "Vite & Webpack",
                  "Vercel Deployments", "Supabase Integration", "WebSocket Engine"
                ].map((core) => (
                  <span 
                    key={core} 
                    className="text-[11px] sm:text-xs text-slate-300 bg-white/5 border border-white/10 px-2.5 sm:px-3 py-1.5 rounded-lg hover:border-accent/40 transition-colors"
                  >
                    {core}
                  </span>
                ))}
              </div>
            </div>

            {/* LeetCode Contest Stats Box */}
            <div className="bg-gradient-to-tr from-brand-950 to-dark-900 border border-brand-500/20 p-6 sm:p-8 rounded-2xl text-center space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                Competitive Coding
              </span>
              <h4 className="text-3xl font-extrabold text-white">1400+</h4>
              <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider">
                LeetCode Rating
              </p>
              <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                Consistently solving algorithmic complexities. Actively participating in Weekly and Biweekly LeetCode contests.
              </p>
            </div>
          </div>
        </div>

        {/* Certifications Row */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center font-sans">
            <Award className="h-5 w-5 mr-3 text-accent" />
            Certifications & Workshops
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certificationsData.map((cert, idx) => (
              <div 
                key={idx} 
                className="glass-panel p-5 sm:p-6 rounded-xl border-white/5 flex flex-col justify-between hover:border-accent/30 transition-all duration-300"
              >
                <div>
                  <BadgeCheck className="h-6 w-6 text-accent mb-4" />
                  <h4 className="font-bold text-white text-sm leading-snug">{cert.name}</h4>
                  <p className="text-slate-400 text-xs mt-1">{cert.issuer}</p>
                </div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-4">
                  Issued: {cert.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
