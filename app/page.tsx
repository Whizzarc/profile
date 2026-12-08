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
    description: "Native and cross-platform apps for iOS and Android, from prototype to store release.",
  },
  {
    icon: Monitor,
    title: "Desktop Software",
    description: "Fast, reliable tools for Windows, macOS and Linux.",
  },
  {
    icon: Globe,
    title: "Websites & Web Apps",
    description: "Marketing sites and product-grade web applications built to load quickly.",
  },
  {
    icon: Printer,
    title: "Posters & Print Design",
    description: "Posters, packaging and print pieces with a clean, editorial character.",
  },
  {
    icon: Radio,
    title: "Streaming Art",
    description: "Stream overlays, alerts and offline screens that look considered on every broadcast.",
  },
  {
    icon: Fingerprint,
    title: "Brand Identity",
    description: "Logos, type and colour systems, and guidelines that hold up across every screen.",
  },
];

// TODO: Replace placeholder projects with real case studies.
const projects = [
  {
    title: "Project Nova",
    category: "Mobile App",
    summary: "A cross-platform fitness tracker with live workout sync and a simple onboarding flow.",
    tags: ["iOS", "Android"],
    art: "nova" as const,
  },
  {
    title: "Project Helix",
    category: "Desktop Software",
    summary: "A local-first design tool with instant file sync and a keyboard-first interface.",
    tags: ["Desktop", "Tauri"],
    art: "helix" as const,
  },
  {
    title: "Project Pulse",
    category: "Streaming Art",
    summary: "A complete stream package: overlays, alert sets and offline screens.",
    tags: ["Overlays", "Alerts"],
    art: "pulse" as const,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discover",
    description: "We clarify goals, audiences and constraints before any design work begins.",
  },
  {
    step: "02",
    title: "Design",
    description: "Wireframes, visual systems and clickable prototypes, tested early.",
  },
  {
    step: "03",
    title: "Build",
    description: "Iterative development with a working build shared every week.",
  },
  {
    step: "04",
    title: "Launch",
    description: "Store submission, deployment and monitoring so the release goes smoothly.",
  },
];

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7" fill="none">
      <rect x="2" y="2" width="28" height="28" rx="8" stroke="white" strokeWidth="2" />
      <path d="M8 10 L16 24 L24 10" stroke="white" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <CursorField />
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-neutral-900 bg-black/80 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Whizzarc home">
            <LogoMark />
            <span className="text-base font-semibold tracking-tight text-white">Whizzarc</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-neutral-400 transition-colors hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild size="sm" variant="outline">
            <a href="#contact">Contact</a>
          </Button>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-28 pb-24 lg:pt-36">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            Design · Engineering · Brand
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            We build the future across every screen.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">
            Whizzarc is a studio for apps, software, websites, print and streaming art.
            One team, one standard of craft, on every surface your audience uses.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <a href="#contact">
                Start a project <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#work">View work</a>
            </Button>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-neutral-900">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
            {[
              { value: "40+", label: "Products shipped" },
              { value: "12", label: "Platforms covered" },
              { value: "98%", label: "Clients who return" },
              { value: "6 wks", label: "Average first launch" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-sm text-neutral-500">{stat.label}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-tight text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Services</h2>
              <p className="mt-4 text-lg text-neutral-400">
                From the first sketch to the final release, we cover the full range of your product.
              </p>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-neutral-800 bg-neutral-800 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <SpotlightCell key={service.title}>
                  <service.icon className="size-6 text-neutral-300" aria-hidden="true" />
                  <h3 className="mt-6 text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{service.description}</p>
                </SpotlightCell>
              ))}
            </div>
          </div>
        </section>

        {/* Selected work */}
        <section id="work" className="scroll-mt-24 border-t border-neutral-900 px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Selected work</h2>
                <p className="mt-4 text-lg text-neutral-400">
                  Placeholder case studies while our portfolio is being finalised.
                </p>
              </div>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.title} className="group overflow-hidden p-0">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-neutral-800">
                    <ProjectArt variant={project.art} />
                    <ArrowUpRight
                      className="absolute right-4 top-4 size-5 text-neutral-500 transition-colors group-hover:text-white"
                      aria-hidden="true"
                    />
                  </div>
                  <CardContent className="flex-none px-6 pt-5">
                    <p className="text-xs font-medium uppercase tracking-[0.15em] text-neutral-500">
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
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial placeholder */}
        <section className="border-t border-neutral-900 px-6 py-28">
          <figure className="mx-auto max-w-3xl text-center">
            {/* TODO: Replace with a real client quote and name. */}
            <blockquote className="text-2xl font-medium leading-relaxed text-white sm:text-3xl">
              “Placeholder quote: Whizzarc made our product feel consistent on every screen we use.”
            </blockquote>
            <figcaption className="mt-6 text-sm text-neutral-500">Placeholder Name, Placeholder Role</figcaption>
          </figure>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-24 border-t border-neutral-900 px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Process</h2>
              <p className="mt-4 text-lg text-neutral-400">
                A clear four-step path from idea to launch.
              </p>
            </div>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <li key={step.title} className="border-t border-neutral-800 pt-6">
                  <span className="font-mono text-xs text-neutral-500">{step.step}</span>
                  <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t border-neutral-900 px-6 py-28">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Let&apos;s talk about your project</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-neutral-400">
              Tell us what you are building and we will reply within two working days.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-6 text-neutral-200 sm:flex-row sm:gap-10">
              {/* TODO: Replace with the real contact email address. */}
              <a href="mailto:hello@example.com" className="flex items-center gap-2 transition-colors hover:text-white">
                <Mail className="size-4 text-neutral-500" aria-hidden="true" />
                hello@example.com
              </a>
              {/* TODO: Replace with the real contact phone number. */}
              <a href="tel:+10000000000" className="flex items-center gap-2 transition-colors hover:text-white">
                <Phone className="size-4 text-neutral-500" aria-hidden="true" />
                +1 (000) 000-0000
              </a>
            </div>
            <Button asChild size="lg" className="mt-10">
              {/* TODO: Replace with the real contact email address. */}
              <a href="mailto:hello@example.com">Email us</a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-900 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-neutral-500 sm:flex-row">
          <span>© 2026 Whizzarc. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
