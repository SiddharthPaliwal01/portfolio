import { useState, type ChangeEvent, type FormEvent } from "react";
import { Code, Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { sendMessage } from "@/lib/sendMessage";
import Reveal from "../components/Reveal";
import Section from "../components/Section";

type Status = "idle" | "sending" | "sent" | "error";
const EMPTY = { name: "", email: "", subject: "", message: "" };

const CHANNELS = [
  { icon: Mail, label: "email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "linkedin", value: "in/siddharthpaliwal01", href: profile.links.linkedin },
  { icon: Github, label: "github", value: "SiddharthPaliwal01", href: profile.links.github },
  { icon: Code, label: "leetcode", value: "SiddharthPaliwal", href: profile.links.leetcode },
];

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendMessage(form);
      setStatus("sent");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" index="06" command="./contact --init" title="Contact">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <form onSubmit={submit} className="panel space-y-5 p-5 sm:p-7">
            <p className="text-sm text-matrix-soft">
              Open to roles in GenAI, voice AI and full-stack engineering. Send a message and it lands straight in my inbox.
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="name" name="name" value={form.name} onChange={update} autoComplete="name" />
              <Field label="email" name="email" type="email" value={form.email} onChange={update} autoComplete="email" />
            </div>
            <Field label="subject" name="subject" value={form.subject} onChange={update} />
            <label className="block">
              <span className="text-xs text-matrix-dim">&gt; message:</span>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={update}
                className="field mt-1.5 resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
                <Send size={15} /> {status === "sending" ? "transmitting..." : "transmit"}
              </button>
              <p role="status" aria-live="polite" className="text-sm">
                {status === "sent" && <span className="text-matrix glow">&gt; message delivered. i'll reply within a day.</span>}
                {status === "error" && (
                  <span className="text-red-400">
                    &gt; transmission failed. email me at{" "}
                    <a className="underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-3">
            {CHANNELS.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="panel group flex items-center gap-4 p-4 transition-colors hover:border-matrix/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-matrix/30 text-matrix group-hover:shadow-glow">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-matrix-dim">{label}</span>
                  <span className="block truncate text-matrix-bright group-hover:text-matrix">{value}</span>
                </span>
              </a>
            ))}
            <a href={profile.resume} download="Siddharth-Paliwal-Resume.pdf" className="btn w-full justify-center">
              download resume.pdf
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  value: string;
  type?: string;
  autoComplete?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

function Field({ label, name, value, type = "text", autoComplete, onChange }: FieldProps) {
  return (
    <label className="block">
      <span className="text-xs text-matrix-dim">&gt; {label}:</span>
      <input
        name={name}
        type={type}
        required
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        className="field mt-1.5"
      />
    </label>
  );
}
