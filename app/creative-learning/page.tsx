'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Play,
  Star,
  Users,
  Sparkles,
  Award,
  ChevronRight,
  Briefcase,
  Heart,
  CheckCircle2,
  Zap,
  Target,
  Rocket,
  GraduationCap,
  DollarSign,
  PlayCircle,
  Menu,
  X,
} from 'lucide-react';

/* ============================================
   CREATIV - ULTRA PREMIUM REDESIGN
   Inspired by: FiiO, BOTANICA, DRIFT DESK
   ============================================ */

// ================== CUSTOM SVG ICONS (Line-Art Style) ==================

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

// ================== ANIMATIONS ==================
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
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
                <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#F2E205]" />
                </div>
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
          HERO SECTION - Massive Typography
          ============================================ */}
      <section ref={heroRef} className="relative min-h-screen pt-32 pb-20 px-6 lg:px-12 overflow-hidden">
        <div className="max-w-[1400px] mx-auto">
          {/* Main Headline - MASSIVE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h1
              className="text-[clamp(4rem,15vw,14rem)] font-black leading-[0.85] tracking-tighter text-black"
              style={{ fontFamily: "'Bebas Neue', 'Impact', 'Arial Black', sans-serif" }}
            >
              CREATIVE
              <br />
              <span className="text-[#0A0A0A]/20 [-webkit-text-stroke:2px_#0A0A0A]">LEARNING</span>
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
                The marketplace where <span className="font-semibold text-black">world-class creators</span> teach
                and <span className="font-semibold text-black">passionate learners</span> grow.
                Choose your path—build a business or learn for joy.
              </p>

              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-[#F2E205] text-black rounded-full text-lg font-bold flex items-center gap-3 group shadow-lg hover:shadow-xl transition-shadow"
                >
                  Explore Courses
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-black text-white rounded-full text-lg font-bold flex items-center gap-3 group"
                >
                  Start Teaching
                  <DollarSign className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-black text-black">50K+</div>
                  <div className="text-sm text-black/60">Active Learners</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-black">500+</div>
                  <div className="text-sm text-black/60">Courses</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-black">95%</div>
                  <div className="text-sm text-black/60">Satisfaction</div>
                </div>
              </div>
            </motion.div>

            {/* Right - Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative"
            >
              <div className="w-full max-w-[500px] mx-auto">
                <StudentIllustration />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-10 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-black/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F2E205] flex items-center justify-center">
                    <Star className="w-5 h-5 text-black" fill="black" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-black">Top Rated</div>
                    <div className="text-xs text-black/60">4.9/5 Average</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-40 right-20 w-4 h-4 bg-[#F2E205] rounded-full hidden lg:block" />
        <div className="absolute bottom-40 left-20 w-6 h-6 border-2 border-black rounded-full hidden lg:block" />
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
          STATS - Dark Bento Grid
          ============================================ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-[#0A0A0A]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <h2
                className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] text-white"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                BY THE NUMBERS
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.02 }}
                className={`p-8 rounded-3xl ${i === 0 ? 'bg-[#F2E205] text-black' : 'bg-white/5 text-white border border-white/10'
                  }`}
              >
                <div
                  className="text-[clamp(3rem,8vw,5rem)] font-black leading-none"
                  style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                >
                  {stat.value}<span className="text-[0.5em]">{stat.suffix}</span>
                </div>
                <div className={`text-lg font-bold mt-2 ${i === 0 ? 'text-black' : 'text-white'}`}>
                  {stat.label}
                </div>
                <div className={`text-sm ${i === 0 ? 'text-black/60' : 'text-white/50'}`}>
                  {stat.sublabel}
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================
          FEATURED COURSES - Clean Card Grid
          ============================================ */}
      <section id="courses" className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <div>
                <span className="text-sm font-semibold text-black/50 uppercase tracking-widest">
                  Featured Courses
                </span>
                <h2
                  className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mt-4 text-black"
                  style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
                >
                  POPULAR RIGHT NOW
                </h2>
              </div>
              <button className="flex items-center gap-2 text-black font-semibold hover:text-black/70 transition-colors group">
                View all courses
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, i) => (
              <motion.div
                key={course.id}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-3xl overflow-hidden border border-black/5 hover:border-[#F2E205] transition-colors shadow-sm hover:shadow-xl">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Category Badge */}
                    <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold ${course.category === 'Professional'
                        ? 'bg-black text-white'
                        : 'bg-[#F2E205] text-black'
                      }`}>
                      {course.category}
                    </div>

                    {/* Price */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur rounded-full text-sm font-bold text-black">
                      {course.price}
                    </div>

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-[#F2E205] flex items-center justify-center">
                        <Play className="w-6 h-6 text-black ml-1" fill="black" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-black mb-3 line-clamp-2 group-hover:text-black/80 transition-colors">
                      {course.title}
                    </h3>

                    <div className="flex items-center gap-2 mb-3">
                      <Image
                        src={course.instructorImg}
                        alt={course.instructor}
                        width={24}
                        height={24}
                        className="rounded-full"
                      />
                      <span className="text-sm text-black/60">{course.instructor}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#F2E205] text-[#F2E205]" />
                        <span className="font-semibold text-black">{course.rating}</span>
                      </div>
                      <span className="text-black/50">{course.students} students</span>
                    </div>
                  </div>
                </div>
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
          TESTIMONIALS
          ============================================ */}
      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-[#FAF9F6]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="text-sm font-semibold text-black/50 uppercase tracking-widest">
                Testimonials
              </span>
              <h2
                className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-[0.95] mt-4 text-black"
                style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
              >
                WHAT THEY SAY
              </h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-8 border border-black/5 hover:border-[#F2E205] transition-colors"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-[#F2E205] text-[#F2E205]" />
                  ))}
                </div>

                <blockquote className="text-lg text-black/80 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-xl"
                  />
                  <div>
                    <div className="font-bold text-black">{testimonial.name}</div>
                    <div className="text-black/50 text-sm">{testimonial.role}</div>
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
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F2E205] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-black" />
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
