import { CalendarDays, Clock, MapPin, Shirt, Sparkles } from "lucide-react";
import { withYear } from "@/lib/config";
import type { WeddingEvent } from "@/lib/events";

/**
 * The date / time / venue block of the Varmala and Phere pages, after the
 * inspiration site's printed details panel. `tone` adapts it to light or dark grounds.
 * Optional fields (dress code, note) appear only when filled in, in lib/events.ts.
 */

type Tone = "light" | "dark";

const TONES: Record<Tone, { panel: string; text: string; label: string; icon: string; rule: string }> = {
  light: { panel: "bg-ivory/80 border-gold/50", text: "text-ink", label: "text-ink-soft", icon: "text-[#9a1f25]", rule: "bg-gold/40" },
  dark: { panel: "bg-[#3d0a10]/55 border-[#dcbf7c]/40", text: "text-[#efe0b6]", label: "text-[#dcbf7c]/75", icon: "text-[#dcbf7c]", rule: "bg-[#dcbf7c]/30" },
};

export default function EventDetails({ event, tone = "light", className = "" }: { event: WeddingEvent; tone?: Tone; className?: string }) {
  const t = TONES[tone];
  const rows = [
    { Icon: CalendarDays, label: `Day ${event.day}`, value: withYear(event.date) },
    // an auspicious muhurat is labelled as such
    { Icon: event.timeLabel ? Sparkles : Clock, label: event.timeLabel ?? "Time", value: event.time },
    { Icon: MapPin, label: "Venue", value: event.venue },
    ...(event.dressCode ? [{ Icon: Shirt, label: "Dress Code", value: event.dressCode }] : []),
  ];
  return (
    <div className={`mx-auto w-full max-w-[20rem] rounded-[2px] border px-5 py-4 ${t.panel} ${className}`}>
      <dl>
        {rows.map(({ Icon, label, value }, i) => (
          <div key={label}>
            {i > 0 && <div className={`my-3 h-px w-full ${t.rule}`} aria-hidden />}
            <div className="flex items-center gap-4 text-left">
              <Icon className={`size-5 shrink-0 ${t.icon}`} strokeWidth={1.4} aria-hidden />
              <div className="min-w-0">
                <dt className={`font-caps text-[0.62rem] tracking-[0.28em] uppercase ${t.label}`}>{label}</dt>
                <dd className={`font-display text-[1.3rem] leading-tight font-medium [font-variant-numeric:lining-nums] ${t.text}`}>{value}</dd>
              </div>
            </div>
          </div>
        ))}
      </dl>
      {event.note && (
        <>
          <div className={`my-3 h-px w-full ${t.rule}`} aria-hidden />
          <p className={`text-center font-display text-[1.15rem] leading-snug italic ${t.text}`}>{event.note}</p>
        </>
      )}
    </div>
  );
}
