import { Link } from 'react-router-dom'
import { BizDNACard } from '../components/BizDNACard'
import { MetricStrip } from '../components/MetricStrip'
import { ShareCardPanel } from '../components/ShareCardPanel'
import { currentPlayer, mockBusinessMetrics } from '../data/mockProfiles'

export function Dashboard() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 pb-10 pt-5 sm:gap-6 sm:px-6 sm:pb-12 sm:pt-8">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-teal-300/80">
          {currentPlayer.episodeLabel} complete
        </p>
        <h1 className="mt-1 text-[1.65rem] font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Your results
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
          How your competencies shifted this episode — and where to focus next.
        </p>
      </div>

      <BizDNACard profile={currentPlayer} animateIn />

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <a
          href="#share-card"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-teal-500/90 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-400"
        >
          Share results
        </a>
        <Link
          to="/standings"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
        >
          Cohort standings
        </Link>
        <Link
          to={`/profile/${currentPlayer.id}`}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
        >
          Full profile
        </Link>
      </div>

      <MetricStrip metrics={mockBusinessMetrics} />

      <div id="share-card" className="scroll-mt-20 border-t border-slate-800/80 pt-6">
        <ShareCardPanel profile={currentPlayer} />
      </div>
    </div>
  )
}
