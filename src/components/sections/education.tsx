"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { education, certifications } from "@/lib/data";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="education" className="relative px-6 py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full blur-[120px]"
          style={{ backgroundColor: "var(--orb-cyan)" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        <SectionHeading
          title="Education & Certifications"
          subtitle="My academic journey and professional credentials"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <h3
              className="mb-6 flex items-center gap-2 text-lg font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              <GraduationCap size={20} className="text-violet-400" />
              Education
            </h3>

            {education.map((edu) => (
              <div
                key={edu.institution}
                className="relative border-l-2 border-violet-500/30 pl-6"
              >
                {/* Timeline dot */}
                <div
                  className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-violet-500"
                  style={{ backgroundColor: "var(--bg-primary)" }}
                />

                <div
                  className="rounded-2xl p-6 backdrop-blur-sm"
                  style={{
                    border: "1px solid var(--border-color)",
                    backgroundColor: "var(--bg-card)",
                  }}
                >
                  <h4
                    className="text-lg font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-violet-400">{edu.degree}</p>

                  <div
                    className="mt-4 flex flex-wrap gap-4 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} style={{ color: "var(--text-faint)" }} />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} style={{ color: "var(--text-faint)" }} />
                      {edu.location}
                    </span>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-400">
                    <Award size={14} />
                    GPA: {edu.gpa}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            <h3
              className="mb-6 flex items-center gap-2 text-lg font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              <Award size={20} className="text-cyan-400" />
              Certifications
            </h3>

            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + i * 0.1,
                  }}
                  className="group rounded-2xl p-5 backdrop-blur-sm transition-all duration-300"
                  style={{
                    border: "1px solid var(--border-color)",
                    backgroundColor: "var(--bg-card)",
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-cyan-500/10">
                      <Award
                        size={18}
                        className="text-cyan-400 transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div>
                      <h4
                        className="font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {cert.title}
                      </h4>
                      <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
                        Issued by{" "}
                        <span style={{ color: "var(--text-secondary)" }}>
                          {cert.issuer}
                        </span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
