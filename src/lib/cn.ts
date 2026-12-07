export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Date longue : « 4 décembre 2026 » (fr) · « 4 December 2026 » (en). */
export function formatDate(iso: string, locale: "fr" | "en" = "fr") {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}
