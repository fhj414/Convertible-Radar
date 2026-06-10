import Link from "next/link";

const links = [
  ["车型库", "/cars"],
  ["二手行情", "/listings"],
  ["价格趋势", "/market"],
  ["AI 顾问", "/ai-advisor"],
  ["车源体检", "/check"],
  ["城市政策", "/policies"],
  ["文章", "/articles"],
  ["联系我", "/contact"]
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/88 backdrop-blur">
      <div className="container-shell flex min-h-16 flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/60 bg-gold/10 text-sm font-black text-gold">
            CR
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-wide text-white">开篷雷达</span>
            <span className="block text-xs text-zinc-500">Convertible Radar</span>
          </span>
        </Link>
        <nav className="flex gap-1 overflow-x-auto text-sm text-zinc-300">
          {links.map(([label, href]) => (
            <Link
              className="whitespace-nowrap rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white"
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
