import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const skillCategories = [
  {
    category: "Languages",
    skills: ["Python", "C", "C++", "SQL", "HTML", "JavaScript", "TypeScript"],
  },
  {
    category: "ML & AI",
    skills: ["Scikit-learn", "Pandas", "OpenCV", "NumPy", "Chroma DB", "LLaMA", "RAG Systems", "LLM Pipelines"],
  },
  {
    category: "Web Development",
    skills: ["React", "Next.js", "Tailwind CSS", "Node.js", "Streamlit"],
  },
  {
    category: "Tools & Hardware",
    skills: ["Git", "Linux", "ESP32", "ESP32-CAM", "MATLAB", "Jupyter"],
  },
  {
    category: "Domains",
    skills: ["Machine Learning", "Computer Vision", "Embedded ML", "Cybersecurity", "DevOps", "Edge AI"],
  },
  {
    category: "Soft Skills",
    skills: ["Problem-solving", "Rapid Prototyping", "Teamwork", "Communication", "Hackathon Experience"],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Skills & Expertise"
          description="A comprehensive toolkit spanning AI, full-stack development, embedded systems, and modern DevOps practices."
        />

        <Reveal className="mt-14">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map(({ category, skills }) => (
              <article key={category} className="space-y-4 rounded-xl border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">{category}</h3>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
