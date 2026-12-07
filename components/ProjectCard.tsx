import { ExternalLink, Github, Trophy } from "lucide-react";

export interface ProjectData {
  title: string;
  date: string;
  description: string;
  technologies: string[];
  highlights: string[];
  links?: {
    github?: string;
    demo?: string;
  };
  badge?: string;
}

export default function ProjectCard({
  title,
  date,
  description,
  technologies,
  highlights,
  links,
  badge,
}: ProjectData) {
  return (
    <article className="flex h-full flex-col gap-6 rounded-2xl border border-border bg-surface p-6 shadow-sm md:p-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">{title}</h3>
          <p className="text-sm font-medium text-muted-foreground">{date}</p>
        </div>
        {badge && (
          <p className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary">
            <Trophy size={14} aria-hidden="true" />
            {badge}
          </p>
        )}
      </header>

      <p className="leading-relaxed text-muted-foreground">{description}</p>

      <ul className="space-y-3">
        {highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-foreground">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <ul aria-label="Technologies" className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-border bg-background px-2.5 py-1 text-sm font-medium text-foreground"
          >
            {tech}
          </li>
        ))}
      </ul>

      {links && (
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5">
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
            >
              <Github size={16} aria-hidden="true" />
              GitHub
            </a>
          )}
          {links.demo && (
            <a
              href={links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover hover:underline"
            >
              <ExternalLink size={16} aria-hidden="true" />
              View Project
            </a>
          )}
        </div>
      )}
    </article>
  );
}
