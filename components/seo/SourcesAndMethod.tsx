import Link from 'next/link'
import { localePath } from '@/lib/i18n/paths'
import { EDITORIAL_TEAM_NAME } from '@/lib/site/people'

// "How we calculated this" + cited sources + verification date.
// Shows readers (and search engines) where the figures come from and how fresh they are.
export function SourcesAndMethod({
  locale,
  methodology,
  sources,
  lastVerified,
}: {
  locale: string
  methodology?: string | null
  sources?: { label: string; url: string }[] | null
  lastVerified?: string | null
}) {
  const hasSources = !!sources && sources.length > 0
  if (!methodology && !hasSources) return null

  const d = lastVerified ? new Date(lastVerified) : null
  const dateLabel =
    d && !Number.isNaN(d.getTime())
      ? d.toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' })
      : null

  return (
    <section className="mt-8 border-t border-gray-100 pt-6" aria-labelledby="sources-heading">
      <h3 id="sources-heading" className="text-lg font-bold text-gray-900 mb-2">
        How we calculated this and where the figures come from
      </h3>
      {methodology && <p className="text-sm leading-relaxed text-gray-700 mb-4">{methodology}</p>}
      {hasSources && (
        <>
          <p className="text-sm font-semibold text-gray-800 mb-1">Sources</p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
            {sources!.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-700 underline-offset-2 hover:underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-4 text-xs text-gray-500">
        Written by the {EDITORIAL_TEAM_NAME}
        {dateLabel && <> · Figures last verified {dateLabel}</>}
        {' · '}
        <Link href={`${localePath(locale, '/about')}`} className="underline underline-offset-2">
          How we check our content
        </Link>
      </p>
    </section>
  )
}
