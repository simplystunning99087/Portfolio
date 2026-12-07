import { Check, Code, Medal, Target, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const education = [
  {
    degree: "B.Tech — Computer Science & Engineering (Core)",
    period: "Jul 2025 – 2029 (Expected)",
    school: "Vellore Institute of Technology, Chennai",
    grade: "CGPA: 8.93 / 10",
  },
  {
    degree: "12th Standard",
    period: "Apr 2023 – Apr 2025",
    school: "Sishya School, Hosur",
    grade: "Grade: A+",
  },
];

const achievements: { icon: LucideIcon; title: string; event: string; details: string[] }[] = [
  {
    icon: Medal,
    title: "2nd Place",
    event: "PYTHONIX: Clash of Coders",
    details: ["24-hour hackathon • Mar 7–8, 2026", "Organised by CADS & SENSE, VIT Chennai"],
  },
  {
    icon: Target,
    title: "Reverse Coding X",
    event: "Shaastra, IIT Madras",
    details: ["Algorithmic competition • Jan 2026", "IIT Madras flagship technical fest"],
  },
  {
    icon: Code,
    title: "CraftMySite",
    event: "TechnoVIT '25",
    details: ["International tech fest • Oct 2025", "VIT Chennai • Sponsored by HCLTech"],
  },
  {
    icon: Wrench,
    title: "SCOPE Club Hackathon",
    event: "BIS-SCOPE Hackathon",
    details: ["VIT Chennai • Mar 2026"],
  },
];

const workshops = [
  "Python & Git Workshop, BIONARY Club (Sep 2025)",
  "Git Set Go Workshop, CodeChef Club (Jun 2026)",
  "Flag It! Hack & Win, Microsoft Innovations Club (Jul 2026)",
  "BlackBox Hackathon, CodeChef VIT-Chennai (Jul 2026)",
  "Blueprint: Exploring Web3, DAO Community (Jul 2026)",
  "LabVIEW Workshop, IEEE Solid State Circuits Society (Aug 2026)",
];

const certifications = [
  "HackerRank Orchestrate · HackerRank (May 2026)",
  "Machine Learning for Absolute Beginners · Udemy (Jun 2026)",
  "Generative AI Architectures: LLM, Prompt, RAG, Vector DB · Udemy (Jun 2026)",
  "Claude Code 101 · Anthropic (Jun 2026)",
  "Intro to Machine Learning · Kaggle (Sep 2025)",
  "Pandas · Kaggle (Oct 2025)",
  "AI for Beginners · HP LIFE (Dec 2025)",
  "Data Labelling Job Simulation · Forage (Dec 2025)",
  "Goldman Sachs Risk Job Simulation · Forage (Jun 2026)",
  "House of OpenSource · Open Source Programming Club VIT (Sep 2025)",
];

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="education-heading" eyebrow="Education" title="Education & Achievements" />

        <div className="mt-14 space-y-16">
          <Reveal className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Education</h3>
            <ol className="divide-y divide-border border-y border-border">
              {education.map((entry) => (
                <li key={entry.degree} className="grid gap-2 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
                  <p className="text-sm font-medium text-muted-foreground">{entry.period}</p>
                  <div className="space-y-2">
                    <h4 className="font-display text-lg font-semibold text-foreground">{entry.degree}</h4>
                    <p className="text-muted-foreground">{entry.school}</p>
                    <p className="font-semibold text-foreground">{entry.grade}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Achievements & Events</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {achievements.map(({ icon: Icon, title, event, details }) => (
                <li key={title} className="flex gap-4 rounded-xl border border-border bg-surface p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-lg font-semibold text-foreground">{title}</p>
                    <p className="text-sm font-medium text-primary">{event}</p>
                    {details.map((detail) => (
                      <p key={detail} className="text-sm text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Workshops & Hackathons</h3>
            <ul className="grid gap-3 md:grid-cols-2">
              {workshops.map((workshop) => (
                <li
                  key={workshop}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3"
                >
                  <Check size={18} aria-hidden="true" className="shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">{workshop}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="space-y-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Certifications</h3>
            <ul className="grid gap-3 md:grid-cols-2">
              {certifications.map((cert) => (
                <li
                  key={cert}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3"
                >
                  <Check size={18} aria-hidden="true" className="shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">{cert}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
