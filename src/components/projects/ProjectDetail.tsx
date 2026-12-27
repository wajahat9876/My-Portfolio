"use client";

import { RevealText } from "@/components/ui/reveal-text";
import { Magnetic } from "@/components/ui/magnetic";
import { Project } from "@/data/portfolio";
import { smoothTransition } from "@/lib/animations";
import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, Github, ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/** How many empty tiles to show while real screenshots are still pending. */
const PLACEHOLDER_COUNT = 3;

export function ProjectDetail({ project }: { project: Project }) {
  const gallery = project.gallery ?? [];

  return (
    <div className="min-h-screen px-6 pb-24 pt-12">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          href={project.frame === "phone" ? "/#apps" : "/#web"}
          className="inline-flex items-center gap-2 font-medium text-muted transition-colors hover:text-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All projects
        </Link>

        <header className="mt-8 pb-2">
          <p className="text-lg font-medium text-brand">
            {project.category}
          </p>
          <h1 className="mt-1 text-[clamp(2.75rem,7vw,5rem)] font-bold leading-none tracking-[-0.04em]">
            <RevealText text={project.name} />
          </h1>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-line bg-surface px-3 py-1 text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.github || project.demo) && (
            <div className="mt-8 flex flex-wrap gap-4">
              {project.github && (
                <Magnetic>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-pine"
                  >
                    <Github className="h-4 w-4" />
                    View code
                  </a>
                </Magnetic>
              )}
              {project.demo && (
                <Magnetic>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-brand px-6 py-3 font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live demo
                  </a>
                </Magnetic>
              )}
            </div>
          )}
        </header>

        {/* Hero shot — shown whole, never cropped */}
        <motion.div
          className="relative mt-12 h-[420px] overflow-hidden rounded-3xl border border-line bg-surface sm:h-[560px]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={smoothTransition}
        >
          {project.screenshot && (
            <>
              <div
                className={`absolute inset-0 bg-gradient-to-br ${
                  project.accent ?? "from-brand/15 to-transparent"
                }`}
              />
              <Image
                src={project.screenshot}
                alt={`${project.name} preview`}
                fill
                className="object-contain p-6 drop-shadow-xl sm:p-10"
                sizes="(max-width: 640px) 100vw, 900px"
                priority
              />
            </>
          )}
        </motion.div>

        <Section title="Overview">
          <p className="max-w-3xl text-lg leading-relaxed text-muted">
            {project.overview ?? project.highlights.join(" ")}
          </p>
        </Section>

        {project.contributions && project.contributions.length > 0 && (
          <Section title="What I built">
            <ul className="max-w-3xl space-y-3">
              {project.contributions.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex gap-3 text-lg leading-relaxed text-muted"
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...smoothTransition, delay: i * 0.05 }}
                >
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </Section>
        )}

        {project.video && (
          <Section title="Demo">
            <video
              className="w-full max-w-sm rounded-2xl border border-line bg-ink"
              src={project.video.src}
              poster={project.video.poster}
              controls
              playsInline
              preload="none"
            />
          </Section>
        )}

        <Section title="Gallery">
          {gallery.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {gallery.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[9/19] overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <Image
                    src={src}
                    alt={`${project.name} screenshot ${i + 1}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
                <div
                  key={i}
                  className="flex aspect-[9/19] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-muted/40 text-muted"
                >
                  <ImageIcon className="h-6 w-6" />
                  <span className="px-3 text-center text-sm">
                    Screenshot
                    <br />
                    coming soon
                  </span>
                </div>
              ))}
            </div>
          )}
        </Section>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 border-b border-line pb-3 text-3xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
