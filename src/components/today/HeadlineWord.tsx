import type { Word } from '@/types'

interface Props {
  word: Word
  onClick?: () => void
}

export default function HeadlineWord({ word, onClick }: Props) {
  return (
    <div onClick={onClick} className="bg-white/60 rounded-box overflow-hidden border border-ink-black/[0.06] cursor-pointer">
      <div className="w-full h-36 bg-gradient-to-br from-paper-yellow/40 to-dogear/20 flex items-center justify-center">
        <span className="text-3xl font-serif font-bold text-ink-black/20">{word.word.charAt(0)}</span>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-hot-red" />
          <span className="text-lg font-serif font-bold text-ink-black tracking-wide">{word.word}</span>
        </div>
        <p className="text-sm text-ink-gray/80 mb-2">{word.meaning}</p>
        <p className="text-xs text-ink-gray/40 italic leading-relaxed line-clamp-2">"{word.exampleSentence}"</p>
      </div>
    </div>
  )
}
