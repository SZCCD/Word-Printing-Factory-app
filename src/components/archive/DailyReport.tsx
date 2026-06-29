interface Props { boxName: string; count: number; duration: number; accuracy: number }

export default function DailyReport({ boxName, count, duration, accuracy }: Props) {
  return (
    <div className="bg-white/60 rounded-box p-5 border border-ink-black/[0.06]">
      <h4 className="text-newspaper-subtitle mb-3">今日快报</h4>
      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between"><span className="text-ink-gray/50">新学报纸</span><span className="text-ink-black/80 font-medium">{boxName}</span></div>
        <div className="flex justify-between"><span className="text-ink-gray/50">印刷次数</span><span className="text-ink-black/80 font-medium">{count} 份</span></div>
        <div className="flex justify-between"><span className="text-ink-gray/50">阅读时长</span><span className="text-ink-black/80 font-medium">{duration} 分钟</span></div>
        <div className="flex justify-between"><span className="text-ink-gray/50">正确率</span><span className="text-ink-green font-medium">{accuracy}%</span></div>
      </div>
    </div>
  )
}
