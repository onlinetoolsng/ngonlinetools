// Answer-first summary shown at the top of a tool's article section.
// Written for readers and for search features that quote a direct answer.
export function KeyTakeaways({ items, title = 'Quick answer' }: { items: string[]; title?: string }) {
  if (!items || items.length === 0) return null
  return (
    <aside
      className="mb-6 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-4"
      aria-label={title}
    >
      <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-800 mb-2">{title}</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed text-gray-800">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </aside>
  )
}
