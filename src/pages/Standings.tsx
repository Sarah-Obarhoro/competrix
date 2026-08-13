import { BizDNACardCompact } from '../components/BizDNACardCompact'
import { mockProfiles } from '../data/mockProfiles'
import { averageScore } from '../types/bizdna'

export function Standings() {
  const ranked = [...mockProfiles].sort(
    (a, b) => averageScore(b) - averageScore(a),
  )

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 pb-10 pt-5 sm:gap-6 sm:px-6 sm:pb-12 sm:pt-8">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-teal-300/80">
          Cohort · Episode 4
        </p>
        <h1 className="mt-1 text-[1.65rem] font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Standings
        </h1>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">
          How the cohort is performing this episode. Open any player for their
          full profile.
        </p>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{ranked.length} players</span>
        <span>By overall score</span>
      </div>

      <ul className="flex flex-col gap-2">
        {ranked.map((profile, index) => (
          <li key={profile.id}>
            <BizDNACardCompact profile={profile} rank={index + 1} />
          </li>
        ))}
      </ul>
    </div>
  )
}
