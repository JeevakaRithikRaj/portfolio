import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Code2, ShoppingCart, CloudSun, Laptop, CalendarCheck, MessageSquare } from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web' | 'utility' | 'fullstack'>('all');

  const filters = [
    { id: 'all', label: 'ALL' },
    { id: 'web', label: 'WEB' },
    { id: 'utility', label: 'UTILITY' },
    { id: 'fullstack', label: 'FULLSTACK' },
  ] as const;

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.category === activeFilter;
  });

  // Render a lovely custom SVG mock visualization based on the project title
  const renderProjectMockup = (title: string) => {
    const defaultClasses = "w-full h-full flex items-center justify-center relative bg-[#131418] border-b border-[#232731]";
    
    if (title.includes('checkout') || title.includes('storefront')) {
      return (
        <div className={defaultClasses}>
          <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 to-transparent pointer-events-none" />
          <div className="flex flex-col items-center justify-center text-[#e2b43b]/80 gap-3">
            <ShoppingCart size={44} className="animate-bounce duration-1000" />
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500/20" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#e2b43b]/40">SECURE CHEKOUT</span>
          </div>
        </div>
      );
    }
    
    if (title.includes('weather') || title.includes('dashboard')) {
      return (
        <div className={defaultClasses}>
          <div className="absolute inset-0 bg-radial-gradient from-sky-500/5 to-transparent pointer-events-none" />
          <div className="flex flex-col items-center justify-center text-sky-400/80 gap-3">
            <CloudSun size={44} className="animate-pulse" />
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400/30" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-sky-400/40">24°C SALEM, IN</span>
          </div>
        </div>
      );
    }
    
    if (title.includes('portfolio') || title.includes('responsive')) {
      return (
        <div className={defaultClasses}>
          <div className="absolute inset-0 bg-radial-gradient from-emerald-500/5 to-transparent pointer-events-none" />
          <div className="flex flex-col items-center justify-center text-emerald-400/80 gap-3">
            <Laptop size={44} />
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/30" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-emerald-400/40">RESPONSIVE FRAMEWORK</span>
          </div>
        </div>
      );
    }

    if (title.includes('attendance') || title.includes('Employee')) {
      return (
        <div className={defaultClasses}>
          <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 to-transparent pointer-events-none" />
          <div className="flex flex-col items-center justify-center text-indigo-400/80 gap-3">
            <CalendarCheck size={44} />
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/30" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-indigo-400/40">ADMIN ANALYTICS</span>
          </div>
        </div>
      );
    }

    if (title.includes('messaging') || title.includes('chat')) {
      return (
        <div className={defaultClasses}>
          <div className="absolute inset-0 bg-radial-gradient from-violet-500/5 to-transparent pointer-events-none" />
          <div className="flex flex-col items-center justify-center text-violet-400/80 gap-3">
            <MessageSquare size={44} />
            <div className="flex gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400/30" />
            </div>
            <span className="text-[10px] font-mono tracking-widest text-violet-400/40">SOCKET ACTIVE</span>
          </div>
        </div>
      );
    }

    return (
      <div className={defaultClasses}>
        <Code2 size={40} className="text-[#e2b43b]/40" />
      </div>
    );
  };

  return (
    <section id="projects" className="py-24 bg-black relative overflow-hidden">
      {/* Visual background separation accents */}
      <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-gradient-to-l from-[#e2b43b]/4 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-widest text-[#e2b43b] uppercase">
            Projects
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mt-2">
            Featured work <span className="font-serif italic font-normal text-gray-400">&amp;</span> real-world applications
          </h2>
          <div className="h-[2px] w-20 bg-[#e2b43b] mt-4 mx-auto" />
        </div>

        {/* Filter Selection Panel */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-14">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`font-display font-semibold text-xs py-2 px-5 rounded-lg border tracking-widest transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'border-[#e2b43b] bg-[#e2b43b]/10 text-[#e2b43b]'
                  : 'border-white/5 bg-white/[0.02] text-gray-400 hover:text-white hover:border-white/10'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grid-based list of filter projects */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, idx: number) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden shadow-md flex flex-col group hover:border-[#e2b43b]/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#e2b43b]/5 transition-all duration-300"
              >
                {/* Visual Graphics mockup representing layout */}
                <div className="aspect-video w-full overflow-hidden relative">
                  {renderProjectMockup(project.title)}
                  {/* Subtle hover gradient curtain overlay */}
                  <div className="absolute inset-0 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 bg-[#e2b43b] text-black rounded-xl hover:scale-110 active:scale-95 transition-all"
                      title="View GitHub Repository"
                    >
                      <Github size={20} />
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 bg-white text-black rounded-xl hover:scale-110 active:scale-95 transition-all"
                        title="View Live Demo Page"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content details description area */}
                <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between gap-6">
                  
                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] font-mono tracking-widest text-[#e2b43b] font-bold uppercase">
                      {project.category}
                    </span>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#e2b43b] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed mt-1">
                      {project.description}
                    </p>
                  </div>

                  {/* Badges footer showing technology frameworks */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono text-gray-400 bg-white/[0.03] px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
