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
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Zap,
  Layers,
  Mail,
  Phone,
  Check,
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
import {
  DeviceStack,
  GlowOrb,
  Marquee,
  OrbitRings,
  ProjectArt,
} from "@/components/site/graphics";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const marqueeItems = [
  "iOS",
  "Android",
  "Windows",
  "macOS",
  "Linux",
  "Web apps",
  "Stream overlays",
  "Posters",
  "Brand systems",
  "Motion",
];

const services = [
  {
    icon: AppWindow,
    title: "Mobile Apps",
    description: "Native and cross-platform apps for iOS & Android, from first prototype to store release.",
    points: ["Native & cross-platform", "App Store & Play launch", "Offline-first data"],
    accent: "text-cyan-300",
    size: "lg:col-span-2",
  },
  {
    icon: Monitor,
    title: "Desktop Software",
    description: "Fast, polished tools for Windows, macOS and Linux.",
    points: ["Native performance", "Auto-updates"],
    accent: "text-violet-300",
    size: "",
  },
  {
    icon: Globe,
    title: "Websites & Web Apps",
    description: "Marketing sites and product-grade web applications that load in a blink.",
    points: ["Next.js & React", "SEO & analytics"],
    accent: "text-sky-300",
    size: "",
  },
  {
    icon: Printer,
    title: "Posters & Print Design",
    description: "Posters, packaging and print pieces with a sharp, editorial edge.",
    points: ["Posters & editorial", "Packaging", "Print-ready files"],
    accent: "text-pink-300",
    size: "",
  },
  {
    icon: Radio,
    title: "Streaming Art",
    description: "Stream overlays, animated alerts and offline screens that keep viewers watching.",
    points: ["Overlays & panels", "Animated alerts", "Starting & BRB screens"],
    accent: "text-fuchsia-300",
    size: "lg:col-span-2",
  },
  {
    icon: Fingerprint,
    title: "Brand Identity",
    description: "Logos, systems and guidelines that scale across every screen.",
    points: ["Logo & wordmark", "Type & colour systems"],
    accent: "text-emerald-300",
    size: "",
  },
];

const stats = [
  { value: "40+", label: "Products shipped" },
  { value: "12", label: "Platforms covered" },
  { value: "98%", label: "Clients who return" },
  { value: "6 wks", label: "Average first launch" },
];

// TODO: Replace placeholder projects with real case studies.
const projects = [
  {
    title: "Project Nova",
    category: "Mobile App",
    summary: "A cross-platform fitness tracker with live workout sync and motion-led onboarding.",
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
    summary: "A full stream package: animated overlays, alert sets and branded offline screens.",
    tags: ["Overlays", "Alerts"],
    art: "pulse" as const,
  },
];

const processSteps = [
  {
    icon: Search,
    step: "01",
    title: "Discover",
    description: "We map goals, audiences and constraints before drawing a single line.",
    deliverable: "Brief & roadmap",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design",
    description: "Wireframes, visual systems and clickable prototypes you can test with real people.",
    deliverable: "Prototype & system",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Build",
    description: "Iterative development with a working build shared every week.",
    deliverable: "Weekly builds",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch",
    description: "Store submissions, deployment and monitoring so the launch lands cleanly.",
    deliverable: "Live & monitored",
  },
];

const pillars = [
  {
    icon: Sparkles,
    title: "Crafted motion",
    description: "Micro-interactions and transitions that make a product feel alive.",
  },
  {
    icon: Layers,
    title: "Systems thinking",
    description: "Design tokens and components that stay consistent across every surface.",
  },
  {
    icon: Zap,
    title: "Performance first",
    description: "Fast on a cheap phone and a 4K monitor alike, with nothing to waste.",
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
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-lg text-slate-400">{description}</p> : null}
    </div>
  );
}

function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8" fill="none">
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
    <div className="relative flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-3" aria-label="Whizzarc home">
            <LogoMark />
            <span className="text-lg font-semibold tracking-tight text-white">Whizzarc</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-slate-300 transition-colors hover:text-cyan-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild size="sm" variant="outline" className="md:hidden">
            <a href="#contact">Contact</a>
          </Button>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href="#contact">
              Start a project <ArrowRight className="size-4" />
            </a>
          </Button>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-6 pt-20 pb-24 lg:pt-28">
          <div aria-hidden="true" className="grid-overlay pointer-events-none absolute inset-0 -z-10" />
          <GlowOrb className="-left-32 top-10 -z-10 size-96 bg-cyan-500/25" />
          <GlowOrb className="-right-24 bottom-0 -z-10 size-96 bg-violet-500/25" />
          <OrbitRings className="-z-10 top-24 lg:top-28" />

          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <Badge variant="default" className="mb-6">
                <span className="mr-1.5 inline-block size-1.5 rounded-full bg-cyan-300 animate-pulse-dot" />
                Now booking Q1 projects
              </Badge>
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                We build the future{" "}
                <span className="gradient-text">across every screen.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400 lg:mx-0">
                Whizzarc is a studio for apps, software, websites, print and streaming art.
                One creative team, every surface your audience touches.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Button asChild size="lg">
                  <a href="#contact">
                    Start a project <ArrowRight className="size-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#work">See our work</a>
                </Button>
              </div>
            </div>
            <DeviceStack />
          </div>

          <dl className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur">
                <dt className="order-2 mt-1 text-sm text-slate-400">{stat.label}</dt>
                <dd className="gradient-text text-3xl font-bold tracking-tight sm:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Marquee items={marqueeItems} />

        {/* Services bento grid */}
        <section id="services" className="relative scroll-mt-24 px-6 py-28">
          <GlowOrb className="-right-40 top-20 -z-10 size-96 bg-fuchsia-500/15" />
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Services"
              title="Everything your brand needs, on every screen"
              description="From the first sketch to the final pixel, we cover the full surface area of your product."
            />
            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className={`group relative overflow-hidden bg-gradient-to-b from-white/[0.06] to-transparent ${service.size}`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-cyan-400/10 blur-2xl transition-transform duration-500 group-hover:scale-150"
                  />
                  <CardHeader>
                    <div className={`flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 ${service.accent}`}>
                      <service.icon className="size-7" aria-hidden="true" />
                    </div>
                    <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-none">
                    <ul className="space-y-2 text-sm text-slate-300">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <Check className={`size-4 ${service.accent}`} aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="px-6 pb-28">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="glow-border rounded-xl border border-white/10 bg-slate-950/70 p-7">
                <pillar.icon className="size-6 text-cyan-300" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{pillar.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected work */}
        <section id="work" className="relative scroll-mt-24 px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Selected work"
              title="Recent projects"
              description="A few placeholder case studies while our portfolio is being finalized."
            />
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.title} className="group overflow-hidden p-0 transition-transform duration-300 hover:-translate-y-2">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ProjectArt variant={project.art} />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/80 backdrop-blur">
                      Placeholder
                    </span>
                    <ArrowUpRight className="absolute right-4 top-4 size-5 text-white/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                  </div>
                  <CardContent className="flex-none px-6 pt-5">
                    <Badge variant="secondary" className="mb-3">
                      {project.category}
                    </Badge>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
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
        <section className="px-6 pb-28">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-slate-950 to-violet-500/10 p-10 text-center sm:p-14">
            <div aria-hidden="true" className="grid-overlay absolute inset-0 opacity-60" />
            <div className="relative">
              {/* TODO: Replace with a real client quote and name. */}
              <p className="text-2xl font-medium leading-relaxed text-white sm:text-3xl">
                “Placeholder quote: Whizzarc made our product feel like it had always existed on every screen we use.”
              </p>
              <p className="mt-6 text-sm text-slate-400">Placeholder Name, Placeholder Role</p>
            </div>
          </div>
        </section>

        {/* Process timeline */}
        <section id="process" className="relative scroll-mt-24 px-6 py-28">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Process"
              title="How we work"
              description="A clear four-step path from idea to launch, with no surprises along the way."
            />
            <div className="relative mt-16">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent lg:block"
              />
              <ol className="grid gap-8 lg:grid-cols-4">
                {processSteps.map((step) => (
                  <li key={step.title} className="relative">
                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-slate-950 text-cyan-200 shadow-[0_0_30px_-6px_rgba(34,211,238,0.6)] lg:mx-0">
                      <step.icon className="size-6" aria-hidden="true" />
                    </div>
                    <div className="mt-6 text-center lg:text-left">
                      <span className="font-mono text-xs text-violet-300">{step.step}</span>
                      <h3 className="mt-1 text-2xl font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
                      <Badge variant="outline" className="mt-4">
                        {step.deliverable}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative scroll-mt-24 px-6 pb-28">
          <GlowOrb className="left-1/2 top-0 -z-10 size-[32rem] -translate-x-1/2 bg-cyan-500/20" />
          <div className="glow-border relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-10 text-center backdrop-blur sm:p-16">
            <Badge variant="default" className="mb-6">
              Contact
            </Badge>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s build something <span className="gradient-text">unforgettable.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">
              Tell us about your project and we will get back to you within two working days.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
              {/* TODO: Replace with the real contact email address. */}
              <a href="mailto:hello@example.com" className="flex items-center gap-2 text-slate-200 transition-colors hover:text-cyan-300">
                <Mail className="size-5 text-cyan-300" aria-hidden="true" />
                hello@example.com
              </a>
              {/* TODO: Replace with the real contact phone number. */}
              <a href="tel:+10000000000" className="flex items-center gap-2 text-slate-200 transition-colors hover:text-cyan-300">
                <Phone className="size-5 text-cyan-300" aria-hidden="true" />
                +1 (000) 000-0000
              </a>
            </div>
            <Button asChild size="lg" className="mt-10">
              {/* TODO: Replace with the real contact email address. */}
              <a href="mailto:hello@example.com">
                Email us <ArrowRight className="size-4" />
              </a>
            </Button>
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
