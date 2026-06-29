import { create } from 'zustand'
import type { WordBox, BoxCategory } from '@/types'
import { db } from '@/db/database'

interface BoxStore {
  boxes: WordBox[]
  selectedCategory: BoxCategory | 'all'
  searchQuery: string
  isLoading: boolean

  loadBoxes: () => Promise<void>
  setCategory: (category: BoxCategory | 'all') => void
  setSearchQuery: (query: string) => void
  getFilteredBoxes: () => WordBox[]
}

export const useBoxStore = create<BoxStore>((set, get) => ({
  boxes: [],
  selectedCategory: 'all',
  searchQuery: '',
  isLoading: false,

  loadBoxes: async () => {
    set({ isLoading: true })
    const boxes = await db.wordBoxes.toArray()
    set({ boxes, isLoading: false })
  },

  setCategory: (category) => set({ selectedCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  getFilteredBoxes: () => {
    const { boxes, selectedCategory, searchQuery } = get()
    return boxes.filter((box) => {
      const matchCategory = selectedCategory === 'all' || box.category === selectedCategory
      const matchSearch = !searchQuery || box.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchCategory && matchSearch
    })
  },
}))
