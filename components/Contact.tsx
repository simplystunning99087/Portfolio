import { FileText, Github, Linkedin, Mail, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

const contacts = [
  {
    label: "Email",
    value: "manimeets09@gmail.com",
    href: "mailto:manimeets09@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 90257 80639",
    href: "tel:+919025780639",
    icon: Phone,
  },
  {
    label: "GitHub",
    value: "github.com/simplystunning99087",
    href: "https://github.com/simplystunning99087",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "manivel-mughilan-6bb65036a",
    href: "https://linkedin.com/in/manivel-mughilan-6bb65036a",
    icon: Linkedin,
  },
  {
    label: "LeetCode",
    value: "ManCreateCodeDevelop",
    href: "https://leetcode.com/u/ManCreateCodeDevelop/",
    icon: FileText,
  },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="contact-heading"
          eyebrow="Get in Touch"
          title="Let's Connect"
          description="I'm always open to discussing new projects, internship opportunities, or having a chat about AI, engineering, and technology."
          centered
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          <Reveal>
            <ul className="space-y-3">
              {contacts.map(({ label, value, href, icon: Icon }) => {
                const isExternal = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 space-y-0.5">
                        <span className="block text-sm text-muted-foreground">{label}</span>
                        <span className="block break-all font-medium text-foreground transition-colors group-hover:text-primary">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm md:p-8">
              <h3 className="mb-6 font-display text-xl font-semibold text-foreground">Send me a message</h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
