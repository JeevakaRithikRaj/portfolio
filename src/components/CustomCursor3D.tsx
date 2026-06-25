import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function CustomCursor3D() {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);

  // Core coordinates trackers using highly-performant Motion Values (bypass re-renders)
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Create smooth spring configs for custom layers with varying lag/inertial depth
  const springConfigInner = { damping: 25, stiffness: 400, mass: 0.2 };
  const springConfigMid = { damping: 18, stiffness: 120, mass: 0.6 };
  const springConfigOuter = { damping: 12, stiffness: 70, mass: 1.1 };

  // Smooth coordinates
  const smoothXInner = useSpring(mouseX, springConfigInner);
  const smoothYInner = useSpring(mouseY, springConfigInner);

  const smoothXMid = useSpring(mouseX, springConfigMid);
  const smoothYMid = useSpring(mouseY, springConfigMid);

  const smoothXOuter = useSpring(mouseX, springConfigOuter);
  const smoothYOuter = useSpring(mouseY, springConfigOuter);

  // Translate coordinates to map to center of cursor elements
  const innerTranslateX = useTransform(smoothXInner, (val) => val - 4);
  const innerTranslateY = useTransform(smoothYInner, (val) => val - 4);

  const midTranslateX = useTransform(smoothXMid, (val) => val - 24);
  const midTranslateY = useTransform(smoothYMid, (val) => val - 24);

  const outerTranslateX = useTransform(smoothXOuter, (val) => val - 48);
  const outerTranslateY = useTransform(smoothYOuter, (val) => val - 48);

  // 3D dynamic rotational inclination mapping based on speed and delta (travel path)
  const rotateX = useSpring(0, { damping: 15, stiffness: 100 });
  const rotateY = useSpring(0, { damping: 15, stiffness: 100 });

  useEffect(() => {
    // Quick device detection – skip cursor rendering on capacitive touch screens (no mouse pointer)
    const detectDevice = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(hasTouch);
    };

    detectDevice();
    window.addEventListener('resize', detectDevice);

    if (isMobile) return;

    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      
      const x = e.clientX;
      const y = e.clientY;

      mouseX.set(x);
      mouseY.set(y);

      // Map velocity changes to 3D tilting variables to create dynamic deep perspective (rotateX, rotateY)
      const dx = x - lastX;
      const dy = y - lastY;

      // Restrict max rotation angle to 35 degrees for luxury style
      const targetRotateY = Math.max(-35, Math.min(35, dx * 0.45));
      const targetRotateX = Math.max(-35, Math.min(35, -dy * 0.45));

      rotateY.set(targetRotateY);
      rotateX.set(targetRotateX);

      lastX = x;
      lastY = y;
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    // Dynamic state delegation on generic interactive elements
    const attachInteractiveListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, select, textarea, .project-card, [onclick]'
      );

      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Initial binding and periodic checks for dynamic DOM expansions
    attachInteractiveListeners();
    const observer = new MutationObserver(attachInteractiveListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', detectDevice);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      observer.disconnect();
    };
  }, [isMobile, isVisible, rotateX, rotateY, mouseX, mouseY]);

  if (isMobile || !isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] select-none overflow-hidden mix-blend-screen">
      {/* 1. Inner core core (Direct laser pin tracking cursor) */}
      <motion.div
        style={{
          x: innerTranslateX,
          y: innerTranslateY,
        }}
        className="absolute w-2 h-2 rounded-full bg-[#e2b43b] shadow-[0_0_8px_#e2b43b]"
        animate={{
          scale: isMouseDown ? 0.7 : isHovered ? 1.6 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 15 }}
      />

      {/* 2. Middle orbit ring (3D Tilting gyroscope with glowing depth) */}
      <motion.div
        style={{
          x: midTranslateX,
          y: midTranslateY,
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: 'preserve-3d',
          perspective: 100,
        }}
        animate={{
          scale: isMouseDown ? 0.8 : isHovered ? 1.8 : 1,
          borderColor: isHovered ? '#f5d06e' : '#e2b43b',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="absolute w-12 h-12 rounded-full border border-[#e2b43b]/40 flex items-center justify-center pointer-events-none"
      >
        {/* Revolving micro-atom electron spheres inside the tilted outer orbit path */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
          className="absolute inset-0.5 border border-dashed border-white/5 rounded-full"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#e2b43b]/60 rounded-full blur-[0.5px]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#e2b43b]/45 rounded-full" />
        </motion.div>
      </motion.div>

      {/* 3. Delayed Atmospheric outer trail (Lagging nebula glow trail) */}
      <motion.div
        style={{
          x: outerTranslateX,
          y: outerTranslateY,
          backgroundImage: 'radial-gradient(circle, rgba(226,180,91,0.25) 0%, rgba(226,180,91,0) 70%)',
        }}
        animate={{
          scale: isMouseDown ? 0.6 : isHovered ? 2.5 : 1,
          opacity: isMouseDown ? 0.15 : isHovered ? 0.45 : 0.25,
        }}
        className="absolute w-24 h-24 rounded-full blur-md pointer-events-none transition-opacity duration-300"
      />
    </div>
  );
}
