import { useState, useRef } from 'react'
import { ChevronRight, Download, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react'
import { db } from '@/db/database'

export default function DataManagement() {
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // ===== 导出全部数据备份 =====
  async function handleExportAll() {
    try {
      const [boxes, words, records, profiles] = await Promise.all([
        db.wordBoxes.toArray(),
        db.words.toArray(),
        db.learningRecords.toArray(),
        db.userProfiles.toArray(),
      ])

      const backup = {
        app: 'WordMag',
        version: '1.0',
        exportedAt: new Date().toISOString(),
        data: { wordBoxes: boxes, words, learningRecords: records, userProfiles: profiles },
      }

      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      const d = new Date()
      a.href = url
      a.download = `wordmag-backup-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}.json`
      a.click()
      URL.revokeObjectURL(url)
      setStatus({ type: 'success', msg: '备份文件已下载' })
    } catch (e) {
      setStatus({ type: 'error', msg: '导出失败' })
    }
    setTimeout(() => setStatus(null), 2500)
  }

  // ===== 导入备份恢复 =====
  async function handleImportAll(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const backup = JSON.parse(text)
      const { wordBoxes, words, learningRecords, userProfiles } = backup.data

      // 清空旧数据并导入
      await db.transaction('rw', db.wordBoxes, db.words, db.learningRecords, db.userProfiles, async () => {
        await db.learningRecords.clear()
        await db.userProfiles.clear()
        await db.words.clear()
        await db.wordBoxes.clear()

        if (wordBoxes?.length) await db.wordBoxes.bulkAdd(wordBoxes)
        if (words?.length) await db.words.bulkAdd(words)
        if (learningRecords?.length) {
          // 分批插入避免大数据超限
          for (let i = 0; i < learningRecords.length; i += 100) {
            await db.learningRecords.bulkAdd(learningRecords.slice(i, i + 100))
          }
        }
        if (userProfiles?.length) await db.userProfiles.bulkAdd(userProfiles)
      })

      setStatus({ type: 'success', msg: '数据恢复成功，请刷新页面' })
      setTimeout(() => { window.location.reload() }, 1500)
    } catch (e) {
      setStatus({ type: 'error', msg: '导入失败：文件格式错误' })
      setTimeout(() => setStatus(null), 3000)
    }
    // 重置 input 以允许重复选择同一文件
    e.target.value = ''
  }

  // ===== 导出单词列表（TXT） =====
  async function handleExportWords() {
    try {
      const words = await db.words.toArray()
      const txt = words
        .sort((a, b) => a.word.localeCompare(b.word))
        .map((w) => `${w.word}\t${w.phonetic}\t${w.meaning}`)
        .join('\n')

      const blob = new Blob(['单词\t音标\t释义\n' + txt], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'wordmag-words.txt'
      a.click()
      URL.revokeObjectURL(url)
      setStatus({ type: 'success', msg: '单词列表已导出' })
    } catch (e) {
      setStatus({ type: 'error', msg: '导出失败' })
    }
    setTimeout(() => setStatus(null), 2500)
  }

  return (
    <div className="bg-white/60 rounded-box border border-ink-black/[0.06] overflow-hidden">
      <h4 className="text-newspaper-subtitle px-5 pt-4">存档管理</h4>

      {/* 状态提示 */}
      {status && (
        <div className={`mx-5 mt-2 px-3 py-2 rounded-lg text-xs flex items-center gap-2 ${
          status.type === 'success' ? 'bg-ink-green/8 text-ink-green' : 'bg-hot-red/8 text-hot-red'
        }`}>
          {status.type === 'success' ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
          {status.msg}
        </div>
      )}

      <div className="mt-2 divide-y divide-ink-black/[0.04]">
        {/* 导出全部备份 */}
        <button
          onClick={handleExportAll}
          className="w-full flex items-center justify-between px-5 py-3 hover:bg-ink-black/[0.02]"
        >
          <span className="flex items-center gap-2 text-sm text-ink-black/70">
            <Download size={14} className="text-ink-gray/40" />
            导出完整备份
          </span>
          <span className="text-[10px] text-ink-gray/25">JSON</span>
        </button>

        {/* 导入备份恢复 */}
        <label className="w-full flex items-center justify-between px-5 py-3 hover:bg-ink-black/[0.02] cursor-pointer">
          <span className="flex items-center gap-2 text-sm text-ink-black/70">
            <Upload size={14} className="text-ink-gray/40" />
            导入备份恢复
          </span>
          <span className="text-[10px] text-ink-gray/25">JSON</span>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportAll}
            className="hidden"
          />
        </label>

        {/* 导出单词列表 */}
        <button
          onClick={handleExportWords}
          className="w-full flex items-center justify-between px-5 py-3 hover:bg-ink-black/[0.02]"
        >
          <span className="flex items-center gap-2 text-sm text-ink-black/70">
            <FileText size={14} className="text-ink-gray/40" />
            导出单词表
          </span>
          <span className="text-[10px] text-ink-gray/25">TXT</span>
        </button>
      </div>    </div>
  )
}
