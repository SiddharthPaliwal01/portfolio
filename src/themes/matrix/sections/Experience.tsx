import { experience } from "@/data/profile";
import Reveal from "../components/Reveal";
import Section from "../components/Section";
import Tag from "../components/Tag";

export default function Experience() {
  return (
    <Section id="experience" index="01" command="cat experience.log" title="Experience">
      <ol className="relative ml-1 space-y-8 border-l border-matrix/25 sm:ml-2">
        {experience.map((job) => (
          <li key={job.org} className="relative pl-5 sm:pl-8">
            <span className="absolute -left-[5px] top-6 h-2.5 w-2.5 bg-matrix shadow-glow" aria-hidden="true" />
            <Reveal>
              <article className="panel p-5 sm:p-7">
                <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-bold text-matrix-bright sm:text-xl">{job.org}</h3>
                  <span className="text-xs text-matrix-dim">{job.location}</span>
                </header>

                {job.roles.map((role) => (
                  <div key={role.title} className="mt-5 first-of-type:mt-4">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                      <p className="flex items-center gap-2 font-semibold text-matrix">
                        {role.title}
                        {role.badge && (
                          <span className="border border-matrix/50 px-1.5 py-px text-[10px] uppercase tracking-widest text-matrix glow">
                            {role.badge}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-matrix-dim">[{role.period}]</p>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-matrix-soft">
                      {role.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="select-none text-matrix" aria-hidden="true">
                            &gt;
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {job.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
