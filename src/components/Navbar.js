import Link from "next/link";
import { navLinks } from "@/lib/content";
import Button from "./Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-cream/90 backdrop-blur-xl">
      <nav className="container-page flex h-16 items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-butter text-sm">KR</span>
          <span>KR customizer</span>
        </Link>

        <div className="hidden items-center gap-7 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-ink">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-medium text-muted transition hover:text-ink sm:inline">
            Login
          </Link>
          <Button href="/register" className="min-h-9 px-4 text-xs">Get a demo</Button>
        </div>
      </nav>
    </header>
  );
}
