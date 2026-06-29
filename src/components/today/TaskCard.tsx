import { motion } from 'framer-motion'
import { BookOpen, RefreshCw } from 'lucide-react'

interface Props {
  newWordsCount: number
  reviewCount: number
  progressPercent: number
  onStartReading: () => void
}

export default function TaskCard({ newWordsCount, reviewCount, progressPercent, onStartReading }: Props) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="bg-paper-yellow/80 rounded-box p-5 border border-dogear/20"
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.5)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-ink-black/80">
            <BookOpen size={16} strokeWidth={1.5} />
            <span className="text-sm font-medium">新学 {newWordsCount}词</span>
          </div>
          <div className="w-px h-4 bg-ink-black/10" />
          <div className="flex items-center gap-1.5 text-dogear/80">
            <RefreshCw size={16} strokeWidth={1.5} />
            <span className="text-sm font-medium">待复习 {reviewCount}词</span>
          </div>
        </div>
        <span className="text-xl font-serif font-bold text-ink-black">{progressPercent}%</span>
      </div>
      <div className="h-1.5 bg-black/[0.06] rounded-full overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full bg-ink-green/60 rounded-full"
        />
      </div>
      <button
        onClick={onStartReading}
        className="w-full py-3 rounded-lg bg-ink-black text-newsprint text-sm font-medium tracking-wide hover:bg-ink-black/90 transition-colors"
      >
        开始阅读
      </button>
    </motion.div>
  )
}
