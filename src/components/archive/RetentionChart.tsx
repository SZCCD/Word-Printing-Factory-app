export default function RetentionChart() {
  const data = [
    { day: '第1天', value: 92 },
    { day: '第3天', value: 78 },
    { day: '第7天', value: 65 },
    { day: '第14天', value: 60 },
    { day: '第30天', value: 52 },
  ]

  return (
    <div className="bg-white/60 rounded-box p-5 border border-ink-black/[0.06]">
      <h4 className="text-newspaper-subtitle mb-4">记忆持久度</h4>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.day} className="flex items-center gap-3">
            <span className="text-[10px] text-ink-gray/40 w-10 text-right">{item.day}</span>
            <div className="flex-1 h-2.5 bg-ink-black/[0.04] rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${item.value}%`, background: `linear-gradient(90deg, #2d5a3f ${item.value}%, transparent ${item.value}%)`, filter: 'blur(0.5px)' }} />
            </div>
            <span className="text-xs font-mono text-ink-black/70 w-10">{item.value}%</span>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-ink-gray/30 mt-4 text-center">高于 82% 用户</p>
    </div>
  )
}
