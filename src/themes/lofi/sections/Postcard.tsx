import { useState, type ChangeEvent, type FormEvent } from "react";
import { Code, Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { sendMessage } from "@/lib/sendMessage";
import { Pop, SectionTitle } from "../components/bits";

type Status = "idle" | "sending" | "sent" | "error";
const EMPTY = { name: "", email: "", subject: "", message: "" };

const LINKS = [
  { icon: Mail, label: "email", href: `mailto:${profile.email}`, bg: "#ffb48f" },
  { icon: Linkedin, label: "linkedin", href: profile.links.linkedin, bg: "#9fd3f2" },
  { icon: Github, label: "github", href: profile.links.github, bg: "#b9a3ee" },
  { icon: Code, label: "leetcode", href: profile.links.leetcode, bg: "#f7c548" },
];

// The contact form is a postcard. On send it flies off the screen.
export default function Postcard() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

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
    <section id="postcard" className="lf-section overflow-hidden">
      <div className="lf-wrap">
        <SectionTitle kicker="mailbox" title="send a postcard" note="i reply within a day" />

        <div className="relative">
          {status === "sent" && (
            <div className="absolute inset-0 z-10 grid place-items-center">
              <Pop className="text-center">
                <p className="font-display text-5xl font-black sm:text-6xl">sent! ✉</p>
                <p className="mt-2 font-hand text-3xl text-lofi-soft">it's flying to my inbox right now</p>
                <button type="button" onClick={() => setStatus("idle")} className="lf-btn lf-btn-sun mt-6">
                  write another
                </button>
              </Pop>
            </div>
          )}

          <Pop>
            <form onSubmit={submit} className={`lf-postcard grid gap-8 p-6 sm:p-10 md:grid-cols-[1.2fr_1fr] md:gap-0 ${status === "sent" ? "is-sent" : ""}`} aria-hidden={status === "sent"}>
              {/* message side */}
              <div className="md:border-r-2 md:border-dashed md:border-lofi-ink/40 md:pr-10">
                <p className="font-hand text-3xl">Dear Siddharth,</p>
                <label className="sr-only" htmlFor="pc-message">
                  Message
                </label>
                <textarea
                  id="pc-message"
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={update}
                  placeholder="we're hiring for a voice AI role and…"
                  className="lf-line-input mt-2 resize-none leading-[2.4rem]"
                  style={{ backgroundImage: "repeating-linear-gradient(transparent 0 2.3rem, rgba(42,33,64,.18) 2.3rem 2.4rem)", borderBottom: 0 }}
                />
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-hand text-3xl">— </span>
                  <label className="sr-only" htmlFor="pc-name">
                    Your name
                  </label>
                  <input id="pc-name" name="name" required value={form.name} onChange={update} placeholder="your name" autoComplete="name" className="lf-line-input" />
                </div>
              </div>

              {/* address side */}
              <div className="flex flex-col md:pl-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="relative grid h-24 w-24 -rotate-6 place-items-center rounded-full border-2 border-dashed border-lofi-coral/70 text-center font-tape text-[9px] uppercase leading-tight text-lofi-coral">
                    siddharth.fm
                    <br />
                    ✦ {new Date().getFullYear()} ✦
                    <br />
                    first class
                  </div>
                  <div className="lf-stamp rotate-3" aria-hidden="true">
                    <div className="grid h-24 w-20 place-items-center border-2 border-lofi-ink bg-lofi-lav text-4xl">🎧</div>
                  </div>
                </div>

                <p className="mt-6 font-tape text-xs uppercase tracking-widest text-lofi-soft">to: {profile.firstName} {profile.lastName}, somewhere in India</p>
                <div className="mt-4 space-y-4">
                  <label className="block">
                    <span className="font-tape text-[11px] uppercase tracking-widest text-lofi-soft">your email</span>
                    <input name="email" type="email" required value={form.email} onChange={update} placeholder="you@company.com" autoComplete="email" className="lf-line-input" />
                  </label>
                  <label className="block">
                    <span className="font-tape text-[11px] uppercase tracking-widest text-lofi-soft">subject</span>
                    <input name="subject" required value={form.subject} onChange={update} placeholder="let's build something" className="lf-line-input" />
                  </label>
                </div>

                <div className="mt-auto pt-8">
                  <button type="submit" disabled={status === "sending"} className="lf-btn lf-btn-hot w-full justify-center disabled:cursor-wait disabled:opacity-70" data-cursor="post it">
                    <Send size={16} /> {status === "sending" ? "licking the stamp…" : "send postcard"}
                  </button>
                  <p role="status" aria-live="polite" className="mt-3 min-h-[1.5rem] text-center text-sm">
                    {status === "error" && (
                      <span className="font-medium text-[#c2410c]">
                        the post office lost it. email me at{" "}
                        <a href={`mailto:${profile.email}`} className="underline">
                          {profile.email}
                        </a>
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </form>
          </Pop>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-4">
          {LINKS.map(({ icon: Icon, label, href, bg }, i) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="lf-btn"
                style={{ background: bg, rotate: `${[-3, 2, -2, 3][i]}deg` }}
              >
                <Icon size={18} /> {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
