import { useState, useEffect } from 'react'
import PageContainer from '@/components/layout/PageContainer'
import DateHeader from '@/components/today/DateHeader'
import TaskCard from '@/components/today/TaskCard'
import HeadlineWord from '@/components/today/HeadlineWord'
import FlashBriefing from '@/components/today/FlashBriefing'
import YesterdayEcho from '@/components/today/YesterdayEcho'
import NewspaperReaderPage from '@/pages/NewspaperReaderPage'
import { db } from '@/db/database'
import { useLearningStore } from '@/stores/useLearningStore'
import type { Word } from '@/types'

export default function TodayPage() {
  const [todayNewWords, setTodayNewWords] = useState<Word[]>([])
  const [todayReviewWords, setTodayReviewWords] = useState<Word[]>([])
  const [coverWord, setCoverWord] = useState<Word | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const startReading = useLearningStore((s) => s.startReading)
  const isReading = useLearningStore((s) => s.isReading)

  useEffect(() => { loadTodayData() }, [])

  async function loadTodayData() {
    const allWords = await db.words.toArray()
    const today = new Date().toISOString()
    const newWords = allWords.filter((w) => w.status === 'new').slice(0, 12)
    setTodayNewWords(newWords)
    const reviewWords = allWords.filter((w) =>
      (w.status === 'reviewing' || w.status === 'learning') && w.nextReviewDate && w.nextReviewDate <= today
    )
    setTodayReviewWords(reviewWords)
    setCoverWord(newWords.length > 0 ? newWords[0] : (allWords.length > 0 ? allWords[0] : null))
    setIsLoaded(true)
  }

  function handleStartReading() {
    const allTodayWords = [...todayNewWords]
    if (allTodayWords.length > 0) {
      startReading('box-cet4', allTodayWords)
    }
  }

  function handleReviewClick(word: Word) {
    startReading(word.boxId, [word], true)
  }

  if (isReading) return <NewspaperReaderPage />

  if (!isLoaded) return <PageContainer><div className="pt-20 text-center text-ink-gray/20 text-sm">印刷中...</div></PageContainer>

  const progressPercent = 60

  return (
    <PageContainer>
      <DateHeader />
      <div className="space-y-5">
        <TaskCard
          newWordsCount={todayNewWords.length}
          reviewCount={todayReviewWords.length}
          progressPercent={progressPercent}
          onStartReading={handleStartReading}
        />
        {coverWord && <HeadlineWord word={coverWord} />}
        {todayNewWords.length > 1 && <FlashBriefing words={todayNewWords.slice(1, 7)} />}
        <YesterdayEcho words={todayReviewWords} onWordClick={handleReviewClick} />
      </div>
    </PageContainer>
  )
}
