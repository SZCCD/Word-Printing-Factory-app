import { X } from 'lucide-react'
import type { Word } from '@/types'

interface Props {
  words: Word[]
  currentIndex: number
  onJump: (index: number) => void
  onClose: () => void
}

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export default function IndexSidebar({ words, onJump, onClose }: Props) {
  const groups: Record<string, number> = {}
  words.forEach((w, i) => {
    const firstChar = w.word.charAt(0).toUpperCase()
    if (!groups[firstChar]) groups[firstChar] = i
  })

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />
      <div className="relative w-64 bg-newsprint h-full overflow-y-auto p-5 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-ink-black">索引号外</h3>
          <button onClick={onClose}><X size={18} className="text-ink-gray/50" /></button>
        </div>
        <div className="space-y-0.5">
          {alphabet.map((letter) => {
            const hasWord = groups[letter] !== undefined
            return (
              <button
                key={letter}
                disabled={!hasWord}
                onClick={() => { if (hasWord) { onJump(groups[letter]); onClose() } }}
                className={`w-full text-left px-2 py-1.5 rounded text-sm ${hasWord ? 'text-ink-black hover:bg-ink-black/5' : 'text-ink-gray/15'}`}
              >
                {letter}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
