import { methodSteps } from "@/data/approach";
import { reveal } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { IconArrowRight, IconFileCheck } from "@/components/ui/Icons";

export function MethodSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow>Notre démarche</Eyebrow>
            <h2 className="heading-48 max-w-[640px] text-ink">
              Quatre étapes claires, du terrain jusqu’à l’autonomie.
            </h2>
          </div>
          <div {...reveal(100)}>
            <Button href="/approche" variant="outline">
              Découvrir notre approche
            </Button>
          </div>
        </div>

        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {methodSteps.map((item, idx) => (
            <li
              key={item.step}
              {...reveal(idx * 90)}
              className="card-lift group flex flex-col justify-between gap-6 rounded-[22px] border border-line bg-sand/60 p-6 hover:border-teal-600/60 hover:bg-white"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span
                    className={`heading-36 tabular-nums ${
                      idx === 0 ? "text-coral-500" : "text-teal-700"
                    }`}
                  >
                    {item.step}
                  </span>
                  {idx < methodSteps.length - 1 ? (
                    <IconArrowRight className="hidden size-4 text-ink-40 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-700 lg:block" />
                  ) : null}
                </div>
                <h3 className="heading-28 text-ink">{item.title}</h3>
                <p className="text-[14px] font-semibold text-teal-800">
                  {item.subtitle}
                </p>
                <p className="body-14 text-ink-70">{item.description}</p>
              </div>

              <div className="flex items-start gap-2.5 border-t border-line pt-4">
                <IconFileCheck className="mt-0.5 size-4 text-teal-700" />
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-ink-40">
                    Livrable clé
                  </p>
                  <p className="mt-0.5 text-[14px] font-semibold text-ink">
                    {item.deliverable}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
