import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo, navLinks } from "@/data/portfolio-data";
import { MagneticWrapper } from "@/components/motion/MotionPrimitives";
import { MediumIcon } from "@/components/icons/MediumIcon";

const Footer = () => (
  <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.07] bg-background/60 backdrop-blur-md">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center font-heading font-bold text-sm text-white"
            style={{ background: "var(--gradient-primary)" }}
          >
            {personalInfo.initials}
          </span>
          <div>
            <p className="font-heading font-semibold text-sm text-white leading-tight">
              {personalInfo.name}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              {personalInfo.title}
            </p>
          </div>
        </a>

        {/* Quick Nav */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Socials */}
        <div className="flex items-center gap-2.5">
          <MagneticWrapper strength={0.25}>
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/20 transition-colors"
            >
              <Github size={16} />
            </a>
          </MagneticWrapper>
          <MagneticWrapper strength={0.25}>
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/20 transition-colors"
            >
              <Linkedin size={16} />
            </a>
          </MagneticWrapper>
          <MagneticWrapper strength={0.25}>
            <a
              href={personalInfo.socialLinks.medium}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium"
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/20 transition-colors"
            >
              <MediumIcon size={17} />
            </a>
          </MagneticWrapper>
          <MagneticWrapper strength={0.25}>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/20 transition-colors"
            >
              <Mail size={16} />
            </a>
          </MagneticWrapper>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <motion.p
          className="text-muted-foreground text-xs sm:text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} {personalInfo.name}. Crafted with React,
          Tailwind &amp; Framer Motion.
        </motion.p>

        <MagneticWrapper strength={0.25}>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl glass-card text-xs font-mono text-muted-foreground hover:text-white hover:border-white/20 transition-colors"
          >
            Back to top
            <ArrowUp size={13} className="text-cyan-400" />
          </a>
        </MagneticWrapper>
      </div>
    </div>
  </footer>
);

export default Footer;
