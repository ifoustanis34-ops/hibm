import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  className,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p className={cn("eyebrow mb-6 flex items-center gap-3", align === "center" && "justify-center", dark ? "text-brass-soft" : "text-brass")}>
        {index && <span className="font-display text-base italic tracking-normal normal-case">{index}</span>}
        {index && <span className={cn("h-px w-8", dark ? "bg-white/25" : "bg-ink/20")} aria-hidden />}
        <span>{eyebrow}</span>
      </p>
      <h2 className={cn("h-section", dark ? "text-white" : "text-ink")}>{title}</h2>
      {intro && <div className={cn("lead mt-6", dark ? "text-white/70" : "text-muted")}>{intro}</div>}
    </Reveal>
  );
}
