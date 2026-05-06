import { Phone, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { buttons } from "@/config/buttons";
import { text } from "@/config/text";
import { messages } from "@/config/messages";
import { images } from "@/config/images";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-gradient-hero text-primary-foreground">
      <div
        className="absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage: `url(${images.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary-dark/80 via-primary/80 to-primary-dark/95" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-accent ring-1 ring-accent/30">
            {text.hero.badge}
          </span>
          <h1 className="mt-5 text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
            {text.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/85">
            {text.hero.subtitle}
          </p>

          <ul className="mt-6 grid gap-2 sm:grid-cols-3">
            {text.hero.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-primary-foreground/90">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={buttons.callNow.link}
              aria-label={buttons.callNow.ariaLabel}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-cta px-6 py-4 text-base font-bold text-accent-foreground shadow-cta transition hover:brightness-110 sm:text-lg"
            >
              <Phone className="h-5 w-5" />
              {buttons.callNow.text}
            </a>
            <a
              href={buttons.requestQuote.link}
              className="inline-flex items-center justify-center rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-4 text-base font-semibold text-primary-foreground backdrop-blur transition hover:bg-primary-foreground/20"
            >
              {buttons.requestQuote.text}
            </a>
          </div>

          <div className="mt-6 text-sm text-primary-foreground/80">
            <span className="font-semibold text-accent">{text.hero.phoneLabel}</span>{" "}
            <a href={buttons.callNow.link} className="font-bold text-primary-foreground hover:underline">
              {text.business.phoneDisplay}
            </a>
            <span className="mx-2 opacity-50">•</span>
            <span>{text.business.hours}</span>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="relative rounded-2xl bg-primary-foreground/5 p-1 shadow-elevated ring-1 ring-primary-foreground/10 backdrop-blur">
            <img
              src={images.hero}
              alt="Professional technician fixing home plumbing"
              className="aspect-[4/3] w-full rounded-xl object-cover"
              loading="eager"
            />
            <div className="absolute -bottom-4 -left-4 flex items-center gap-3 rounded-xl bg-background px-4 py-3 text-foreground shadow-elevated">
              <Clock className="h-8 w-8 text-accent" />
              <div>
                <div className="text-xs text-muted-foreground">{messages.responseTime}</div>
                <div className="text-sm font-bold">{messages.urgency.split(" — ")[0]}</div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 flex items-center gap-3 rounded-xl bg-background px-4 py-3 text-foreground shadow-elevated">
              <ShieldCheck className="h-8 w-8 text-success" />
              <div>
                <div className="text-xs text-muted-foreground">Trust</div>
                <div className="text-sm font-bold">{messages.trust}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* trust bar */}
      <div className="border-t border-primary-foreground/10 bg-primary-dark/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 sm:text-sm">
          <span>★ {text.business.rating}</span>
          <span className="opacity-30">|</span>
          <span>{messages.trustedBy}</span>
          <span className="opacity-30">|</span>
          <span>{messages.guarantee}</span>
        </div>
      </div>
    </section>
  );
}
