"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { Mail, Phone, Github, Linkedin, ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

type Section = "about" | "education" | "experience" | "projects" | "awards" | "skills" | "contact";

const NAV_ITEMS: { id: Section; label: string }[] = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl font-semibold text-foreground mb-6 pb-3 border-b border-warm-border">
      {children}
    </h2>
  );
}

function ExperienceItem({
  title,
  company,
  period,
  bullets,
  href,
}: {
  title: string;
  company: string;
  period: string;
  bullets: readonly string[];
  href?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-4 border-b border-warm-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left group"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-medium text-foreground text-sm">{title}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{company}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
            <span className="text-xs text-muted-foreground whitespace-nowrap">{period}</span>
            <ChevronDown
              className={`size-3.5 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </div>
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-3 space-y-1.5 pl-1">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                  <span className="mt-1.5 size-1 rounded-full bg-accent-warm flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({
  title,
  dates,
  description,
  technologies,
  links,
}: {
  title: string;
  dates: string;
  description: string;
  technologies: readonly string[];
  links: readonly { type: string; href: string; icon: React.ReactNode }[];
}) {
  return (
    <div className="p-5 rounded-xl border border-warm-border bg-warm-surface hover:shadow-warm transition-shadow duration-200">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-foreground text-sm">{title}</h3>
        <div className="flex gap-2 flex-shrink-0">
          {links.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent-warm transition-colors"
              title={link.type}
            >
              <ExternalLink className="size-3.5" />
            </Link>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground mb-1">{dates}</p>
      <p className="text-xs text-muted-foreground leading-relaxed mb-3">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 text-xs rounded-full bg-accent-warm/10 text-accent-dark border border-accent-warm/20"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  const [activeSection, setActiveSection] = useState<Section>("about");

  return (
    <main className="min-h-[100dvh] flex flex-col pb-8">
      {/* ── Header ── */}
      <header className="pt-10 pb-6 text-center">
        <Avatar className="size-20 mx-auto mb-4 border-2 border-warm-border shadow-sm">
          <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
          <AvatarFallback className="text-lg font-semibold">{DATA.initials}</AvatarFallback>
        </Avatar>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{DATA.name}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
          {DATA.description}
        </p>
        {/* Contact row */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
          <a href={`tel:${DATA.contact.tel}`} className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Phone className="size-3" />
            {DATA.contact.tel}
          </a>
          <a href={`mailto:${DATA.contact.email}`} className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Mail className="size-3" />
            {DATA.contact.email}
          </a>
          <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Linkedin className="size-3" />
            LinkedIn
          </a>
          <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Github className="size-3" />
            GitHub
          </a>
        </div>
      </header>

      {/* ── Navigation Pills ── */}
      <nav className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-warm-border mb-8">
        <div className="flex overflow-x-auto scrollbar-none py-3 gap-1 px-1 justify-center">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                activeSection === item.id
                  ? "bg-accent-warm text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-warm-surface"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Section Content ── */}
      <div className="flex-1 w-full max-w-2xl mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* ── About ── */}
            {activeSection === "about" && (
              <section>
                <SectionTitle>About</SectionTitle>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {DATA.summary}
                </p>
              </section>
            )}

            {/* ── Education ── */}
            {activeSection === "education" && (
              <section>
                <SectionTitle>Education</SectionTitle>
                <div className="space-y-0">
                  {DATA.education.map((edu) => (
                    <div key={edu.school + edu.start} className="py-4 border-b border-warm-border last:border-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-medium text-foreground text-sm">{edu.school}</p>
                          <p className="text-muted-foreground text-xs mt-0.5">{edu.degree}</p>
                          <p className="text-muted-foreground text-xs">{edu.location}</p>
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0 mt-0.5">
                          {edu.start} – {edu.end}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ── Experience ── */}
            {activeSection === "experience" && (
              <section>
                <SectionTitle>Experience</SectionTitle>
                <div>
                  {DATA.technicalExperience.map((exp) => (
                    <ExperienceItem
                      key={exp.company + exp.start}
                      title={exp.title}
                      company={`${exp.company} · ${exp.location}`}
                      period={`${exp.start} – ${exp.end}`}
                      bullets={exp.bullets}
                      href={exp.href}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* ── Projects ── */}
            {activeSection === "projects" && (
              <section>
                <SectionTitle>Projects</SectionTitle>
                <div className="grid gap-4 sm:grid-cols-2">
                  {DATA.projects.map((project) => (
                    <ProjectCard
                      key={project.title}
                      title={project.title}
                      dates={project.dates}
                      description={project.description}
                      technologies={project.technologies}
                      links={project.links.map((l) => ({ type: l.type, href: l.href, icon: l.icon }))}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* ── Awards ── */}
            {activeSection === "awards" && (
              <section>
                <SectionTitle>Awards &amp; Honors</SectionTitle>
                <div>
                  {DATA.awards.map((award) => (
                    <div key={award.title} className="py-4 border-b border-warm-border last:border-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-medium text-foreground text-sm">{award.title}</p>
                          <p className="text-muted-foreground text-xs mt-0.5">{award.description}</p>
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap flex-shrink-0 mt-0.5">{award.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ── Skills ── */}
            {activeSection === "skills" && (
              <section>
                <SectionTitle>Skills</SectionTitle>
                <div className="space-y-5">
                  {DATA.skills.map((skill) => (
                    <div key={skill.category}>
                      <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">{skill.category}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{skill.items}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ── Contact ── */}
            {activeSection === "contact" && (
              <section>
                <SectionTitle>Contact</SectionTitle>
                <div className="space-y-3">
                  <a
                    href={`tel:${DATA.contact.tel}`}
                    className="flex items-center gap-3 p-4 rounded-xl border border-warm-border bg-warm-surface hover:shadow-warm transition-all duration-200 group"
                  >
                    <Phone className="size-4 text-accent-warm" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Phone</p>
                      <p className="text-xs text-muted-foreground">{DATA.contact.tel}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${DATA.contact.email}`}
                    className="flex items-center gap-3 p-4 rounded-xl border border-warm-border bg-warm-surface hover:shadow-warm transition-all duration-200 group"
                  >
                    <Mail className="size-4 text-accent-warm" />
                    <div>
                      <p className="text-xs font-medium text-foreground">Email</p>
                      <p className="text-xs text-muted-foreground">{DATA.contact.email}</p>
                    </div>
                  </a>
                  <a
                    href={DATA.contact.social.LinkedIn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl border border-warm-border bg-warm-surface hover:shadow-warm transition-all duration-200 group"
                  >
                    <Linkedin className="size-4 text-accent-warm" />
                    <div>
                      <p className="text-xs font-medium text-foreground">LinkedIn</p>
                      <p className="text-xs text-muted-foreground">linkedin.com/in/yernur-kuandykov/</p>
                    </div>
                  </a>
                  <a
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl border border-warm-border bg-warm-surface hover:shadow-warm transition-all duration-200 group"
                  >
                    <Github className="size-4 text-accent-warm" />
                    <div>
                      <p className="text-xs font-medium text-foreground">GitHub</p>
                      <p className="text-xs text-muted-foreground">github.com/yrnrkv</p>
                    </div>
                  </a>
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}

