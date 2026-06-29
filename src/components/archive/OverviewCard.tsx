interface Props { todayLearned: number; totalLearned: number; pendingReview: number; mastered: number }

export default function OverviewCard({ todayLearned, totalLearned, pendingReview, mastered }: Props) {
  return (
    <div className="bg-white/60 rounded-box p-5 border border-ink-black/[0.06]">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.15em] text-ink-gray/40 mb-1">今日已印</p>
          <p className="text-3xl font-serif font-bold text-ink-black">{todayLearned}</p>
          <p className="text-[10px] text-ink-gray/30 mt-0.5">份今日刊</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.15em] text-ink-gray/40 mb-1">总印刷量</p>
          <p className="text-3xl font-serif font-bold text-ink-black">{totalLearned}</p>
          <p className="text-[10px] text-ink-gray/30 mt-0.5">份已存档</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.15em] text-ink-gray/40 mb-1">待印刷</p>
          <p className="text-2xl font-serif font-bold text-dogear">{pendingReview}</p>
          <p className="text-[10px] text-ink-gray/30 mt-0.5">份待排期</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.15em] text-ink-gray/40 mb-1">已封存</p>
          <p className="text-2xl font-serif font-bold text-ink-green">{mastered}</p>
          <p className="text-[10px] text-ink-gray/30 mt-0.5">份已掌握</p>
        </div>
      </div>
    </div>
  )
}
