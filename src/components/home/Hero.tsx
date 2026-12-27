"use client";

import { RevealText } from "@/components/ui/reveal-text";
import { personalInfo, projects } from "@/data/portfolio";
import { smoothTransition } from "@/lib/animations";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const [firstName, lastName] = personalInfo.name.split(" ");

const backPhone = projects.find((p) => p.id === "muslim-hearts");
const frontPhone = projects.find((p) => p.id === "onetrionix");

export function Hero() {
  return (
    <section className="overflow-hidden bg-pine px-6 text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:min-h-[min(720px,calc(100vh-4.5rem))] lg:grid-cols-[1.35fr_1fr] lg:gap-8">
        <div className="self-center pt-16 lg:py-20">
          <h1 className="text-[clamp(3.5rem,9.5vw,8rem)] font-bold leading-[0.92] tracking-[-0.045em]">
            <span className="block">
              <RevealText text={firstName} />
            </span>
            <span className="block text-lilac">
              <RevealText text={lastName} delay={0.1} />
            </span>
          </h1>

          <p className="mt-8 text-xl font-semibold">{personalInfo.title}</p>

          <p className="mt-3 max-w-xl text-lg leading-relaxed text-pine-muted">
            I build web apps, cross-platform mobile apps and the backends behind
            them — then test and ship them to production. Fintech, solar
            analytics and social products.
          </p>

          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-lilac px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-white"
          >
            About me
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Two real app screens, running off the bottom edge of the panel */}
        <motion.div
          className="relative mx-auto h-72 w-full max-w-sm sm:h-96 lg:h-auto lg:max-w-none"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...smoothTransition, duration: 0.7, delay: 0.15 }}
        >
          <Phone project={backPhone} className="right-0 top-0 lg:top-16" />
          <Phone project={frontPhone} className="left-0 top-14 lg:top-44" />
        </motion.div>
      </div>
    </section>
  );
}

function Phone({
  project,
  className,
}: {
  project?: (typeof projects)[number];
  className: string;
}) {
  if (!project?.screenshot) return null;

  return (
    <div
      className={`absolute aspect-[9/17] w-[56%] overflow-hidden rounded-[1.75rem] border-[6px] border-ink bg-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] lg:w-[60%] ${className}`}
    >
      <Image
        src={project.screenshot}
        alt={`${project.name} app preview`}
        fill
        priority
        className="rounded-[1.35rem] object-cover object-top"
        sizes="(max-width: 1024px) 220px, 300px"
      />
    </div>
  );
}
