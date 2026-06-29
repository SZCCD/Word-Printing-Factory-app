import { create } from 'zustand'
import type { Word, LearningResult, WordStatus } from '@/types'
import { db } from '@/db/database'

interface LearningStore {
  currentBoxId: string | null
  currentWords: Word[]
  currentIndex: number
  isReading: boolean
  isReviewSession: boolean

  startReading: (boxId: string, words: Word[], isReview?: boolean) => void
  nextPage: () => void
  prevPage: () => void
  jumpToPage: (index: number) => void
  stopReading: () => void
  recordResult: (wordId: string, result: LearningResult) => Promise<void>
  getCurrentWord: () => Word | null
  getProgress: () => { current: number; total: number }
}

export const useLearningStore = create<LearningStore>((set, get) => ({
  currentBoxId: null,
  currentWords: [],
  currentIndex: 0,
  isReading: false,
  isReviewSession: false,

  startReading: (boxId, words, isReview = false) => {
    set({
      currentBoxId: boxId,
      currentWords: words,
      currentIndex: 0,
      isReading: true,
      isReviewSession: isReview,
    })
  },

  nextPage: () => {
    const { currentIndex, currentWords } = get()
    if (currentIndex < currentWords.length - 1) {
      set({ currentIndex: currentIndex + 1 })
    }
  },

  prevPage: () => {
    const { currentIndex } = get()
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1 })
    }
  },

  jumpToPage: (index) => {
    const { currentWords } = get()
    if (index >= 0 && index < currentWords.length) {
      set({ currentIndex: index })
    }
  },

  stopReading: () => {
    set({
      currentBoxId: null,
      currentWords: [],
      currentIndex: 0,
      isReading: false,
      isReviewSession: false,
    })
  },

  recordResult: async (wordId, result) => {
    const today = new Date().toISOString().split('T')[0]
    const { currentBoxId } = get()

    await db.learningRecords.add({
      wordId,
      date: today,
      result,
      boxId: currentBoxId || '',
    })

    const word = await db.words.get(wordId)
    if (word) {
      let newStatus: WordStatus = word.status
      let newInterval = word.reviewInterval

      if (result === 'known') {
        newInterval = Math.min(word.reviewInterval * 2, 90)
        if (word.status === 'new' || word.status === 'learning') {
          newStatus = 'learning'
        }
        if (word.reviewCount >= 5 && newInterval >= 30) {
          newStatus = 'mastered'
        }
      } else if (result === 'fuzzy') {
        newInterval = Math.max(1, Math.floor(word.reviewInterval * 0.5))
        newStatus = 'reviewing'
      } else {
        newInterval = 1
        newStatus = 'reviewing'
      }

      const nextReview = new Date()
      nextReview.setDate(nextReview.getDate() + newInterval)

      await db.words.update(wordId, {
        status: newStatus,
        reviewInterval: newInterval,
        reviewCount: word.reviewCount + 1,
        lastLearningResult: result,
        nextReviewDate: nextReview.toISOString(),
      })
    }
  },

  getCurrentWord: () => {
    const { currentWords, currentIndex } = get()
    return currentWords[currentIndex] || null
  },

  getProgress: () => {
    const { currentIndex, currentWords } = get()
    return { current: currentIndex + 1, total: currentWords.length }
  },
}))
