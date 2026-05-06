import { text } from "@/config/text";
import { buttons } from "@/config/buttons";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-lg font-black">{text.business.name}</div>
          <p className="mt-2 max-w-md text-sm text-primary-foreground/70">
            {text.footer.tagline}
          </p>
          <a
            href={buttons.callNow.link}
            className="mt-4 inline-flex items-center gap-2 text-2xl font-black text-accent hover:text-primary-foreground"
          >
            {text.business.phoneDisplay}
          </a>
        </div>
        <div>
          <div className="text-sm font-bold uppercase tracking-wider text-primary-foreground/60">
            Services
          </div>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/80">
            {text.services.items.slice(0, 5).map((s) => (
              <li key={s.id}>
                <a href="#services" className="hover:text-accent">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold uppercase tracking-wider text-primary-foreground/60">
            Company
          </div>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/80">
            <li><a href="#about" className="hover:text-accent">About Us</a></li>
            <li><a href="#areas" className="hover:text-accent">Service Areas</a></li>
            <li><a href="#contact" className="hover:text-accent">Contact</a></li>
            <li><a href={`mailto:${text.business.email}`} className="hover:text-accent">{text.business.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row">
          <div>© {new Date().getFullYear()} {text.business.name}. {text.footer.rights}</div>
          <div>{text.footer.licenseNote}</div>
        </div>
      </div>
    </footer>
  );
}
