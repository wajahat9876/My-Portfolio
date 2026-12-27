"use client";

import { AnimatedProjectCard } from "@/components/projects/ProjectCard";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { CertificateList } from "@/components/certificates/CertificateList";
import { education, experience, personalInfo, projects } from "@/data/portfolio";
import { smoothTransition } from "@/lib/animations";
import * as motion from "framer-motion/client";
import { Briefcase, GraduationCap, Layers } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="min-h-screen px-6 py-14">
      <div className="mx-auto max-w-6xl space-y-16">
        <header className="space-y-2">
          <FadeIn direction="down">
            <h1 className="text-5xl font-bold tracking-[-0.035em] sm:text-6xl">Resume</h1>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-xl text-muted">
              {personalInfo.name} · {personalInfo.title}
            </p>
          </FadeIn>
        </header>

        <section className="space-y-6">
          <FadeIn>
            <div className="flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-brand" />
              <h2 className="text-3xl font-semibold">Professional Experience</h2>
            </div>
          </FadeIn>

          <div className="space-y-6">
            {experience.map((job, index) => (
              <FadeIn key={job.company} delay={0.1 * index}>
                <Card>
                  <CardContent className="space-y-5 p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-bold">{job.role}</h3>
                        <p className="mt-0.5 font-medium text-brand">
                          {job.company} · {job.location}
                        </p>
                      </div>
                      <div className="flex flex-col sm:items-end gap-1.5">
                        <span className="whitespace-nowrap font-medium tabular-nums">
                          {job.period}
                        </span>
                        {job.type && (
                          <span className="inline-flex w-fit whitespace-nowrap rounded-lg bg-lilac px-2.5 py-1 text-sm font-medium">
                            {job.type}
                          </span>
                        )}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {job.highlights.map((item, highlightIndex) => (
                        <motion.li
                          key={item}
                          className="flex max-w-4xl gap-3 leading-relaxed text-muted"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ ...smoothTransition, delay: 0.05 * highlightIndex }}
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <FadeIn>
            <div className="flex items-center gap-2">
              <Layers className="h-6 w-6 text-brand" />
              <h2 className="text-3xl font-semibold">Key Projects</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <AnimatedProjectCard
                key={project.id}
                project={project}
                index={index}
                variant="detailed"
              />
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <FadeIn>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-brand" />
              <h2 className="text-3xl font-semibold">Education</h2>
            </div>
          </FadeIn>

          {education.map((item, index) => (
            <FadeIn key={item.degree} delay={0.1 * index}>
              <Card>
                <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold">{item.degree}</h3>
                    <p className="text-muted">{item.institution}</p>
                  </div>
                  <span className="font-medium tabular-nums text-brand">{item.period}</span>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </section>

        <CertificateList />
      </div>
    </div>
  );
}
