import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { RevealWords, Reveal } from "@/components/ui/Reveal";
import { resolveImage } from "@/lib/media";
import { getContent } from "@/content";
import { getI18n } from "@/i18n/server";

export async function AdmissionsCta({ index }: { index?: string }) {
  const { locale, t, lp } = await getI18n();
  const { slots } = getContent(locale);
  const img = resolveImage(slots.admissions.path, slots.admissions.label, slots.admissions.alt, locale);
  return (
    <section className="relative overflow-hidden bg-ink text-white" aria-labelledby="cta-admissions">
      <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
        <Photo asset={img} dark bare sizes="42vw" className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/30 to-transparent" aria-hidden />
      </div>
      <div className="container-x relative py-24 md:py-36">
        <div className="max-w-3xl">
          <p className="eyebrow mb-8 flex items-center gap-3 text-brass-soft">
            {index && <span className="font-display text-base italic normal-case tracking-normal">{index}</span>}
            {index && <span className="h-px w-8 bg-white/25" aria-hidden />}
            {t.cta.eyebrow}
          </p>
          <h2 id="cta-admissions">
            <RevealWords text={t.cta.title} className="display block text-[clamp(3rem,7.5vw,7rem)]" />
          </h2>
          <Reveal delay={0.25}>
            <p className="lead mt-8 max-w-xl text-white/70">{t.cta.text}</p>
            <div className="mt-12 flex flex-col flex-wrap gap-3 sm:flex-row">
              <ButtonLink href={lp("/contact")} variant="primary">
                {t.common.apply}
              </ButtonLink>
              <ButtonLink href={lp("/admissions#frais")} variant="light">
                {t.common.seeFees}
              </ButtonLink>
              <ButtonLink href={lp("/contact#formulaire")} variant="outline-light">
                {t.common.contactAdmissions}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
