import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';

interface HeaderProps {
  activeSection: string;
  onSectionClick: (sectionId: string) => void;
}

export default function Header({ activeSection, onSectionClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'resume', label: 'RESUME' },
    { id: 'credentials', label: 'CREDENTIALS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (id: string) => {
    onSectionClick(id);
    setIsOpen(false);
  };

  return (
    <header
      id="portfolio-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md py-4 border-b border-[#1f242d] shadow-lg shadow-black/20'
          : 'bg-black/70 backdrop-blur-sm py-6 border-b border-[#1f242d]/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo Layout */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e2b43b] to-[#c59624] flex items-center justify-center font-bold text-black text-xl shadow-md shadow-[#e2b43b]/10 group-hover:scale-105 transition-transform font-display">
            J
          </div>
          <div className="flex flex-col">
            <span className="stylish-name font-bold text-base sm:text-lg tracking-wider drop-shadow-sm transition-all duration-300 group-hover:opacity-90">
              Jeevaka Rithik Raj R
            </span>
          </div>
        </div>

        {/* Desktop Navigation Link Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.id} className="relative">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`font-display font-semibold text-xs tracking-widest px-1 py-2 transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-[#e2b43b]'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#e2b43b]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="h-5 w-[1px] bg-[#1f242d]" />

          {/* Core contact links */}
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-[#e2b43b] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github size={17} />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-[#e2b43b] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-gray-400 hover:text-[#e2b43b] transition-colors"
              aria-label="Email Jeevaka"
            >
              <Mail size={17} />
            </a>
          </div>
        </nav>

        {/* Mobile Navigation Trigger Icon */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-400 hover:text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black border-b border-[#232731] absolute top-full left-0 w-full overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left font-display font-semibold text-sm tracking-widest py-2 px-3 rounded-md transition-all ${
                        activeSection === item.id
                          ? 'text-black bg-[#e2b43b]'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="h-[1px] bg-[#1f242d]" />

              <div className="flex items-center gap-6 px-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#e2b43b] flex items-center gap-2 text-sm"
                >
                  <Github size={18} /> GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-400 hover:text-[#e2b43b] flex items-center gap-2 text-sm"
                >
                  <Linkedin size={18} /> LinkedIn
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-gray-400 hover:text-[#e2b43b] flex items-center gap-2 text-sm"
                >
                  <Mail size={18} /> Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
