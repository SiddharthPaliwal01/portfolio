import { certifications, education } from "@/data/profile";
import Reveal from "../components/Reveal";
import Section from "../components/Section";
import Tag from "../components/Tag";

export default function Education() {
  return (
    <Section id="education" index="04" command="cat education.log certs.txt" title="Education">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <article className="panel h-full p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-bold text-matrix-bright sm:text-xl">{education.school}</h3>
              <span className="text-xs text-matrix-dim">{education.place}</span>
            </div>
            <p className="mt-3 font-semibold text-matrix">{education.degree}</p>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-matrix-dim">
              <span>[{education.period}]</span>
              <span>
                cgpa: <span className="font-bold text-matrix glow">{education.cgpa}</span>
              </span>
            </div>
            <p className="mt-6 text-xs uppercase tracking-widest text-matrix-dim">coursework</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <Tag key={c}>{c}</Tag>
              ))}
            </ul>
          </article>
        </Reveal>

        <Reveal delay={120}>
          <div className="panel h-full p-5 sm:p-7">
            <p className="text-xs uppercase tracking-widest text-matrix-dim">certifications</p>
            <ul className="mt-4 space-y-4">
              {certifications.map((c) => (
                <li key={c.name} className="flex gap-3 text-sm">
                  <span className="text-matrix" aria-hidden="true">
                    ✓
                  </span>
                  <span>
                    <span className="block text-matrix-bright">{c.name}</span>
                    <span className="text-xs text-matrix-dim">{c.by}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
