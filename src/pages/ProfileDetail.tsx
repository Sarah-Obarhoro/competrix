import { Link, useParams } from 'react-router-dom'
import { BizDNACard } from '../components/BizDNACard'
import { ShareCardPanel } from '../components/ShareCardPanel'
import { TrendSparkline } from '../components/TrendSparkline'
import { getProfileById } from '../data/mockProfiles'

export function ProfileDetail() {
  const { id } = useParams<{ id: string }>()
  const profile = id ? getProfileById(id) : undefined

  if (!profile) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p className="text-slate-300">Player not found.</p>
        <Link
          to="/standings"
          className="mt-4 inline-block text-sm font-medium text-teal-300 hover:text-teal-200"
        >
          Back to standings
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 pb-10 pt-5 sm:gap-6 sm:px-6 sm:pb-12 sm:pt-8">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            to="/standings"
            className="inline-flex min-h-9 items-center text-xs font-medium text-slate-500 transition hover:text-slate-300"
          >
            ← Standings
          </Link>
          <h1 className="mt-2 truncate text-[1.65rem] font-semibold tracking-tight text-slate-50 sm:text-3xl">
            {profile.playerName}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{profile.archetype}</p>
        </div>
        {profile.isCurrentPlayer && (
          <span className="mt-8 shrink-0 rounded-md bg-teal-400/15 px-2 py-1 text-[11px] font-medium uppercase tracking-wide text-teal-300">
            You
          </span>
        )}
      </div>

      <BizDNACard profile={profile} animateIn />

      <section>
        <h2 className="mb-3 text-sm font-semibold text-slate-200">
          Progress by dimension
        </h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {profile.dimensions.map((dimension) => (
            <li key={dimension.id}>
              <TrendSparkline
                label={dimension.label}
                currentScore={dimension.score}
                points={profile.history[dimension.id] ?? []}
              />
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-slate-800/80 pt-6">
        <ShareCardPanel profile={profile} />
      </div>
    </div>
  )
}
