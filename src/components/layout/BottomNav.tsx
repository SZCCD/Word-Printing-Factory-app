import { useLocation, useNavigate } from 'react-router-dom'
import { Newspaper, Package, BarChart3, User } from 'lucide-react'

const tabs = [
  { path: '/today', label: '今日', icon: Newspaper },
  { path: '/boxes', label: '报箱', icon: Package },
  { path: '/archive', label: '印迹', icon: BarChart3 },
  { path: '/profile', label: '印刷厂', icon: User },
]

export default function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-newsprint/95 backdrop-blur-sm border-t border-ink-black/10 z-50 pb-safe">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname.startsWith(path)
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-0.5 py-1 px-3 min-w-[56px]"
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2 : 1.5}
                className={
                  isActive
                    ? 'text-ink-black'
                    : 'text-ink-gray/50'
                }
              />
              <span
                className={`text-[10px] tracking-wide ${
                  isActive
                    ? 'text-ink-black font-medium'
                    : 'text-ink-gray/50'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
