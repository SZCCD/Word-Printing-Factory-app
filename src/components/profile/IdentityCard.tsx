import type { UserProfile } from '@/types'

interface Props {
  profile: UserProfile | null
  onAvatarChange: (id: number) => void
  onNicknameChange: (name: string) => void
}

export default function IdentityCard({ profile, onAvatarChange, onNicknameChange }: Props) {
  if (!profile) return null

  return (
    <div className="bg-white/60 rounded-box p-5 border border-ink-black/[0.06] flex items-center gap-4">
      <button onClick={() => onAvatarChange((profile.avatarId + 1) % 8)} className="w-16 h-16 rounded-full bg-paper-yellow/80 border-2 border-ink-black/10 overflow-hidden flex-shrink-0">
        <img src={`/icons/avatar-${profile.avatarId}.png`} alt="头像" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
      </button>
      <div className="flex-1 min-w-0">
        <button onClick={() => { const name = prompt('修改昵称', profile.nickname); if (name) onNicknameChange(name) }} className="text-base font-bold text-ink-black hover:underline">
          {profile.nickname}
        </button>
        <p className="text-xs text-ink-gray/40 mt-0.5">印刷学徒 · Lv.{profile.level}</p>
        <div className="flex gap-4 mt-3">
          <div>
            <p className="text-lg font-serif font-bold text-ink-black">{profile.totalLearned}</p>
            <p className="text-[10px] text-ink-gray/40">已存档</p>
          </div>
          <div className="w-px bg-ink-black/10" />
          <div>
            <p className="text-lg font-serif font-bold text-ink-black">{profile.streakDays}</p>
            <p className="text-[10px] text-ink-gray/40">连续打卡</p>
          </div>
        </div>
      </div>
    </div>
  )
}
