import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { Photo } from "@/components/ui/Photo";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { ShareButtons } from "@/components/sections/ShareButtons";
import { getContent } from "@/content";
import { localizePath } from "@/i18n/config";
import { getI18n } from "@/i18n/server";
import { findImage, resolveImage } from "@/lib/media";
import { cn, formatDate } from "@/lib/cn";
import { getArticle, getArticles } from "@/lib/repository";
import { ORG_ID, pageMetadata, siteUrl } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/actualites/[slug]">): Promise<Metadata> {
  const { locale } = await getI18n();
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    locale,
    title: article.title,
    description: article.excerpt,
    path: `/actualites/${article.slug}`,
    image: findImage(article.cover),
    type: "article",
  });
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/actualites/[slug]">) {
  const { slug } = await params;
  const { locale, t, lp } = await getI18n();
  const { site } = getContent(locale);
  const [article, all] = await Promise.all([getArticle(slug), getArticles()]);
  if (!article) notFound();

  const url = `${siteUrl}${localizePath(`/actualites/${article.slug}`, locale)}`;
  const cover = resolveImage(article.cover, t.news.cover, article.title, locale);
  const similar = [
    ...all.filter((a) => a.slug !== article.slug && a.category === article.category),
    ...all.filter((a) => a.slug !== article.slug && a.category !== article.category),
  ].slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          inLanguage: locale,
          mainEntityOfPage: url,
          ...(cover.src ? { image: `${siteUrl}${cover.src}` } : {}),
          dateModified: article.publishedAt,
          author: { "@type": "Organization", "@id": ORG_ID, name: site.name, url: `${siteUrl}/` },
          publisher: { "@type": "Organization", "@id": ORG_ID, name: site.name, logo: { "@type": "ImageObject", url: `${siteUrl}/images/logo/logo.jpg` } },
        }}
      />
      <header className="bg-ink pb-24 pt-36 text-white md:pb-32 md:pt-44">
        <div className="container-x max-w-5xl">
          <Breadcrumbs
            items={[
              { name: t.nav.actualites, path: "/actualites" },
              { name: article.title, path: `/actualites/${article.slug}` },
            ]}
          />
          <p className="eyebrow mt-10 flex items-center gap-3 text-brass-soft">
            {article.category}
            <span className="h-px w-6 bg-white/25" aria-hidden />
            <time dateTime={article.publishedAt} className="font-medium normal-case tracking-normal text-white/60">
              {formatDate(article.publishedAt, locale)}
            </time>
          </p>
          <RevealWords as="h1" immediate text={article.title} className="display mt-6 block text-[clamp(2.6rem,6vw,5.4rem)]" />
          <Reveal delay={0.3} className="lead mt-8 max-w-3xl text-white/70">
            {article.excerpt}
          </Reveal>
        </div>
      </header>

      <div className="container-x -mt-14 max-w-6xl md:-mt-20">
        <Reveal y={40}>
          <Photo asset={cover} priority sizes="(min-width:1280px) 1150px, 100vw" className="aspect-[21/9] w-full" />
        </Reveal>
      </div>

      <article className="container-x grid max-w-6xl gap-12 py-16 md:py-24 lg:grid-cols-[200px_1fr]">
        <aside className="order-2 lg:order-1 lg:sticky lg:top-28 lg:self-start">
          <Link href={lp("/actualites")} className="eyebrow inline-flex items-center gap-2 text-muted hover:text-ink">
            <ArrowLeft className="size-3.5" /> {t.news.back}
          </Link>
        </aside>
        <div className="prose-hibm order-1 max-w-3xl lg:order-2">
          {article.body.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i}>{b.text}</h2>
            ) : b.type === "gallery" ? (
              <div key={i} className="mb-8 grid grid-cols-2 gap-3 md:gap-4">
                {b.images?.map((img) => {
                  const asset = resolveImage(img.src, img.alt, img.alt, locale);
                  const shape = img.ratio ? "" : img.wide ? "aspect-[4/3]" : "aspect-[3/4]";
                  const photo = (
                    <Photo
                      asset={asset}
                      sizes={img.wide ? "(min-width:1024px) 768px, 100vw" : "(min-width:1024px) 384px, 50vw"}
                      className="absolute inset-0"
                      imgClassName={img.ratio ? "object-contain" : undefined}
                    />
                  );
                  const box = cn("relative block bg-ink/5", img.wide && "col-span-2", shape);
                  const style = img.ratio ? { aspectRatio: img.ratio } : undefined;
                  // Clic : photo en taille réelle (utile pour lire une affiche ou un calendrier).
                  return asset.src ? (
                    <a key={img.src} href={asset.src} target="_blank" rel="noopener" className={cn(box, "group")} style={style} aria-label={`${img.alt} — ${t.news.openFull}`}>
                      {photo}
                    </a>
                  ) : (
                    <div key={img.src} className={box} style={style}>
                      {photo}
                    </div>
                  );
                })}
              </div>
            ) : b.type === "ul" ? (
              <ul key={i}>
                {b.items?.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            ) : (
              <p key={i} className={i === 0 ? "!text-[1.2rem] !text-ink" : undefined}>
                {b.text}
              </p>
            ),
          )}
          <div className="mt-14 border-t border-ink/10 pt-8">
            <ShareButtons url={url} title={article.title} />
          </div>
        </div>
      </article>

      {similar.length > 0 && (
        <section className="border-t border-ink/10 bg-ivory py-20 md:py-28" aria-labelledby="similaires">
          <div className="container-x">
            <h2 id="similaires" className="h-section mb-14 text-ink">
              {t.news.related}
            </h2>
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
              {similar.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
