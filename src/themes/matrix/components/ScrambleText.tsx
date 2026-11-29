import { useScramble } from "@/hooks/useScramble";

type Props = { text: string; start: boolean; delay?: number; className?: string };

// Screen readers get the real text; the animated glyphs are hidden from them.
export default function ScrambleText({ text, start, delay = 0, className }: Props) {
  const out = useScramble(text, start, { delay });
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
