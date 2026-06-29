import type { Word, ReadingMode } from '@/types'
import DogEar from './DogEar'

interface Props {
  word: Word
  isReview: boolean
  mode: ReadingMode
}

export default function NewspaperPage({ word, isReview, mode }: Props) {
  const isDeep = mode === 'deep'
  const isSpeed = mode === 'speed'
  const isMorning = mode === 'morning'
  const bgClass = isMorning ? 'bg-[#faf8f0]' : 'bg-white/80'

  return (
    <div className={`relative ${bgClass} rounded-box overflow-hidden border border-ink-black/[0.06]`}>
      {isReview && <DogEar />}
      {isDeep && (
        <div className="w-full h-40 bg-gradient-to-br from-paper-yellow/30 to-dogear/10 flex items-center justify-center">
          <span className="text-4xl font-serif font-bold text-ink-black/10">{word.word.charAt(0)}</span>
        </div>
      )}
      <div className="p-paper-pad">
        <p className="text-newspaper-subtitle mb-4">专栏 · {word.boxId === 'box-cet4' ? '核心动词' : '精选词汇'} / 页 {word.id.replace('w-', '')}</p>
        <div className="flex items-center gap-2 mb-3">
          {!isMorning && <span className="w-1.5 h-1.5 rounded-full bg-hot-red" />}
          <h2 className="font-serif text-3xl font-bold text-ink-black tracking-wide leading-tight">{word.word.split('').join('\u00b7')}</h2>
        </div>
        <p className="text-sm text-ink-gray/50 mb-3 font-mono">{word.phonetic}</p>
        <p className="text-base text-ink-gray/80 mb-4 font-medium">{word.meaning}</p>
        {!isSpeed && (
          <div className="border-l-2 border-dogear/30 pl-3 mb-4">
            <p className="text-sm text-ink-gray/60 italic leading-relaxed mb-1">"{word.exampleSentence}"</p>
            <p className="text-xs text-ink-gray/30">{word.exampleTranslation}</p>
          </div>
        )}
        {isSpeed && <p className="text-xs text-ink-gray/40 italic mb-4 line-clamp-2">"{word.exampleSentence}"</p>}
        {isDeep && word.rootAnalysis && (
          <div className="bg-ink-black/[0.02] rounded-lg p-3 mb-3">
            <p className="text-newspaper-subtitle mb-1">词根拆解</p>
            <p className="text-xs text-ink-gray/70 leading-relaxed">{word.rootAnalysis}</p>
          </div>
        )}
        {isDeep && word.derivatives && (
          <div>
            <p className="text-newspaper-subtitle mb-1">相似词汇</p>
            <p className="text-xs text-ink-gray/50 font-serif italic">{word.derivatives}</p>
          </div>
        )}
        {isMorning && (
          <div className="mt-4 pt-3 border-t border-ink-black/10">
            <p className="text-[10px] text-ink-gray/30 text-center uppercase tracking-[0.2em]">WordMag Morning Brief</p>
          </div>
        )}
      </div>
    </div>
  )
}
