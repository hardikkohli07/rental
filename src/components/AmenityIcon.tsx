import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function AmenityIcon({ name, className }: { name: string; className?: string }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.CircleDot;
  return <Icon className={className} />;
}