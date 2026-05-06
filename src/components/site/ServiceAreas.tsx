import { MapPin, Phone } from "lucide-react";
import { text } from "@/config/text";
import { buttons } from "@/config/buttons";

export function ServiceAreas() {
  return (
    <section id="areas" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black text-foreground md:text-4xl">
            {text.areas.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            {text.areas.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {text.areas.cities.map((c) => (
            <div
              key={c}
              className="flex items-center gap-2 rounded-lg bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-card ring-1 ring-border transition hover:-translate-y-0.5 hover:text-accent"
            >
              <MapPin className="h-4 w-4 text-accent" />
              {c}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-muted-foreground">{text.areas.note}</p>
          <a
            href={buttons.callNow.link}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-cta px-6 py-3 text-base font-bold text-accent-foreground shadow-cta hover:brightness-110"
          >
            <Phone className="h-5 w-5" />
            {buttons.callNowShort.text}
          </a>
        </div>
      </div>
    </section>
  );
}
