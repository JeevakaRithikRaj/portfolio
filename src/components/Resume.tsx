import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, CheckCircle2, Award, Briefcase, Sparkles, Folder } from 'lucide-react';
import { RESUME_EXPERIENCE, PROJECTS_DATA, SKILL_CATEGORIES } from '../data';

interface ResumeProps {
  onDownloadResume: () => void;
}

export default function Resume({ onDownloadResume }: ResumeProps) {
  const [activeTab, setActiveTab] = useState<'experience' | 'projects' | 'skills'>('experience');

  const tabs = [
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'skills', label: 'SKILLS' },
  ] as const;

  const stats = [
    { value: '8+', label: 'Projects delivered' },
    { value: '4+', label: 'Years in industry' },
    { value: '3', label: 'Certifications' },
  ];

  return (
    <section id="resume" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative gradient glowing orb */}
      <div className="absolute left-0 bottom-1/4 w-96 h-96 rounded-full bg-gradient-to-r from-[#e2b43b]/3 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#e2b43b] uppercase">
            Curriculum Vitae
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mt-2">
            Download my professional resume
          </h2>
          <div className="h-[2px] w-20 bg-[#e2b43b] mt-4 mx-auto" />
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Stats & Action Widgets */}
          <div className="lg:col-span-4 flex flex-col gap-6 w-full">
            <div className="bg-white/[0.01] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center shadow-md">
              <span className="p-4 bg-[#e2b43b]/10 text-[#e2b43b] rounded-full mb-6">
                <Award size={32} />
              </span>
              <h3 className="font-display font-bold text-lg text-white mb-2">
                Resume Overview
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                A summary of my hands-on industry expertise, structural engineering knowledge, and completed software products.
              </p>

              <button
                onClick={onDownloadResume}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#e2b43b] to-[#c59624] text-black font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#e2b43b]/20 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Download size={16} /> DOWNLOAD RESUME
              </button>
            </div>

            {/* Quick stats grid columns */}
            <div className="grid grid-cols-1 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl flex items-center justify-between hover:border-[#e2b43b]/20 transition-all duration-300"
                >
                  <span className="font-display text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-widest">
                    {stat.label}
                  </span>
                  <span className="font-display font-bold text-2xl text-[#e2b43b] tracking-tight">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Tabbed Resume Preview Panel Container */}
          <div className="lg:col-span-8 bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden shadow-lg flex flex-col min-h-[500px]">
            {/* Header tab controller bar */}
            <div className="flex border-b border-white/5 bg-black/40 overflow-x-auto select-none no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-display font-bold text-xs tracking-widest px-8 py-5 border-r border-white/5 transition-all relative flex-grow text-center whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-[#e2b43b] bg-white/[0.02]'
                      : 'text-gray-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeResumeTabLine"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#e2b43b]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Content pane containing interactive categories preview */}
            <div className="p-8 flex-grow">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeTab === 'experience' && (
                    <div className="flex flex-col gap-8">
                       {RESUME_EXPERIENCE.map((exp, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col gap-3 pb-8 last:pb-0 border-b border-white/5 last:border-0"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                            <h4 className="font-display font-semibold text-lg text-white flex items-center gap-2">
                              <Briefcase size={16} className="text-[#e2b43b]" />
                              {exp.role}
                            </h4>
                            <span className="text-xs font-mono font-medium text-[#e2b43b] bg-[#e2b43b]/10 px-2.5 py-1 rounded-full w-fit">
                              {exp.duration}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-sans font-semibold text-gray-400">
                            {exp.organization}
                          </p>
                          <ul className="flex flex-col gap-2 mt-2">
                            {exp.points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex gap-2.5 items-start text-xs sm:text-sm text-gray-400 leading-relaxed">
                                <span className="text-[#e2b43b] mt-1.5 flex-shrink-0">
                                  <CheckCircle2 size={12} />
                                </span>
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'projects' && (
                    <div className="flex flex-col gap-6">
                      {PROJECTS_DATA.slice(0, 4).map((p, idx) => (
                        <div
                          key={idx}
                          className="p-5 rounded-xl border border-white/5 bg-white/[0.02] flex flex-col gap-2.5 hover:border-[#e2b43b]/20 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-display font-semibold text-base text-white flex items-center gap-2">
                              <Folder size={16} className="text-[#e2b43b]" />
                              {p.title}
                            </h4>
                            <span className="text-[10px] font-mono tracking-widest text-[#e2b43b] bg-[#e2b43b]/10 px-2 py-0.5 rounded-md font-bold uppercase shrink-0">
                              {p.category}
                            </span>
                          </div>
                          <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                            {p.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mt-1.5">
                            {p.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="text-[10px] font-mono text-gray-400 bg-white/[0.03] px-2 py-0.5 rounded-md"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'skills' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                      {SKILL_CATEGORIES.map((cat, idx) => (
                        <div key={idx} className="flex flex-col gap-4">
                          <h4 className="font-display font-medium text-sm tracking-widest text-white uppercase border-b border-white/5 pb-2 flex items-center gap-2">
                            <Sparkles size={14} className="text-[#e2b43b]" />
                            {cat.title}
                          </h4>
                          <div className="flex flex-wrap gap-2.5">
                            {cat.skills.map((skill) => (
                              <div
                                key={skill.name}
                                className="flex items-center justify-between gap-4 py-2 px-4 rounded-xl border border-white/5 bg-white/[0.02] flex-grow hover:border-[#e2b43b]/30 transition-colors"
                              >
                                <span className="font-display text-xs sm:text-sm font-medium text-gray-200">
                                  {skill.name}
                                </span>
                                <span className="font-mono text-xs font-bold text-[#e2b43b]">
                                  {skill.percentage}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
