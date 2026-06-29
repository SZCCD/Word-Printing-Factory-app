import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import TodayPage from '@/pages/TodayPage'
import BoxesPage from '@/pages/BoxesPage'
import ArchivePage from '@/pages/ArchivePage'
import ProfilePage from '@/pages/ProfilePage'
import NewspaperReaderPage from '@/pages/NewspaperReaderPage'
import WordDetailPage from '@/pages/WordDetailPage'
import { seedDatabase } from '@/db/seedData'

export default function App() {
  useEffect(() => {
    seedDatabase()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/today" replace />} />
        <Route path="/today" element={<TodayPage />} />
        <Route path="/boxes" element={<BoxesPage />} />
        <Route path="/boxes/:boxId" element={<NewspaperReaderPage />} />
        <Route path="/boxes/:boxId/:wordId" element={<WordDetailPage />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  )
}
