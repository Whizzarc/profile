import {
  AppWindow,
  Monitor,
  Globe,
  Printer,
  Radio,
  Fingerprint,
  Search,
  PenTool,
  Hammer,
  Rocket,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const services = [
  {
    icon: AppWindow,
    title: "Mobile Apps",
    description: "Native and cross-platform apps for iOS & Android.",
    tags: ["iOS", "Android"],
  },
  {
    icon: Monitor,
    title: "Desktop Software",
    description: "Fast, polished tools for Windows, macOS and Linux.",
    tags: ["Windows", "macOS", "Linux"],
  },
  {
    icon: Globe,
    title: "Websites & Web Apps",
    description: "Marketing sites and product-grade web applications.",
    tags: ["Next.js", "React"],
  },
  {
    icon: Printer,
    title: "Posters & Print Design",
    description: "Posters, packaging and print pieces with a sharp edge.",
    tags: ["Posters", "Packaging"],
  },
  {
    icon: Radio,
    title: "Streaming Art",
    description:
      "Stream overlays, alerts and offline screens that keep viewers engaged.",
    tags: ["Overlays", "Alerts", "Offline screens"],
  },
  {
    icon: Fingerprint,
    title: "Brand Identity",
    description: "Logos, systems and guidelines that scale across every screen.",
    tags: ["Logo", "Guidelines"],
  },
];

// TODO: Replace placeholder projects with real case studies.
const projects = [
  {
    title: "Project Nova",
    category: "Mobile App",
    summary: "A placeholder case study for a cross-platform fitness tracker.",
    tags: ["iOS", "Android"],
  },
  {
    title: "Project Helix",
    category: "Desktop Software",
    summary: "A placeholder case study for a local-first design tool.",
    tags: ["Desktop", "Tauri"],
  },
  {
    title: "Project Pulse",
    category: "Streaming Art",
    summary: "A placeholder case study for a full stream overlay package.",
    tags: ["Overlays", "Alerts"],
  },
];

const processSteps = [
  {
    icon: Search,
    step: "01",
    title: "Discover",
    description: "We map goals, audiences and constraints before drawing a single line.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    description: "Wireframes, visual systems and prototypes you can click through.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Build",
    description: "Iterative development with working builds shared every week.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch",
    description: "Store submissions, deployment and monitoring so the launch lands cleanly.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Badge variant="secondary" className="mb-4">
        {eyebrow}
      </Badge>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-slate-400">{description}</p>
      ) : null}
    </div>
  );
}

function LogoMark() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="size-8"
      fill="none"
    >
      <defs>
        <linearGradient id="wz-grad" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="8" stroke="url(#wz-grad)" strokeWidth="2" />
      <path d="M8 10 L16 24 L24 10" stroke="url(#wz-grad)" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-3" aria-label="Whizzarc home">
            <LogoMark />
            <span className="text-lg font-semibold tracking-tight text-white">
              Whizzarc
            </span>
          </a>
          <ul className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-slate-300 transition-colors hover:text-cyan-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild size="sm" variant="outline" className="md:hidden">
            <a href="#contact">Contact</a>
          </Button>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href="#contact">Start a project</a>
          </Button>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative isolate px-6 pt-24 pb-28 text-center">
          <div
            aria-hidden="true"
            className="grid-overlay pointer-events-none absolute inset-0 -z-10"
          />
          <Badge variant="default" className="mb-6">
            Design · Engineering · Motion
          </Badge>
          <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            We build the future{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              across every screen.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Whizzarc is a studio for apps, software, websites, print and streaming
            art, built with the same care on a phone, a desk or a stream.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg">
              <a href="#contact">Start a project</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#work">See our work</a>
            </Button>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Services"
              title="Everything your brand needs, on every screen"
              description="From the first sketch to the final pixel, we cover the full surface area of your product."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card key={service.title}>
                  <CardHeader>
                    <service.icon className="size-8 text-cyan-300" aria-hidden="true" />
                    <CardTitle className="mt-2">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto flex-wrap pt-2">
                    {service.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Selected work */}
        <section id="work" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Selected work"
              title="Recent projects"
              description="A few placeholder case studies while our portfolio is being finalized."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.title} className="overflow-hidden p-0">
                  <div
                    aria-hidden="true"
                    className="grid-overlay flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-cyan-500/20 via-slate-900 to-violet-500/20"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                      Placeholder
                    </span>
                  </div>
                  <CardContent className="flex-none px-6 pt-0">
                    <Badge variant="secondary" className="mb-3">
                      {project.category}
                    </Badge>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription className="mt-2">{project.summary}</CardDescription>
                  </CardContent>
                  <CardFooter className="mt-auto flex-wrap px-6 pb-6">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Process"
              title="How we work"
              description="A clear four-step path from idea to launch, with no surprises along the way."
            />
            <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <li key={step.title}>
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <step.icon className="size-7 text-violet-300" aria-hidden="true" />
                        <span className="font-mono text-xs text-slate-500">{step.step}</span>
                      </div>
                      <CardTitle className="mt-2">{step.title}</CardTitle>
                      <CardDescription>{step.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 px-6 py-24">
          <div className="mx-auto max-w-3xl">
            <Card className="items-center p-10 text-center">
              <Badge variant="default" className="mb-2">
                Contact
              </Badge>
              <CardTitle className="text-3xl sm:text-4xl">Let&apos;s build something</CardTitle>
              <CardDescription className="max-w-md text-base">
                Tell us about your project and we will get back to you within two working days.
              </CardDescription>
              <div className="mt-6 flex flex-col gap-3 text-slate-200 sm:flex-row sm:gap-8">
                {/* TODO: Replace with the real contact email address. */}
                <a href="mailto:hello@example.com" className="hover:text-cyan-300">
                  hello@example.com
                </a>
                {/* TODO: Replace with the real contact phone number. */}
                <a href="tel:+10000000000" className="hover:text-cyan-300">
                  +1 (000) 000-0000
                </a>
              </div>
              <Button asChild size="lg" className="mt-8">
                {/* TODO: Replace with the real contact email address. */}
                <a href="mailto:hello@example.com">Email us</a>
              </Button>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <span>© 2026 Whizzarc. All rights reserved.</span>
          <span className="font-mono text-xs">Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
