"use client";

import { Project } from "@/data/portfolio";
import * as motion from "framer-motion/client";
import Image from "next/image";

const DEFAULT_ACCENT = "from-brand/20 via-brand/5 to-transparent";

/**
 * Web project screenshot in browser chrome on a tinted backdrop.
 * App projects use PhoneColumn on the card instead — a portrait shot in a
 * wide banner always left dead space either side.
 */
export function ProjectBanner({ project }: { project: Project }) {
  if (!project.screenshot) return null;

  const accent = project.accent ?? DEFAULT_ACCENT;

  return (
    <div className="relative w-full h-56 sm:h-64 overflow-hidden border-b border-line bg-paper">
      {/* Tinted backdrop */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />

      <motion.div
        className="relative w-full h-full flex items-start justify-center"
        whileHover={{ scale: 1.04, y: -2 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <BrowserFrame project={project} />
      </motion.div>
    </div>
  );
}

function BrowserFrame({ project }: { project: Project }) {
  return (
    <div className="w-[86%] mt-6 rounded-t-xl overflow-hidden border border-b-0 border-line bg-surface shadow-[0_-6px_30px_-10px_rgba(15,59,49,0.35)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-line bg-surface">
        <span className="w-2.5 h-2.5 rounded-full bg-line" />
        <span className="w-2.5 h-2.5 rounded-full bg-line" />
        <span className="w-2.5 h-2.5 rounded-full bg-line" />
        {project.domain && (
          <span className="ml-2 flex-1 truncate rounded bg-paper px-2 py-0.5 text-xs text-muted">
            {project.domain}
          </span>
        )}
      </div>
      {/* Viewport — fixed ratio so every browser card matches */}
      <div className="relative w-full aspect-[16/9] bg-paper">
        <Image
          src={project.screenshot!}
          alt={`${project.name} website preview`}
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}
