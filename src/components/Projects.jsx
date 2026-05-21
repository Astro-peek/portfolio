import React, { useState } from 'react';
import { ExternalLink, Shield, Compass, Calendar, ArrowUpRight, Cpu } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);


export default function Projects() {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Full-Stack', 'Frontend'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(proj => proj.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-900/50">
      {/* Background radial overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(46,134,171,0.08),rgba(255,255,255,0))]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-accent text-xs uppercase tracking-widest font-semibold">02 / Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">
              Featured Engineering Projects
            </h2>
            <div className="h-[2px] w-20 bg-accent mt-4" />
          </div>

          {/* Filtering Tabs */}
          <div className="flex bg-dark-950 p-1.5 rounded-xl border border-white/5 self-start overflow-x-auto max-w-full scrollbar-none whitespace-nowrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg tracking-wide transition-all shrink-0 ${
                  filter === cat 
                    ? 'bg-accent text-white shadow-md shadow-accent/10' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel glass-panel-hover flex flex-col justify-between p-5 sm:p-8 rounded-2xl border-white/5 relative group animate-fadeIn"
            >
              {/* Category indicator floating inside */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md">
                {project.category}
              </div>

              <div>
                {/* Title & Tagline */}
                <h3 className="text-lg sm:text-xl font-bold text-white font-sans flex items-center pr-12 sm:pr-16 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-slate-400 font-medium mt-1 mb-4 italic">
                  {project.tagline}
                </p>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Key Technical Figures/Metrics (if present) */}
                {project.metrics && (
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-6 bg-dark-950/60 p-3 sm:p-4 rounded-xl border border-white/5">
                    {project.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="min-w-0">
                        <div className="text-[10px] sm:text-xs text-slate-400 truncate">{metric.label}</div>
                        <div className="text-xs sm:text-sm font-bold text-white mt-0.5 truncate">{metric.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Highlight Features list */}
                <div className="space-y-2 mb-6">
                  <h4 className="text-[10px] sm:text-xs font-bold text-slate-200 uppercase tracking-wide">Key Features</h4>
                  <ul className="space-y-1.5 text-[11px] sm:text-xs text-slate-400 list-disc pl-4 leading-relaxed">
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] sm:text-[10px] font-semibold text-slate-300 bg-white/5 border border-white/10 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4 pt-5 sm:pt-6 border-t border-white/5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>Repository</span>
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 text-xs font-bold text-accent hover:text-accent-400 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live App</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
