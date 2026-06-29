import { useEffect } from 'react'
import { Plus } from 'lucide-react'
import PageContainer from '@/components/layout/PageContainer'
import SearchBar from '@/components/boxes/SearchBar'
import CategoryTabs from '@/components/boxes/CategoryTabs'
import BoxGrid from '@/components/boxes/BoxGrid'
import { useBoxStore } from '@/stores/useBoxStore'

export default function BoxesPage() {
  const loadBoxes = useBoxStore((s) => s.loadBoxes)

  useEffect(() => { loadBoxes() }, [])

  return (
    <PageContainer>
      <h1 className="text-xl font-serif font-bold text-ink-black mb-5">报 箱</h1>
      <div className="space-y-4">
        <SearchBar />
        <CategoryTabs />
        <BoxGrid />
      </div>
      <button className="fixed bottom-20 right-4 w-12 h-12 rounded-full bg-ink-black text-newsprint flex items-center justify-center shadow-lg hover:bg-ink-black/90 transition-colors z-40">
        <Plus size={22} />
      </button>
    </PageContainer>
  )
}
