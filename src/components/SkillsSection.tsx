import { motion } from "framer-motion";
import { useState } from "react";
import { skills, type Skill } from "@/data/portfolio-data";
import {
  SpotlightCard,
  SectionHeader,
} from "@/components/motion/MotionPrimitives";

const categories = [
  { key: "all", label: "All Stack" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "data", label: "Data Eng" },
  { key: "devops", label: "DevOps & Cloud" },
  { key: "tools", label: "AI & Tools" },
] as const;

const CATEGORY_LABELS: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  data: "Data Eng",
  devops: "DevOps & Cloud",
  tools: "AI & Tools",
  other: "Other",
};

// Icons that are pure black/dark on transparent SVGs benefit from inversion on dark cards
const DARK_ICONS = new Set(["GitHub", "LangChain", "LangGraph", "Express.js", "Apache Kafka", "Ansible"]);

const SkillIcon = ({ skill, size = "md" }: { skill: Skill; size?: "sm" | "md" }) => {
  const isDark = DARK_ICONS.has(skill.name);
  const dim = size === "sm" ? "w-5 h-5" : "w-8 h-8";
  return (
    <img
      src={skill.icon}
      alt={skill.name}
      loading="lazy"
      className={`${dim} object-contain transition-transform duration-300 group-hover:scale-110 ${
        isDark ? "invert brightness-200" : ""
      }`}
    />
  );
};

const SkillCard = ({ skill, index }: { skill: Skill; index: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.92, y: 12 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{
      delay: Math.min(index * 0.03, 0.25),
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    <SpotlightCard
      spotlightColor={`${skill.color.replace(")", ", 0.25)").replace("hsl(", "hsla(")}`}
      className="p-5 h-full cursor-default hover:-translate-y-1 transition-transform duration-300"
    >
      <div className="flex flex-col items-center justify-center gap-3.5 h-full text-center">
        <div
          className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center border border-white/10 transition-all duration-300 group-hover:border-white/20"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
          }}
        >
          <SkillIcon skill={skill} />
        </div>
        <div className="text-center">
          <p className="font-heading text-sm font-semibold text-foreground group-hover:text-white transition-colors">
            {skill.name}
          </p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70 mt-0.5">
            {CATEGORY_LABELS[skill.category]}
          </p>
        </div>
      </div>
    </SpotlightCard>
  </motion.div>
);

const MarqueeRow = ({
  items,
  reverse = false,
}: {
  items: Skill[];
  reverse?: boolean;
}) => {
  const doubled = [...items, ...items];
  return (
    <div className="group relative flex overflow-hidden marquee-mask py-2">
      <div
        className={`flex gap-3.5 shrink-0 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {doubled.map((skill, idx) => (
          <div
            key={`${skill.name}-${idx}`}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass-card border border-white/[0.08] shrink-0 hover:border-white/20 transition-colors"
          >
            <SkillIcon skill={skill} size="sm" />
            <span className="font-heading text-xs sm:text-sm font-medium text-foreground/90 whitespace-nowrap">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const half = Math.ceil(skills.length / 2);
  const rowOne = skills.slice(0, half);
  const rowTwo = skills.slice(half);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="02"
          eyebrow="Tech Stack"
          title="Skills & Technologies"
          subtitle="A battle-tested toolkit spanning modern frontends, resilient backends, DevOps, and agentic AI."
        />

        {/* Dual-Row Infinite Marquee */}
        <div className="mb-14 space-y-2.5">
          <MarqueeRow items={rowOne} />
          <MarqueeRow items={rowTwo} reverse />
        </div>

        {/* Animated Segmented Category Filter */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl glass-card border border-white/[0.08]">
            {categories.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl -z-10 shadow-md"
                      style={{ background: "var(--gradient-primary)" }}
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skills Grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {filtered.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
