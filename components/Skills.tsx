import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const skillCategories = [
  {
    category: "Languages",
    skills: ["Python", "C", "C++", "SQL", "HTML/CSS", "Java"],
  },
  {
    category: "ML & AI",
    skills: ["Scikit-learn", "Pandas", "OpenCV", "NumPy", "ChromaDB", "LLaMA (Groq API)", "RAG Pipelines"],
  },
  {
    category: "Tools & Hardware",
    skills: ["Streamlit", "Git", "Linux", "Vercel", "REST APIs", "ESP32", "ESP32-CAM", "MATLAB"],
  },
  {
    category: "Domains",
    skills: ["Machine Learning", "Computer Vision", "RAG / LLM Pipelines", "Cybersecurity (learning)", "DevOps (learning)"],
  },
  {
    category: "Soft Skills",
    skills: ["Problem-solving (hackathons)", "Teamwork", "Communication"],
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
          description="A working toolkit spanning machine learning, computer vision, embedded hardware, and web deployment."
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
