import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Quote } from "lucide-react";
import { PageShell, SectionHeading } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { mmsRotations } from "@/content/portfolio";

export const Route = createFileRoute("/mms/rotations/$slug")({
  loader: ({ params }) => {
    const rotation = mmsRotations.find((r) => r.slug === params.slug);
    if (!rotation) throw notFound();
    return rotation;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Rotation"} · Asghar Khan` },
      { name: "description", content: loaderData?.description ?? "" },
      { property: "og:title", content: `${loaderData?.title ?? "Rotation"} · Asghar Khan` },
      { property: "og:description", content: loaderData?.description ?? "" },
    ],
  }),
  component: RotationDetailPage,
});

function RotationDetailPage() {
  const r = Route.useLoaderData();

  return (
    <PageShell eyebrow="MMS Program · Rotations" title={r.title} intro={r.description}>
      <Link
        to="/mms/rotations"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All rotations
      </Link>

      <Reveal className="mt-8">
        {r.status && (
          <p className="ledger mb-3 inline-block rounded-full bg-primary/10 px-2.5 py-1 text-primary">
            {r.status}
          </p>
        )}
        <p className="ledger">What this rotation was about</p>
        <p className="mt-2 max-w-3xl text-lg leading-relaxed text-foreground/90">{r.summary}</p>
      </Reveal>

      <SectionHeading>{r.doingHeading}</SectionHeading>
      <Reveal>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-foreground/85 marker:text-primary">
          {r.doing.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        {r.learning && (
          <p className="mt-5 max-w-3xl leading-relaxed text-foreground/85">
            <span className="ledger mr-2">What I want to learn</span>
            {r.learning}
          </p>
        )}
      </Reveal>

      {r.deliverables.length > 0 && (
        <>
          <SectionHeading note="Selected pieces of work from this rotation.">
            Deliverables
          </SectionHeading>
          <ul className="space-y-6">
            {r.deliverables.map((d) => (
              <Reveal as="li" key={d.title}>
                <article className="overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8">
                  <h3 className="text-lg font-medium text-balance">{d.title}</h3>
                  <p className="mt-2 max-w-3xl leading-relaxed text-foreground/85">{d.body}</p>

                  {d.stats && (
                    <dl className="mt-5 grid max-w-xl grid-cols-3 gap-3">
                      {d.stats.map((s) => (
                        <div key={s.label} className="rounded-2xl bg-primary/8 p-4 text-center">
                          <dt className="text-2xl font-medium text-primary">{s.value}</dt>
                          <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {d.image && (
                    <img
                      src={d.image.src}
                      alt={d.image.alt}
                      className="mt-5 max-h-[640px] rounded-2xl border border-border object-contain"
                    />
                  )}

                  {d.link && (
                    <a
                      href={d.link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="lift mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                    >
                      {d.link.label} <ExternalLink className="h-4 w-4" />
                    </a>
                  )}

                  {d.pairs && (
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      {d.pairs.map((p) => (
                        <figure
                          key={p.src}
                          className="overflow-hidden rounded-2xl border border-border"
                        >
                          <img src={p.src} alt={p.alt} className="w-full" loading="lazy" />
                          <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground">
                            {p.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}

                  {d.steps && (
                    <ol className="mt-5 grid gap-3 sm:grid-cols-4">
                      {d.steps.map((st, i) => (
                        <li key={st.label} className="rounded-2xl bg-muted/50 p-4">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-sm font-medium text-primary">
                            {i + 1}
                          </span>
                          <p className="mt-3 font-medium">{st.label}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {st.text}
                          </p>
                        </li>
                      ))}
                    </ol>
                  )}
                </article>
              </Reveal>
            ))}
          </ul>
        </>
      )}

      {r.photos && r.photos.length > 0 && (
        <>
          <SectionHeading>Photos</SectionHeading>
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {r.photos.map((p) => (
                <figure key={p.src} className="overflow-hidden rounded-2xl border border-border">
                  <img src={p.src} alt={p.alt} className="max-h-[480px] w-full object-cover" />
                  <figcaption className="border-t border-border px-4 py-2 text-center text-xs text-muted-foreground">
                    {p.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </>
      )}

      {r.certifications && (
        <>
          <SectionHeading>Training completed</SectionHeading>
          <Reveal>
            {r.note && <p className="text-sm text-muted-foreground">{r.note}</p>}
            <ul className="mt-3 space-y-1.5">
              {r.certifications.map((c) => (
                <li key={c.pdf}>
                  <a
                    href={c.pdf}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    {c.title} <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </>
      )}

      {r.reflection.length > 0 ? (
        <>
          <SectionHeading>Reflection</SectionHeading>
          <Reveal>
            <article className="wash-soft rounded-3xl border border-border bg-card p-6 sm:p-8">
              <Quote className="h-7 w-7 text-primary/40" />
              <div className="mt-4 space-y-5">
                {r.reflection.map((p, i) =>
                  i === 0 ? (
                    <blockquote
                      key={p.slice(0, 24)}
                      className="border-l-2 border-primary pl-5 text-lg leading-relaxed font-medium text-balance text-foreground"
                    >
                      {p}
                    </blockquote>
                  ) : (
                    <p key={p.slice(0, 24)} className="leading-relaxed text-foreground/85">
                      {p}
                    </p>
                  ),
                )}
              </div>
            </article>
          </Reveal>
        </>
      ) : (
        r.comingNote && (
          <Reveal className="mt-10">
            <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
              {r.comingNote}
            </p>
          </Reveal>
        )
      )}
    </PageShell>
  );
}
