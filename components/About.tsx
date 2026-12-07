import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const focusAreas = [
  {
    title: "End-to-end AI Systems",
    description: "Data capture to model deployment on edge hardware",
  },
  {
    title: "Computer Vision",
    description: "Real-time detection, classification & embedded ML",
  },
  {
    title: "LLM & RAG Systems",
    description: "Intelligent information retrieval and autonomous agents",
  },
  {
    title: "Full-Stack Development",
    description: "Responsive, production-ready applications",
  },
];

const profileDetails = [
  { label: "Education", value: "VIT Chennai", detail: "B.Tech CSE (Core), 2025 – 2029", meta: "CGPA: 8.93/10" },
  { label: "Recognition", value: "2nd Place", detail: "PYTHONIX: Clash of Coders" },
  { label: "Availability", value: "Chennai & Remote", detail: "On-site and remote internships" },
  { label: "Location", value: "Hosur, Tamil Nadu" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="about-heading" eyebrow="About" title="About Me" />

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="space-y-10">
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a second-year <strong className="font-semibold text-foreground">B.Tech student in Computer Science &amp; Engineering</strong> at VIT Chennai (CGPA: 8.93/10). I&apos;m building across AI/ML, cybersecurity, and web and mobile development, with a focus on intelligent systems that bridge software and hardware.
              </p>
              <p>
                I want to apply hands-on skills in Python, OpenCV, LLM pipelines, and embedded ML in a real-world product environment. I have shipped end-to-end AI systems from data capture to hardware deployment, along with autonomous AI agents, in timed sprints.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Areas of Focus</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {focusAreas.map((area) => (
                  <li key={area.title} className="rounded-xl border border-border bg-surface p-5">
                    <p className="font-semibold text-foreground">{area.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{area.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <p className="leading-relaxed text-muted-foreground">
              I believe in rapid prototyping and shipping products quickly. I placed 2nd at PYTHONIX: Clash of Coders and regularly compete in hackathons. I&apos;m currently seeking internship opportunities to apply these skills in real-world environments.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface p-6 shadow-sm">
              {profileDetails.map((item) => (
                <div key={item.label} className="space-y-1 py-5 first:pt-0 last:pb-0">
                  <dt className="text-sm font-semibold uppercase tracking-wider text-primary">{item.label}</dt>
                  <dd className="space-y-1">
                    <p className="font-display text-lg font-semibold text-foreground">{item.value}</p>
                    {item.detail && <p className="text-sm text-muted-foreground">{item.detail}</p>}
                    {item.meta && <p className="text-sm font-medium text-muted-foreground">{item.meta}</p>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
