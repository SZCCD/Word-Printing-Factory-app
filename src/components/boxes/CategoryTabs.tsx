import { useBoxStore } from '@/stores/useBoxStore'
import type { BoxCategory } from '@/types'

const categories: { key: BoxCategory | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'exam', label: '考试英语' },
  { key: 'abroad', label: '留学' },
  { key: 'professional', label: '专业' },
  { key: 'interest', label: '兴趣' },
  { key: 'custom', label: '自建' },
]

export default function CategoryTabs() {
  const { selectedCategory, setCategory } = useBoxStore()

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-page-x px-page-x no-scrollbar">
      {categories.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setCategory(key)}
          className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
            selectedCategory === key
              ? 'bg-ink-black text-newsprint'
              : 'bg-ink-black/5 text-ink-gray hover:bg-ink-black/10'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
