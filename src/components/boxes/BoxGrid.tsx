import { useNavigate } from 'react-router-dom'
import BoxCard from './BoxCard'
import { useBoxStore } from '@/stores/useBoxStore'

export default function BoxGrid() {
  const { getFilteredBoxes, isLoading } = useBoxStore()
  const navigate = useNavigate()
  const boxes = getFilteredBoxes()

  if (isLoading) {
    return <p className="text-center text-ink-gray/30 text-sm mt-20">整理纸箱中...</p>
  }

  if (boxes.length === 0) {
    return <p className="text-center text-ink-gray/30 text-sm mt-20">没有找到匹配的纸箱</p>
  }

  return (
    <div className="grid grid-cols-2 gap-card-gap">
      {boxes.map((box) => (
        <BoxCard key={box.id} box={box} onClick={() => navigate(`/boxes/${box.id}`)} />
      ))}
    </div>
  )
}
