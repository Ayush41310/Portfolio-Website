"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import MagneticButton from "@/components/ui/magnetic-button";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  const contactDetails = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: "#",
    },
  ];

  return (
    <section id="contact" className="relative px-6 py-24 lg:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute bottom-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ backgroundColor: "var(--orb-violet)" }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or just want to say hi? I'd love to hear from you"
        />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
            className="space-y-8"
          >
            <div>
              <h3
                className="mb-2 text-2xl font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Let&apos;s work together
              </h3>
              <p style={{ color: "var(--text-muted)" }}>
                I&apos;m always open to discussing new projects, creative ideas, or
                opportunities to be part of something amazing.
              </p>
            </div>

            <div className="space-y-4">
              {contactDetails.map((detail, i) => (
                <motion.a
                  key={detail.label}
                  href={detail.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="group flex items-center gap-4 rounded-xl p-4 transition-all duration-300"
                  style={{
                    border: "1px solid var(--border-color)",
                    backgroundColor: "var(--bg-card)",
                  }}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                    <detail.icon
                      size={18}
                      className="text-violet-400 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: "var(--text-faint)" }}>
                      {detail.label}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {detail.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 hover:text-violet-400"
                style={{
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-muted)",
                }}
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 hover:text-violet-400"
                style={{
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-muted)",
                }}
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.25, 0.4, 0.25, 1],
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl p-6 backdrop-blur-sm sm:p-8"
              style={{
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--bg-card)",
              }}
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20"
                  style={{
                    border: "1px solid var(--border-color)",
                    backgroundColor: "var(--input-bg)",
                    color: "var(--text-primary)",
                  }}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20"
                  style={{
                    border: "1px solid var(--border-color)",
                    backgroundColor: "var(--input-bg)",
                    color: "var(--text-primary)",
                  }}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20"
                  style={{
                    border: "1px solid var(--border-color)",
                    backgroundColor: "var(--input-bg)",
                    color: "var(--text-primary)",
                  }}
                  placeholder="Tell me about your project..."
                />
              </div>

              <MagneticButton
                className={`w-full ${
                  submitted
                    ? "bg-emerald-600 text-white"
                    : "bg-linear-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25"
                }`}
              >
                {submitted ? (
                  "Message Sent! ✓"
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
