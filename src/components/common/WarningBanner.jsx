import { useState } from 'react'

export default function WarningBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="bg-yellow-500/15 border-b border-yellow-500/30 py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <p className="text-yellow-300 text-xs sm:text-sm text-center flex-1">
          🎓 <strong>Student Project</strong> — This is a demo crypto app built for educational purposes only. Not affiliated with Coinbase Inc. Do not enter real personal or financial information.
        </p>
        <button
          onClick={() => setDismissed(true)}
          className="text-yellow-400 hover:text-yellow-200 flex-shrink-0 text-lg leading-none"
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    </div>
  )
}
