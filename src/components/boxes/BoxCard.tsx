import { motion } from 'framer-motion'
import type { WordBox } from '@/types'

interface Props {
  box: WordBox
  onClick: () => void
}

export default function BoxCard({ box, onClick }: Props) {
  const progressPct = Math.round((box.learnedCount / box.wordCount) * 100)

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="relative w-full aspect-[3/4] rounded-box overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #f5e6c8 0%, #ede0c8 40%, #e6d7ba 100%)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.4)',
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-3 bg-[#d4c4a0] rounded-t-box border-b border-[#c4b490]/40" />
      <div className="absolute top-3 left-3 right-3 h-[1px] bg-black/[0.03]" />
      <div className="absolute left-2 top-6 bottom-6 w-8 flex items-center">
        <span className="text-[10px] font-medium text-ink-black/70 tracking-[0.3em] leading-relaxed whitespace-nowrap" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
          {box.name}
        </span>
      </div>
      <div className="absolute left-10 right-3 top-10 bottom-4 flex flex-col justify-between">
        {box.isActive && (
          <div className="flex gap-0.5 mb-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-2 h-6 bg-newsprint rounded-t-sm border border-ink-black/10" style={{ marginTop: i * 2 }} />
            ))}
          </div>
        )}
        <div className="flex-1 flex flex-col justify-end">
          <p className="text-2xl font-serif font-bold text-ink-black/80">{box.wordCount}</p>
          <p className="text-xs text-ink-gray/50 mt-0.5">词</p>
          <div className="mt-3">
            <div className="flex justify-between text-[10px] text-ink-gray/40 mb-1">
              <span>已学 {progressPct}%</span>
            </div>
            <div className="h-1 bg-black/[0.06] rounded-full overflow-hidden">
              <div className="h-full bg-ink-green/60 rounded-full transition-all duration-700" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>
      </div>
      {box.isActive && (
        <div className="absolute -top-0.5 -right-1 rotate-12">
          <span className="text-[8px] font-bold text-hot-red/70 uppercase tracking-wider border border-hot-red/30 rounded px-1 py-0.5 bg-newsprint/80">今日热印</span>
        </div>
      )}
    </motion.button>
  )
}
