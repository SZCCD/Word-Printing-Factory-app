interface Props { streakDays: number }

export default function InkCalendar({ streakDays }: Props) {
  const days = 35
  const dots = Array.from({ length: days }, (_, i) => {
    const dayOffset = days - 1 - i
    const wasActive = dayOffset < streakDays
    return { active: wasActive, opacity: wasActive ? 0.3 + Math.random() * 0.7 : 0 }
  })

  return (
    <div className="bg-white/60 rounded-box p-5 border border-ink-black/[0.06]">
      <h4 className="text-newspaper-subtitle mb-3">印刷日历</h4>
      <div className="grid grid-cols-7 gap-1.5">
        {['一','二','三','四','五','六','日'].map((d) => <span key={d} className="text-[9px] text-center text-ink-gray/30">{d}</span>)}
        {dots.map((dot, i) => (
          <div key={i} className="aspect-square rounded-full" style={{ backgroundColor: dot.active ? `rgba(45,90,63,${dot.opacity})` : '#f0ede5' }} />
        ))}
      </div>
      <p className="text-xs text-ink-gray/50 mt-3 text-center">连续印刷 <span className="font-bold text-ink-black">{streakDays}</span> 天</p>
    </div>
  )
}
