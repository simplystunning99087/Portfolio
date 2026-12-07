import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const roles = [
  {
    title: "Management Team Member",
    organization: "Linux Club VIT, Chennai",
    period: "Oct 2025 – Present",
    description: "Contributing to Linux community initiatives and technical workshops.",
  },
  {
    title: "Technical Team Member (Data Science)",
    organization: "IEEE Robotics & Automation Society VIT",
    period: "Oct 2025 – Present",
    description: "Applying ML and data science expertise to robotics and automation projects.",
  },
  {
    title: "Operations Team Member",
    organization: "IEEE Photonics Society VIT",
    period: "Sep 2025 – Present",
    description: "Supporting operations and technical initiatives in photonics field.",
  },
  {
    title: "Content Team Member",
    organization: "Arignar Anna Tamizh Mandram VIT",
    period: "Sep 2025 – Present",
    description: "Creating and curating technical content.",
  },
  {
    title: "Technical Team Member",
    organization: "CodeChef VIT-Chennai Chapter",
    period: "Sep 2025 – Jan 2026",
    description: "Participated in competitive programming events and community building.",
  },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="experience-heading"
          eyebrow="Leadership"
          title="Leadership & Community"
          description="Active contributor to technical communities and student organizations at VIT Chennai."
        />

        <Reveal className="mt-14 space-y-12">
          <ol className="divide-y divide-border border-y border-border">
            {roles.map((role) => (
              <li key={role.title} className="grid gap-2 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
                <p className="text-sm font-medium text-muted-foreground">{role.period}</p>
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-foreground">{role.title}</h3>
                  <p className="text-sm font-medium text-primary">{role.organization}</p>
                  <p className="leading-relaxed text-muted-foreground">{role.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="space-y-4 rounded-2xl border border-primary/30 bg-primary-soft p-8">
            <h3 className="font-display text-xl font-semibold text-foreground">Seeking Internship Opportunities</h3>
            <p className="leading-relaxed text-foreground">
              Available for <strong className="font-semibold">virtual internship immediately</strong> (part-time or full-time until July 6, 2026) and open to <strong className="font-semibold">on-site internships in Chennai</strong>.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Eager to apply my skills in AI/ML, embedded systems, and full-stack development in a real-world product environment where I can contribute meaningfully to shipping intelligent solutions.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
