import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio-data";
import { MagneticWrapper } from "@/components/motion/MotionPrimitives";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);

      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const id = navLinks[i].href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none"
    >
      <div
        className={`max-w-5xl mx-auto pointer-events-auto transition-all duration-500 rounded-2xl ${
          scrolled
            ? "glass-pill px-4 sm:px-5 py-2.5"
            : "bg-transparent px-2 py-3 border border-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <MagneticWrapper strength={0.18}>
            <a
              href="#home"
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center font-heading font-bold text-sm text-white shadow-lg transition-transform duration-300 group-hover:scale-105"
                style={{ background: "var(--gradient-primary)" }}
              >
                {personalInfo.initials}
              </span>
              <span className="font-heading font-semibold text-base tracking-tight text-foreground hidden sm:inline">
                Janada<span className="text-cyan-400">.</span>
              </span>
            </a>
          </MagneticWrapper>

          {/* Desktop Floating Nav */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  className={`relative px-4 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg bg-white/[0.09] border border-white/[0.12] -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <MagneticWrapper strength={0.2} className="hidden md:inline-block">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-heading font-semibold text-white transition-all duration-300 hover:brightness-110 shadow-[0_0_24px_hsla(263,90%,66%,0.35)]"
                style={{ background: "var(--gradient-primary)" }}
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} />
              </a>
            </MagneticWrapper>

            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-10 h-10 rounded-xl glass-card flex items-center justify-center text-foreground hover:text-white transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden max-w-5xl mx-auto mt-2.5 glass-pill rounded-2xl p-4 pointer-events-auto"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => {
                      setActiveSection(link.href);
                      setIsOpen(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-muted-foreground hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 px-4 py-2.5 rounded-xl text-sm font-heading font-semibold text-white text-center flex items-center justify-center gap-1.5"
                style={{ background: "var(--gradient-primary)" }}
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
