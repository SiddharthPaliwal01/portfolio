import { skills } from "@/data/profile";
import Reveal from "../components/Reveal";
import Section from "../components/Section";
import Tag from "../components/Tag";

export default function Skills() {
  return (
    <Section id="skills" index="03" command="cat skills.json | jq" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 80} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <div className="panel h-full p-5">
              <p className="flex items-baseline justify-between text-sm">
                <span className="font-bold text-matrix">"{s.group}"</span>
                <span className="text-xs text-matrix-dim">[{s.items.length}]</span>
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
