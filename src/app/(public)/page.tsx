"use client";

import { Hero } from "@/components/home/Hero";
import { AnimatedProjectCard } from "@/components/projects/ProjectCard";
import { CountUp } from "@/components/ui/count-up";
import { FadeIn } from "@/components/ui/fade-in";
import { Marquee } from "@/components/ui/marquee";
import { RevealText } from "@/components/ui/reveal-text";
import {
  appProjects,
  gameProjects,
  personalInfo,
  stats,
  webProjects,
  type Project,
} from "@/data/portfolio";
import { staggerContainer, staggerItem } from "@/lib/animations";
import * as motion from "framer-motion/client";
import { Github, Linkedin, Mail, Smartphone } from "lucide-react";

const marqueeItems = [
  "React",
  "React Native",
  "TypeScript",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Redux Toolkit",
  "Expo",
  "Jest",
  "SQA",
  "Claude Code",
  "Cursor",
  "Tailwind CSS",
  "Vercel",
];

function ProjectSection({
  id,
  eyebrow,
  title,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  items: Project[];
}) {
  return (
    <section id={id} className="scroll-mt-28 space-y-8">
      <FadeIn>
        <div className="flex items-end justify-between border-b border-line pb-5">
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
            <span className="mb-1 block text-base font-medium tracking-normal text-brand">
              {eyebrow}
            </span>
            <RevealText text={title} />
          </h2>
          <span className="pb-1 text-base tabular-nums text-muted">
            {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {items.map((project, index) => (
          <AnimatedProjectCard
            key={project.id}
            project={project}
            index={index}
            variant="compact"
          />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />

      <Marquee items={marqueeItems} />

      <div className="px-6 py-24">
        <div className="mx-auto max-w-6xl space-y-24">
        <motion.section
          className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="border-l-2 border-brand pl-5"
            >
              <CountUp
                value={stat.value}
                className="block origin-left text-4xl font-bold tracking-[-0.03em] tabular-nums sm:text-5xl"
              />
              <p className="mt-1 text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </motion.section>

        <ProjectSection
          id="apps"
          eyebrow="Mobile"
          title="Apps"
          items={appProjects()}
        />

        <ProjectSection
          id="web"
          eyebrow="Web"
          title="Websites"
          items={webProjects()}
        />

        <ProjectSection
          id="games"
          eyebrow="Playable"
          title="Games"
          items={gameProjects()}
        />

        <section className="space-y-8 rounded-3xl bg-pine p-5 text-white sm:p-12">
          <FadeIn>
            <h2 className="text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl">
              <span className="mb-1 block text-base font-medium tracking-normal text-pine-muted">
                Start a conversation
              </span>
              <RevealText text="Let's work together" />
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                href: `mailto:${personalInfo.email}`,
                icon: Mail,
                label: personalInfo.email,
                delay: 0.1,
              },
              {
                href: `tel:${personalInfo.phone}`,
                icon: Smartphone,
                label: personalInfo.phone,
                delay: 0.2,
              },
              {
                href: personalInfo.linkedin,
                icon: Linkedin,
                label: "LinkedIn Profile",
                delay: 0.3,
                external: true,
              },
              {
                href: personalInfo.github,
                icon: Github,
                label: "GitHub Profile",
                delay: 0.4,
                external: true,
              },
            ].map(({ href, icon: Icon, label, delay, external }) => (
              <FadeIn key={label} delay={delay}>
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-3 rounded-xl border border-white/20 p-4 font-medium transition-colors hover:border-lilac hover:bg-lilac hover:text-ink"
                >
                  <Icon className="h-5 w-5 shrink-0 text-lilac transition-colors group-hover:text-ink" />
                  <span className="min-w-0 break-words text-sm lg:text-base">{label}</span>
                </a>
              </FadeIn>
            ))}
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
