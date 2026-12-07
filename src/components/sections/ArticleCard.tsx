import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/content/types";
import { Photo } from "@/components/ui/Photo";
import { resolveImage } from "@/lib/media";
import { cn, formatDate } from "@/lib/cn";
import { getI18n } from "@/i18n/server";

export async function ArticleCard({
  article,
  featured = false,
  horizontal = false,
  className,
}: {
  article: Article;
  featured?: boolean;
  horizontal?: boolean;
  className?: string;
}) {
  const { locale, t, lp } = await getI18n();
  const cover = resolveImage(article.cover, t.news.cover, article.title, locale);
  return (
    <article className={cn("group relative", horizontal && "grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-14", className)}>
      <Photo
        asset={cover}
        compact={!featured}
        sizes={featured ? "(min-width:1024px) 55vw, 100vw" : "(min-width:1024px) 30vw, 100vw"}
        className={cn("w-full", featured ? "aspect-[16/10]" : "aspect-[3/2]")}
        imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
      />
      <div className={cn("pt-6", featured && "md:pt-8", horizontal && "md:pt-0")}>
        <p className="eyebrow flex items-center gap-3 text-brass">
          {article.category}
          <span className="h-px w-5 bg-ink/20" aria-hidden />
          <time dateTime={article.publishedAt} className="font-medium normal-case tracking-normal text-muted">
            {formatDate(article.publishedAt, locale)}
          </time>
        </p>
        <h3 className={cn("mt-4 font-display leading-[1.08] text-ink", featured ? "text-[clamp(2rem,3.2vw,2.9rem)]" : "text-[1.65rem]")}>
          <Link href={lp(`/actualites/${article.slug}`)} className="link-underline after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className={cn("mt-4 leading-relaxed text-muted", featured ? "max-w-xl text-lg" : "text-[0.95rem]")}>{article.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
          {t.news.read} <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </article>
  );
}
