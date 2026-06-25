import { motion } from 'motion/react';
import { Calendar, MapPin, Code, Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, PERSONAL_INFO } from '../data';

export default function About() {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      {/* Accent gradient behind section */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-l from-[#e2b43b]/4 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#e2b43b] uppercase">
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mt-2">
            Career journey <span className="font-serif italic font-normal text-gray-400">&amp;</span> professional vision
          </h2>
          <div className="h-[2px] w-20 bg-[#e2b43b] mt-4 mx-auto md:mx-0" />
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Portrait and Specs Cards */}
          <div className="lg:col-span-5 flex flex-col items-center gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[320px] rounded-2xl overflow-hidden border-2 border-[#e2b43b]/40 shadow-2xl shadow-[#e2b43b]/10"
            >
              {/* Profile Image displayed exactly like original without crop/zoom/tint */}
              <img
                src={PERSONAL_INFO.avatarUrl}
                alt={PERSONAL_INFO.name}
                className="w-full h-auto block select-none"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback if image has error loading
                  (e.target as HTMLImageElement).src = 'https://cdn.imageurlgenerator.com/uploads/717646dd-fb53-48ac-beb8-2d7742804ea9.jpeg';
                }}
              />
            </motion.div>

            {/* Quick specifications / resume-like facts widgets */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              
              <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl flex items-center gap-4 hover:border-[#e2b43b]/30 transition-colors">
                <div className="p-3 bg-white/5 rounded-lg text-[#e2b43b]">
                  <Briefcase size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-medium text-gray-500 uppercase tracking-widest">
                    Experience
                  </p>
                  <p className="text-gray-200 font-sans font-semibold text-sm">
                    4+ Years
                  </p>
                </div>
              </div>

              <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl flex items-center gap-4 hover:border-[#e2b43b]/30 transition-colors">
                <div className="p-3 bg-white/5 rounded-lg text-[#e2b43b]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-medium text-gray-500 uppercase tracking-widest">
                    Location
                  </p>
                  <p className="text-gray-200 font-sans font-semibold text-sm">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl flex items-center gap-4 hover:border-[#e2b43b]/30 transition-colors">
                <div className="p-3 bg-white/5 rounded-lg text-[#e2b43b]">
                  <Code size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-medium text-gray-500 uppercase tracking-widest">
                    Focus
                  </p>
                  <p className="text-gray-200 font-sans font-semibold text-sm">
                    Frontend &amp; Backend
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Bio paragraph and timeline details */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            
            <div className="bg-white/[0.01] border border-white/5 p-8 rounded-2xl shadow-inner">
              <h3 className="text-lg font-display font-bold text-white mb-4 tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#e2b43b] rounded-full" />
                Personal Introduction
              </h3>
              <p className="text-gray-400 font-sans text-sm sm:text-base leading-relaxed">
                I am a passionate software developer with strong experience in building web applications, APIs, and responsive user interfaces. I enjoy solving complex problems, delivering polished user experiences, and collaborating across cross-functional teams to build high-performance products that drive business solutions.
              </p>
            </div>

            {/* Education Timeline Block */}
            <div className="flex flex-col gap-6">
              <h3 className="text-lg font-display font-semibold text-white tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-4 bg-[#e2b43b] rounded-full" />
                Education
              </h3>

              <div className="relative border-l-2 border-[#1f242d] ml-4 flex flex-col gap-8">
                {EDUCATION_DATA.map((edu, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="relative pl-8 group"
                  >
                    {/* Tiny pulsing indicator node on timeline */}
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#111216] border-2 border-[#1f242d] group-hover:border-[#e2b43b] transition-colors flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-[#e2b43b] transition-colors" />
                    </div>

                    <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl group-hover:shadow-lg group-hover:shadow-[#e2b43b]/5 group-hover:border-[#e2b43b]/20 transition-all">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#e2b43b] mb-2 bg-[#e2b43b]/10 px-2.5 py-0.5 rounded-full">
                        <Calendar size={12} /> {edu.period}
                      </span>
                      <h4 className="font-display font-semibold text-sm sm:text-base text-white mt-1">
                        {edu.degree}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-gray-400 mt-1 flex items-center gap-1.5">
                        <GraduationCap size={14} className="text-gray-500" />
                        {edu.institution}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
