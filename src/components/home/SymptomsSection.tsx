import Link from "next/link";
import { homeSymptoms } from "@/data/site";
import { reveal } from "@/lib/reveal";
import { Container, Eyebrow } from "@/components/ui/Container";
import { IconArrowRight } from "@/components/ui/Icons";

export function SymptomsSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div {...reveal()} className="flex flex-col gap-4">
            <Eyebrow>Vous reconnaissez-vous ?</Eyebrow>
            <h2 className="heading-48 max-w-[660px] text-ink">
              Quatre signaux qui montrent qu’il est temps d’agir sur vos flux.
            </h2>
          </div>
          <p {...reveal(100)} className="body-16 max-w-[420px] text-ink-70">
            Chaque symptôme pointe vers un levier précis. Sélectionnez la
            situation qui ressemble le plus à votre quotidien.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {homeSymptoms.map((item, idx) => (
            <Link
              key={item.id}
              href={`/services/${item.serviceSlug}`}
              {...reveal(idx * 80)}
              className="card-lift group flex flex-col justify-between gap-6 rounded-[22px] border border-line bg-sand/70 p-7 hover:border-teal-600/60 hover:bg-white sm:p-8"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-coral-50 text-[13px] font-bold tabular-nums text-coral-600 transition-colors group-hover:bg-coral-500 group-hover:text-night">
                    {item.number}
                  </span>
                  <span className="text-[13px] font-semibold text-teal-800">
                    {item.serviceLabel}
                  </span>
                </div>
                <h3 className="heading-28 text-ink transition-colors group-hover:text-teal-800">
                  {item.symptom}
                </h3>
                <p className="body-16 text-ink-70">{item.detail}</p>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-line/80 pt-4">
                <span className="text-[14px] font-semibold text-teal-800 group-hover:text-coral-600">
                  Explorer la réponse adaptée
                </span>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-teal-800 ring-1 ring-line transition-all group-hover:translate-x-0.5 group-hover:bg-coral-500 group-hover:text-night group-hover:ring-coral-500">
                  <IconArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
