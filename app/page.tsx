import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MoveRight,
  Sparkles,
} from "lucide-react";

import { MotionSection } from "@/components/motion-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  certifications,
  contactLinks,
  experienceHighlights,
  navItems,
  projects,
  resumeHref,
  skillGroups,
} from "@/lib/portfolio-data";

const stats = [
  { value: "2+", label: "Years experience" },
  { value: "20%", label: "Rework reduction" },
  { value: "94%", label: "CV accuracy" },
  { value: "16x", label: "Faster reporting" },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#home" className="font-display text-base font-semibold tracking-normal">
          Shreya Puri
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#contact">
              <Mail />
              Contact
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative">
      <div className="absolute inset-0 -z-10 bg-soft-grid dashboard-grid opacity-[0.28]" />
      <div className="container grid min-h-[calc(100vh-4rem)] items-center gap-10 py-12 lg:grid-cols-[1.02fr_0.98fr] lg:py-16">
        <div className="max-w-3xl">
          <Badge variant="outline" className="mb-5 gap-2 border-primary/25 bg-primary/10 text-primary">
            <Sparkles className="size-3.5" />
            Manufacturing analytics to applied AI
          </Badge>
          <h1 className="font-display text-5xl font-semibold leading-[1.03] tracking-normal text-foreground sm:text-6xl lg:text-7xl">
            Shreya Puri
          </h1>
          <p className="mt-5 text-xl font-medium text-foreground/80 sm:text-2xl">
            Data Analytics Engineer | AI Engineer
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Building AI-powered and data-driven solutions for manufacturing, analytics, and business automation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#projects">
                View Projects
                <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={resumeHref} download>
                <Download />
                Download Resume
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#contact">
                <Mail />
                Contact Me
              </a>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-lg p-4">
                <dt className="font-display text-2xl font-semibold text-foreground">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-5 text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="glass relative mx-auto w-full max-w-[560px] rounded-lg p-4 shadow-glow">
      <div className="flex items-center justify-between border-b border-border/70 pb-4">
        <div>
          <p className="text-xs uppercase text-muted-foreground">Manufacturing intelligence</p>
          <p className="font-display text-lg font-semibold">AI Operations Layer</p>
        </div>
        <Badge variant="outline" className="border-emerald-500/30 text-emerald-600 dark:text-emerald-300">
          Live
        </Badge>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {["Energy", "Steam", "Quality"].map((label, index) => (
        <div key={label} className="rounded-md border border-border/70 bg-background/60 p-3">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-2 font-display text-2xl font-semibold">{["-12%", "-30%", "+94%"][index]}</p>
            <div className="mt-3 h-1.5 rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${[62, 78, 88][index]}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 rounded-lg border border-border/70 bg-background/50 p-4 md:grid-cols-[1fr_0.85fr]">
        <div className="space-y-3">
          {[72, 48, 86, 58, 66, 42, 90, 76].map((height, index) => (
            <div key={index} className="flex items-end gap-2">
              <div className="h-2 w-16 rounded-full bg-secondary" />
              <div className="h-2 flex-1 rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary/75" style={{ width: `${height}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-md border border-border/70 bg-card/70 p-3">
          <div className="mb-3 flex items-center gap-2">
            <BarChart3 className="size-4 text-primary" />
            <span className="text-sm font-medium">Agent summary</span>
          </div>
          <div className="space-y-2 text-xs leading-5 text-muted-foreground">
            <p>Detected steam anomaly in curing line.</p>
            <p>Rework driver correlated with compound batch variation.</p>
            <p>Recommended KPI drilldown generated.</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["AWS", "RAG", "YOLO", "SQL", "LangGraph"].map((item) => (
          <Badge key={item} variant="outline">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase text-primary">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-normal sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

function About() {
  return (
    <MotionSection id="about" className="container py-20">
      <SectionHeading
        eyebrow="About"
        title="Data products that move business metrics"
        description="Shreya works at the intersection of manufacturing analytics, AWS data engineering, machine learning, computer vision, and GenAI."
      />
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="glass">
          <CardHeader>
            <CardTitle>Business-first AI engineering</CardTitle>
            <CardDescription>
              Focused on turning plant-floor data and operational knowledge into practical systems that improve
              quality, speed, and decision-making.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              With 2+ years of experience, Shreya has delivered analytics solutions for manufacturing operations,
              including KPI dashboards, genealogy systems, industrial data pipelines, computer vision inspection, and
              knowledge assistants.
            </p>
            <p>
              Her current transition into AI Engineering builds on that foundation: using RAG, agentic workflows,
              machine learning, and secure automation to solve measurable business problems.
            </p>
          </CardContent>
        </Card>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Manufacturing analytics",
            "AWS data engineering",
            "Machine learning",
            "Computer vision",
            "Generative AI",
            "Agentic AI",
          ].map((item) => (
            <div key={item} className="glass rounded-lg p-5">
              <div className="mb-4 h-1 w-12 rounded-full accent-line" />
              <h3 className="font-display text-lg font-semibold">{item}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Applied through production-minded workflows, clean data models, and practical deployment patterns.
              </p>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}

function Skills() {
  return (
    <MotionSection id="skills" className="border-y border-border/60 bg-secondary/30 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Analytics foundation, AI engineering direction"
          description="A focused toolkit for building robust data pipelines, manufacturing intelligence products, and AI-assisted workflows."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <Card key={group.title} className="glass">
                <CardHeader className="p-5">
                  <div className="mb-2 flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg">{group.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2 p-5 pt-0">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}

function Projects() {
  return (
    <MotionSection id="projects" className="container py-20">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Manufacturing AI and analytics portfolio"
        description="Realistic project case studies with impact, architecture placeholders, screenshot placeholders, and repository links ready to connect."
      />
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <Card key={project.title} className="glass overflow-hidden">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge variant="outline" className="mb-3 border-primary/25 text-primary">
                      {project.eyebrow}
                    </Badge>
                    <CardTitle className="leading-tight">{project.title}</CardTitle>
                  </div>
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                </div>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-lg border border-border/70 bg-background/50 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">Screenshot placeholder</p>
                    <Badge variant="outline">Preview</Badge>
                  </div>
                  <div className="grid h-36 grid-cols-[0.72fr_1fr] gap-3">
                    <div className="rounded-md border border-border/70 bg-card/70 p-3">
                      <div className="h-3 w-16 rounded-full bg-primary/50" />
                      <div className="mt-5 space-y-2">
                        {[78, 46, 64, 88].map((width) => (
                          <div key={width} className="h-2 rounded-full bg-secondary">
                            <div className="h-full rounded-full bg-primary/70" style={{ width: `${width}%` }} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-md border border-border/70 bg-card/70 p-3">
                      <div className="flex h-full items-end gap-2">
                        {[42, 68, 52, 82, 58, 74, 48].map((height, index) => (
                          <div
                            key={index}
                            className="flex-1 rounded-t-sm bg-primary/60"
                            style={{ height: `${height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium">Architecture placeholder</p>
                  <div className="grid gap-2 sm:grid-cols-4">
                    {project.architecture.map((step, index) => (
                      <div key={step} className="relative rounded-md border border-border/70 bg-background/50 p-3">
                        <p className="text-xs text-muted-foreground">0{index + 1}</p>
                        <p className="mt-1 text-sm font-medium">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-medium">Impact</p>
                  <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                    {project.impact.map((item) => (
                      <li key={item} className="flex gap-2">
                        <MoveRight className="mt-1 size-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2 border-t border-border/70 pt-4">
                  <Button asChild size="sm" variant="outline">
                    <a href="https://github.com/" target="_blank" rel="noreferrer">
                      <Github />
                      GitHub
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="ghost">
                    <a href="#contact">
                      Discuss
                      <ExternalLink />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </MotionSection>
  );
}

function Experience() {
  return (
    <MotionSection id="experience" className="border-y border-border/60 bg-secondary/30 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Built inside real manufacturing operations"
          description="Experience translating industrial requirements into analytics systems, reporting automation, and AI-ready data products."
        />
        <Card className="glass mx-auto max-w-4xl">
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle>CEAT Limited</CardTitle>
                <CardDescription className="mt-2 text-base">Data Analytics Engineer</CardDescription>
              </div>
              <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                <Badge variant="outline" className="gap-2">
                  <CalendarDays className="size-3.5" />
                  July 2023 - Present
                </Badge>
                <Badge variant="outline" className="gap-2">
                  <MapPin className="size-3.5" />
                  Manufacturing
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {experienceHighlights.map((item, index) => (
                <div key={item} className="grid gap-4 sm:grid-cols-[6rem_1fr]">
                  <div className="font-display text-sm font-semibold text-primary">Step 0{index + 1}</div>
                  <div className="rounded-lg border border-border/70 bg-background/50 p-4 text-sm leading-7 text-muted-foreground">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MotionSection>
  );
}

function Certifications() {
  return (
    <MotionSection className="container py-20">
      <SectionHeading
        eyebrow="Certifications"
        title="Continuous learning across data and AI"
        description="Badge-ready certification area for cloud data engineering, analytics, machine learning, and industrial AI credentials."
      />
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <div key={cert} className="glass rounded-lg p-5">
            <div className="mb-4 flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Sparkles className="size-5" />
            </div>
            <h3 className="font-display text-lg font-semibold">{cert}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Credential placeholder</p>
          </div>
        ))}
      </div>
    </MotionSection>
  );
}

function Contact() {
  return (
    <MotionSection id="contact" className="border-y border-border/60 bg-secondary/30 py-20">
      <div className="container">
        <div className="glass mx-auto max-w-5xl rounded-lg p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase text-primary">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                Let&apos;s build data and AI systems that earn their place in operations.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Open to AI engineering, data engineering, GenAI, computer vision, and manufacturing analytics
                opportunities.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <a href="mailto:shreya.puri@example.com">
                    <Mail />
                    Email Me
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={resumeHref} download>
                    <Download />
                    Resume
                  </a>
                </Button>
              </div>
            </div>
            <div className="grid gap-3">
              {contactLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="rounded-lg border border-border/70 bg-background/50 p-4 transition-colors hover:bg-background/80"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{link.label}</p>
                        <p className="text-sm text-muted-foreground">{link.value}</p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

function Footer() {
  return (
    <footer className="container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">(c) 2026 Shreya Puri. Built with Next.js, TypeScript, and Tailwind CSS.</p>
      <div className="flex items-center gap-2">
        <Button asChild size="icon" variant="ghost">
          <a href="https://www.linkedin.com/in/shreya-puri" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin />
          </a>
        </Button>
        <Button asChild size="icon" variant="ghost">
          <a href="https://github.com/shreya-puri" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github />
          </a>
        </Button>
        <Button asChild size="icon" variant="ghost">
          <a href={resumeHref} download aria-label="Download resume">
            <Download />
          </a>
        </Button>
      </div>
    </footer>
  );
}
