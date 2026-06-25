import { motion } from 'motion/react';
import { Monitor, Cpu, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';

export default function Skills() {
  // Map icons to categories
  const getCategoryIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case 'frontend':
        return <Monitor size={20} className="text-[#e2b43b]" />;
      case 'backend':
        return <Cpu size={20} className="text-[#e2b43b]" />;
      default:
        return <Terminal size={20} className="text-[#e2b43b]" />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-black relative overflow-hidden">
      {/* Visual glowing aura behind section */}
      <div className="absolute left-1/4 bottom-0 w-80 h-80 rounded-full bg-[#e2b43b]/4 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-[#e2b43b] uppercase">
            My Toolbox
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight mt-2">
            Technologies I work with
          </h2>
          <div className="h-[2px] w-20 bg-[#e2b43b] mt-4 mx-auto" />
        </div>

        {/* 3-Column Bento/Grid Layout for Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: catIdx * 0.1, duration: 0.6 }}
              className="bg-white/[0.01] border border-white/5 p-8 rounded-2xl flex flex-col hover:border-[#e2b43b]/30 hover:shadow-lg hover:shadow-[#e2b43b]/5 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-8 pb-4 border-b border-[#232731]/30">
                <div className="p-3 bg-white/5 rounded-xl">
                  {getCategoryIcon(category.title)}
                </div>
                <h3 className="font-display font-bold text-base tracking-widest text-white uppercase">
                  {category.title}
                </h3>
              </div>

              {/* Skills Sliders Area */}
              <div className="flex flex-col gap-6 flex-grow justify-start">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    {/* Information Labels Row */}
                    <div className="flex justify-between items-baseline">
                      <span className="font-display font-medium text-sm text-gray-200">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#e2b43b]">
                        {skill.percentage}%
                      </span>
                    </div>

                    {/* Progress Slider Track */}
                    <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden w-full border border-white/5">
                      {/* Animated Progress Indicator */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIdx * 0.05 + 0.2 }}
                        className="h-full bg-gradient-to-r from-[#e2b43b] to-[#c59624] rounded-full relative"
                      >
                        {/* Shimmer reflection effect */}
                        <div className="absolute inset-0 bg-white/10 animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
