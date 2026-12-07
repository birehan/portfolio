import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function AboutBio() {
  return (
    <div className="prose-content">
      <p>
        I&apos;m {site.name.split(" ")[0]}. I co-founded Tasklet in January 2026.
        We build production AI systems for small and mid-size teams in legal,
        hospitality, and operations, from the first client call through handover.
        Before that I was an AI/ML engineer at The COOL Company, a machine learning
        engineer at Adludio, and an AI software engineer at Eskalate, where I built
        the HakimHub backend. I also built Al-Shalawi, a bilingual Arabic and
        English legal platform, from the database and API through the RTL interface
        and a RAG drafting assistant.
      </p>
      <p>
        I build the frontend, the backend, and the model, and the evals that show
        whether a change should ship. I studied software engineering (AI stream) at
        Addis Ababa University, solved 1,000+ algorithm problems through A2SV, and
        finished first in 10 Academy Cohort A.
      </p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow">06: About</p>
          <h2 className="h2">
            Co-founder at <span className="text-[var(--accent)]">Tasklet.</span>
          </h2>
          <div className="mt-6">
            <AboutBio />
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/#contact">
              <Button size="md">
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener">
              <Button variant="secondary" size="md">View resume</Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
