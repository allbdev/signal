import type { Transmission } from "@/lib/content/types";
import type { Dictionary } from "@/lib/i18n";
import { TransmissionCard } from "./TransmissionCard";

export function TransmissionGrid({
  items,
  dict,
  headingLevel,
}: {
  items: Transmission[];
  dict: Dictionary;
  headingLevel?: 2 | 3;
}) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-5">
      {items.map((t) => (
        <TransmissionCard key={t.slug} t={t} dict={dict} headingLevel={headingLevel} />
      ))}
    </div>
  );
}
