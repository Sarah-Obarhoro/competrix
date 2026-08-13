import { useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import type { BizDNAProfile } from '../types/bizdna'
import { BizDNACardShare } from './BizDNACardShare'

interface ShareCardPanelProps {
  profile: BizDNAProfile
}

export function ShareCardPanel({ profile }: ShareCardPanelProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function downloadPng() {
    const node = cardRef.current
    if (!node) return
    setBusy(true)
    setError(null)
    try {
      // Measure full content box so nothing is cropped in the export.
      const width = node.scrollWidth
      const height = node.scrollHeight
      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        width,
        height,
        backgroundColor: '#0b1017',
        style: {
          width: `${width}px`,
          height: `${height}px`,
          transform: 'none',
        },
      })
      const link = document.createElement('a')
      link.download = `competrix-${profile.id}.png`
      link.href = dataUrl
      link.click()
    } catch {
      setError('Download failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-slate-50 sm:text-lg">
            Share results
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Save an image of your profile for Slack, email, or LinkedIn.
          </p>
        </div>
        <button
          type="button"
          onClick={downloadPng}
          disabled={busy}
          className="shrink-0 rounded-lg bg-teal-500/90 px-3.5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-400 disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? 'Saving…' : 'Download'}
        </button>
      </div>

      <div className="flex justify-center rounded-2xl border border-slate-800/80 bg-slate-950/50 px-3 py-5 sm:px-6 sm:py-6">
        <BizDNACardShare profile={profile} captureRef={cardRef} />
      </div>

      {error && <p className="text-center text-xs text-rose-300">{error}</p>}
    </section>
  )
}
