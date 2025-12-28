'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Star,
  Play,
  DollarSign,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  Users,
  TrendingUp,
  Zap,
  Target,
  Award,
  BookOpen,
  Video,
  MessageCircle,
  BarChart3,
  Globe,
  Shield,
  Clock,
  Menu,
  X,
  Rocket,
} from 'lucide-react';

/* ============================================
   CREATIV - ULTRA PREMIUM REDESIGN
   Inspired by: FiiO, BOTANICA, DRIFT DESK
   ============================================ */

// ================== CUSTOM ICONS & ILLUSTRATIONS ==================

// Modern CreativLogo
const CreativLogo = ({ className = "" }: { className?: string }) => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className={className}>
    <defs>
      <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C4D4B6" />
        <stop offset="100%" stopColor="#F2E205" />
      </linearGradient>
    </defs>
    {/* Abstract C shape with spark */}
    <path
      d="M16 4 C9.4 4 4 9.4 4 16 C4 22.6 9.4 28 16 28 C18.2 28 20.2 27.4 22 26.3 L22 22.5 C20.4 23.4 18.3 24 16 24 C11.6 24 8 20.4 8 16 C8 11.6 11.6 8 16 8 C20.4 8 24 11.6 24 16 L28 16 C28 9.4 22.6 4 16 4 Z"
      fill="url(#logo-gradient)"
    />
    {/* Spark accent */}
    <path
      d="M24 12 L26 14 L28 12 L26 10 Z"
      fill="#F2E205"
    />
    <circle cx="26" cy="12" r="1.5" fill="#F2E205" opacity="0.6" />
  </svg>
);

const UploadIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <rect x="12" y="16" width="56" height="48" rx="4" />
    <path d="M40 32 L40 52" strokeWidth="2.5" />
    <path d="M32 40 L40 32 L48 40" strokeWidth="2.5" />
    <circle cx="24" cy="56" r="4" fill="currentColor" />
    <path d="M12 48 L28 48" />
  </svg>
);

const FolderIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
    <rect x="8" y="24" width="64" height="44" rx="4" stroke="currentColor" strokeWidth="2" fill="#F2E205" />
    <path d="M8 32 L8 28 C8 25.79 9.79 24 12 24 L32 24 L38 16 L68 16 C70.21 16 72 17.79 72 20 L72 24" stroke="currentColor" strokeWidth="2" />
    <rect x="16" y="36" width="24" height="4" rx="2" fill="currentColor" />
    <rect x="16" y="44" width="16" height="4" rx="2" fill="currentColor" opacity="0.5" />
  </svg>
);

const CheckEnvelopeIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <path d="M8 24 L40 44 L72 24" />
    <rect x="8" y="24" width="64" height="44" rx="4" />
    <path d="M8 24 L8 64" />
    <path d="M72 24 L72 64" />
    <circle cx="40" cy="48" r="12" fill="#C4D4B6" stroke="currentColor" strokeWidth="2" />
    <path d="M34 48 L38 52 L46 44" strokeWidth="2.5" stroke="#F2E205" />
  </svg>
);

const LayersIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
    <rect x="20" y="8" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2" fill="#F2E205" />
    <rect x="12" y="20" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2" fill="#0A0A0A" />
    <rect x="28" y="40" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2" fill="#C4D4B6" />
  </svg>
);

const BookOpenIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <path d="M40 20 L40 64" />
    <path d="M40 20 C32 16 20 16 8 20 L8 60 C20 56 32 56 40 60" />
    <path d="M40 20 C48 16 60 16 72 20 L72 60 C60 56 48 56 40 60" />
    <path d="M16 28 L32 28" strokeWidth="1.5" />
    <path d="M16 36 L32 36" strokeWidth="1.5" />
    <path d="M16 44 L28 44" strokeWidth="1.5" />
    <path d="M48 28 L64 28" strokeWidth="1.5" />
    <path d="M48 36 L64 36" strokeWidth="1.5" />
    <path d="M52 44 L64 44" strokeWidth="1.5" />
  </svg>
);

const CertificateIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
    <rect x="12" y="12" width="56" height="40" rx="4" />
    <circle cx="40" cy="32" r="12" fill="#F2E205" stroke="currentColor" strokeWidth="2" />
    <path d="M36 32 L38 34 L44 28" strokeWidth="2" />
    <path d="M32 56 L40 52 L48 56 L48 72 L40 68 L32 72 Z" fill="#F2E205" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const StudentIllustration = () => (
  <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
    {/* Desk */}
    <ellipse cx="200" cy="340" rx="160" ry="40" fill="#0A0A0A" opacity="0.1" />
    <rect x="80" y="280" width="240" height="60" rx="8" fill="#F5F5F5" stroke="#0A0A0A" strokeWidth="2" />

    {/* Laptop */}
    <rect x="140" y="240" width="120" height="80" rx="4" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="2" />
    <rect x="148" y="248" width="104" height="64" rx="2" fill="#C4D4B6" />
    <rect x="156" y="260" width="60" height="8" rx="2" fill="#0A0A0A" opacity="0.3" />
    <rect x="156" y="272" width="40" height="8" rx="2" fill="#0A0A0A" opacity="0.2" />
    <rect x="156" y="284" width="80" height="20" rx="2" fill="#F2E205" opacity="0.8" />

    {/* Person body */}
    <ellipse cx="200" cy="200" rx="40" ry="50" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="2" />

    {/* Head */}
    <circle cx="200" cy="120" r="40" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="2" />

    {/* Hair */}
    <path d="M160 110 Q160 70 200 70 Q240 70 240 110" fill="#0A0A0A" />
    <path d="M165 100 Q165 75 200 75 Q235 75 235 100" fill="#0A0A0A" />

    {/* Face */}
    <circle cx="185" cy="115" r="4" fill="#0A0A0A" />
    <circle cx="215" cy="115" r="4" fill="#0A0A0A" />
    <path d="M190 135 Q200 142 210 135" stroke="#0A0A0A" strokeWidth="2" fill="none" />

    {/* Arms */}
    <path d="M160 180 Q120 200 140 250" stroke="#0A0A0A" strokeWidth="2" fill="none" />
    <path d="M240 180 Q280 200 260 250" stroke="#0A0A0A" strokeWidth="2" fill="none" />

    {/* Floating elements */}
    <circle cx="320" cy="100" r="20" fill="#F2E205" stroke="#0A0A0A" strokeWidth="2" />
    <path d="M312 100 L328 100 M320 92 L320 108" stroke="#0A0A0A" strokeWidth="2" />

    <rect x="60" y="140" width="40" height="40" rx="8" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="2" />
    <path d="M72 160 L88 160" stroke="#F2E205" strokeWidth="3" />

    <circle cx="340" cy="200" r="15" stroke="#0A0A0A" strokeWidth="2" fill="none" strokeDasharray="4 4" />

    {/* Stars */}
    <path d="M80 80 L83 88 L92 88 L85 94 L88 102 L80 97 L72 102 L75 94 L68 88 L77 88 Z" fill="#F2E205" />
    <path d="M320 280 L322 285 L328 285 L323 289 L325 294 L320 291 L315 294 L317 289 L312 285 L318 285 Z" fill="#F2E205" />
  </svg>
);

const CreatorIllustration = () => (
  <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
    {/* Background circle */}
    <circle cx="200" cy="200" r="140" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="2" />

    {/* Camera/Recording equipment */}
    <rect x="260" y="120" width="60" height="80" rx="8" fill="#0A0A0A" stroke="#0A0A0A" strokeWidth="2" />
    <circle cx="290" cy="160" r="20" fill="#C4D4B6" stroke="#0A0A0A" strokeWidth="2" />
    <circle cx="290" cy="160" r="8" fill="#0A0A0A" />
    <rect x="270" y="210" width="40" height="20" rx="4" fill="#F2E205" stroke="#0A0A0A" strokeWidth="2" />

    {/* Person */}
    <ellipse cx="180" cy="260" rx="50" ry="60" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="2" />
    <circle cx="180" cy="160" r="50" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="2" />

    {/* Hair bun */}
    <circle cx="180" cy="100" r="25" fill="#0A0A0A" />
    <path d="M130 150 Q130 100 180 100 Q230 100 230 150" fill="#0A0A0A" />

    {/* Face */}
    <circle cx="165" cy="155" r="5" fill="#0A0A0A" />
    <circle cx="195" cy="155" r="5" fill="#0A0A0A" />
    <path d="M170 180 Q180 188 190 180" stroke="#0A0A0A" strokeWidth="2" fill="none" />

    {/* Gesture arm */}
    <path d="M130 240 Q80 220 100 170" stroke="#0A0A0A" strokeWidth="2" fill="none" />
    <circle cx="100" cy="165" r="15" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="2" />

    {/* Money/earnings icons */}
    <circle cx="100" cy="100" r="25" fill="#F2E205" stroke="#0A0A0A" strokeWidth="2" />
    <text x="100" y="108" textAnchor="middle" fill="#0A0A0A" fontSize="20" fontWeight="bold">$</text>

    <rect x="80" y="280" width="50" height="30" rx="4" fill="#F2E205" stroke="#0A0A0A" strokeWidth="2" />
    <text x="105" y="300" textAnchor="middle" fill="#0A0A0A" fontSize="14" fontWeight="bold">$$$</text>

    {/* Floating elements */}
    <path d="M300 80 L306 92 L320 92 L309 101 L313 114 L300 105 L287 114 L291 101 L280 92 L294 92 Z" fill="#F2E205" stroke="#0A0A0A" strokeWidth="1" />
    <circle cx="330" cy="300" r="12" stroke="#0A0A0A" strokeWidth="2" fill="none" strokeDasharray="4 4" />
  </svg>
);

// ================== DESIGN TOKENS ==================
const colors = {
  sage: '#C4D4B6',
  sageLight: '#D4E4C6',
  sageDark: '#A4B496',
  yellow: '#F2E205',
  yellowLight: '#F7F080',
  black: '#0A0A0A',
  charcoal: '#1A1A1A',
  cream: '#FAF9F6',
  gray: '#6B6B6B',
  lightGray: '#E8E8E8',
};

// ================== CUSTOM HOOKS ==================

// Animated counter hook for stats
function useCountUp(end: number, duration: number = 2, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(!startOnView);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (startOnView && isInView) {
      setHasStarted(true);
    }
  }, [isInView, startOnView]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // Easing function for smooth deceleration
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasStarted]);

  return { count, ref };
}

// Magnetic effect hook for buttons
function useMagneticEffect(strength: number = 0.3) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      setPosition({ x: deltaX, y: deltaY });
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return { ref, position };
}

// ================== ANIMATION VARIANTS ==================
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' }
  },
};

const letterReveal = {
  hidden: { opacity: 0, y: 50, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.05,
      ease: [0.25, 0.46, 0.45, 0.94] as const
    }
  }),
};

// ================== ANIMATED COMPONENTS ==================

// Text Scramble Effect for Headlines
function TextScramble({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const chars = '!<>-_\\/[]{}—=+*^?#________';
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView || isAnimating) return;

    setIsAnimating(true);
    let iteration = 0;
    const originalText = text;

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayText(
          originalText
            .split('')
            .map((letter, index) => {
              if (index < iteration) return originalText[index];
              if (letter === ' ') return ' ';
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        iteration += 1 / 3;

        if (iteration >= originalText.length) {
          clearInterval(interval);
          setDisplayText(originalText);
        }
      }, 30);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, text, delay, isAnimating]);

  return <span ref={ref} className={className}>{displayText}</span>;
}

// Animated Gradient Blob Background
function AnimatedGradientBlob() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Primary blob */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, #F2E205 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 40, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        initial={{ top: '-20%', right: '-10%' }}
      />

      {/* Secondary blob */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #A4B496 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 60, -40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        initial={{ bottom: '10%', left: '-5%' }}
      />

      {/* Accent blob */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, #F2E205 0%, transparent 60%)',
          filter: 'blur(50px)',
        }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -50, 30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        initial={{ top: '40%', left: '30%' }}
      />
    </div>
  );
}

// Floating Creative Icons with Parallax
function FloatingCreativeIcons() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -60]);
  const y3 = useTransform(scrollY, [0, 500], [0, -140]);
  const rotate1 = useTransform(scrollY, [0, 500], [0, 15]);
  const rotate2 = useTransform(scrollY, [0, 500], [0, -20]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Paintbrush */}
      <motion.div
        style={{ y: y1, rotate: rotate1 }}
        className="absolute top-[15%] right-[8%] hidden lg:block"
      >
        <motion.svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="35" y="10" width="10" height="50" rx="2" fill="#0A0A0A" />
          <path d="M32 60 L48 60 L44 75 Q40 80 36 75 Z" fill="#F2E205" />
          <rect x="30" y="8" width="20" height="8" rx="2" fill="#A4B496" />
        </motion.svg>
      </motion.div>

      {/* Camera */}
      <motion.div
        style={{ y: y2, rotate: rotate2 }}
        className="absolute top-[25%] left-[5%] hidden lg:block"
      >
        <motion.svg
          width="70"
          height="70"
          viewBox="0 0 70 70"
          fill="none"
          animate={{ y: [0, 8, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="10" y="20" width="50" height="35" rx="6" fill="#0A0A0A" />
          <circle cx="35" cy="37" r="12" fill="#C4D4B6" stroke="#0A0A0A" strokeWidth="2" />
          <circle cx="35" cy="37" r="6" fill="#0A0A0A" />
          <rect x="22" y="14" width="18" height="8" rx="2" fill="#0A0A0A" />
          <circle cx="52" cy="26" r="4" fill="#F2E205" />
        </motion.svg>
      </motion.div>

      {/* Pencil */}
      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[30%] right-[12%] hidden lg:block"
      >
        <motion.svg
          width="60"
          height="100"
          viewBox="0 0 60 100"
          fill="none"
          animate={{ rotate: [0, 10, 0], y: [0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="20" y="10" width="20" height="70" fill="#F2E205" />
          <polygon points="20,80 40,80 30,98" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="1" />
          <rect x="20" y="10" width="20" height="10" fill="#0A0A0A" />
          <rect x="20" y="20" width="20" height="5" fill="#C4D4B6" />
        </motion.svg>
      </motion.div>

      {/* Music Note */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[60%] left-[8%] hidden lg:block"
      >
        <motion.svg
          width="50"
          height="60"
          viewBox="0 0 50 60"
          fill="none"
          animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="15" cy="50" rx="10" ry="7" fill="#0A0A0A" />
          <rect x="23" y="10" width="4" height="42" fill="#0A0A0A" />
          <path d="M27 10 Q45 5 40 25 L27 20 Z" fill="#F2E205" />
        </motion.svg>
      </motion.div>

      {/* Palette */}
      <motion.div
        style={{ y: y1, rotate: rotate1 }}
        className="absolute bottom-[20%] left-[15%] hidden lg:block"
      >
        <motion.svg
          width="80"
          height="60"
          viewBox="0 0 80 60"
          fill="none"
          animate={{ rotate: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="40" cy="30" rx="35" ry="25" fill="#FAF9F6" stroke="#0A0A0A" strokeWidth="2" />
          <circle cx="25" cy="25" r="6" fill="#F2E205" />
          <circle cx="40" cy="18" r="5" fill="#A4B496" />
          <circle cx="55" cy="25" r="6" fill="#0A0A0A" />
          <circle cx="50" cy="38" r="5" fill="#C4D4B6" />
          <ellipse cx="20" cy="35" rx="8" ry="6" fill="none" stroke="#0A0A0A" strokeWidth="2" />
        </motion.svg>
      </motion.div>

      {/* Scattered particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: i % 3 === 0 ? '#F2E205' : i % 3 === 1 ? '#0A0A0A' : '#C4D4B6',
            top: `${15 + (i * 7) % 70}%`,
            left: `${5 + (i * 11) % 90}%`,
          }}
          animate={{
            y: [0, -20 - (i * 3), 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}

// Sketchy Hand-Drawn Underline
function SketchyUnderline({ width = '100%', color = '#F2E205', delay = 0 }: { width?: string; color?: string; delay?: number }) {
  return (
    <motion.svg
      className="absolute -bottom-2 left-0"
      style={{ width }}
      height="12"
      viewBox="0 0 200 12"
      fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      <motion.path
        d="M2 8 Q30 2 60 7 T120 5 T180 8 L198 6"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        viewport={{ once: true }}
      />
    </motion.svg>
  );
}

// 3D Tilt Card Component
function TiltCard({
  children,
  className = '',
  intensity = 15
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.15
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div
      ref={cardRef}
      className={`relative transition-transform duration-300 ease-out ${className}`}
      style={{ transform, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glare effect */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl z-20 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.4) 0%, transparent 60%)`,
          opacity: glare.opacity,
        }}
      />
      {children}
    </div>
  );
}

// Video Preview Hover Component
function VideoPreviewCard({
  imageSrc,
  videoSrc,
  alt,
  children
}: {
  imageSrc: string;
  videoSrc?: string;
  alt: string;
  children?: React.ReactNode;
}) {
  const [isHovering, setIsHovering] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isHovering) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovering]);

  return (
    <div
      className="relative aspect-[4/3] overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <Image
        src={imageSrc}
        alt={alt}
        fill
        className={`object-cover transition-all duration-700 ${isHovering ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}
      />

      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {!videoSrc && (
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br from-[#F2E205]/20 to-[#C4D4B6]/30 transition-opacity duration-500 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
        >
          <Image
            src={imageSrc}
            alt={alt}
            fill
            className="object-cover scale-110"
          />
        </motion.div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Play Button Overlay */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Play className="w-6 h-6 text-white ml-1" fill="white" />
        </motion.div>
      </motion.div>

      {children}
    </div>
  );
}



// Magnetic Button Component
function MagneticButton({
  children,
  className,
  variant = 'primary',
  onClick
}: {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'dark';
  onClick?: () => void;
}) {
  const { ref, position } = useMagneticEffect(0.4);

  const baseStyles = "relative overflow-hidden font-bold flex items-center gap-3 group transition-all duration-300";
  const variants = {
    primary: "px-8 py-4 bg-[#F2E205] text-black rounded-full text-lg hover:shadow-[0_0_30px_rgba(242,226,5,0.4)]",
    secondary: "px-8 py-4 bg-white text-black rounded-full text-lg hover:shadow-xl",
    dark: "px-8 py-4 bg-black text-white rounded-full text-lg hover:shadow-xl",
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
        }}
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />
      {children}
    </motion.button>
  );
}

// Animated Counter Display - Mount-triggered for reliability
function AnimatedCounter({
  value,
  suffix = '',
  duration = 2.5,
  className,
  delay = 0
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
  delay?: number;
}) {
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Ensure we're client-side
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const timeoutId = setTimeout(() => {
      let startTime: number | null = null;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);

        // Easing function for smooth deceleration
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.floor(easeOutQuart * value);
        setCount(currentValue);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(value); // Ensure final value is exact
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => {
        if (animationFrame) cancelAnimationFrame(animationFrame);
      };
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [mounted, value, duration, delay]);

  return (
    <div className={className} style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}>
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay / 1000, ease: 'easeOut' }}
      >
        {count}
      </motion.span>
      <span className="text-[0.5em]">{suffix}</span>
    </div>
  );
}



// ================== DATA ==================
const features = [
  {
    icon: UploadIcon,
    label: 'Upload your creative work',
    title: 'Share Skills',
    description: 'Share your expertise with learners worldwide',
  },
  {
    icon: FolderIcon,
    label: 'Organize your learning',
    title: 'My Courses',
    description: 'Access all your enrolled courses in one place',
  },
  {
    icon: CheckEnvelopeIcon,
    label: 'Track your achievements',
    title: 'Progress Tracking',
    description: 'Monitor your learning journey with detailed insights',
  },
  {
    icon: LayersIcon,
    label: 'Secure & reliable',
    title: 'Learn Safely',
    description: 'Enterprise-grade security for your content',
  },
];

const featuredCourses = [
  {
    id: 1,
    title: 'Brand Identity Masterclass',
    category: 'Professional',
    image: '/static/images/backdrop-20.webp',
    instructor: 'Sarah Chen',
    instructorImg: '/static/images/people/1.webp',
    students: '2,847',
    rating: 4.9,
    price: '$199',
  },
  {
    id: 2,
    title: 'Watercolor for Calm Minds',
    category: 'Hobby',
    image: '/static/images/backdrop-7.webp',
    instructor: 'Marcus Rivera',
    instructorImg: '/static/images/people/5.webp',
    students: '5,621',
    rating: 4.8,
    price: '$49',
  },
  {
    id: 3,
    title: 'Launch Your Design Agency',
    category: 'Professional',
    image: '/static/images/backdrop-15.webp',
    instructor: 'Emma Thompson',
    instructorImg: '/static/images/people/8.webp',
    students: '1,893',
    rating: 4.9,
    price: '$299',
  },
  {
    id: 4,
    title: 'Street Photography Basics',
    category: 'Hobby',
    image: '/static/images/backdrop-6.webp',
    instructor: 'Alex Kim',
    instructorImg: '/static/images/people/3.webp',
    students: '3,412',
    rating: 4.7,
    price: 'Free',
  },
];

const creators = [
  {
    name: 'Sarah Chen',
    title: 'Brand Designer',
    image: '/static/images/people/1.webp',
    earnings: '$127K',
    students: '8,400+',
    courses: 12,
  },
  {
    name: 'Marcus Rivera',
    title: 'Fine Artist',
    image: '/static/images/people/5.webp',
    earnings: '$89K',
    students: '12,000+',
    courses: 8,
  },
  {
    name: 'Emma Thompson',
    title: 'Agency Owner',
    image: '/static/images/people/8.webp',
    earnings: '$234K',
    students: '5,200+',
    courses: 6,
  },
];

const testimonials = [
  {
    quote: "Creativ transformed my passion into a six-figure business. The Professional track gave me everything I needed.",
    name: 'Alex Martinez',
    role: 'Founder, Studio AM',
    image: '/static/images/people/7.webp',
  },
  {
    quote: "I just wanted to learn watercolor for fun. No pressure, no business talk. The Hobby track is perfect for that.",
    name: 'Jennifer Park',
    role: 'Hobbyist Artist',
    image: '/static/images/people/9.webp',
  },
  {
    quote: "As a creator, I've earned over $200K teaching what I love. The platform handles everything.",
    name: 'David Kim',
    role: 'Photography Instructor',
    image: '/static/images/people/11.webp',
  },
];

const stats = [
  { value: '10', suffix: '%', label: 'Platform fee', sublabel: 'Creators keep 90%' },
  { value: '100', suffix: '%', label: 'Your content', sublabel: 'Full ownership' },
  { value: '50', suffix: 'K+', label: 'Active learners', sublabel: 'Growing daily' },
  { value: '24', suffix: '/7', label: 'Support', sublabel: 'Always here' },
];

const categories = ['DESIGN', 'PHOTOGRAPHY', 'ILLUSTRATION', 'MUSIC', 'WRITING', 'CRAFTS', 'VIDEO', 'ANIMATION'];

// ================== COMPONENTS ==================

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MarqueeText({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div className="overflow-hidden py-6">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      >
        {[...Array(2)].map((_, setIndex) => (
          <div key={setIndex} className="flex">
            {items.map((item, i) => (
              <span
                key={`${setIndex}-${i}`}
                className={`text-[clamp(2rem,5vw,4rem)] font-black tracking-tight mx-8 flex items-center gap-6 ${dark ? 'text-white' : 'text-black'}`}
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                {item}
                <span className="text-[#F2E205] text-2xl">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ================== MAIN PAGE ==================
export default function CreativLandingPage() {
  const [activeTrack, setActiveTrack] = useState<'student' | 'creator'>('student');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef(null);

  return (
    <div className="min-h-screen bg-[#C4D4B6] overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ============================================
          NAVIGATION - Clean Minimal
          ============================================ */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-4">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-white/80 backdrop-blur-xl border border-black/5 rounded-full px-6 py-3 shadow-lg">
            <div className="flex items-center justify-between">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2"
              >
                <CreativLogo />
                <span className="text-xl font-black tracking-tight text-black">CREATIV</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="hidden md:flex items-center gap-8"
              >
                <Link href="#courses" className="text-sm font-medium text-black/70 hover:text-black transition-colors">
                  Courses
                </Link>
                <Link href="#tracks" className="text-sm font-medium text-black/70 hover:text-black transition-colors">
                  Tracks
                </Link>
                <Link href="#creators" className="text-sm font-medium text-black/70 hover:text-black transition-colors">
                  Teach
                </Link>
                <Link href="#" className="text-sm font-medium text-black/70 hover:text-black transition-colors">
                  Pricing
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                <button className="hidden sm:block px-4 py-2 text-sm font-semibold text-black hover:bg-black/5 rounded-full transition-colors">
                  Sign In
                </button>
                <button className="px-5 py-2.5 bg-black text-white rounded-full text-sm font-semibold hover:bg-black/80 transition-all">
                  Get Started
                </button>
                <button
                  className="md:hidden p-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </nav>

      {/* ============================================
          HERO SECTION - ULTRA DRAMATIC TRANSFORMATION
          ============================================ */}
      <section ref={heroRef} className="relative min-h-screen pt-32 pb-20 px-6 lg:px-12 overflow-hidden">
        {/* Animated Gradient Background */}
        <AnimatedGradientBlob />

        {/* Floating Creative Icons with Parallax */}
        <FloatingCreativeIcons />

        <div className="max-w-[1400px] mx-auto relative z-10">
          {/* Main Headline - MASSIVE with TextScramble */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h1
              className="text-[clamp(4rem,15vw,14rem)] font-black leading-[0.85] tracking-tighter"
              style={{ fontFamily: "'Bebas Neue', 'Impact', 'Arial Black', sans-serif" }}
            >
              <span className="relative inline-block text-black">
                <TextScramble text="CREATIVE" delay={200} />
                <SketchyUnderline delay={1.2} />
              </span>
              <br />
              <span className="relative inline-block text-[#0A0A0A]/20 [-webkit-text-stroke:2px_#0A0A0A]">
                <TextScramble text="LEARNING" delay={600} />
              </span>
            </h1>
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            {/* Left - Description */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-8"
            >
              <p className="text-xl md:text-2xl text-black/70 max-w-lg leading-relaxed">
                The marketplace where{' '}
                <motion.span
                  className="font-semibold text-black relative inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  world-class creators
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F2E205]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.5, duration: 0.6 }}
                  />
                </motion.span>{' '}
                teach and{' '}
                <motion.span
                  className="font-semibold text-black relative inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  passionate learners
                  <motion.span
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F2E205]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.8, duration: 0.6 }}
                  />
                </motion.span>{' '}
                grow. Choose your path—build a business or learn for joy.
              </p>

              <div className="flex flex-wrap gap-4">
                <MagneticButton variant="primary">
                  Explore Courses
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </MagneticButton>

                <MagneticButton variant="dark">
                  Start Teaching
                  <DollarSign className="w-5 h-5" />
                </MagneticButton>
              </div>

              {/* Quick Stats - Animated */}
              <div className="flex gap-8 pt-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="group cursor-default"
                >
                  <motion.div
                    className="text-3xl font-black text-black"
                    whileHover={{ scale: 1.1, color: '#F2E205' }}
                  >
                    <AnimatedCounter value={50} suffix="K+" duration={2} className="text-3xl font-black" />
                  </motion.div>
                  <div className="text-sm text-black/60 group-hover:text-black transition-colors">Active Learners</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="group cursor-default"
                >
                  <motion.div
                    className="text-3xl font-black text-black"
                    whileHover={{ scale: 1.1, color: '#F2E205' }}
                  >
                    <AnimatedCounter value={500} suffix="+" duration={2.2} className="text-3xl font-black" />
                  </motion.div>
                  <div className="text-sm text-black/60 group-hover:text-black transition-colors">Courses</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="group cursor-default"
                >
                  <motion.div
                    className="text-3xl font-black text-black"
                    whileHover={{ scale: 1.1, color: '#F2E205' }}
                  >
                    <AnimatedCounter value={95} suffix="%" duration={2.4} className="text-3xl font-black" />
                  </motion.div>
                  <div className="text-sm text-black/60 group-hover:text-black transition-colors">Satisfaction</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right - Illustration with enhanced floating elements */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative"
            >
              <motion.div
                className="w-full max-w-[500px] mx-auto"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <StudentIllustration />
              </motion.div>

              {/* Floating badge - enhanced */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { delay: 1 },
                  scale: { delay: 1 },
                  y: { duration: 4, repeat: Infinity }
                }}
                className="absolute top-10 -left-4 bg-white/90 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-black/5"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-10 h-10 rounded-xl bg-[#F2E205] flex items-center justify-center"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Star className="w-5 h-5 text-black" fill="black" />
                  </motion.div>
                  <div>
                    <div className="text-sm font-bold text-black">Top Rated</div>
                    <div className="text-xs text-black/60">4.9/5 Average</div>
                  </div>
                </div>
              </motion.div>

              {/* New floating badge - Students Online */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, y: [0, 8, 0] }}
                transition={{
                  opacity: { delay: 1.2 },
                  scale: { delay: 1.2 },
                  y: { duration: 5, repeat: Infinity }
                }}
                className="absolute bottom-20 -right-4 bg-black rounded-2xl p-4 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-400 animate-ping" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">2,847 Online</div>
                    <div className="text-xs text-white/60">Learning right now</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-black/30 flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-black/60"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* ============================================
          MARQUEE - Categories
          ============================================ */}
      <section className="py-2 bg-black overflow-hidden">
        <MarqueeText items={categories} dark />
      </section>

      {/* ============================================
          FEATURES - Bento Grid with Line-Art Icons
          ============================================ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="mb-16">
              <span className="text-sm font-semibold text-black/50 uppercase tracking-widest">
                Platform Features
              </span>
              <h2
                className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mt-4 text-black"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                EVERYTHING YOU NEED
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <div className="bg-[#E8E8E8] rounded-3xl p-6 h-full border-2 border-transparent hover:border-[#F2E205] transition-colors">
                  {/* Icon */}
                  <div className="w-20 h-20 mb-6 text-black group-hover:text-[#F2E205] transition-colors">
                    <feature.icon />
                  </div>

                  {/* Label */}
                  <p className="text-xs text-black/50 mb-2 uppercase tracking-wider">
                    {feature.label}
                  </p>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-black mb-2">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-black/60">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================
          DUAL TRACKS - Split Design
          ============================================ */}
      <section id="tracks" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#C4D4B6]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-black/50 uppercase tracking-widest">
                Two Paths, One Platform
              </span>
              <h2
                className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mt-4 text-black"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                CHOOSE YOUR JOURNEY
              </h2>
            </motion.div>
          </AnimatedSection>

          {/* Track Toggle */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex p-1.5 bg-black rounded-full">
              <button
                onClick={() => setActiveTrack('student')}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${activeTrack === 'student'
                  ? 'bg-[#F2E205] text-black'
                  : 'text-white/70 hover:text-white'
                  }`}
              >
                <GraduationCap className="w-4 h-4 inline mr-2" />
                For Learners
              </button>
              <button
                onClick={() => setActiveTrack('creator')}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${activeTrack === 'creator'
                  ? 'bg-[#F2E205] text-black'
                  : 'text-white/70 hover:text-white'
                  }`}
              >
                <DollarSign className="w-4 h-4 inline mr-2" />
                For Creators
              </button>
            </div>
          </div>

          {/* Track Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {activeTrack === 'student' ? (
                <>
                  <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-semibold">
                      <Rocket className="w-4 h-4" />
                      Learn from the best
                    </div>

                    <h3
                      className="text-4xl md:text-5xl font-black text-black"
                      style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                    >
                      STUDENT TRACK
                    </h3>

                    <p className="text-xl text-black/70">
                      Access 500+ curated courses from industry experts.
                      Choose between Professional business skills or Hobby learning for personal joy.
                    </p>

                    <ul className="space-y-4">
                      {['Professional & Hobby tracks', 'Learn at your own pace', 'Community support', 'Certificates on completion'].map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-[#F2E205] flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-black" />
                          </div>
                          <span className="text-black/80 font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="px-8 py-4 bg-black text-white rounded-full text-lg font-bold flex items-center gap-2 group">
                      Browse Courses
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="relative">
                    <div className="w-full max-w-[450px] mx-auto">
                      <StudentIllustration />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F2E205] text-black rounded-full text-sm font-semibold">
                      <DollarSign className="w-4 h-4" />
                      Earn what you deserve
                    </div>

                    <h3
                      className="text-4xl md:text-5xl font-black text-black"
                      style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                    >
                      CREATOR TRACK
                    </h3>

                    <p className="text-xl text-black/70">
                      Share your expertise with thousands of eager learners.
                      We handle the tech, payments, and marketing—you focus on teaching.
                    </p>

                    <ul className="space-y-4">
                      {['Keep 90% of revenue', 'Built-in audience', 'Professional tools', 'Analytics dashboard'].map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-[#F2E205] flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-black" />
                          </div>
                          <span className="text-black/80 font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button className="px-8 py-4 bg-[#F2E205] text-black rounded-full text-lg font-bold flex items-center gap-2 group">
                      Start Teaching
                      <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                    </button>
                  </div>

                  <div className="relative">
                    <div className="w-full max-w-[450px] mx-auto">
                      <CreatorIllustration />
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ============================================
          STATS - Dark Bento Grid with ANIMATED COUNTERS
          ============================================ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-[#0A0A0A] relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#F2E205]/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#C4D4B6]/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <h2
                className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] text-white relative inline-block"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                BY THE NUMBERS
                <SketchyUnderline color="#F2E205" delay={0.5} />
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`relative p-8 rounded-3xl overflow-hidden group cursor-default ${i === 0
                  ? 'bg-[#F2E205] text-black shadow-[0_0_60px_rgba(242,226,5,0.3)]'
                  : 'bg-white/5 text-white border border-white/10 hover:border-[#F2E205]/50'
                  }`}
              >
                {/* Animated glow on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: i === 0
                      ? 'radial-gradient(circle at center, rgba(255,255,255,0.3) 0%, transparent 70%)'
                      : 'radial-gradient(circle at center, rgba(242,226,5,0.15) 0%, transparent 70%)',
                  }}
                />

                {/* Circular progress ring (decorative) */}
                <svg className="absolute top-4 right-4 w-12 h-12 opacity-20 group-hover:opacity-40 transition-opacity" viewBox="0 0 40 40">
                  <motion.circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke={i === 0 ? '#0A0A0A' : '#F2E205'}
                    strokeWidth="2"
                    strokeDasharray="100"
                    initial={{ strokeDashoffset: 100 }}
                    whileInView={{ strokeDashoffset: 0 }}
                    transition={{ duration: 2, delay: i * 0.2 }}
                    viewport={{ once: true }}
                  />
                </svg>

                <div className="relative z-10">
                  <AnimatedCounter
                    value={parseInt(stat.value)}
                    suffix={stat.suffix}
                    duration={2 + i * 0.3}
                    className="text-[clamp(3rem,8vw,5rem)] font-black leading-none"
                  />
                  <motion.div
                    className={`text-lg font-bold mt-2 ${i === 0 ? 'text-black' : 'text-white'}`}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {stat.label}
                  </motion.div>
                  <motion.div
                    className={`text-sm ${i === 0 ? 'text-black/60' : 'text-white/50'}`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {stat.sublabel}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================
          FEATURED COURSES - 3D TILT CARDS
          ============================================ */}
      <section id="courses" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF9F6] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-20 right-10 w-32 h-32 border-2 border-black/5 rounded-full hidden lg:block" />
        <div className="absolute bottom-20 left-10 w-20 h-20 bg-[#F2E205]/10 rounded-full hidden lg:block" />

        <div className="max-w-[1400px] mx-auto relative z-10">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div>
                <span className="text-sm font-semibold text-black/50 uppercase tracking-widest">
                  Featured Courses
                </span>
                <h2
                  className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mt-4 text-black relative inline-block"
                  style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                >
                  POPULAR RIGHT NOW
                  <SketchyUnderline delay={0.3} />
                </h2>
              </div>
              <MagneticButton variant="dark" className="!py-3 !px-6 !text-sm">
                View all courses
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, i) => (
              <motion.div
                key={course.id}
                variants={fadeUp}
                className="group cursor-pointer"
              >
                <TiltCard className="h-full" intensity={10}>
                  <div className="bg-white rounded-3xl overflow-hidden border-2 border-transparent group-hover:border-[#F2E205] transition-all duration-300 shadow-sm group-hover:shadow-2xl h-full">
                    {/* Video Preview Card */}
                    <VideoPreviewCard
                      imageSrc={course.image}
                      alt={course.title}
                    >
                      {/* Category Badge */}
                      <motion.div
                        className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold z-10 ${course.category === 'Professional'
                          ? 'bg-black text-white'
                          : 'bg-[#F2E205] text-black'
                          }`}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                      >
                        {course.category}
                      </motion.div>

                      {/* Price Badge */}
                      <motion.div
                        className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-xl rounded-full text-sm font-bold text-black z-10 shadow-lg"
                        whileHover={{ scale: 1.05 }}
                      >
                        {course.price}
                      </motion.div>
                    </VideoPreviewCard>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-black mb-3 line-clamp-2 group-hover:text-black/80 transition-colors">
                        {course.title}
                      </h3>

                      {/* Instructor with floating effect */}
                      <div className="flex items-center gap-2 mb-3">
                        <motion.div
                          className="relative"
                          whileHover={{ scale: 1.1 }}
                        >
                          <Image
                            src={course.instructorImg}
                            alt={course.instructor}
                            width={28}
                            height={28}
                            className="rounded-full border-2 border-[#F2E205]"
                          />
                          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
                        </motion.div>
                        <span className="text-sm text-black/60 font-medium">{course.instructor}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-1">
                          <motion.div
                            animate={{ rotate: [0, 15, -15, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                          >
                            <Star className="w-4 h-4 fill-[#F2E205] text-[#F2E205]" />
                          </motion.div>
                          <span className="font-bold text-black">{course.rating}</span>
                        </div>
                        <span className="text-black/50">{course.students} students</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================
          CREATOR SPOTLIGHT
          ============================================ */}
      <section id="creators" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#C4D4B6]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-black/50 uppercase tracking-widest">
                Creator Spotlight
              </span>
              <h2
                className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mt-4 text-black"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                TOP CREATORS
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid md:grid-cols-3 gap-6 mb-12">
            {creators.map((creator, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-6 text-center border border-black/5 hover:border-[#F2E205] transition-colors"
              >
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <Image
                    src={creator.image}
                    alt={creator.name}
                    fill
                    className="object-cover rounded-2xl"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-[#F2E205] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-black" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-black">{creator.name}</h3>
                <p className="text-black/60 mb-4">{creator.title}</p>

                <div className="grid grid-cols-3 gap-4 p-4 bg-[#F5F5F5] rounded-xl">
                  <div>
                    <div className="text-xl font-black text-[#0A0A0A]">{creator.earnings}</div>
                    <div className="text-xs text-black/50">Earned</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-black">{creator.students}</div>
                    <div className="text-xs text-black/50">Students</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-black">{creator.courses}</div>
                    <div className="text-xs text-black/50">Courses</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>

          {/* CTA */}
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-black rounded-full p-2">
                <div className="px-6 py-2 text-white">
                  <span className="font-semibold">Ready to start teaching?</span>
                  <span className="text-white/60 ml-2">Keep 90% of revenue</span>
                </div>
                <button className="px-6 py-3 bg-[#F2E205] text-black rounded-full font-bold flex items-center gap-2 group">
                  Apply Now
                  <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                </button>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================
          TESTIMONIALS - ENHANCED
          ============================================ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF9F6] relative overflow-hidden">
        {/* Decorative background quote */}
        <div className="absolute top-10 left-10 text-[20rem] font-serif text-black/[0.02] leading-none pointer-events-none hidden lg:block">"</div>
        <div className="absolute bottom-10 right-10 text-[20rem] font-serif text-black/[0.02] leading-none rotate-180 pointer-events-none hidden lg:block">"</div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-black/50 uppercase tracking-widest">
                Testimonials
              </span>
              <h2
                className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mt-4 text-black relative inline-block"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                WHAT THEY SAY
                <SketchyUnderline delay={0.3} />
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group"
              >
                <div className="bg-white rounded-3xl p-8 border-2 border-transparent group-hover:border-[#F2E205] transition-all duration-300 shadow-sm group-hover:shadow-2xl h-full">
                  {/* Floating quote mark */}
                  <motion.div
                    className="absolute -top-4 -left-2 text-6xl font-serif text-[#F2E205] opacity-50 group-hover:opacity-100 transition-opacity"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 0.5 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    "
                  </motion.div>

                  {/* Animated star rating */}
                  <div className="flex mb-4 gap-1">
                    {[...Array(5)].map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        transition={{
                          delay: 0.3 + j * 0.08,
                          type: 'spring',
                          stiffness: 200
                        }}
                        viewport={{ once: true }}
                      >
                        <Star className="w-5 h-5 fill-[#F2E205] text-[#F2E205]" />
                      </motion.div>
                    ))}
                  </div>

                  <blockquote className="text-lg text-black/80 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex items-center gap-3">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={52}
                        height={52}
                        className="rounded-xl border-2 border-[#F2E205]"
                      />
                      <motion.div
                        className="absolute inset-0 rounded-xl border-2 border-[#F2E205]"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                    <div>
                      <div className="font-bold text-black">{testimonial.name}</div>
                      <div className="text-black/50 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================
          FINAL CTA
          ============================================ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-[#0A0A0A] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-[#F2E205] blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-[#C4D4B6] blur-3xl" />
        </div>

        <div className="max-w-[1000px] mx-auto relative z-10 text-center">
          <AnimatedSection>
            <motion.div variants={fadeUp}>
              <h2
                className="text-[clamp(2.5rem,8vw,6rem)] font-black leading-[0.9] mb-8"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                <span className="text-white">READY TO START YOUR</span>
                <br />
                <span className="text-[#F2E205]">CREATIVE JOURNEY?</span>
              </h2>

              <p className="text-xl text-white/60 max-w-xl mx-auto mb-10">
                Join thousands of learners and creators who are already transforming their lives through creativity.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-5 bg-[#F2E205] text-black rounded-full text-lg font-bold flex items-center gap-3 group"
                >
                  Start Learning Free
                  <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-5 bg-white text-black rounded-full text-lg font-bold flex items-center gap-3 group"
                >
                  Become a Creator
                  <Sparkles className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================
          FOOTER
          ============================================ */}
      <footer className="py-16 px-6 lg:px-12 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#F2E205] flex items-center justify-center p-2">
                  <CreativLogo className="w-full h-full" />
                </div>
                <span
                  className="text-2xl font-black text-white"
                  style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                >
                  CREATIV
                </span>
              </div>
              <p className="text-white/50 max-w-sm mb-6">
                The creative skills marketplace where creators teach and learners grow. Your journey starts here.
              </p>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 bg-white/5 border border-white/10 rounded-full text-white placeholder-white/40 focus:outline-none focus:border-[#F2E205]/50"
                />
                <button className="px-6 py-3 bg-[#F2E205] text-black rounded-full font-bold hover:bg-[#F2E205]/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-white mb-4">Platform</h4>
              <ul className="space-y-3 text-white/50">
                {['Browse Courses', 'For Creators', 'Pricing', 'Enterprise'].map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-3 text-white/50">
                {['About', 'Blog', 'Careers', 'Contact'].map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
            <span>© {new Date().getFullYear()} Creativ. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
