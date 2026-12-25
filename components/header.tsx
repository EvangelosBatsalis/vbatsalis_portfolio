import Link from "next/link";

const links = [
  { href: "/#projects", label: "Work" },
  { href: "/#experience", label: "Background" },
  { href: "/msc", label: "MSc" },
  { href: "/#cheats-and-tuts", label: "Guides" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ink/95 border-b border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="font-semibold text-bright whitespace-nowrap">
          <span className="sm:hidden" aria-hidden="true">
            EB
          </span>
          <span className="sr-only sm:not-sr-only">Evangelos Batsalis</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 sm:gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-sm hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="hidden sm:block py-3 text-sm text-accent hover:text-bright transition-colors"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
