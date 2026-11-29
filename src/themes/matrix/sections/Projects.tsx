import { ExternalLink } from "lucide-react";
import { projects } from "@/data/profile";
import Reveal from "../components/Reveal";
import Section from "../components/Section";
import Tag from "../components/Tag";

export default function Projects() {
  return (
    <Section id="projects" index="02" command="ls ~/projects --featured" title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 120} className="h-full">
            <article className="panel group flex h-full flex-col transition-colors hover:border-matrix/60">
              <div className="flex items-center justify-between border-b border-matrix/20 px-4 py-2.5 text-xs text-matrix-dim">
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-matrix/30" />
                  <span className="h-2 w-2 rounded-full bg-matrix/30" />
                  <span className="h-2 w-2 rounded-full bg-matrix group-hover:shadow-glow" />
                </span>
                <span>~/projects/{p.slug}</span>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="border border-matrix/40 px-1.5 py-px uppercase tracking-widest text-matrix">{p.kind}</span>
                  <span className="text-matrix-dim">{p.date}</span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold text-matrix-bright group-hover:text-matrix group-hover:glow">{p.name}</h3>
                <p className="mt-1 text-sm text-matrix-dim">{p.subtitle}</p>

                <ul className="mt-5 flex-1 space-y-2 text-sm leading-relaxed text-matrix-soft">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="select-none text-matrix" aria-hidden="true">
                        &gt;
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>

                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn mt-6 w-fit">
                    <ExternalLink size={14} /> open
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
