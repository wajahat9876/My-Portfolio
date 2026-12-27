"use client";

import { CertificateList } from "@/components/certificates/CertificateList";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { personalInfo, skillCategories } from "@/data/portfolio";
import { springTransition } from "@/lib/animations";
import * as motion from "framer-motion/client";

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 py-14">
      <div className="mx-auto max-w-6xl space-y-16">
        <header className="space-y-4">
          <FadeIn direction="down">
            <h1 className="text-5xl font-bold tracking-[-0.035em] sm:text-6xl">About Me</h1>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-xl font-medium text-brand">{personalInfo.title}</p>
          </FadeIn>
        </header>

        <FadeIn delay={0.25}>
          <Card>
            <CardContent className="space-y-3 p-6 sm:p-8">
              <h2 className="text-2xl font-semibold">Professional Summary</h2>
              <p className="max-w-3xl text-lg leading-relaxed text-muted">{personalInfo.summary}</p>
            </CardContent>
          </Card>
        </FadeIn>

        <section className="space-y-6">
          <FadeIn>
            <h2 className="text-3xl font-semibold">Technical Skills</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <FadeIn key={category.title} delay={0.08 * index}>
                  <Card className="h-full">
                    <CardContent className="space-y-4 p-6">
                      <h3 className="text-xl font-semibold">
                        {category.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.span
                            key={skill}
                            className="rounded-lg bg-paper px-3 py-1.5 text-sm font-medium text-ink"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ ...springTransition, delay: 0.03 * skillIndex }}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
              </FadeIn>
            ))}
          </div>
        </section>

        <CertificateList />
      </div>
    </div>
  );
}
