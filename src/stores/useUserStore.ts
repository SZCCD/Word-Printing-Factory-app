import { create } from 'zustand'
import type { UserProfile, AppSettings, ReadingMode } from '@/types'
import { db } from '@/db/database'

const defaultSettings: AppSettings = {
  dailyWordCount: 12,
  reviewMode: 'ebbinghaus',
  readingMode: 'deep',
  theme: 'morning',
  soundEnabled: true,
}

interface UserStore {
  profile: UserProfile | null
  settings: AppSettings
  isLoading: boolean

  loadProfile: () => Promise<void>
  updateNickname: (name: string) => Promise<void>
  updateAvatar: (avatarId: number) => Promise<void>
  updateSettings: (partial: Partial<AppSettings>) => void
  setReadingMode: (mode: ReadingMode) => void
  incrementStreak: () => Promise<void>
}

export const useUserStore = create<UserStore>((set, get) => ({
  profile: null,
  settings: { ...defaultSettings },
  isLoading: false,

  loadProfile: async () => {
    set({ isLoading: true })
    const profiles = await db.userProfiles.toArray()
    if (profiles.length > 0) {
      set({ profile: profiles[0], isLoading: false })
    }
  },

  updateNickname: async (name) => {
    const { profile } = get()
    if (!profile) return
    await db.userProfiles.update(profile.id, { nickname: name })
    set({ profile: { ...profile, nickname: name } })
  },

  updateAvatar: async (avatarId) => {
    const { profile } = get()
    if (!profile) return
    await db.userProfiles.update(profile.id, { avatarId })
    set({ profile: { ...profile, avatarId } })
  },

  updateSettings: (partial) => {
    set((state) => ({ settings: { ...state.settings, ...partial } }))
  },

  setReadingMode: (mode) => {
    set((state) => ({ settings: { ...state.settings, readingMode: mode } }))
  },

  incrementStreak: async () => {
    const { profile } = get()
    if (!profile) return
    const newStreak = profile.streakDays + 1
    await db.userProfiles.update(profile.id, { streakDays: newStreak })
    set({ profile: { ...profile, streakDays: newStreak } })
  },
}))
