import type { Word } from '@/types'

interface Props { words: Word[] }

export default function FlashBriefing({ words }: Props) {
  if (words.length === 0) return null
  return (
    <div>
      <h3 className="text-newspaper-subtitle mb-2">快讯速览</h3>
      <div className="flex flex-wrap gap-1.5">
        {words.map((w) => (
          <span key={w.id} className="px-2.5 py-1 rounded-full bg-ink-black/[0.04] text-xs text-ink-gray/70 font-serif">{w.word}</span>
        ))}
      </div>
    </div>
  )
}
