import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { PageShell, SectionHeading } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { mmsCapstone as c } from "@/content/portfolio";

export const Route = createFileRoute("/mms/capstone")({
  head: () => ({
    meta: [
      { title: "MMS Capstone · Asghar Khan" },
      { name: "description", content: c.question },
      { property: "og:title", content: "MMS Capstone · Asghar Khan" },
      { property: "og:description", content: c.question },
    ],
  }),
  component: CapstonePage,
});

function CapstonePage() {
  return (
    <PageShell
      eyebrow="MMS Program"
      title="Capstone"
      intro={`Our team's systematic review on mistrust and access to mental health care. Team: ${c.teamName}.`}
    >
      <Reveal>
        <article className="wash-soft rounded-3xl border border-border bg-card p-6 sm:p-8">
          <p className="ledger">Our question</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance">{c.question}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-foreground/85">{c.problem}</p>
        </article>
      </Reveal>

      <SectionHeading note="Three milestones across the year.">Timeline</SectionHeading>
      <ol className="grid gap-4 sm:grid-cols-3">
        {c.milestones.map((m, i) => (
          <Reveal as="li" key={m.label} delay={i * 60}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-5">
              <p className="ledger flex items-center justify-between">
                <span>{m.label}</span>
                <span className={m.status === "next" ? "text-primary" : ""}>
                  {m.status === "next" ? "Coming up" : "Complete"}
                </span>
              </p>
              <h3 className="mt-2 font-medium text-balance">{m.title}</h3>
              <p className="mt-1 text-sm text-primary">{m.when}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <SectionHeading note={c.numbersNote}>The review in numbers</SectionHeading>
      <Reveal>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {c.numbers.map((n) => (
            <div key={n.label} className="rounded-2xl border border-border bg-card p-5">
              <dt className="text-3xl font-semibold tracking-tight text-primary">{n.value}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{n.label}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <SectionHeading>My role</SectionHeading>
      <Reveal>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-foreground/85 marker:text-primary">
          {c.role.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Reveal>

      <SectionHeading note="High level only.">What we found</SectionHeading>
      <Reveal>
        <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-foreground/85 marker:text-primary">
          {c.found.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Reveal>

      <SectionHeading note="Selected pieces of work.">Artifacts</SectionHeading>
      <ul className="space-y-6">
        {c.artifacts.map((a) => (
          <Reveal as="li" key={a.src}>
            <figure className="overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8">
              <figcaption>
                <h3 className="text-lg font-medium">{a.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{a.note}</p>
              </figcaption>
              <img
                src={a.src}
                alt={a.alt}
                loading="lazy"
                className="mx-auto mt-5 max-h-[720px] rounded-2xl border border-border bg-white object-contain"
              />
            </figure>
          </Reveal>
        ))}
      </ul>

      <SectionHeading note="Our team's papers. Click a preview to open the full PDF.">Papers</SectionHeading>
      <ul className="grid gap-5 sm:grid-cols-3">
        {c.papers.map((p) => (
          <Reveal as="li" key={p.pdf}>
            <a
              href={p.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary"
            >
              <div className="aspect-[4/5] overflow-hidden border-b border-border bg-white">
                <img
                  src={p.preview}
                  alt={`First page of ${p.title}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-5">
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.note}</p>
                <p className="mt-3 text-sm text-primary">Open PDF</p>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10">
        <figure className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-border">
          <img src={c.photo.src} alt={c.photo.alt} loading="lazy" className="w-full" />
          <figcaption className="border-t border-border px-4 py-2 text-center text-xs text-muted-foreground">
            {c.photo.caption}
          </figcaption>
        </figure>
      </Reveal>

      <SectionHeading>Reflection</SectionHeading>
      <Reveal>
        <article className="wash-soft rounded-3xl border border-border bg-card p-6 sm:p-8">
          <Quote className="h-7 w-7 text-primary/40" />
          <div className="mt-4 space-y-5">
            {c.reflection.map((p, i) =>
              i === 0 ? (
                <blockquote
                  key={p}
                  className="border-l-2 border-primary pl-5 text-lg leading-relaxed font-medium text-balance text-foreground"
                >
                  {p}
                </blockquote>
              ) : (
                <p key={p} className="leading-relaxed text-foreground/85">
                  {p}
                </p>
              ),
            )}
          </div>
        </article>
      </Reveal>
    </PageShell>
  );
}
