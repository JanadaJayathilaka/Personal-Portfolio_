import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Sparkles,
  Rocket,
  Cpu,
  MapPin,
  Mail,
} from "lucide-react";
import { personalInfo, projects, skills } from "@/data/portfolio-data";
import {
  SpotlightCard,
  SectionHeader,
  CountUp,
} from "@/components/motion/MotionPrimitives";

const highlights = [
  {
    icon: Code2,
    title: "Clean Architecture",
    desc: "Maintainable, type-safe full-stack systems built to scale.",
    color: "hsla(263, 90%, 66%, 0.22)",
    iconColor: "text-violet-400",
  },
  {
    icon: Sparkles,
    title: "AI & Multi-Agents",
    desc: "RAG pipelines, LangGraph workflows, and autonomous LLM apps.",
    color: "hsla(188, 94%, 48%, 0.22)",
    iconColor: "text-cyan-400",
  },
  {
    icon: Rocket,
    title: "High Performance",
    desc: "Snappy UIs, microservices, and automated CI/CD pipelines.",
    color: "hsla(160, 84%, 45%, 0.2)",
    iconColor: "text-emerald-400",
  },
  {
    icon: Cpu,
    title: "Problem Solver",
    desc: "Turning complex product ideas into intuitive user experiences.",
    color: "hsla(38, 92%, 55%, 0.2)",
    iconColor: "text-amber-400",
  },
];

const stats = [
  { value: projects.length, suffix: "+", label: "Shipped Projects" },
  { value: skills.length, suffix: "+", label: "Technologies" },
  { value: 1, suffix: "+", label: "Years Building" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="01"
          eyebrow="Get To Know Me"
          title="About Me"
          subtitle="Bridging full-stack engineering with modern AI workflows to ship fast, resilient, and memorable products."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bio Card (spans 7 cols) */}
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SpotlightCard className="p-7 md:p-8 h-full">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <p className="text-foreground/90 text-base md:text-lg leading-relaxed mb-6">
                    {personalInfo.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-white/[0.07]">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-white/[0.04] border border-white/[0.08] text-foreground/90">
                    <MapPin size={14} className="text-violet-400" />
                    {personalInfo.location}
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-white/[0.04] border border-white/[0.08] text-foreground/90 hover:border-cyan-400/40 hover:text-white transition-colors"
                  >
                    <Mail size={14} className="text-cyan-400" />
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Metrics + Status Card (spans 5 cols) */}
          <motion.div
            className="md:col-span-5 flex flex-col gap-5"
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SpotlightCard
              spotlightColor="hsla(188, 94%, 48%, 0.18)"
              className="p-7 flex-1 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Highlights
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Open to Work
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5 text-center"
                  >
                    <p className="font-heading text-2xl sm:text-3xl font-bold gradient-text-accent">
                      <CountUp to={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs text-muted-foreground leading-relaxed">
                Focused on full-stack SaaS, agentic AI systems, and cloud-native
                Spring Boot &amp; Node.js backends.
              </p>
            </SpotlightCard>
          </motion.div>

          {/* 4 Pillar Cards across full 12 cols */}
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              className="sm:col-span-6 md:col-span-3"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
            >
              <SpotlightCard
                spotlightColor={item.color}
                className="p-6 h-full hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="flex flex-col items-center text-center h-full">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-white/[0.05] border border-white/[0.09] flex items-center justify-center mb-4">
                    <item.icon size={22} className={item.iconColor} />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-foreground mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
