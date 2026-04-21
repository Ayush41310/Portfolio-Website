"use client";

import { Code2, Coffee, Rocket, Users } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";
import SectionHeading from "@/components/ui/section-heading";
import { personalInfo } from "@/lib/data";

const stats = [
  { icon: Code2, label: "Projects Built", value: "3+" },
  { icon: Rocket, label: "Technologies", value: "15+" },
  { icon: Users, label: "Soft Skills", value: "4+" },
  { icon: Coffee, label: "Cups of Code", value: "∞" },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="About Me"
          subtitle="Getting to know the developer behind the code"
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <AnimatedSection direction="left">
            <div className="space-y-6">
              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {personalInfo.summary}
              </p>
              <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
                I&apos;m currently pursuing my B.Tech in Computer Science and Engineering
                at KIIT, Bhubaneswar. My passion lies in building digital experiences
                that are not just functional but delightful to use.
              </p>
              <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
                I love turning complex problems into simple, elegant solutions. When
                I&apos;m not coding, you&apos;ll find me exploring new technologies,
                contributing to projects, and continuously expanding my skill set.
              </p>

              {/* Highlight pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {["Problem Solver", "Team Player", "Quick Learner", "Detail Oriented"].map(
                  (trait) => (
                    <span
                      key={trait}
                      className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-sm text-violet-400"
                    >
                      {trait}
                    </span>
                  )
                )}
              </div>
            </div>
          </AnimatedSection>

          {/* Stats Grid */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <AnimatedSection key={stat.label} delay={0.1 * i}>
                  <div
                    className="group rounded-2xl p-6 text-center backdrop-blur-sm transition-all duration-300"
                    style={{
                      border: "1px solid var(--border-color)",
                      backgroundColor: "var(--bg-card)",
                    }}
                  >
                    <stat.icon
                      size={24}
                      className="mx-auto mb-3 text-violet-400 transition-transform duration-300 group-hover:scale-110"
                    />
                    <p
                      className="text-2xl font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm" style={{ color: "var(--text-faint)" }}>
                      {stat.label}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
