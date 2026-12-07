import { ArrowRight, Github } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard, { type ProjectData } from "@/components/ProjectCard";

const projects: ProjectData[] = [
  {
    title: "RAG Triage Agent",
    date: "May 2026 • Built in 7-hour sprint",
    description:
      "Enterprise-grade RAG triage agent that ingests policies for Visa, HackerRank, and Claude, then routes support tickets using Chroma DB vector search and Groq's 70B LLaMA model.",
    technologies: ["Python", "Chroma DB", "Groq API (LLaMA 70B)", "RAG", "LLM", "JSON", "API Integration"],
    highlights: [
      "Implemented strict multi-domain fencing to prevent hallucinations",
      "Deterministic JSON parsing and a robust API rate-limit failsafe",
      "Fully automated AI pipeline for complex ticket routing, delivered in a 7-hour sprint",
    ],
  },
  {
    title: "MediClear: AI Clinical Health Literacy Dashboard",
    date: "Mar 2026 – Present",
    description:
      "Streamlit web app that translates dense medical jargon from lab reports and discharge summaries into patient-friendly language.",
    technologies: ["Python", "Streamlit", "Groq API", "LLaMA 3.1-8B", "REST API"],
    highlights: [
      "Audience-aware translation for General, Elderly, and Caregiver readers, with condition overviews, jargon dictionaries, action items, and doctor questions",
      "Real-time API processing with downloadable TXT reports",
    ],
    links: {
      github: "https://github.com/simplystunning99087/MediClear-Pythonix",
    },
    badge: "2nd Place, PYTHONIX",
  },
  {
    title: "Helmet & Seatbelt Compliance Classifier",
    date: "Academic Project • Code available on request",
    description:
      "End-to-end edge AI pipeline that detects helmet and seatbelt violations from a live ESP32-CAM feed and responds on embedded hardware.",
    technologies: ["Python", "OpenCV", "Scikit-learn", "ESP32-CAM", "ESP32", "Embedded Systems"],
    highlights: [
      "Binary classifier processing live video at ~30 FPS",
      "~90% accuracy on 500+ test frames, evaluated with precision-recall on imbalanced real-world data",
      "ESP32 triggers audio-visual alerts and auto-captures violation screenshots as evidence",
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
          <div className="grid gap-6 xl:grid-cols-3">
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
