import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { certifications, education, experience, profile, projects, skills } from "@/data/profile";
import { THEME_IDS, isThemeId } from "@/themes/registry";
import { originOf, useTheme } from "@/themes/themeContext";
import Section from "../components/Section";

type Entry = { id: number; kind: "in" | "out" | "err"; body: ReactNode };

const COMMANDS = [
  "help", "whoami", "about", "experience", "projects", "skills", "education",
  "contact", "resume", "ls", "cat", "goto", "rain", "theme", "clear", "date", "echo", "sudo", "exit",
];

const FILES: Record<string, string> = {
  "about.txt": "about",
  "experience.log": "experience",
  "projects/": "projects",
  "skills.json": "skills",
  "education.log": "education",
  "contact.sh": "contact",
  "resume.pdf": "resume",
};

const SECTIONS = ["home", "experience", "projects", "skills", "education", "contact"];
const QUICK = ["help", "whoami", "projects", "resume", "sudo hire-me", "theme lofi"];

const HELP: [string, string][] = [
  ["whoami", "who is this"],
  ["about", "short bio"],
  ["experience", "work history"],
  ["projects", "things i've built"],
  ["skills", "tech stack"],
  ["education", "degree + certifications"],
  ["contact", "how to reach me"],
  ["resume", "download resume.pdf"],
  ["ls / cat <file>", "browse the filesystem"],
  ["goto <section>", "scroll to a section"],
  ["rain on|off", "toggle the digital rain"],
  ["theme lofi", "leave the matrix for something cozier"],
  ["clear", "clear the screen (ctrl+l)"],
];

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-matrix/40 underline-offset-2 hover:text-matrix">
    {label}
  </a>
);

const downloadResume = () => {
  const a = document.createElement("a");
  a.href = profile.resume;
  a.download = "Siddharth-Paliwal-Resume.pdf";
  a.click();
};

export default function Shell({ rain, setRain }: { rain: boolean; setRain: (on: boolean) => void }) {
  const [entries, setEntries] = useState<Entry[]>([
    { id: 0, kind: "out", body: "connected to siddharth.os. type 'help' to list commands, or tap one below." },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState<number | null>(null);
  const { theme, switchTheme } = useTheme();
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  // Keep the newest output in view. Scrolls the terminal box only, never the page.
  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const execute = (raw: string) => {
    const line = raw.trim();
    const out: Entry[] = [{ id: nextId.current++, kind: "in", body: raw }];
    const print = (body: ReactNode, kind: Entry["kind"] = "out") => out.push({ id: nextId.current++, kind, body });

    if (line) setHistory((h) => [...h, line]);
    setHistIndex(null);

    const [rawCmd = "", ...args] = line.split(/\s+/);
    let cmd = rawCmd.toLowerCase();

    // `cat about.txt` behaves like `about`.
    if (cmd === "cat") {
      const file = args[0];
      if (!file) {
        print("usage: cat <file>. try 'ls' to see files.", "err");
        setEntries((e) => [...e, ...out]);
        return;
      }
      if (!FILES[file]) {
        print(`cat: ${file}: no such file`, "err");
        setEntries((e) => [...e, ...out]);
        return;
      }
      cmd = FILES[file];
    }

    switch (cmd) {
      case "":
        break;
      case "help":
        print(
          <div className="grid grid-cols-[minmax(0,10.5rem)_1fr] gap-x-3">
            {HELP.map(([c, d]) => (
              <div key={c} className="contents">
                <span className="text-matrix">{c}</span>
                <span>{d}</span>
              </div>
            ))}
          </div>,
        );
        break;
      case "whoami":
        print(`${profile.firstName.toLowerCase()} ${profile.lastName.toLowerCase()} — ${profile.role.toLowerCase()} @ ${profile.org.toLowerCase()}`);
        break;
      case "about":
        print(profile.summary);
        break;
      case "experience":
        print(
          <div className="space-y-0.5">
            {experience.flatMap((job) =>
              job.roles.map((r) => (
                <div key={job.org + r.title} className="flex flex-wrap gap-x-3">
                  <span className="text-matrix-dim">{r.short}</span>
                  <span>
                    <span className="text-matrix">{r.title}</span> @ {job.org}
                  </span>
                </div>
              )),
            )}
          </div>,
        );
        break;
      case "projects":
        print(
          <div className="space-y-0.5">
            {projects.map((p) => (
              <div key={p.slug}>
                <span className="text-matrix">{p.slug}/</span> {p.subtitle.toLowerCase()} <span className="text-matrix-dim">({p.date})</span>
              </div>
            ))}
          </div>,
        );
        break;
      case "skills":
        print(
          <div className="space-y-0.5">
            {skills.map((s) => (
              <div key={s.group}>
                <span className="text-matrix">{s.group}:</span> {s.items.join(", ")}
              </div>
            ))}
          </div>,
        );
        break;
      case "education":
        print(
          <div className="space-y-0.5">
            <div>
              <span className="text-matrix">{education.degree}</span> — {education.school} ({education.period}), cgpa {education.cgpa}
            </div>
            {certifications.map((c) => (
              <div key={c.name}>
                <span className="text-matrix-dim">cert:</span> {c.name} ({c.by})
              </div>
            ))}
          </div>,
        );
        break;
      case "contact":
        print(
          <div className="space-y-0.5">
            <div>email    {ext(`mailto:${profile.email}`, profile.email)}</div>
            <div>linkedin {ext(profile.links.linkedin, "in/siddharthpaliwal01")}</div>
            <div>github   {ext(profile.links.github, "SiddharthPaliwal01")}</div>
          </div>,
        );
        break;
      case "resume":
        print("downloading resume.pdf ... done.");
        downloadResume();
        break;
      case "ls":
        print(
          <div className="flex flex-wrap gap-x-5">
            {Object.keys(FILES).map((f) => (
              <span key={f} className={f.endsWith("/") ? "text-matrix" : ""}>
                {f}
              </span>
            ))}
          </div>,
        );
        break;
      case "goto": {
        const target = (args[0] ?? "").toLowerCase();
        if (SECTIONS.includes(target)) {
          print(`navigating to #${target} ...`);
          document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
        } else {
          print(`usage: goto <${SECTIONS.join("|")}>`, "err");
        }
        break;
      }
      case "rain": {
        const arg = (args[0] ?? "").toLowerCase();
        const on = arg === "on" ? true : arg === "off" ? false : !rain;
        setRain(on);
        print(`digital rain ${on ? "resumed" : "paused"}.`);
        break;
      }
      case "theme": {
        const target = (args[0] ?? "").toLowerCase();
        if (!isThemeId(target)) {
          print(`usage: theme <${THEME_IDS.join("|")}>  (current: ${theme})`, "err");
        } else if (target === theme) {
          print(`already running ${theme}.`);
        } else {
          print(<span className="text-matrix glow">unplugging ... loading {target}.exe</span>);
          const from = inputRef.current;
          window.setTimeout(() => switchTheme(target, from ? originOf(from) : undefined), 450);
        }
        break;
      }
      case "clear":
        setEntries([]);
        return;
      case "date":
        print(new Date().toString());
        break;
      case "echo":
        print(args.join(" "));
        break;
      case "sudo":
        if (/^hire(-me| siddharth| me)?$/i.test(args.join(" "))) {
          print("[sudo] verifying recruiter credentials ... ok");
          print(<span className="text-matrix glow">access granted. opening mail client ...</span>);
          window.setTimeout(() => {
            window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Let's talk")}`;
          }, 900);
        } else {
          print("visitor is not in the sudoers file. try 'sudo hire-me'.", "err");
        }
        break;
      case "exit":
        print("there is no exit from here. try 'contact' instead.");
        break;
      default:
        print(`command not found: ${rawCmd}. type 'help'.`, "err");
    }

    setEntries((e) => [...e, ...out]);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      execute(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const i = histIndex === null ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIndex === null) return;
      const i = histIndex + 1;
      if (i >= history.length) {
        setHistIndex(null);
        setValue("");
      } else {
        setHistIndex(i);
        setValue(history[i]);
      }
    } else if (e.key === "Tab") {
      // Complete a command name, or a file name after `cat`.
      const parts = value.split(" ");
      const pool =
        parts.length > 1 && parts[0] === "cat"
          ? Object.keys(FILES)
          : parts.length > 1 && parts[0] === "goto"
            ? SECTIONS
            : parts.length > 1 && parts[0] === "theme"
              ? THEME_IDS
              : COMMANDS;
      const partial = parts[parts.length - 1];
      const match = pool.filter((c) => c.startsWith(partial));
      if (partial && match.length === 1) {
        e.preventDefault();
        parts[parts.length - 1] = match[0];
        setValue(parts.join(" ") + (parts.length === 1 ? " " : ""));
      } else if (partial) {
        e.preventDefault();
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  return (
    <Section id="shell" index="05" command="./shell --interactive" title="Shell">
      <div className="panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-matrix/20 px-4 py-2.5 text-xs text-matrix-dim">
          <span>visitor@matrix — bash</span>
          <span>{rain ? "rain: on" : "rain: off"}</span>
        </div>

        {/* Clicking anywhere in the screen focuses the prompt, like a real terminal. */}
        <div
          ref={screenRef}
          className="h-[22rem] overflow-y-auto px-4 py-4 text-sm leading-relaxed text-matrix-soft sm:h-96"
          onClick={() => inputRef.current?.focus()}
        >
          <div role="log" aria-live="polite" aria-label="Shell output">
          {entries.map((entry) =>
            entry.kind === "in" ? (
              <p key={entry.id} className="mt-3 first:mt-0 break-words">
                <span className="text-matrix">visitor@matrix</span>:~$ <span className="text-matrix-bright">{entry.body}</span>
              </p>
            ) : (
              <div key={entry.id} className={`break-words ${entry.kind === "err" ? "text-red-400" : ""}`}>
                {entry.body}
              </div>
            ),
          )}
          </div>

          <label className="mt-3 flex items-center gap-2">
            <span className="shrink-0">
              <span className="text-matrix">visitor@matrix</span>:~$
            </span>
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Type a shell command"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-matrix-bright caret-matrix outline-none"
            />
          </label>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Quick commands">
        {QUICK.map((q) => (
          <button key={q} type="button" className="btn btn-sm" onClick={() => execute(q)}>
            $ {q}
          </button>
        ))}
      </div>
    </Section>
  );
}
