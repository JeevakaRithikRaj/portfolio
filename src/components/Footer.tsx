import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
}

export default function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="bg-black border-t border-white/5 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left Side: Copyright notice */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="font-sans text-xs sm:text-sm text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} <span className="stylish-name font-semibold">Jeevaka Rithik Raj R</span>. All rights reserved.
          </p>
          <p className="text-[10px] font-mono text-gray-600 mt-1">
            Building premium digital products with high-performance code and polished design.
          </p>
        </div>

        {/* Right Side: Back to Top button */}
        <button
          onClick={onBackToTop}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.01] text-gray-400 border border-white/5 font-display font-semibold text-xs transition-all hover:bg-white/5 hover:text-[#e2b43b] hover:border-[#e2b43b]/40 shadow-sm"
          title="Back to Top"
        >
          BACK TO TOP <ArrowUp size={14} className="animate-bounce" />
        </button>

      </div>
    </footer>
  );
}
