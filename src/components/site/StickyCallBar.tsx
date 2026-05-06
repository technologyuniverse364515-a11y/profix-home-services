import { Phone } from "lucide-react";
import { buttons } from "@/config/buttons";
import { messages } from "@/config/messages";

export function StickyCallBar() {
  return (
    <a
      href={buttons.callNow.link}
      aria-label={buttons.callNow.ariaLabel}
      className="fixed inset-x-3 bottom-3 z-50 flex items-center justify-center gap-2 rounded-xl bg-gradient-cta px-5 py-4 text-base font-bold text-accent-foreground shadow-cta animate-pulse-ring md:hidden"
    >
      <Phone className="h-5 w-5" />
      {messages.callBanner.replace("🚨 ", "")}
    </a>
  );
}
