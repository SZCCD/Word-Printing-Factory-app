// ===== 枚举 =====

export type WordStatus = 'new' | 'learning' | 'reviewing' | 'mastered'

export type LearningResult = 'unknown' | 'fuzzy' | 'known'

export type ReadingMode = 'deep' | 'speed' | 'morning'

export type BoxCategory = 'exam' | 'abroad' | 'professional' | 'interest' | 'custom'

export type ReviewMode = 'ebbinghaus' | 'smart'

// ===== 核心实体 =====

export interface WordBox {
  id: string
  name: string
  category: BoxCategory
  wordCount: number
  learnedCount: number
  isCustom: boolean
  isActive: boolean
  createdAt: string
}

export interface Word {
  id: string
  word: string
  phonetic: string
  meaning: string
  exampleSentence: string
  exampleTranslation: string
  imageUrl: string
  rootAnalysis: string
  derivatives: string
  boxId: string
  status: WordStatus
  nextReviewDate: string | null
  reviewInterval: number
  reviewCount: number
  lastLearningResult: LearningResult | null
}

export interface LearningRecord {
  id?: number
  wordId: string
  date: string
  result: LearningResult
  boxId: string
}

export interface UserProfile {
  id: string
  nickname: string
  level: number
  streakDays: number
  totalLearned: number
  avatarId: number
  createdAt: string
}

export interface AppSettings {
  dailyWordCount: number
  reviewMode: ReviewMode
  readingMode: ReadingMode
  theme: 'morning' | 'night' | 'paper'
  soundEnabled: boolean
}
