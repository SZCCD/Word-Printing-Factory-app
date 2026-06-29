import { ReactNode } from 'react'
import BottomNav from './BottomNav'

interface Props {
  children: ReactNode
  noPadding?: boolean
}

export default function PageContainer({ children, noPadding }: Props) {
  return (
    <div className="min-h-screen bg-newsprint max-w-lg mx-auto relative">
      <div className={noPadding ? '' : 'px-page-x pt-8 pb-24'}>
        {children}
      </div>
      <BottomNav />
    </div>
  )
}
