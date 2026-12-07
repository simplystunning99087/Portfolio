import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Manivel Mughilan | AI/ML Engineer & Full-Stack Developer",
  description: "AI/ML Engineer and Full-Stack Developer specializing in end-to-end AI systems, computer vision, and embedded machine learning. Available for internships.",
  keywords: "AI, ML, Machine Learning, Python, Computer Vision, Web Development, DevOps",
  openGraph: {
    title: "Manivel Mughilan | AI/ML Engineer & Full-Stack Developer",
    description: "Building end-to-end AI systems from data capture to hardware deployment",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f8fa",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
