import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import ScrambleText from "./ScrambleText";

type Props = { id: string; index: string; command: string; title: string; children: ReactNode };

// Every section opens like a shell command: `$ cat experience.log` followed by a decoding heading.
export default function Section({ id, index, command, title, children }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  return (
    <section id={id} className="section">
      <div className="container-x">
        <div ref={ref} className="mb-10 sm:mb-14">
          <p className="text-sm text-matrix-dim">
            <span className="text-matrix">siddharth@matrix</span>:~$ {command}
          </p>
          <h2 className="mt-3 flex items-baseline gap-4 text-3xl font-extrabold tracking-tight text-matrix-bright sm:text-5xl">
            <span className="text-base font-medium text-matrix-dim sm:text-lg">{index}</span>
            <ScrambleText text={title} start={inView} className="glow" />
          </h2>
          <div className="mt-5 h-px w-full bg-gradient-to-r from-matrix/60 via-matrix/15 to-transparent" />
        </div>
        {children}
      </div>
    </section>
  );
}
