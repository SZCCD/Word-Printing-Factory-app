import Dexie, { Table } from 'dexie'
import type { WordBox, Word, LearningRecord, UserProfile } from '@/types'

class WordMagDB extends Dexie {
  wordBoxes!: Table<WordBox, string>
  words!: Table<Word, string>
  learningRecords!: Table<LearningRecord, number>
  userProfiles!: Table<UserProfile, string>

  constructor() {
    super('WordMagDB')
    this.version(1).stores({
      wordBoxes: 'id, category, isActive',
      words: 'id, boxId, status, nextReviewDate',
      learningRecords: '++id, wordId, date, boxId',
      userProfiles: 'id'
    })
  }
}

export const db = new WordMagDB()
