import { testimonials } from "@/data/site";
import { reveal } from "@/lib/reveal";
import { Container, Eyebrow } from "@/components/ui/Container";

export function TestimonialsSection() {
  return (
    <section className="border-t border-line bg-white py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <div {...reveal()} className="flex flex-col gap-4">
          <Eyebrow>Témoignages</Eyebrow>
          <h2 className="heading-48 max-w-[660px] text-ink">
            Ce que retiennent les dirigeants et gestionnaires accompagnés.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <figure
              key={t.id}
              {...reveal(idx * 90)}
              className={`flex flex-col justify-between gap-8 rounded-[22px] p-7 sm:p-8 ${
                idx === 0
                  ? "card-lift-dark bg-ink text-white"
                  : "card-lift border border-line bg-sand/70 text-ink hover:border-teal-600/60 hover:bg-white"
              }`}
            >
              <blockquote
                className={`body-16 font-medium ${
                  idx === 0 ? "text-white/95" : "text-ink"
                }`}
              >
                « {t.quote} »
              </blockquote>

              <figcaption
                className={`flex items-center gap-3.5 border-t pt-5 ${
                  idx === 0 ? "border-teal-800" : "border-line"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                    idx === 0
                      ? "bg-teal-800 text-mint"
                      : "bg-teal-100 text-teal-800"
                  }`}
                >
                  {t.author
                    .split(" ")
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-[15px] font-semibold ${
                      idx === 0 ? "text-white" : "text-ink"
                    }`}
                  >
                    {t.author}
                  </p>
                  <p
                    className={`text-[13px] ${
                      idx === 0 ? "text-teal-200" : "text-ink-70"
                    }`}
                  >
                    {t.role} · {t.organization}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
