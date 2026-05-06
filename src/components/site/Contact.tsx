import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { buttons } from "@/config/buttons";
import { text } from "@/config/text";
import { messages } from "@/config/messages";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const services = text.services.items.map((s) => s.title);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();

    if (!name) return setError(messages.formValidationName);
    if (!/[\d\s()+-]{7,}/.test(phone)) return setError(messages.formValidationPhone);

    // Lead would be sent to backend here. For starter template: success.
    setStatus("success");
    form.reset();
  }

  return (
    <section id="contact" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black text-foreground md:text-4xl">
            {text.contact.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">
            {text.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* contact info */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-gradient-hero p-6 text-primary-foreground shadow-elevated md:p-8">
              <div className="text-sm font-semibold uppercase tracking-wider text-accent">
                {messages.callBanner}
              </div>
              <a
                href={buttons.callNow.link}
                className="mt-3 block text-3xl font-black text-primary-foreground hover:text-accent md:text-4xl"
              >
                {text.business.phoneDisplay}
              </a>

              <div className="mt-6 space-y-4 text-sm text-primary-foreground/85">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-accent" />
                  <div>
                    <div className="font-semibold text-primary-foreground">Hours</div>
                    <div>{text.business.hours}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-accent" />
                  <div>
                    <div className="font-semibold text-primary-foreground">Email</div>
                    <a href={`mailto:${text.business.email}`} className="hover:underline">
                      {text.business.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-accent" />
                  <div>
                    <div className="font-semibold text-primary-foreground">Office</div>
                    <div>{text.business.address}</div>
                  </div>
                </div>
              </div>

              <a
                href={buttons.callNow.link}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-cta px-6 py-3.5 text-base font-bold text-accent-foreground shadow-cta hover:brightness-110"
              >
                <Phone className="h-5 w-5" />
                {buttons.callNow.text}
              </a>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl shadow-card ring-1 ring-border">
              <iframe
                title="Service area map"
                src="https://www.google.com/maps?q=Dallas,TX&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
              />
            </div>
          </div>

          {/* form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-card p-6 shadow-card ring-1 ring-border md:p-8">
              <h3 className="text-xl font-bold text-foreground">
                {text.contact.formTitle}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Takes 20 seconds. We'll call you back within 5 minutes.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                <div>
                  <label htmlFor="name" className="text-sm font-semibold text-foreground">
                    {text.contact.formNameLabel}
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder={text.contact.formNamePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-semibold text-foreground">
                    {text.contact.formPhoneLabel}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder={text.contact.formPhonePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="text-sm font-semibold text-foreground">
                    {text.contact.formServiceLabel}
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                  >
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-semibold text-foreground">
                    {text.contact.formMessageLabel}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder={text.contact.formMessagePlaceholder}
                    className="mt-1.5 w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
                  />
                </div>

                {error && (
                  <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                    {error}
                  </div>
                )}
                {status === "success" && (
                  <div className="rounded-lg bg-success/10 px-4 py-3 text-sm font-medium text-success">
                    {messages.formSuccess}
                  </div>
                )}
                {status === "error" && (
                  <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                    {messages.formError}
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-gradient-cta px-6 py-4 text-base font-bold text-accent-foreground shadow-cta transition hover:brightness-110"
                >
                  {text.contact.formSubmit}
                </button>

                <div className="text-center text-xs uppercase tracking-wider text-muted-foreground">
                  {text.contact.orDivider}
                </div>
                <a
                  href={buttons.callNow.link}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary px-6 py-3.5 text-base font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  <Phone className="h-5 w-5" />
                  {text.business.phoneDisplay}
                </a>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
