"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Calendar } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import Badge from "@/components/ui/badge";
import { projects } from "@/lib/data";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl" ref={ref}>
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of projects I've built and learned from"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl backdrop-blur-sm transition-all duration-500 hover:shadow-[0_8px_60px_var(--glow-color)]"
              style={{
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--bg-card)",
              }}
            >
              {/* Project number accent */}
              <div
                className="absolute right-4 top-4 text-6xl font-bold transition-colors"
                style={{ color: "var(--bg-card)" }}
              >
                0{index + 1}
              </div>

              <div className="flex flex-1 flex-col p-6">
                {/* Date */}
                <div
                  className="mb-3 flex items-center gap-2 text-xs"
                  style={{ color: "var(--text-faint)" }}
                >
                  <Calendar size={12} />
                  {project.date}
                </div>

                {/* Title */}
                <h3
                  className="mb-3 text-lg font-semibold transition-colors group-hover:text-violet-400"
                  style={{ color: "var(--text-primary)" }}
                >
                  {project.title}
                </h3>

                {/* Description */}
                <p
                  className="mb-4 flex-1 text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {project.description}
                </p>

                {/* Features */}
                <ul className="mb-5 space-y-1.5">
                  {project.features.slice(0, 3).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs"
                      style={{ color: "var(--text-faint)" }}
                    >
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-violet-500/60" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} label={tech} />
                  ))}
                </div>

                {/* Links */}
                <div
                  className="flex items-center gap-3 border-t pt-4"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm transition-colors hover:text-violet-400"
                      style={{ color: "var(--text-faint)" }}
                    >
                      <Github size={14} />
                      Code
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm transition-colors hover:text-violet-400"
                      style={{ color: "var(--text-faint)" }}
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
