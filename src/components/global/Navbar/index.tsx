"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { personalInfo } from "@/data/portfolio";
import * as motion from "framer-motion/client";
import { Github, Linkedin } from "lucide-react";
import { springTransition } from "@/lib/animations";

const tabItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <motion.nav
      // No backdrop-blur: on a sticky bar it re-blurs the page behind it every
      // scroll frame, and at 96% opacity you cannot see it anyway.
      className="sticky top-0 z-50 border-b px-6 border-line bg-paper/[0.97]"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 py-4 sm:flex-row">
        <Link
            href="/"
            className="text-2xl font-bold tracking-[-0.03em] transition-colors hover:text-brand"
          >
            {personalInfo.name.split(" ")[0]}
        </Link>

        <div className="flex items-center gap-6 flex-wrap justify-center">
          <ul className="flex gap-8 list-none m-0 p-0">
            {tabItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.label} className="relative">
                  <Link
                    href={item.href}
                    className={`font-medium transition-colors ${
                      isActive ? "text-brand" : "hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand rounded-full"
                      transition={springTransition}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="-m-2 p-2 transition-colors hover:text-brand"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="-m-2 p-2 transition-colors hover:text-brand"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
