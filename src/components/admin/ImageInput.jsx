import { useState, useRef } from 'react'
import { Upload, Link as LinkIcon, X } from 'lucide-react'
import { storageService } from '../../services/storage'
import { resolveImage } from '../../utils/helpers'

export default function ImageInput({ value, onChange, folder = 'general', label = 'Image' }) {
  const [tab, setTab] = useState(value?.source === 'upload' ? 'upload' : 'url')
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()

  const current = resolveImage(value)

  const handleUrl = (url) => onChange({ url, file_path: '', source: 'url' })

  const handleFile = async (file) => {
    if (!file) return
    setUploading(true)
    try {
      const path = await storageService.upload(file, folder)
      onChange({ url: '', file_path: path, source: 'upload' })
    } catch (e) {
      alert('Upload failed: ' + e.message)
    } finally {
      setUploading(false)
    }
  }

  const clear = () => onChange({ url: '', file_path: '', source: 'url' })

  return (
    <div>
      <label className="text-xs text-[#a0a0a0] mb-1.5 block">{label}</label>
      <div className="flex gap-2 mb-2">
        {['url', 'upload'].map(t => (
          <button key={t} type="button" onClick={() => setTab(t)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${tab === t ? 'bg-[#6366f1] text-white' : 'bg-[#1a1a1a] text-[#a0a0a0] hover:text-white'}`}>
            {t === 'url' ? <><LinkIcon size={10} className="inline mr-1" />URL</> : <><Upload size={10} className="inline mr-1" />Upload</>}
          </button>
        ))}
      </div>

      {tab === 'url' ? (
        <input
          type="url"
          value={value?.url || ''}
          onChange={e => handleUrl(e.target.value)}
          placeholder="https://..."
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-3 py-2 text-sm text-[#f5f5f5] focus:outline-none focus:border-[#6366f1] transition-colors"
        />
      ) : (
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-[#2a2a2a] hover:border-[#6366f1] rounded-xl p-4 text-center cursor-pointer transition-colors"
        >
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e.target.files[0])} />
          {uploading ? (
            <p className="text-xs text-[#a0a0a0]">Uploading...</p>
          ) : (
            <p className="text-xs text-[#a0a0a0]"><Upload size={14} className="inline mr-1" />Click to upload</p>
          )}
        </div>
      )}

      {current && current !== 'data:image/svg+xml,%3Csvg' && (
        <div className="mt-2 relative w-16 h-16">
          <img src={current} alt="preview" className="w-16 h-16 rounded-lg object-cover" />
          <button type="button" onClick={clear} className="absolute -top-1 -right-1 bg-red-500 rounded-full p-0.5">
            <X size={10} className="text-white" />
          </button>
        </div>
      )}
    </div>
  )
}
