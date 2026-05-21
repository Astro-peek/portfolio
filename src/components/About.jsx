import React from 'react';
import { Download, GraduationCap, Briefcase, Award, MapPin } from 'lucide-react';
import { personalInfo, experienceData, educationData, achievementsData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle glowing elements */}
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-accent/5 rounded-full blob-glow pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="mb-16">
          <span className="text-accent text-xs uppercase tracking-widest font-semibold">01 / Profile</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">
            About & Experience
          </h2>
          <div className="h-[2px] w-20 bg-accent mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Biography & Info Box */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel p-5 sm:p-8 rounded-2xl relative border-white/5">
              {/* Profile placeholder/graphic */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-accent via-cyan-400 to-emerald-400 p-[2px] flex items-center justify-center">
                  <div className="w-full h-full bg-dark-900 rounded-full flex items-center justify-center font-bold text-lg text-white">
                    PG
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-sans">{personalInfo.name}</h3>
                  <p className="text-xs text-slate-400 flex items-center">
                    <MapPin className="h-3 w-3 mr-1 text-accent" />
                    {personalInfo.location}
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {personalInfo.bio}
              </p>

              <div className="border-t border-white/5 pt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Internship:</span>
                  <span className="text-slate-200 font-medium">ApexPlanet Software</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Contests:</span>
                  <span className="text-emerald-400 font-semibold">{personalInfo.leetCodeRating} Rating</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Relocation:</span>
                  <span className="text-slate-200 font-medium">{personalInfo.relocation}</span>
                </div>
              </div>

              {/* Resume download button */}
              <div className="mt-8">
                <a
                  href="/paras_gupta_resume.pdf"
                  download="Paras_Gupta_Resume.pdf"
                  className="flex items-center justify-center space-x-2 w-full px-5 py-3.5 bg-accent/10 border border-accent/30 text-accent font-semibold rounded-xl hover:bg-accent hover:text-white transition-all duration-300 shadow-md shadow-accent/5 text-sm"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Full Resume</span>
                </a>
              </div>
            </div>

            {/* Achievements Card */}
            <div className="glass-panel p-5 sm:p-8 rounded-2xl border-white/5 space-y-6">
              <h4 className="text-sm font-semibold tracking-wider text-slate-400 uppercase flex items-center">
                <Award className="h-4 w-4 mr-2 text-accent" />
                Key Highlights
              </h4>
              <div className="space-y-4">
                {achievementsData.map((ach, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-sm">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent animate-pulse shrink-0" />
                    <div>
                      <h5 className="font-semibold text-white">{ach.title}</h5>
                      <p className="text-slate-400 text-xs mt-1 leading-relaxed">{ach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Educational & Experience Timelines */}
          <div className="lg:col-span-7 space-y-10">
            {/* Professional Experience */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center font-sans">
                <Briefcase className="h-5 w-5 mr-3 text-accent" />
                Professional Experience
              </h3>
              
              <div className="space-y-6 pl-4 md:pl-6 border-l border-white/10">
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="relative group">
                    {/* Node connector dot */}
                    <span className="absolute -left-[21px] md:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                    
                    <div className="glass-panel glass-panel-hover p-4 sm:p-6 rounded-xl border-white/5">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                        <div>
                          <h4 className="font-bold text-white text-base">{exp.role}</h4>
                          <p className="text-accent text-xs mt-0.5">{exp.company} — <span className="text-slate-400 font-normal">{exp.location}</span></p>
                        </div>
                        <span className="text-[10px] sm:text-xs px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium">
                          {exp.duration}
                        </span>
                      </div>
                      
                      <ul className="space-y-2 text-slate-300 text-xs list-disc pl-4 leading-relaxed">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Education */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center font-sans">
                <GraduationCap className="h-5 w-5 mr-3 text-accent" />
                Education Journey
              </h3>

              <div className="pl-4 md:pl-6 border-l border-white/10">
                <div className="relative group">
                  <span className="absolute -left-[21px] md:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                  
                  <div className="glass-panel glass-panel-hover p-4 sm:p-6 rounded-xl border-white/5">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                      <div>
                        <h4 className="font-bold text-white text-base">{educationData.institution}</h4>
                        <p className="text-slate-300 text-xs mt-0.5">{educationData.degree}</p>
                        <p className="text-slate-400 text-xs mt-1">{educationData.location}</p>
                      </div>
                      <span className="text-[10px] sm:text-xs px-2.5 py-1 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-300 font-medium">
                        {educationData.duration}
                      </span>
                    </div>
                    
                    <div className="inline-flex space-x-2 text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-3 py-1.5 rounded-lg mt-2">
                      <span>{educationData.gpa}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
