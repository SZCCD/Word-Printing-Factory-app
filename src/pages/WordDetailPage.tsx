import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import NewspaperPage from '@/components/newspaper/NewspaperPage'
import { db } from '@/db/database'
import { useUserStore } from '@/stores/useUserStore'
import type { Word } from '@/types'

export default function WordDetailPage() {
  const { wordId } = useParams<{ wordId: string }>()
  const navigate = useNavigate()
  const [word, setWord] = useState<Word | null>(null)
  const readingMode = useUserStore((s) => s.settings.readingMode)

  useEffect(() => { if (wordId) { db.words.get(wordId).then((w) => setWord(w ?? null)) } }, [wordId])

  if (!word) return <div className="min-h-screen bg-newsprint flex items-center justify-center"><p className="text-ink-gray/30">加载中...</p></div>

  return (
    <div className="min-h-screen bg-newsprint max-w-lg mx-auto">
      <div className="fixed top-0 left-0 right-0 z-30 bg-newsprint/95 backdrop-blur-sm border-b border-ink-black/[0.06]">
        <div className="max-w-lg mx-auto flex items-center h-12 px-4">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1"><ArrowLeft size={20} className="text-ink-black" /></button>
          <span className="ml-3 text-sm font-medium text-ink-black/80">词典详情</span>
        </div>
      </div>
      <div className="pt-16 px-4 pb-24">
        <NewspaperPage word={word} isReview={false} mode={readingMode} />
        <div className="mt-5 bg-white/60 rounded-box p-5 border border-ink-black/[0.06]">
          <h4 className="text-newspaper-subtitle mb-3">完整释义</h4>
          <p className="text-sm text-ink-gray/70 leading-relaxed">{word.meaning}</p>
          <div className="mt-3 pt-3 border-t border-ink-black/[0.05]">
            <h4 className="text-newspaper-subtitle mb-1">词源</h4>
            <p className="text-xs text-ink-gray/50 leading-relaxed">{word.rootAnalysis}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
