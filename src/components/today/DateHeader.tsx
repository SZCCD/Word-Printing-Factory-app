const weekDays = ['日', '一', '二', '三', '四', '五', '六']
const moodSuggestions = ['宜学习', '宜积累', '宜复习', '宜沉淀', '宜突破', '宜精进', '宜坚持']

export default function DateHeader() {
  const now = new Date()
  const month = now.getMonth() + 1
  const day = now.getDate()
  const weekDay = weekDays[now.getDay()]
  const mood = moodSuggestions[now.getDay()]

  return (
    <div className="flex items-center justify-between mb-5">
      <div>
        <p className="text-[28px] font-serif font-bold text-ink-black leading-none">{month}月{day}日</p>
        <p className="text-xs text-ink-gray/50 mt-1.5 tracking-wider">星期{weekDay} · {mood}</p>
      </div>
      <div className="w-10 h-10 rounded-lg border border-ink-black/10 flex items-center justify-center">
        <span className="text-lg font-serif text-ink-gray/40">{day}</span>
      </div>
    </div>
  )
}
