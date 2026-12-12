import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Sparkles,
  Cpu,
  Layers,
} from "lucide-react";
import profileImg from "@/assets/profile-photo.jpg";
import { personalInfo } from "@/data/portfolio-data";
import { MagneticWrapper } from "@/components/motion/MotionPrimitives";
import { MediumIcon } from "@/components/icons/MediumIcon";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Cycle roles smoothly
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  // 3D Tilt for profile card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 22,
  });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(px);
    tiltY.set(py);
  };

  const handleCardLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const nameWords = personalInfo.name.split(" ");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 px-4 sm:px-6 lg:px-8"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Atmospheric Aurora Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[340px] h-[340px] md:w-[560px] md:h-[560px] rounded-full opacity-20 blur-[110px]"
          style={{
            background: "hsl(263 90% 66%)",
            top: "-8%",
            left: "-10%",
          }}
          animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] md:w-[480px] md:h-[480px] rounded-full opacity-15 blur-[100px]"
          style={{
            background: "hsl(188 94% 48%)",
            bottom: "2%",
            right: "-8%",
          }}
          animate={{ x: [0, -50, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10"
      >
        {/* Left Column: Editorial Intro */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card border border-white/10 mb-6"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-muted-foreground tracking-wide">
              {personalInfo.availability}
            </span>
          </motion.div>

          {/* Masked Staggered Name Reveal */}
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.06] mb-5">
            <span className="block text-muted-foreground/80 text-xl sm:text-2xl font-medium mb-2 tracking-normal">
              Hi, I&apos;m
            </span>
            <span className="inline-flex flex-wrap justify-center lg:justify-start gap-x-4">
              {nameWords.map((word, idx) => (
                <span key={word} className="overflow-hidden inline-block pb-1">
                  <motion.span
                    className="inline-block gradient-text"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.15 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          {/* Morphing Role Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.5 }}
            className="h-9 sm:h-10 mb-5 flex items-center justify-center lg:justify-start gap-2.5"
          >
            <span className="font-mono text-sm text-cyan-400">&gt;_</span>
            <div className="relative h-8 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalInfo.roles[roleIndex]}
                  initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -24, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-heading text-lg sm:text-2xl font-semibold text-foreground/90 whitespace-nowrap"
                >
                  {personalInfo.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.6 }}
            className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
          >
            <MagneticWrapper strength={0.2}>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-heading font-semibold text-sm sm:text-base text-white overflow-hidden shadow-[0_0_32px_hsla(263,90%,66%,0.38)] transition-transform duration-300 hover:scale-[1.02]"
                style={{ background: "var(--gradient-primary)" }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <a
                href="/Janada%20Jayathilaka.pdf"
                download="Janada_Jayathilaka.pdf"
                aria-label="Download CV"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-heading font-semibold text-sm sm:text-base glass-card text-foreground hover:text-white hover:border-white/20 transition-all duration-300"
              >
                <Download size={16} className="text-cyan-400" />
                Download CV
              </a>
            </MagneticWrapper>

            {/* Social Icon Pills */}
            <div className="flex items-center gap-2.5 ml-0 sm:ml-1">
              <MagneticWrapper strength={0.3}>
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-violet-500/50 transition-all duration-300"
                >
                  <Github size={19} />
                </a>
              </MagneticWrapper>
              <MagneticWrapper strength={0.3}>
                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-cyan-400/50 transition-all duration-300"
                >
                  <Linkedin size={19} />
                </a>
              </MagneticWrapper>
              <MagneticWrapper strength={0.3}>
                <a
                  href={personalInfo.socialLinks.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Medium"
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-emerald-400/50 transition-all duration-300"
                >
                  <MediumIcon size={20} />
                </a>
              </MagneticWrapper>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Tilt Profile Card */}
        <motion.div
          className="lg:col-span-5 flex justify-center"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 1000 }}
        >
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative w-72 h-80 sm:w-80 sm:h-96 md:w-[340px] md:h-[410px] cursor-pointer"
          >
            {/* Outer Ambient Glow */}
            <div
              className="absolute -inset-4 rounded-[2rem] opacity-55 blur-2xl -z-10 animate-pulse-glow"
              style={{ background: "var(--gradient-primary)" }}
            />

            {/* Main Glass Portrait Frame */}
            <div className="relative w-full h-full rounded-[1.75rem] p-2 glass-card border border-white/15 overflow-hidden">
              <div className="relative w-full h-full rounded-[1.35rem] overflow-hidden bg-background">
                <img
                  src={profileImg}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-top scale-[1.02] transition-transform duration-700 hover:scale-105"
                />
                {/* Bottom subtle dark gradient scrim */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-semibold text-white">
                      {personalInfo.name}
                    </p>
                    <p className="font-mono text-[11px] text-cyan-300/90">
                      {personalInfo.location}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/15 font-mono text-[11px] text-white">
                    v2.0
                  </span>
                </div>
              </div>
            </div>

            {/* Floating 3D Badge 1: AI Agents */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "translateZ(42px)" }}
              className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl glass-pill absolute -left-8 top-10 shadow-xl"
            >
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 border border-violet-400/30 flex items-center justify-center text-violet-300">
                <Sparkles size={16} />
              </div>
              <div className="text-left">
                <p className="font-heading text-xs font-semibold text-white leading-tight">
                  AI &amp; Agents
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  LangGraph · RAG
                </p>
              </div>
            </motion.div>

            {/* Floating 3D Badge 2: Full-Stack */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              style={{ transform: "translateZ(48px)" }}
              className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl glass-pill absolute -right-7 bottom-16 shadow-xl"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Layers size={16} />
              </div>
              <div className="text-left">
                <p className="font-heading text-xs font-semibold text-white leading-tight">
                  Full-Stack
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  React · Spring · Node
                </p>
              </div>
            </motion.div>

            {/* Floating 3D Micro-chip */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.1,
              }}
              style={{ transform: "translateZ(35px)" }}
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl glass-pill absolute -right-4 top-8 text-emerald-400"
            >
              <Cpu size={18} />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-white transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-7 h-10 rounded-full border border-white/15 flex items-start justify-center p-1.5"
        >
          <ArrowDown size={13} className="text-cyan-400" />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
