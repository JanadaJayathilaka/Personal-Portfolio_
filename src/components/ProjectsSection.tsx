import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Sparkles,
  X,
  ArrowUpRight,
  Eye,
} from "lucide-react";
import { projects, type Project } from "@/data/portfolio-data";
import {
  SpotlightCard,
  SectionHeader,
} from "@/components/motion/MotionPrimitives";

const projectFilters = [
  { key: "all", label: "All Projects" },
  { key: "ai", label: "AI & Agents" },
  { key: "data", label: "Data Engineering" },
  { key: "fullstack", label: "Full-Stack" },
  { key: "devops", label: "DevOps & Microservices" },
] as const;

const ProjectCard = ({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) => {
  const spotlightColor = project.color
    .replace(")", ", 0.2)")
    .replace("hsl(", "hsla(");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: Math.min(index * 0.07, 0.35),
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <SpotlightCard
        spotlightColor={spotlightColor}
        className="h-full hover:-translate-y-1.5 transition-transform duration-300"
      >
        <div className="flex flex-col h-full">
        {/* Image Container */}
        <div
          onClick={() => onSelect(project)}
          className="relative h-52 sm:h-56 overflow-hidden cursor-pointer bg-muted/40"
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${
              project.imageFit === "contain"
                ? "object-contain p-8 bg-[#0b1220]"
                : "object-cover"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent opacity-90" />

          {/* Top badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
            {project.featured ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-violet-500/25 border border-violet-400/40 text-violet-200 backdrop-blur-md">
                <Sparkles size={11} />
                Featured
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider bg-black/50 border border-white/10 text-white/80 backdrop-blur-md">
                {project.category}
              </span>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project);
              }}
              aria-label={`Inspect ${project.title}`}
              className="w-8 h-8 rounded-full bg-black/50 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/80 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20 hover:text-white"
            >
              <Eye size={14} />
            </button>
          </div>

          {/* Floating quick links on hover */}
          <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} GitHub repository`}
                className="w-9 h-9 rounded-xl bg-black/65 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/90 hover:text-white hover:border-white/40 hover:scale-105 transition-all"
              >
                <Github size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} live demo`}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-lg hover:scale-105 transition-all"
                style={{ background: "var(--gradient-primary)" }}
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            <h3
              onClick={() => onSelect(project)}
              className="font-heading text-lg sm:text-xl font-bold text-foreground group-hover:text-white transition-colors mb-2.5 cursor-pointer flex items-start justify-between gap-2"
            >
              <span>{project.title}</span>
              <ArrowUpRight
                size={18}
                className="shrink-0 mt-1 text-muted-foreground group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-2">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
            {project.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white/[0.04] border border-white/[0.08] text-foreground/80"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 5 && (
              <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/[0.04] border border-white/[0.08] text-cyan-400">
                +{project.tags.length - 5}
              </span>
            )}
          </div>
        </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Production-grade AI platforms, full-stack web apps, and distributed microservices architectures."
        />

        {/* Filter Bar */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl glass-card border border-white/[0.08]">
            {projectFilters.map((filter) => {
              const active = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`relative px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl -z-10 shadow-md"
                      style={{ background: "var(--gradient-primary)" }}
                    />
                  )}
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={i}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl glass-pill border border-white/15 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 border border-white/15 text-white/80 hover:text-white hover:bg-black/80 flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>

              <div className="relative h-56 sm:h-64 overflow-hidden bg-muted/40">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className={`w-full h-full ${
                    selectedProject.imageFit === "contain"
                      ? "object-contain p-8 bg-[#0b1220]"
                      : "object-cover"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              </div>

              <div className="p-6 sm:p-8 -mt-6 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-cyan-300 mb-3">
                  {selectedProject.category}
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                  {selectedProject.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.05] border border-white/10 text-foreground/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-sm text-white shadow-lg hover:brightness-110 transition-all"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-sm glass-card border border-white/15 text-foreground hover:text-white hover:border-white/30 transition-all"
                    >
                      <Github size={16} />
                      View Source
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
