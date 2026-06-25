import { motion } from 'motion/react';
import { Award, ShieldCheck, Trophy, Sparkles, Star, Milestone } from 'lucide-react';
import { CERTIFICATIONS_DATA, ACHIEVEMENTS_DATA } from '../data';

export default function Credentials() {
  // Return custom background icons for certifications
  const getBadgeIcon = (idx: number) => {
    switch (idx % 4) {
      case 0:
        return <ShieldCheck size={28} className="text-[#e2b43b]" />;
      case 1:
        return <Trophy size={28} className="text-[#e2b43b]" />;
      case 2:
        return <Sparkles size={28} className="text-[#e2b43b]" />;
      default:
        return <Star size={28} className="text-[#e2b43b]" />;
    }
  };

  return (
    <section id="credentials" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative gradient highlights */}
      <div className="absolute right-1/4 top-0 w-80 h-80 rounded-full bg-[#e2b43b]/4 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#e2b43b] uppercase">
            Credentials
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mt-2">
            Validated expertise <span className="font-serif italic font-normal text-gray-400">&amp;</span> continuous learning
          </h2>
          <div className="h-[2px] w-20 bg-[#e2b43b] mt-4 mx-auto" />
        </div>

        {/* Certifications Cards Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-20">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-[#e2b43b]/40 hover:shadow-lg hover:shadow-[#e2b43b]/5 transition-all duration-300"
            >
              <div className="flex flex-col gap-4">
                <div className="p-3 bg-white/5 rounded-xl w-fit">
                  {getBadgeIcon(idx)}
                </div>
                <h3 className="font-display font-bold text-base text-white">
                  {cert.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 mt-6 pt-4 border-t border-white/5 text-[10px] font-mono font-medium text-gray-500 uppercase tracking-wider">
                <Award size={13} className="text-[#e2b43b]/70" />
                VERIFIED CREDENTIAL
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recognitions & Awards Area Segment */}
        <div className="pt-8 border-t border-white/10">
          <div className="text-center md:text-left mb-12">
            <span className="text-xs font-mono font-bold tracking-widest text-[#e2b43b] uppercase">
              Achievements
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight mt-1">
              Recognitions, hackathons <span className="font-serif italic font-normal text-gray-400">&amp;</span> awards
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACHIEVEMENTS_DATA.map((ach, idx) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -15 : 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
                className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl flex gap-5 hover:border-[#e2b43b]/20 transition-all duration-300"
              >
                <div className="p-3 bg-white/5 rounded-xl text-[#e2b43b] h-fit">
                  <Milestone size={22} />
                </div>
                <div className="flex flex-col gap-1.5 justify-start">
                  <h4 className="font-display font-bold text-base text-white">
                    {ach.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
