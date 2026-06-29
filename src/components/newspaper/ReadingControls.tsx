import type { LearningResult } from '@/types'

interface Props { onResult: (result: LearningResult) => void }

export default function ReadingControls({ onResult }: Props) {
  return (
    <div className="flex gap-2">
      <button onClick={() => onResult('unknown')} className="flex-1 py-3 rounded-lg border border-hot-red/20 text-hot-red/70 text-sm font-medium hover:bg-hot-red/5 transition-colors">不认识</button>
      <button onClick={() => onResult('fuzzy')} className="flex-1 py-3 rounded-lg border border-dogear/30 text-dogear/70 text-sm font-medium hover:bg-dogear/5 transition-colors">模糊</button>
      <button onClick={() => onResult('known')} className="flex-1 py-3 rounded-lg border border-ink-green/20 text-ink-green/70 text-sm font-medium hover:bg-ink-green/5 transition-colors">认识</button>
    </div>
  )
}
