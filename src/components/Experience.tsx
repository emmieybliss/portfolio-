import { education, experience } from "@/content/experience";

export function ExperienceTimeline() {
  return (
    <ol className="relative border-l border-line pl-8 sm:pl-10">
      {experience.map((item) => (
        <li key={item.organisation} className="reveal relative pb-14 last:pb-2">
          <span className="absolute -left-[37px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-accent ring-4 ring-bg sm:-left-[45px]" aria-hidden />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-faint">
            {item.period && <span>{item.period}</span>}
            <span>{item.location}</span>
            {item.registration && (
              <>
                <span aria-hidden>·</span>
                <span>{item.registration}</span>
              </>
            )}
          </div>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{item.position}</h3>
          <p className="mt-1 text-lg text-muted">{item.organisation}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">{item.description}</p>
          <p className="mt-5 text-xs uppercase tracking-[0.14em] text-faint">{item.type}</p>
          <ul className="mt-6 grid max-w-3xl gap-2 sm:grid-cols-2">
            {item.responsibilities.map((r) => (
              <li key={r} className="flex items-center gap-3 rounded-lg border border-line bg-elevated px-4 py-3 text-sm">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function EducationCard() {
  return (
    <div className="grid gap-4">
      {education.map((ed) => (
        <div key={ed.institution} className="reveal card grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
          <div>
            <p className="eyebrow">Education</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              {ed.degree}, {ed.discipline}
            </h3>
            <p className="mt-1 text-muted">
              {ed.institution}
              {ed.period ? ` · ${ed.period}` : ""}
            </p>
            {ed.summary && <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{ed.summary}</p>}
          </div>
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-faint">Class</dt>
              <dd className="mt-1 text-sm font-medium">{ed.classification}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.14em] text-faint">CGPA</dt>
              <dd className="display mt-0.5 text-3xl whitespace-nowrap">{ed.cgpa}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );
}
