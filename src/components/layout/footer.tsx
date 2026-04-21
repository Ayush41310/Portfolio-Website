"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      className="border-t backdrop-blur-sm"
      style={{
        borderColor: "var(--border-color)",
        backgroundColor: "var(--bg-card)",
      }}
    >
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div
            className="flex items-center gap-1 text-sm"
            style={{ color: "var(--text-faint)" }}
          >
            <span>Built with</span>
            <Heart size={14} className="fill-violet-500 text-violet-500" />
            <span>by {personalInfo.name}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-violet-400"
              style={{ color: "var(--text-faint)" }}
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-violet-400"
              style={{ color: "var(--text-faint)" }}
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="transition-colors hover:text-violet-400"
              style={{ color: "var(--text-faint)" }}
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <p className="text-sm" style={{ color: "var(--text-faint)" }}>
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
