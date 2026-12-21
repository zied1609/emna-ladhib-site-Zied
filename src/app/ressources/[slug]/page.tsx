import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/data/resources";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Container";
import { CtaSection } from "@/components/ui/CtaSection";
import { IconCheck } from "@/components/ui/Icons";

export const instant = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article introuvable" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles.filter((a) => a.slug !== article.slug);

  return (
    <>
      <section className="bg-night pb-14 pt-12 text-white sm:pb-16 sm:pt-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Accueil", href: "/" },
              { label: "Ressources", href: "/ressources" },
              { label: article.title },
            ]}
          />
          <div className="max-w-[780px]">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow className="text-mint">{article.category}</Eyebrow>
              <span className="meta-label text-teal-300">
                · {article.readTime}
              </span>
            </div>
            <h1 className="heading-48 mt-4 text-mist sm:!text-[48px]">
              {article.title}
            </h1>
            <p className="body-18 mt-5 text-fog">{article.excerpt}</p>
          </div>
        </Container>
      </section>

      <article className="bg-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)]">
          <div className="flex flex-col gap-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-4">
                <h2 className="heading-28 text-ink">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="body-16 text-ink-70">
                    {p}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-1 flex flex-col gap-3 border-y border-line py-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="body-16 flex items-start gap-3 text-ink"
                      >
                        <IconCheck className="mt-[3px] size-5 text-coral-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <div className="rounded-[24px] border border-teal-200 bg-teal-50 p-7">
              <p className="eyebrow-label text-teal-800">À retenir</p>
              <p className="body-18 mt-2 font-medium text-ink">
                {article.takeaway}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  href={`/consultation?service=${article.recommendedService}`}
                  variant="ink"
                  size="sm"
                >
                  Parler de : {article.recommendedServiceLabel}
                </Button>
                <Button
                  href={`/services/${article.recommendedService}`}
                  variant="outline"
                  size="sm"
                  arrow={false}
                >
                  Voir le service associé
                </Button>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-2xl border border-line bg-sand p-6">
              <p className="eyebrow-label text-coral-600">Outil gratuit</p>
              <h3 className="title-20 mt-2 text-ink">
                Où en est votre maturité Lean ?
              </h3>
              <p className="body-14 mt-2 text-ink-70">
                Faites notre autodiagnostic en 8 questions et téléchargez le
                gabarit A3.
              </p>
              <div className="mt-4">
                <Button
                  href="/ressources#autodiagnostic"
                  variant="coral"
                  size="sm"
                  className="w-full"
                >
                  Faire l’autodiagnostic
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="eyebrow-label text-ink-40">Autres articles</p>
              <ul className="mt-4 flex flex-col divide-y divide-line">
                {relatedArticles.map((other) => (
                  <li key={other.slug} className="py-3.5 first:pt-0 last:pb-0">
                    <Link
                      href={`/ressources/${other.slug}`}
                      className="text-[15px] font-semibold text-ink transition-colors hover:text-teal-700"
                    >
                      {other.title}
                    </Link>
                    <p className="meta-label mt-1 text-ink-40">
                      {other.readTime}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </article>

      <CtaSection
        href={`/consultation?service=${article.recommendedService}`}
      />
    </>
  );
}
