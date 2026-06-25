import { useState, useEffect } from 'react';
import { Download, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, TYPEWRITER_PHRASES } from '../data';

interface HeroProps {
  onHireMeClick: () => void;
  onDownloadResume: () => void;
}

export default function Hero({ onHireMeClick, onDownloadResume }: HeroProps) {
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(80);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = TYPEWRITER_PHRASES[phraseIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing letters
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
        setTypingSpeed(80);

        if (typedText === currentPhrase) {
          // Pause at the end of typing
          timer = setTimeout(() => setIsDeleting(true), 2500);
          return;
        }
      } else {
        // Deleting letters
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
        setTypingSpeed(30);

        if (typedText === '') {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex, typingSpeed]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-24"
    >
      {/* Decorative background grids & elements */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,rgba(226,180,59,0.04),transparent_40%)]" />
      <div 
        className="absolute inset-0 opacity-10 z-0" 
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10 flex flex-col items-center">
        {/* Available for opportunities capsule badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.02] border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-8 shadow-inner"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          AVAILABLE FOR NEW OPPORTUNITIES
        </motion.div>

        {/* Brand Name Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-white tracking-tight mb-6 leading-[1.1]"
        >
          Hi, I'm{' '}
          <span className="stylish-name font-bold relative inline-block">
            Jeevaka Rithik Raj R
            <span className="absolute bottom-1.5 left-0 w-full h-[2px] bg-[#e2b43b]/10" />
          </span>
        </motion.h1>

        {/* Dynamic Typewriter Animation area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="h-14 md:h-12 flex items-center justify-center mb-6"
        >
          <p className="font-mono text-base sm:text-lg md:text-2xl text-[#e2b43b] tracking-wide font-medium bg-white/[0.02] px-6 py-2 rounded-lg border border-white/5">
            <span>{typedText}</span>
            <span className="inline-block w-[3px] h-5 ml-1 bg-[#e2b43b] animate-pulse align-middle" />
          </p>
        </motion.div>

        {/* Elevator pitch description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-gray-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mb-12 font-sans px-2"
        >
          I build elegant web experiences with modern JavaScript, scalable APIs, and thoughtful UI – where every detail earns its place.
        </motion.p>

        {/* Hero actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto"
        >
          <button
            onClick={onHireMeClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-gradient-to-r from-[#e2b43b] to-[#c59624] text-black font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#e2b43b]/20 hover:-translate-y-0.5"
          >
            HIRE ME <ArrowRight size={16} />
          </button>
          
          <button
            onClick={onDownloadResume}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[#111216] text-white border border-[#2d323f]/80 font-semibold text-sm transition-all duration-300 hover:bg-[#16181e] hover:border-[#e2b43b]/40 hover:-translate-y-0.5"
          >
            <Download size={16} /> DOWNLOAD RESUME
          </button>
        </motion.div>

        {/* Tiny floating links to highlight core contacts */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center gap-6 mt-16 text-gray-400"
        >
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#e2b43b] transition-colors p-2 bg-white/[0.02] hover:bg-white/[0.08] rounded-full border border-white/5"
            title="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#e2b43b] transition-colors p-2 bg-white/[0.02] hover:bg-white/[0.08] rounded-full border border-white/5"
            title="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-[#e2b43b] transition-colors p-2 bg-white/[0.02] hover:bg-white/[0.08] rounded-full border border-white/5"
            title="Email"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>

      {/* Elegant visual separation boundary */}
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
