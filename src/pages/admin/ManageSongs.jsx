import { useState } from 'react'
import { useSongs, useCreateSong, useUpdateSong, useDeleteSong } from '../../hooks/useSongs'
import { useArtists } from '../../hooks/useArtists'
import { useAlbums } from '../../hooks/useAlbums'
import { usePlatforms } from '../../hooks/usePlatforms'
import { AdminTable, AdminModal, AdminPageHeader, FormField, Input, Select, SubmitButton } from '../../components/admin/AdminUI'
import ImageInput from '../../components/admin/ImageInput'
import { Plus, X } from 'lucide-react'
import { formatDuration } from '../../utils/helpers'

const emptyForm = { title: '', duration: '', release_date: '', album_id: '', cover_image: { url: '', file_path: '', source: 'url' } }

export default function ManageSongs() {
  const { data, isLoading } = useSongs({ limit: 100 })
  const { data: artistsData } = useArtists({ limit: 100 })
  const { data: albumsData } = useAlbums({ limit: 100 })
  const { data: platforms = [] } = usePlatforms()
  const createSong = useCreateSong()
  const updateSong = useUpdateSong()
  const deleteSong = useDeleteSong()

  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [artists, setArtists] = useState([{ artist_id: '', role: 'primary' }])
  const [links, setLinks] = useState([{ platform_id: '', url: '' }])
  const [editing, setEditing] = useState(null)

  const openAdd = () => {
    setForm(emptyForm); setArtists([{ artist_id: '', role: 'primary' }])
    setLinks([{ platform_id: '', url: '' }]); setEditing(null); setModal(true)
  }

  const openEdit = (song) => {
    setForm({ title: song.title, duration: song.duration || '', release_date: song.release_date || '', album_id: song.album_id || '', cover_image: song.cover_image || emptyForm.cover_image })
    setArtists(song.song_artists?.length ? song.song_artists.map(sa => ({ artist_id: sa.artist?.id || '', role: sa.role })) : [{ artist_id: '', role: 'primary' }])
    setLinks(song.song_streaming_links?.length ? song.song_streaming_links.map(l => ({ platform_id: l.platform?.id || '', url: l.url })) : [{ platform_id: '', url: '' }])
    setEditing(song.id); setModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const songPayload = { ...form, duration: form.duration ? parseInt(form.duration) : null, album_id: form.album_id || null, release_date: form.release_date || null }
      const validArtists = artists.filter(a => a.artist_id)
      const validLinks = links.filter(l => l.platform_id && l.url)
      if (editing) await updateSong.mutateAsync({ id: editing, song: songPayload, artists: validArtists, links: validLinks })
      else await createSong.mutateAsync({ song: songPayload, artists: validArtists, links: validLinks })
      setModal(false)
    } catch (err) { alert(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this song?')) return
    await deleteSong.mutateAsync(id)
  }

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'album', label: 'Album', render: r => r.album?.title || '—' },
    { key: 'duration', label: 'Duration', render: r => formatDuration(r.duration) },
    { key: 'song_artists', label: 'Artists', render: r => r.song_artists?.map(sa => sa.artist?.name).filter(Boolean).join(', ') || '—' },
  ]

  const isPending = createSong.isPending || updateSong.isPending

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Songs" onAdd={openAdd} />
      <div className="bg-[#161616] border border-white/[0.07] rounded-2xl overflow-hidden">
        <AdminTable columns={columns} data={data?.data || []} onEdit={openEdit} onDelete={handleDelete} loading={isLoading} />
      </div>

      <AdminModal title={editing ? 'Edit Song' : 'Add Song'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Title *">
            <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="Song title" />
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Duration (secs)">
              <Input type="number" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} placeholder="240" />
            </FormField>
            <FormField label="Release Date">
              <Input type="date" value={form.release_date} onChange={e => setForm(f => ({ ...f, release_date: e.target.value }))} />
            </FormField>
          </div>
          <FormField label="Album">
            <Select value={form.album_id} onChange={e => setForm(f => ({ ...f, album_id: e.target.value }))}>
              <option value="">No album</option>
              {albumsData?.data?.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
            </Select>
          </FormField>

          {/* Artists */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-[#8e8e93]">Artists</label>
              <button type="button" onClick={() => setArtists(a => [...a, { artist_id: '', role: 'primary' }])} className="text-xs text-[#fa2d55] hover:underline flex items-center gap-1">
                <Plus size={12} />Add
              </button>
            </div>
            {artists.map((a, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <Select value={a.artist_id} onChange={e => setArtists(arr => arr.map((x, j) => j === i ? { ...x, artist_id: e.target.value } : x))} className="flex-1">
                  <option value="">Select artist...</option>
                  {artistsData?.data?.map(ar => <option key={ar.id} value={ar.id}>{ar.name}</option>)}
                </Select>
                <Select value={a.role} onChange={e => setArtists(arr => arr.map((x, j) => j === i ? { ...x, role: e.target.value } : x))} className="w-28">
                  <option value="primary">Primary</option>
                  <option value="featured">Featured</option>
                  <option value="producer">Producer</option>
                </Select>
                {artists.length > 1 && (
                  <button type="button" onClick={() => setArtists(arr => arr.filter((_, j) => j !== i))} className="p-2 rounded-xl hover:bg-red-500/12 text-[#8e8e93] hover:text-red-400 transition-colors">
                    <X size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Streaming Links */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-[#8e8e93]">Streaming Links</label>
              <button type="button" onClick={() => setLinks(l => [...l, { platform_id: '', url: '' }])} className="text-xs text-[#fa2d55] hover:underline flex items-center gap-1">
                <Plus size={12} />Add
              </button>
            </div>
            {links.map((l, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <Select value={l.platform_id} onChange={e => setLinks(arr => arr.map((x, j) => j === i ? { ...x, platform_id: e.target.value } : x))} className="w-36">
                  <option value="">Platform...</option>
                  {platforms.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </Select>
                <Input value={l.url} onChange={e => setLinks(arr => arr.map((x, j) => j === i ? { ...x, url: e.target.value } : x))} placeholder="https://..." className="flex-1" />
                {links.length > 1 && (
                  <button type="button" onClick={() => setLinks(arr => arr.filter((_, j) => j !== i))} className="p-2 rounded-xl hover:bg-red-500/12 text-[#8e8e93] hover:text-red-400 transition-colors">
                    <X size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <ImageInput value={form.cover_image} onChange={img => setForm(f => ({ ...f, cover_image: img }))} folder="songs" label="Cover Image (optional, overrides album)" />
          <SubmitButton loading={isPending} />
        </form>
      </AdminModal>
    </div>
  )
}
