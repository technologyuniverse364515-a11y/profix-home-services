import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { buttons } from "@/config/buttons";
import { text } from "@/config/text";

export function Header() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { href: "#services", label: text.nav.services },
    { href: "#about", label: text.nav.about },
    { href: "#areas", label: text.nav.areas },
    { href: "#contact", label: text.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20">
        <a href="#top" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero text-primary-foreground font-black">
            P
          </div>
          <div className="hidden sm:block">
            <div className="text-base font-bold leading-tight text-foreground">
              {text.business.name}
            </div>
            <div className="text-xs text-muted-foreground">{text.business.tagline}</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 transition hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={buttons.callNow.link}
            aria-label={buttons.callNow.ariaLabel}
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-gradient-cta px-4 py-2.5 text-sm font-bold text-accent-foreground shadow-cta transition hover:brightness-110"
          >
            <Phone className="h-4 w-4" />
            {text.business.phoneDisplay}
          </a>
          <a
            href={buttons.callNow.link}
            aria-label={buttons.callNow.ariaLabel}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-cta text-accent-foreground shadow-cta animate-pulse-ring"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
