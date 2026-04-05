import { useState, useRef } from 'react'
import { Upload, Link as LinkIcon, X, ImageIcon } from 'lucide-react'
import { storageService } from '../../services/storage'
import { resolveImage } from '../../utils/helpers'

export default function ImageInput({ value, onChange, folder = 'general', label = 'Image' }) {
  const [tab, setTab] = useState(value?.source === 'upload' ? 'upload' : 'url')
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef()

  const current = resolveImage(value)
  const hasImage = current && !current.startsWith('data:image/svg+xml')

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

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file?.type.startsWith('image/')) handleFile(file)
  }

  return (
    <div>
      <label className="text-xs font-medium text-[#8e8e93] mb-2 block">{label}</label>

      {/* Tab switcher */}
      <div className="flex gap-1 mb-3 bg-white/4 rounded-xl p-1 w-fit">
        {[
          { key: 'url', icon: LinkIcon, label: 'URL' },
          { key: 'upload', icon: Upload, label: 'Upload' },
        ].map(t => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              tab === t.key
                ? 'bg-[#fa2d55] text-white shadow-sm'
                : 'text-[#8e8e93] hover:text-[#f2f2f7]'
            }`}
          >
            <t.icon size={11} />
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'url' ? (
        <input
          type="url"
          value={value?.url || ''}
          onChange={e => handleUrl(e.target.value)}
          placeholder="https://example.com/image.jpg"
          className="w-full bg-white/5 border border-white/8 rounded-xl px-3.5 py-2.5 text-sm text-[#f2f2f7] placeholder-[#48484a] focus:outline-none focus:border-[#fa2d55]/50 focus:bg-white/8 transition-all duration-200"
        />
      ) : (
        <div
          onClick={() => fileRef.current?.click()}
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
            dragging
              ? 'border-[#fa2d55] bg-[#fa2d55]/8'
              : 'border-white/10 hover:border-white/20 hover:bg-white/3'
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => handleFile(e.target.files[0])}
          />
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-[#fa2d55] border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-[#8e8e93]">Uploading…</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <ImageIcon size={18} className="text-[#8e8e93]" />
              </div>
              <p className="text-xs text-[#8e8e93]">
                <span className="text-[#fa2d55] font-medium">Click to upload</span> or drag & drop
              </p>
              <p className="text-[10px] text-[#48484a]">PNG, JPG, WEBP up to 10MB</p>
            </div>
          )}
        </div>
      )}

      {/* Preview */}
      {hasImage && (
        <div className="mt-3 relative w-20 h-20 group">
          <img src={current} alt="preview" className="w-20 h-20 rounded-xl object-cover border border-white/8" />
          <button
            type="button"
            onClick={clear}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 hover:bg-red-400 rounded-full flex items-center justify-center transition-colors shadow-md opacity-0 group-hover:opacity-100"
          >
            <X size={10} className="text-white" />
          </button>
        </div>
      )}
    </div>
  )
}
