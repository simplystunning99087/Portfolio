import { ArrowRight, Github } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard, { type ProjectData } from "@/components/ProjectCard";

const projects: ProjectData[] = [
  {
    title: "RAG Triage Agent",
    date: "May 2026 • 7-hour Sprint",
    description:
      "Enterprise-grade RAG triage agent that ingests policies and routes support tickets using advanced LLM capabilities.",
    technologies: ["Python", "Chroma DB", "Groq API", "RAG", "LLaMA 70B", "JSON", "API Integration"],
    highlights: [
      "Ingests policies for Visa, HackerRank, and Claude with vector search",
      "Routes support tickets using Chroma DB vector search and Groq's LLaMA 70B model",
      "Implemented strict multi-domain fencing to prevent hallucinations",
      "Deterministic JSON parsing and robust API rate-limit failsafe",
      "Fully automated AI pipeline handling complex ticket routing logic",
    ],
    links: {
      github: "https://github.com/simplystunning99087",
    },
    badge: "7-Hour Sprint Winner",
  },
  {
    title: "Helmet & Seatbelt Compliance Classifier",
    date: "Academic Project",
    description:
      "End-to-end edge AI pipeline for real-time helmet and seatbelt violation detection on embedded hardware.",
    technologies: ["Python", "OpenCV", "Scikit-learn", "ESP32-CAM", "ESP32", "Embedded ML"],
    highlights: [
      "Trained binary classification model detecting helmet/seatbelt violations from ESP32-CAM live video",
      "Achieved ~90% accuracy on 500+ test frames with precision-recall evaluation on imbalanced data",
      "Integrated ESP32 microcontroller to trigger audio-visual alerts on violations",
      "Auto-capture of violation screenshots as evidence",
      "Processing at ~30 FPS on edge device with complete data → inference → response pipeline",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects-heading"
          eyebrow="Portfolio"
          title="Featured Projects"
          description="Building end-to-end AI systems and intelligent applications that solve real-world problems."
        />

        <Reveal className="mt-14">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Reveal>

        <div className="mt-14 flex justify-center">
          <a
            href="https://github.com/simplystunning99087"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            <Github size={20} aria-hidden="true" />
            <span>Explore All Projects</span>
            <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
