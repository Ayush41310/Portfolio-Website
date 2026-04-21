import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayush Kumar Tiwari | Full Stack Developer",
  description:
    "Portfolio of Ayush Kumar Tiwari — aspiring software developer building full-stack web applications with React, Node.js, and modern technologies.",
  keywords: [
    "Ayush Kumar Tiwari",
    "Full Stack Developer",
    "React",
    "Node.js",
    "Portfolio",
    "Web Developer",
  ],
  authors: [{ name: "Ayush Kumar Tiwari" }],
  openGraph: {
    title: "Ayush Kumar Tiwari | Full Stack Developer",
    description:
      "Portfolio of Ayush Kumar Tiwari — building full-stack web applications with modern technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
