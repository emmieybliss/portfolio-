import { engineeringCapabilities, skillGroups } from "@/content/skills";

export function SkillGroups() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <div key={group.title} className="reveal bg-elevated p-6 sm:p-7">
          <h3 className="text-sm font-semibold tracking-tight">{group.title}</h3>
          <p className="mt-1 text-sm text-faint">{group.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="rounded-full border border-line bg-bg px-3 py-1.5 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="reveal flex flex-col justify-between bg-fg p-6 text-bg sm:p-7">
        <p className="text-sm opacity-70">Philosophy</p>
        <p className="display mt-6 text-2xl leading-snug">Continuous learning, practical innovation and ownership.</p>
      </div>
    </div>
  );
}

export function Capabilities() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {engineeringCapabilities.map((cap, i) => (
        <li key={cap} className="reveal flex items-center gap-4 rounded-xl border border-line bg-elevated px-5 py-4">
          <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[15px] font-medium">{cap}</span>
        </li>
      ))}
    </ul>
  );
}
