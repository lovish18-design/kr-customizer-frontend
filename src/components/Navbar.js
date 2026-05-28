import Link from "next/link";
import { navLinks } from "@/lib/content";
import Button from "./Button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white">
      <div className="relative hidden h-[88px] w-full overflow-hidden lg:block">
        <img
          src="/assets/header.png"
          alt="KR Customizer navigation"
          className="h-full w-full object-cover object-center"
        />
        <Link href="/" aria-label="Home" className="absolute left-[5.7%] top-[25%] h-[50%] w-[15%]" />
        <Link href="/" aria-label="Showcase" className="absolute left-[23%] top-[25%] h-[50%] w-[7%]" />
        <Link href="/about" aria-label="About Us" className="absolute left-[32%] top-[25%] h-[50%] w-[6%]" />
        <Link href="/about" aria-label="Case Studies" className="absolute left-[38.8%] top-[25%] h-[50%] w-[8%]" />
        <Link href="/about" aria-label="Blog" className="absolute left-[47.5%] top-[25%] h-[50%] w-[4%]" />
        <Link href="/contact" aria-label="Contact" className="absolute left-[52%] top-[25%] h-[50%] w-[5%]" />
        <Link href="/login" aria-label="Login" className="absolute left-[80.8%] top-[25%] h-[50%] w-[4%]" />
        <Link href="/register" aria-label="Get a demo" className="absolute left-[86%] top-[27%] h-[46%] w-[8.2%]" />
      </div>

      <nav className="container-page flex h-16 items-center justify-between gap-5 lg:hidden">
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
