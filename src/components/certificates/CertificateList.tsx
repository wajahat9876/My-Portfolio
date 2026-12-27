"use client";

import { FadeIn } from "@/components/ui/fade-in";
import { certificates } from "@/data/portfolio";
import { Award, BadgeCheck, FileText } from "lucide-react";
import Image from "next/image";

export function CertificateList() {
  return (
    <section className="space-y-6">
      <FadeIn>
        <h2 className="flex items-center gap-2 text-3xl font-semibold">
          <Award className="h-6 w-6 text-brand" />
          Certifications
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {certificates.map((cert, i) => (
          <FadeIn key={cert.credentialId} delay={0.06 * i}>
            <article className="group h-full overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-brand">
              <a
                href={cert.pdf}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${cert.title} certificate (PDF)`}
                className="relative block aspect-[842/595] overflow-hidden border-b border-line bg-white"
              >
                <Image
                  src={cert.image}
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                  fill
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </a>

              <div className="space-y-3 p-6">
                <div>
                  <h3 className="text-xl font-semibold">{cert.title}</h3>
                  <p className="font-medium text-brand">{cert.issuer}</p>
                  <p className="mt-1 text-sm text-muted">Issued {cert.date}</p>
                </div>

                <p className="break-all text-sm tabular-nums text-muted">
                  ID: {cert.credentialId}
                </p>

                <div className="flex flex-wrap gap-4 pt-1 font-medium">
                  <a
                    href={cert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-brand hover:underline"
                  >
                    <FileText className="h-4 w-4" />
                    View certificate
                  </a>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-brand underline-offset-4 hover:underline"
                    >
                      <BadgeCheck className="h-4 w-4" />
                      Verify
                    </a>
                  )}
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
