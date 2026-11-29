import { ArrowDown, Download, Github, Linkedin, Mail, Terminal } from "lucide-react";
import profileImage from "@/assets/profile-picture.jpg";
import { profile } from "@/data/profile";
import { useTypewriter } from "@/hooks/useTypewriter";
import ScrambleText from "../components/ScrambleText";

export default function Hero({ ready }: { ready: boolean }) {
  const tagline = useTypewriter(profile.taglines, ready);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pb-16 pt-28">
      <div className="container-x w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="text-sm text-matrix-dim">
              <span className="text-matrix">siddharth@matrix</span>:~$ whoami
            </p>

            <h1
              className="mt-4 text-[clamp(2.75rem,11vw,6rem)] font-extrabold leading-[0.95] tracking-tight text-matrix glow-strong"
              aria-label={`${profile.firstName} ${profile.lastName}`}
            >
              <ScrambleText text={profile.firstName} start={ready} className="block" />
              <ScrambleText text={profile.lastName} start={ready} delay={180} className="block" />
            </h1>

            <p className="mt-6 min-h-[3.5em] text-lg text-matrix-bright sm:min-h-[1.75em] sm:text-xl" aria-live="off">
              <span className="text-matrix">&gt;</span> {profile.role} — {tagline}
              <span className="cursor" />
            </p>

            <p className="mt-5 max-w-2xl leading-relaxed text-matrix-soft">{profile.summary}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-solid" href={profile.resume} download="Siddharth-Paliwal-Resume.pdf">
                <Download size={16} /> resume.pdf
              </a>
              <a className="btn" href="#contact">
                <Mail size={16} /> ./contact
              </a>
              <a className="btn" href="#shell">
                <Terminal size={16} /> open shell
              </a>
            </div>

            <ul className="mt-8 flex items-center gap-5 text-matrix-dim">
              <li>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-matrix">
                  <Github size={20} />
                </a>
              </li>
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-matrix">
                  <Linkedin size={20} />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-matrix">
                  <Mail size={20} />
                </a>
              </li>
              <li className="text-xs">{profile.email}</li>
            </ul>
          </div>

          <IdCard />
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px border border-matrix/20 bg-matrix/20 lg:grid-cols-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-black/85 p-4 sm:p-5">
              <dt className="mt-1 text-xs leading-snug text-matrix-dim">{s.label}</dt>
              <dd className="text-2xl font-extrabold text-matrix glow sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        <a href="#experience" className="mx-auto mt-12 flex w-fit items-center gap-2 text-xs text-matrix-dim hover:text-matrix">
          <ArrowDown size={14} className="animate-bounce motion-reduce:animate-none" /> scroll to decode
        </a>
      </div>
    </section>
  );
}

function IdCard() {
  const rows = [
    ["role", profile.role.toLowerCase()],
    ["org", profile.org.toLowerCase()],
    ["focus", "genai · voice ai"],
    ["base", profile.base.toLowerCase()],
  ];
  return (
    <div className="panel relative mx-auto w-full max-w-sm p-4 sm:p-5">
      <span className="corner corner-tl" />
      <span className="corner corner-br" />
      <div className="mb-3 flex items-center justify-between text-xs text-matrix-dim">
        <span>// identity.dat</span>
        <span className="flex items-center gap-1.5 text-matrix">
          <span className="h-2 w-2 animate-pulse rounded-full bg-matrix shadow-glow motion-reduce:animate-none" /> online
        </span>
      </div>
      <div className="photo-frame">
        <img src={profileImage} alt="Portrait of Siddharth Paliwal" className="photo" width={384} height={480} />
        <div className="photo-tint" aria-hidden="true" />
        <div className="photo-scan" aria-hidden="true" />
      </div>
      <dl className="mt-4 grid grid-cols-[4.5rem_1fr] gap-y-1 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-matrix-dim">{k}</dt>
            <dd className="text-matrix-bright">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
