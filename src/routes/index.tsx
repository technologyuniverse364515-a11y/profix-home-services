import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { ServiceAreas } from "@/components/site/ServiceAreas";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { StickyCallBar } from "@/components/site/StickyCallBar";
import { text } from "@/config/text";
import { messages } from "@/config/messages";
import { images } from "@/config/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `${text.business.name} — 24/7 Plumbing, Electrical & HVAC Repair`,
      },
      {
        name: "description",
        content: `${text.business.name}: ${messages.urgency}. ${text.hero.subtitle}`,
      },
      { property: "og:title", content: `${text.business.name} — Emergency Home Repair` },
      { property: "og:description", content: text.hero.subtitle },
      { property: "og:image", content: images.hero },
      { name: "twitter:image", content: images.hero },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
}
