import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, List } from 'lucide-react'
import NewspaperPage from '@/components/newspaper/NewspaperPage'
import ReadingControls from '@/components/newspaper/ReadingControls'
import IndexSidebar from '@/components/newspaper/IndexSidebar'
import { db } from '@/db/database'
import { useLearningStore } from '@/stores/useLearningStore'
import { useUserStore } from '@/stores/useUserStore'
import type { Word } from '@/types'

export default function NewspaperReaderPage() {
  const { boxId } = useParams<{ boxId: string }>()
  const navigate = useNavigate()
  const [boxName, setBoxName] = useState('')
  const [showIndex, setShowIndex] = useState(false)
  const [boxWords, setBoxWords] = useState<Word[]>([])
  const { currentWords, currentIndex, nextPage, prevPage, jumpToPage, stopReading, recordResult, getCurrentWord, getProgress, isReviewSession } = useLearningStore()
  const readingMode = useUserStore((s) => s.settings.readingMode)

  useEffect(() => {
    if (boxId) {
      db.wordBoxes.get(boxId).then((box) => { if (box) setBoxName(box.name) })
      if (currentWords.length === 0) {
        db.words.where({ boxId }).toArray().then((words) => {
          setBoxWords(words)
          useLearningStore.getState().startReading(boxId, words.slice(0, 12))
        })
      }
    }
  }, [boxId])

  const currentWord = getCurrentWord()
  const progress = getProgress()
  const displayWords = currentWords.length > 0 ? currentWords : boxWords

  async function handleResult(result: 'unknown' | 'fuzzy' | 'known') {
    if (currentWord) { await recordResult(currentWord.id, result) }
    nextPage()
  }

  function handleBack() { stopReading(); navigate(-1) }

  if (!currentWord && currentWords.length === 0 && boxWords.length === 0) {
    return <div className="min-h-screen bg-newsprint flex items-center justify-center"><p className="text-ink-gray/30">报纸印刷中...</p></div>
  }

  return (
    <div className="min-h-screen bg-newsprint max-w-lg mx-auto relative">
      <div className="fixed top-0 left-0 right-0 z-30 bg-newsprint/95 backdrop-blur-sm border-b border-ink-black/[0.06]">
        <div className="max-w-lg mx-auto flex items-center justify-between h-12 px-4">
          <button onClick={handleBack} className="p-1 -ml-1"><ArrowLeft size={20} className="text-ink-black" /></button>
          <span className="text-sm font-medium text-ink-black/80 truncate max-w-[200px]">{boxName}</span>
          <button onClick={() => setShowIndex(true)} className="p-1 -mr-1"><List size={20} className="text-ink-gray/50" /></button>
        </div>
      </div>
      {currentWord && (
        <div className="pt-16 pb-28 px-4 min-h-screen flex flex-col justify-center"
          onTouchStart={(e) => {
            const startX = e.touches[0].clientX
            const handleEnd = (ev: TouchEvent) => {
              const diff = startX - ev.changedTouches[0].clientX
              if (Math.abs(diff) > 60) { if (diff > 0) nextPage(); else prevPage() }
              document.removeEventListener('touchend', handleEnd)
            }
            document.addEventListener('touchend', handleEnd)
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentWord.id}
              initial={{ opacity: 0, x: 100, rotateY: 10 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -100, rotateY: -10 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <NewspaperPage word={currentWord} isReview={isReviewSession} mode={readingMode} />
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {displayWords.slice(0, Math.min(displayWords.length, 10)).map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === currentIndex ? 'bg-ink-black' : 'bg-ink-black/15'}`} />
            ))}
          </div>
          <p className="text-center text-[10px] text-ink-gray/30 mt-2">{progress.current}/{progress.total}</p>
        </div>
      )}
      {currentWord && (
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-newsprint/95 backdrop-blur-sm border-t border-ink-black/[0.06]">
          <div className="max-w-lg mx-auto px-4 py-3"><ReadingControls onResult={handleResult} /></div>
        </div>
      )}
      {showIndex && <IndexSidebar words={displayWords} currentIndex={currentIndex} onJump={jumpToPage} onClose={() => setShowIndex(false)} />}
    </div>
  )
}
