import { Phone } from "lucide-react";
import { buttons } from "@/config/buttons";
import { text } from "@/config/text";

const imageMap: Record<string, string> = {};

export function Services() {
  return (
    <section id="services" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black text-foreground md:text-4xl">
            {text.services.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            {text.services.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {text.services.items.map((s) => (
            <article
              key={s.id}
              className="group flex flex-col rounded-2xl bg-card p-6 shadow-card ring-1 ring-border transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-hero text-3xl">
                {s.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-1.5 text-xs text-foreground/70">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={buttons.callNow.link}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent transition hover:text-accent-hover"
              >
                <Phone className="h-4 w-4" />
                Call about {s.title}
                <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl bg-gradient-hero p-6 text-center text-primary-foreground sm:flex-row sm:justify-between sm:text-left md:p-8">
          <div>
            <div className="text-xl font-bold">Need help right now?</div>
            <div className="text-sm text-primary-foreground/80">
              Live dispatcher answering 24/7 — no machines, no waiting.
            </div>
          </div>
          <a
            href={buttons.callNow.link}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-cta px-6 py-3.5 text-base font-bold text-accent-foreground shadow-cta hover:brightness-110"
          >
            <Phone className="h-5 w-5" />
            {buttons.callNowShort.text}
          </a>
        </div>
      </div>
    </section>
  );
}

export { imageMap };
