import {
  AppWindow,
  Monitor,
  Globe,
  Printer,
  Radio,
  Fingerprint,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { ProjectArt } from "@/components/site/graphics";
import { CursorField } from "@/components/site/cursor-field";
import { SpotlightCell } from "@/components/site/spotlight-cell";
import { CountUp, Reveal, WordReveal } from "@/components/site/motion";
import { ThemeToggle } from "@/components/site/theme-toggle";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const capabilities = [
  "iOS",
  "Android",
  "Windows",
  "macOS",
  "Linux",
  "Web apps",
  "Stream overlays",
  "Print",
  "Brand systems",
  "Motion",
];

const stats = [
  { value: "40+", label: "Products shipped" },
  { value: "12", label: "Platforms covered" },
  { value: "98%", label: "Clients who come back" },
  { value: "6 wks", label: "Average time to first launch" },
];

const services = [
  {
    icon: AppWindow,
    title: "Mobile apps",
    description:
      "Native and cross-platform apps for iOS and Android. We take them from first prototype through to the store.",
  },
  {
    icon: Monitor,
    title: "Desktop software",
    description:
      "Fast, dependable tools for Windows, macOS and Linux, with updates that install quietly in the background.",
  },
  {
    icon: Globe,
    title: "Websites & web apps",
    description:
      "Marketing sites and product-grade web apps that load quickly, rank well and are easy to change later.",
  },
  {
    icon: Printer,
    title: "Posters & print",
    description:
      "Posters, packaging and print pieces with a clean, editorial character and files that are ready for press.",
  },
  {
    icon: Radio,
    title: "Streaming art",
    description:
      "Stream overlays, animated alerts and offline screens that look deliberate on every broadcast.",
  },
  {
    icon: Fingerprint,
    title: "Brand identity",
    description:
      "Logos, type and colour systems, and guidelines that stay coherent across every screen they appear on.",
  },
];

// TODO: Replace placeholder projects with real case studies.
const projects = [
  {
    title: "Project Nova",
    category: "Mobile app",
    summary:
      "A cross-platform fitness tracker with live workout sync and an onboarding flow built around one question.",
    tags: ["iOS", "Android"],
    art: "nova" as const,
  },
  {
    title: "Project Helix",
    category: "Desktop software",
    summary:
      "A local-first design tool with instant file sync and a keyboard-first interface that stays out of the way.",
    tags: ["Desktop", "Tauri"],
    art: "helix" as const,
  },
  {
    title: "Project Pulse",
    category: "Streaming art",
    summary:
      "A complete stream package: overlays, alert sets and offline screens that share one visual system.",
    tags: ["Overlays", "Alerts"],
    art: "pulse" as const,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We learn what you are building, who it is for and what would make it a success. You leave with a clear brief.",
    deliverable: "Brief & roadmap",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Wireframes, visual systems and clickable prototypes. We test them with real people before anything is built.",
    deliverable: "Prototype & system",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We develop in short cycles and share a working build every week, so progress is visible and feedback is cheap.",
    deliverable: "Weekly builds",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "Store submissions, deployment and monitoring, so the release goes out cleanly and the first weeks are covered.",
    deliverable: "Live & monitored",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">{children}</p>
  );
}

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 text-foreground" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="8" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10 L16 24 L24 10" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <CursorField />

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Whizzarc home">
            <LogoMark />
            <span className="text-base font-semibold tracking-tight text-foreground">Whizzarc</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link text-sm text-muted transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button asChild size="sm" variant="outline">
              <a href="#contact">Contact</a>
            </Button>
          </div>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-28 pb-24 lg:pt-36">
          <div className="fade-up" style={{ animationDelay: "100ms" }}>
            <Eyebrow>Design · Engineering · Brand</Eyebrow>
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            <WordReveal text="We build the future across every screen." startDelay={150} />
          </h1>
          <p className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: "900ms" }}>
            Whizzarc is a design and engineering studio for apps, software, websites, print and streaming art.
            We make products that look precise, feel fast and hold together on every surface.
          </p>
          <div className="fade-up mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "1100ms" }}>
            <Button asChild size="lg">
              <a href="#contact">
                Start a project <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#work">View selected work</a>
            </Button>
          </div>
        </section>

        {/* Capabilities marquee */}
        <div className="marquee overflow-hidden border-y border-border py-5" aria-hidden="true">
          <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
            {[...capabilities, ...capabilities].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-12 font-mono text-xs uppercase tracking-[0.3em] text-subtle">
                {item}
                <span className="size-1 rounded-full bg-subtle" />
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <section className="border-b border-border">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 100}>
                <dt className="text-sm text-subtle">{stat.label}</dt>
                <dd className="mt-2 text-4xl font-semibold tracking-tight text-foreground">
                  <CountUp value={stat.value} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <Eyebrow>Services</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Six disciplines, one point of view.
              </h2>
              <p className="mt-5 text-lg text-muted">
                We design and build every surface your audience touches, so the product feels like one thing.
              </p>
            </Reveal>
            <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border-strong bg-border-strong md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <Reveal key={service.title} delay={(i % 3) * 90} className="h-full">
                  <SpotlightCell className="h-full">
                    <service.icon className="size-6 text-muted" aria-hidden="true" />
                    <h3 className="mt-6 text-lg font-semibold text-foreground">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                  </SpotlightCell>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Selected work */}
        <section id="work" className="scroll-mt-24 border-t border-border px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Work that holds up in use.
              </h2>
              <p className="mt-5 text-lg text-muted">
                Placeholder case studies while the full portfolio is finalised.
              </p>
            </Reveal>
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.title} delay={i * 110} className="h-full">
                  <Card className="group h-full overflow-hidden p-0 transition-transform duration-500 hover:-translate-y-1">
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border-strong">
                      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                        <ProjectArt variant={project.art} />
                      </div>
                      <ArrowUpRight
                        className="absolute right-4 top-4 size-5 text-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </div>
                    <CardContent className="flex-none px-6 pt-5">
                      <p className="text-xs font-medium uppercase tracking-[0.15em] text-subtle">
                        {project.category}
                      </p>
                      <CardTitle className="mt-2 text-xl">{project.title}</CardTitle>
                      <CardDescription className="mt-2">{project.summary}</CardDescription>
                    </CardContent>
                    <CardFooter className="mt-auto flex-wrap px-6 pb-6 pt-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </CardFooter>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial placeholder */}
        <section className="border-t border-border px-6 py-28">
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              {/* TODO: Replace with a real client quote and name. */}
              <blockquote className="text-2xl font-medium leading-relaxed text-foreground sm:text-3xl">
                “Placeholder quote: they made our product feel consistent on every screen we use, and the launch went
                exactly to plan.”
              </blockquote>
              <figcaption className="mt-6 text-sm text-subtle">Placeholder Name, Placeholder Role</figcaption>
            </figure>
          </Reveal>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-24 border-t border-border px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                From idea to launch, in four steps.
              </h2>
              <p className="mt-5 text-lg text-muted">
                Weekly check-ins and a visible plan, so you always know what is happening and why.
              </p>
            </Reveal>
            <ol className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 120}>
                    <div className="draw-line h-px w-full bg-border-strong" aria-hidden="true" />
                    <span className="mt-6 block font-mono text-xs text-subtle">{step.step}</span>
                    <h3 className="mt-3 text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{step.description}</p>
                    <Badge variant="outline" className="mt-5">
                      {step.deliverable}
                    </Badge>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t border-border px-6 py-28">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Contact</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
              Let&apos;s make something worth looking at.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
              Share a few details about your project. We reply within two working days with a clear next step.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-6 text-foreground/80 sm:flex-row sm:gap-10">
              {/* TODO: Replace with the real contact email address. */}
              <a href="mailto:hello@example.com" className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Mail className="size-4 text-subtle" aria-hidden="true" />
                hello@example.com
              </a>
              {/* TODO: Replace with the real contact phone number. */}
              <a href="tel:+10000000000" className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Phone className="size-4 text-subtle" aria-hidden="true" />
                +1 (000) 000-0000
              </a>
            </div>
            <Button asChild size="lg" className="mt-10">
              {/* TODO: Replace with the real contact email address. */}
              <a href="mailto:hello@example.com">
                Email us <ArrowRight className="size-4" />
              </a>
            </Button>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-subtle sm:flex-row">
          <span>© 2026 Whizzarc. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
