import { Search } from 'lucide-react'
import { useBoxStore } from '@/stores/useBoxStore'

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useBoxStore()

  return (
    <div className="relative">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-gray/40" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="搜索词书..."
        className="w-full h-10 pl-9 pr-4 rounded-xl bg-white/60 backdrop-blur-sm border border-ink-black/5 text-sm text-ink-black placeholder:text-ink-gray/30 focus:outline-none focus:border-ink-black/15 transition-colors"
      />
    </div>
  )
}
