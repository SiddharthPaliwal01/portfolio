export default function Tag({ children }: { children: string }) {
  return (
    <li className="border border-matrix/25 bg-matrix/[0.06] px-2 py-0.5 text-xs text-matrix-soft transition-colors hover:border-matrix hover:text-matrix">
      {children}
    </li>
  );
}
