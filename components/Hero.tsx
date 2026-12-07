import { ArrowRight, Github, GraduationCap, Linkedin, Mail, MapPin, Trophy } from "lucide-react";
import Reveal from "@/components/Reveal";

const expertise = [
  "Machine Learning & AI",
  "Computer Vision",
  "Full-Stack Development",
  "Embedded Systems",
];

const socialLinks = [
  { href: "https://github.com/simplystunning99087", label: "GitHub", icon: Github, external: true },
  { href: "https://linkedin.com/in/manivel-mughilan-6bb65036a", label: "LinkedIn", icon: Linkedin, external: true },
  { href: "mailto:manimeets09@gmail.com", label: "Email", icon: Mail, external: false },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-16 md:px-8 md:pb-24 md:pt-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center"
    >
      <Reveal className="space-y-8">
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground shadow-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
          Available for Internships
        </p>

        <div className="space-y-4">
          <h1
            id="hero-title"
            className="font-display text-5xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-6xl"
          >
            Manivel Mughilan
          </h1>
          <p className="text-xl font-medium text-primary md:text-2xl">AI/ML Engineer · Full Stack Developer · Edge AI &amp; RAG Systems</p>
        </div>

        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          Building intelligent systems that bridge software and hardware. Specializing in end-to-end AI pipelines, computer vision, and production-ready solutions.
        </p>

        <ul className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
          <li className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" className="shrink-0 text-primary" />
            Hosur, Tamil Nadu
          </li>
          <li className="flex items-center gap-2">
            <GraduationCap size={16} aria-hidden="true" className="shrink-0 text-primary" />
            VIT Chennai &bull; B.Tech CSE (CGPA: 8.93/10)
          </li>
        </ul>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            View My Work
            <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Get in Touch
          </a>
        </div>

        <ul className="flex gap-3 border-t border-border pt-8">
          {socialLinks.map(({ href, label, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.15}>
        <aside
          aria-label="Expertise and highlights"
          className="space-y-8 rounded-2xl border border-border bg-surface p-8 shadow-sm"
        >
          <div className="space-y-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Expertise</h2>
            <ul className="divide-y divide-border">
              {expertise.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3 font-medium text-foreground">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4 rounded-xl bg-primary-soft p-5">
            <Trophy size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">Featured Achievement</p>
              <p className="font-medium text-foreground">2nd Place in PYTHONIX Hackathon</p>
            </div>
          </div>
        </aside>
      </Reveal>
    </section>
  );
}
