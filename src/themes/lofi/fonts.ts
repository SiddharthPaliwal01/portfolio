// Lofi fonts are only fetched when the lofi theme loads, so Matrix visitors never download them.
// Fraunces: soft, chunky display serif. DM Sans: body. Caveat: handwriting. DM Mono: little labels.
const HREF =
  "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=DM+Mono:wght@400;500&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Fraunces:ital,opsz,wght@0,9..144,400..900;1,9..144,400..900&display=swap";

export function ensureLofiFonts() {
  if (typeof document === "undefined" || document.getElementById("lofi-fonts")) return;
  const link = document.createElement("link");
  link.id = "lofi-fonts";
  link.rel = "stylesheet";
  link.href = HREF;
  document.head.appendChild(link);
}
