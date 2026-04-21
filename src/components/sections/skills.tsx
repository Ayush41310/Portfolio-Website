"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Layers, Database, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { skillCategories } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  code: Code,
  layers: Layers,
  database: Database,
  wrench: Wrench,
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="skills" className="relative px-6 py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ backgroundColor: "var(--orb-violet)" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        <SectionHeading
          title="Skills & Technologies"
          subtitle="The tools and technologies I work with"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, catIndex) => {
            const Icon = iconMap[category.icon] || Code;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: catIndex * 0.15,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="group rounded-2xl p-6 backdrop-blur-sm transition-all duration-500"
                style={{
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-card)",
                }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                    <Icon size={20} className="text-violet-400" />
                  </div>
                  <h3
                    className="font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: catIndex * 0.15 + skillIndex * 0.06,
                      }}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span className="h-1 w-1 rounded-full bg-violet-500/60" />
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
