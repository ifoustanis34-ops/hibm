import { FileClock } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Indique qu'un contenu officiel doit être transmis par l'établissement.
 * Rien n'est inventé à sa place.
 */
export function Pending({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 border-l-2 border-brass py-1 pl-5 text-[0.95rem] leading-relaxed",
        tone === "dark" ? "text-white/60" : "text-muted",
        className,
      )}
    >
      <FileClock className="mt-0.5 size-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden />
      <div>{children}</div>
    </div>
  );
}
