import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ArticleCard } from "@/components/sections/ArticleCard";
import { NewsBrowser } from "@/components/sections/NewsBrowser";
import { getContent } from "@/content";
import { getI18n } from "@/i18n/server";
import { getArticles } from "@/lib/repository";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return pageMetadata({ locale, title: t.news.metaTitle, description: t.news.metaDescription, path: "/actualites" });
}

export default async function ActualitesPage() {
  const { locale, t } = await getI18n();
  const { articleCategories } = getContent(locale);
  const articles = await getArticles();
  const [featured] = articles;
  const cards = Object.fromEntries(articles.map((a) => [a.slug, <ArticleCard key={a.slug} article={a} />]));

  return (
    <>
      <PageHero eyebrow={t.nav.actualites} title={t.news.title} intro={t.news.intro} crumbs={[{ name: t.nav.actualites, path: "/actualites" }]} />
      {featured && (
        <section className="border-b border-ink/10 py-20 md:py-28">
          <div className="container-x">
            <p className="eyebrow mb-10 text-brass">{t.news.featured}</p>
            <Reveal>
              <ArticleCard article={featured} featured horizontal />
            </Reveal>
          </div>
        </section>
      )}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <NewsBrowser
            categories={articleCategories}
            entries={articles.map(({ slug, title, excerpt, category }) => ({ slug, title, excerpt, category }))}
            cards={cards}
          />
        </div>
      </section>
    </>
  );
}
