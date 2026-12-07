import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "light" | "outline-light" | "outline" | "dark";

const styles: Record<Variant, string> = {
  primary: "bg-brass text-ink hover:bg-brass-soft",
  light: "bg-white text-ink hover:bg-ivory",
  dark: "bg-ink text-white hover:bg-ink-soft",
  "outline-light": "border border-white/35 text-white hover:border-white hover:bg-white/5",
  outline: "border border-ink/20 text-ink hover:border-ink",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  icon = true,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  external?: boolean;
}) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-3 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      )}
    </>
  );
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
