import Link from "next/link";
import { Button } from "@/components/ui/button";
import { contactData, siteData } from "@/lib/portfolio-data";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
];

export default function Navigation() {
  return (
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-heading text-2xl font-semibold text-white"
        >
          {siteData.name}{" "}
          <span className="hidden font-normal text-white/70 sm:inline">
            · {contactData.location}
          </span>
        </Link>
        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button
            asChild
            variant="outline"
            className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
          >
            <Link href="/#contact">Contact</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
