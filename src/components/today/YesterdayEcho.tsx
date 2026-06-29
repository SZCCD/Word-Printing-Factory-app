import type { Word } from '@/types'

interface Props { words: Word[]; onWordClick: (word: Word) => void }

export default function YesterdayEcho({ words, onWordClick }: Props) {
  if (words.length === 0) return null
  return (
    <div>
      <h3 className="text-newspaper-subtitle mb-2 text-dogear/60">昨日回响</h3>
      <div className="space-y-1">
        {words.map((w) => (
          <button
            key={w.id}
            onClick={() => onWordClick(w)}
            className="w-full text-left px-3 py-2 rounded-lg text-sm text-dogear/70 hover:bg-dogear/5 transition-colors flex items-center gap-2"
          >
            <span className="w-1 h-1 rounded-full bg-dogear/40" />
            <span className="font-serif italic">{w.word}</span>
            <span className="text-xs text-ink-gray/30">{w.meaning}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
