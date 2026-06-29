import { useUserStore } from '@/stores/useUserStore'
import type { ReadingMode } from '@/types'

export default function SettingsPanel() {
  const { settings, updateSettings, setReadingMode } = useUserStore()

  const readingModes: { value: ReadingMode; label: string; desc: string }[] = [
    { value: 'deep', label: '深度阅读', desc: '完整报纸：配图+释义+例句+词根' },
    { value: 'speed', label: '极速刷词', desc: '缩减版：仅单词+释义+一句例句' },
    { value: 'morning', label: '晨间简报', desc: '仿新闻纸底，纯文字排版' },
  ]

  return (
    <div className="bg-white/60 rounded-box border border-ink-black/[0.06] overflow-hidden">
      <h4 className="text-newspaper-subtitle px-5 pt-4 mb-3">印刷设置</h4>
      <div className="px-5 pb-4 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-ink-black/70">每日印刷份数</span>
          <div className="flex items-center gap-2">
            <button onClick={() => updateSettings({ dailyWordCount: Math.max(5, settings.dailyWordCount - 5) })} className="w-7 h-7 rounded border border-ink-black/10 text-sm">-</button>
            <span className="text-sm font-medium w-8 text-center">{settings.dailyWordCount}</span>
            <button onClick={() => updateSettings({ dailyWordCount: Math.min(100, settings.dailyWordCount + 5) })} className="w-7 h-7 rounded border border-ink-black/10 text-sm">+</button>
          </div>
        </div>
        <div>
          <span className="text-sm text-ink-black/70 block mb-2">阅读模式</span>
          <div className="space-y-1">
            {readingModes.map((mode) => (
              <button key={mode.value} onClick={() => setReadingMode(mode.value)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${settings.readingMode === mode.value ? 'bg-ink-black/5 text-ink-black font-medium' : 'text-ink-gray/50 hover:bg-ink-black/[0.02]'}`}>
                <span>{mode.label}</span><span className="text-[10px] text-ink-gray/30 ml-2">{mode.desc}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-ink-black/70">翻页音效</span>
          <button onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })} className={`w-11 h-6 rounded-full transition-colors ${settings.soundEnabled ? 'bg-ink-green' : 'bg-ink-black/15'}`}>
            <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${settings.soundEnabled ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
          </button>
        </div>
      </div>
    </div>
  )
}
