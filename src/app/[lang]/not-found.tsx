import { ButtonLink } from "@/components/ui/Button";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { t, lp } = await getI18n();
  const N = t.notFound;
  return (
    <section className="flex min-h-[80svh] items-center bg-ink text-white">
      <div className="container-x pt-28">
        <p className="eyebrow text-brass-soft">{N.eyebrow}</p>
        <h1 className="display mt-6 text-[clamp(3rem,8vw,7rem)]">{N.title}</h1>
        <p className="lead mt-6 max-w-xl text-white/70">{N.text}</p>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={lp("/")} variant="light">
            {N.home}
          </ButtonLink>
          <ButtonLink href={lp("/formations")} variant="outline-light">
            {N.programs}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
