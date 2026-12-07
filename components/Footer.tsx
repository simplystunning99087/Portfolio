import { FileText, Github, Linkedin, Mail } from "lucide-react";

const navigationLinks = [
  { href: "#top", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const communityLinks = [
  { href: "https://github.com/simplystunning99087", label: "GitHub" },
  { href: "https://linkedin.com/in/manivel-mughilan-6bb65036a", label: "LinkedIn" },
  { href: "https://leetcode.com/u/ManCreateCodeDevelop/", label: "LeetCode" },
  { href: "https://codechef.com/users/simplystun", label: "CodeChef" },
  { href: "https://hackerrank.com/manivelmughilan", label: "HackerRank" },
];

const connectIcons = [
  { href: "https://github.com/simplystunning99087", label: "GitHub", icon: Github, external: true },
  { href: "https://linkedin.com/in/manivel-mughilan-6bb65036a", label: "LinkedIn", icon: Linkedin, external: true },
  { href: "mailto:manimeets09@gmail.com", label: "Email", icon: Mail, external: false },
  { href: "https://leetcode.com/u/ManCreateCodeDevelop/", label: "LeetCode", icon: FileText, external: true },
];

const linkClassName = "text-sm text-muted-foreground transition-colors hover:text-primary";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground"
              >
                M
              </span>
              <span className="font-display font-semibold text-foreground">Manivel</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">AI/ML Engineer · Full Stack Developer</p>
              <p className="text-sm text-muted-foreground">Building intelligent systems.</p>
            </div>
          </div>

          <nav aria-labelledby="footer-navigation" className="space-y-4">
            <h2 id="footer-navigation" className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h2>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClassName}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-community" className="space-y-4">
            <h2 id="footer-community" className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Community
            </h2>
            <ul className="space-y-2">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">Connect</h2>
            <ul className="flex gap-3">
              {connectIcons.map(({ href, label, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {currentYear} Manivel Mughilan. All rights reserved.</p>
          <p>Crafted with passion for building intelligent systems.</p>
        </div>
      </div>
    </footer>
  );
}
