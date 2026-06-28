import { Search } from "lucide-react";
import Button from "@/components/ui/Button";
import { dict } from "@/lib/i18n/config";

/** Emotional hero with the main search call-to-action. */
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-accent/20 blur-3xl"
      />
      <div className="relative max-w-xl space-y-4">
        <h1 className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
          {dict.home.heroTitle}
        </h1>
        <p className="text-base text-muted">{dict.home.heroSubtitle}</p>
        <Button href="/buscar" size="lg">
          <Search className="size-5" />
          {dict.home.heroCta}
        </Button>
      </div>
    </section>
  );
}
