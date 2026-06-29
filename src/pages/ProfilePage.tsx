import { useEffect } from 'react'
import PageContainer from '@/components/layout/PageContainer'
import IdentityCard from '@/components/profile/IdentityCard'
import BoxWorkshop from '@/components/profile/BoxWorkshop'
import SettingsPanel from '@/components/profile/SettingsPanel'
import DataManagement from '@/components/profile/DataManagement'
import { useUserStore } from '@/stores/useUserStore'

export default function ProfilePage() {
  const { profile, loadProfile, updateNickname, updateAvatar } = useUserStore()

  useEffect(() => { loadProfile() }, [])

  return (
    <PageContainer>
      <h1 className="text-xl font-serif font-bold text-ink-black mb-5">印刷厂</h1>
      <div className="space-y-4">
        <IdentityCard profile={profile} onAvatarChange={updateAvatar} onNicknameChange={updateNickname} />
        <BoxWorkshop />
        <SettingsPanel />
        <DataManagement />
      </div>
    </PageContainer>
  )
}
