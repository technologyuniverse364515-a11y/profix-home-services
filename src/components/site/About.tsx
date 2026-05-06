import { ShieldCheck } from "lucide-react";
import { text } from "@/config/text";
import { images } from "@/config/images";

export function About() {
  return (
    <section id="about" className="bg-background py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <img
            src={images.team}
            alt="ProFix Home Services certified team"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-elevated"
          />
          <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-2 gap-3 rounded-xl bg-card p-4 shadow-elevated ring-1 ring-border sm:left-auto sm:right-6 sm:max-w-xs">
            {text.about.stats.slice(0, 2).map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-black text-primary">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-black text-foreground md:text-4xl">
            {text.about.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            {text.about.subtitle}
          </p>
          <p className="mt-5 leading-relaxed text-foreground/80">{text.about.body}</p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {text.about.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl bg-secondary p-4 text-center ring-1 ring-border"
              >
                <div className="text-2xl font-black text-primary">{s.value}</div>
                <div className="mt-1 text-xs font-medium text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {text.about.trustBadges.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2 text-sm font-medium text-foreground"
              >
                <ShieldCheck className="h-4 w-4 text-success" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
