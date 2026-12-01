import type { TransmissionType } from "@/lib/content/types";
import type { Dictionary } from "@/lib/i18n";

export function TypeChip({ type, dict, mint }: { type: TransmissionType; dict: Dictionary; mint?: boolean }) {
  return <span className={`chip ${mint ?? type === "note" ? "chip-mint" : ""}`}>{dict.types[type]}</span>;
}
