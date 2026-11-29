import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-matrix/15 bg-black/80 py-8">
      <div className="container-x flex flex-col gap-2 text-xs text-matrix-dim sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName} <span className="text-matrix/60">//</span> end of transmission
        </p>
        <p>react · typescript · tailwind · rain drawn on &lt;canvas&gt;</p>
      </div>
    </footer>
  );
}
