import { useNavigate } from 'react-router-dom'
import { ChevronRight, Plus } from 'lucide-react'

export default function BoxWorkshop() {
  const navigate = useNavigate()
  return (
    <div className="bg-white/60 rounded-box border border-ink-black/[0.06] overflow-hidden">
      <h4 className="text-newspaper-subtitle px-5 pt-4">我的纸箱工坊</h4>
      <div className="mt-2 divide-y divide-ink-black/[0.04]">
        <button onClick={() => navigate('/boxes/box-newwords')} className="w-full flex items-center justify-between px-5 py-3 hover:bg-ink-black/[0.02]">
          <span className="text-sm text-ink-black/80">📦 生词箱 <span className="text-ink-gray/40 ml-1 text-xs">48词</span></span>
          <ChevronRight size={16} className="text-ink-gray/30" />
        </button>
        <button onClick={() => navigate('/boxes/box-favorites')} className="w-full flex items-center justify-between px-5 py-3 hover:bg-ink-black/[0.02]">
          <span className="text-sm text-ink-black/80">📦 收藏箱 <span className="text-ink-gray/40 ml-1 text-xs">23词</span></span>
          <ChevronRight size={16} className="text-ink-gray/30" />
        </button>
        <button className="w-full flex items-center gap-2 px-5 py-3 text-sm text-ink-gray/40 hover:bg-ink-black/[0.02]">
          <Plus size={16} /><span>新建纸箱</span>
        </button>
      </div>
    </div>
  )
}
