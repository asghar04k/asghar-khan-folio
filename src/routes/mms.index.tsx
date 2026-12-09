import { createFileRoute, Link } from "@tanstack/react-router";

import { PageShell } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/mms/")({
  head: () => ({
    meta: [
      { title: "MMS Program Portfolio · Asghar Khan" },
      {
        name: "description",
        content:
          "Program portfolio for the Master of Medical Sciences at Western University: courses, rotations, capstone, and seminars.",
      },
      { property: "og:title", content: "MMS Program Portfolio · Asghar Khan" },
      {
        property: "og:description",
        content: "Coursework artifacts, rotation reflections, and capstone progress.",
      },
    ],
  }),
  component: MmsIndex,
});

const stats = [
  { value: "8", label: "courses" },
  { value: "3", label: "rotations" },
  { value: "9 wks", label: "lab bootcamp" },
  { value: "1", label: "capstone team" },
] as const;

const journey = [
  {
    to: "/mms/courses",
    label: "Courses & Seminars",
    note: "Coursework in research design, ethics, data science, and science communication, plus a weekly seminar series across two terms.",
  },
  {
    to: "/mms/lab",
    label: "Lab & Journal Club",
    note: "A nine-week hands-on lab bootcamp running two real experiments, plus a recurring journal club.",
  },
  {
    to: "/mms/rotations",
    label: "Rotations",
    note: "Three placements: a lab bench, a clinical setting, and a community partner.",
  },
  {
    to: "/mms/capstone",
    label: "Capstone",
    note: "Our team's systematic review on mistrust and access to mental health care.",
  },
] as const;

function MmsIndex() {
  return (
    <PageShell
      eyebrow="Master of Medical Sciences"
      title="Program Portfolio"
      intro="Building toward a career at the intersection of research and clinical care, at Western's Schulich School of Medicine & Dentistry. Here's the whole program at a glance."
    >
      <Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-muted/70 p-4 text-center">
              <p className="font-mono text-2xl text-primary">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <Link
          to="/mms/courses/$slug"
          params={{ slug: "science-policy" }}
          className="lift wash-soft block rounded-3xl border border-primary/30 bg-card p-6 sm:p-7"
        >
          <p className="ledger text-primary">Featured</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">Drug policy simulation</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            A month as a policy team for Health Canada: from evidence to a regulatory fix for who
            gets included in drug trials.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            See the Science Policy course <span aria-hidden="true">→</span>
          </span>
        </Link>
      </Reveal>

      <ol className="mt-6 space-y-3">
        {journey.map((s, i) => (
          <Reveal as="li" key={s.to} delay={i * 60}>
            <Link
              to={s.to}
              className="lift flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="ledger mt-0.5 shrink-0 text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{s.label}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{s.note}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </PageShell>
  );
}
