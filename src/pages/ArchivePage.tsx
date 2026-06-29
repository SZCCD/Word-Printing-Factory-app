import { useState, useEffect } from 'react'
import PageContainer from '@/components/layout/PageContainer'
import OverviewCard from '@/components/archive/OverviewCard'
import InkCalendar from '@/components/archive/InkCalendar'
import RetentionChart from '@/components/archive/RetentionChart'
import DailyReport from '@/components/archive/DailyReport'
import { db } from '@/db/database'
import { useUserStore } from '@/stores/useUserStore'

export default function ArchivePage() {
  const profile = useUserStore((s) => s.profile)
  const [stats, setStats] = useState({ today: 0, pending: 0, mastered: 0, total: 0 })

  useEffect(() => { loadStats() }, [])

  async function loadStats() {
    const words = await db.words.toArray()
    const today = new Date().toISOString().split('T')[0]
    const records = await db.learningRecords.where('date').equals(today).toArray()
    setStats({
      today: records.length,
      pending: words.filter(w => w.status === 'reviewing' || w.status === 'learning').length,
      mastered: words.filter(w => w.status === 'mastered').length,
      total: words.length,
    })
  }

  return (
    <PageContainer>
      <h1 className="text-xl font-serif font-bold text-ink-black mb-2">印 迹</h1>
      <p className="text-xs text-ink-gray/30 mb-5 tracking-wider uppercase">The Archive</p>
      <div className="space-y-4">
        <OverviewCard todayLearned={stats.today} totalLearned={stats.total} pendingReview={stats.pending} mastered={stats.mastered} />
        <InkCalendar streakDays={profile?.streakDays || 0} />
        <RetentionChart />
        <DailyReport boxName="四级核心词" count={stats.today} duration={18} accuracy={87} />
      </div>
    </PageContainer>
  )
}
