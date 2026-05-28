import Link from "next/link";
import { navLinks } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-ink py-10 text-white">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-bold">KR customizer</p>
          <p className="mt-2 max-w-md text-sm text-white/60">Print-on-demand customization frontend built with reusable React components.</p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-white/70">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
