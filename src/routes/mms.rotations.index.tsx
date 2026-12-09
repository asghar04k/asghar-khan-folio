import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { mmsRotations } from "@/content/portfolio";

export const Route = createFileRoute("/mms/rotations/")({
  head: () => ({
    meta: [
      { title: "MMS Rotations · Asghar Khan" },
      {
        name: "description",
        content:
          "Basic science, clinical science, and community engaged learning rotations in the Master of Medical Sciences program.",
      },
      { property: "og:title", content: "MMS Rotations · Asghar Khan" },
      { property: "og:description", content: "Rotation placements and reflections." },
    ],
  }),
  component: RotationsPage,
});

function RotationsPage() {
  return (
    <PageShell
      eyebrow="MMS Program"
      title="Rotations"
      intro="Three placements across laboratory, clinical, and community settings."
    >
      <ul className="grid auto-rows-fr gap-3 sm:grid-cols-3">
        {mmsRotations.map((r, i) => (
          <Reveal as="li" key={r.slug} delay={i * 50}>
            <Link
              to="/mms/rotations/$slug"
              params={{ slug: r.slug }}
              className="lift flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6"
            >
              <div>
                {r.status && (
                  <p className="ledger mb-3 inline-block rounded-full bg-primary/10 px-2.5 py-1 text-primary">
                    {r.status}
                  </p>
                )}
                <h2 className="font-medium text-balance">{r.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{r.description}</p>
                {r.partner && <p className="ledger mt-3">Partner: {r.partner}</p>}
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary">
                View rotation <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </PageShell>
  );
}
