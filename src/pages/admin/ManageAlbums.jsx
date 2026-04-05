import { useState } from 'react'
import { useAlbums, useCreateAlbum, useUpdateAlbum, useDeleteAlbum } from '../../hooks/useAlbums'
import { useArtists } from '../../hooks/useArtists'
import { AdminTable, AdminModal, AdminPageHeader, FormField, Input, Select, SubmitButton } from '../../components/admin/AdminUI'
import ImageInput from '../../components/admin/ImageInput'
import { formatYear } from '../../utils/helpers'

const empty = { title: '', artist_id: '', release_date: '', cover_image: { url: '', file_path: '', source: 'url' } }

export default function ManageAlbums() {
  const { data, isLoading } = useAlbums({ limit: 100 })
  const { data: artistsData } = useArtists({ limit: 100 })
  const createAlbum = useCreateAlbum()
  const updateAlbum = useUpdateAlbum()
  const deleteAlbum = useDeleteAlbum()

  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)

  const openAdd = () => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (album) => {
    setForm({ title: album.title, artist_id: album.artist_id || '', release_date: album.release_date || '', cover_image: album.cover_image || empty.cover_image })
    setEditing(album.id); setModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = { ...form, artist_id: form.artist_id || null, release_date: form.release_date || null }
      if (editing) await updateAlbum.mutateAsync({ id: editing, ...payload })
      else await createAlbum.mutateAsync(payload)
      setModal(false)
    } catch (err) { alert(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this album?')) return
    await deleteAlbum.mutateAsync(id)
  }

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'artist', label: 'Artist', render: r => r.artist?.name || '—' },
    { key: 'release_date', label: 'Year', render: r => formatYear(r.release_date) || '—' },
  ]

  const isPending = createAlbum.isPending || updateAlbum.isPending

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Albums" onAdd={openAdd} />
      <div className="bg-[#161616] border border-white/[0.07] rounded-2xl overflow-hidden">
        <AdminTable columns={columns} data={data?.data || []} onEdit={openEdit} onDelete={handleDelete} loading={isLoading} />
      </div>

      <AdminModal title={editing ? 'Edit Album' : 'Add Album'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Title *">
            <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="Album title" />
          </FormField>
          <FormField label="Artist">
            <Select value={form.artist_id} onChange={e => setForm(f => ({ ...f, artist_id: e.target.value }))}>
              <option value="">Select artist...</option>
              {artistsData?.data?.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </Select>
          </FormField>
          <FormField label="Release Date">
            <Input type="date" value={form.release_date} onChange={e => setForm(f => ({ ...f, release_date: e.target.value }))} />
          </FormField>
          <ImageInput value={form.cover_image} onChange={img => setForm(f => ({ ...f, cover_image: img }))} folder="albums" label="Cover Image" />
          <SubmitButton loading={isPending} />
        </form>
      </AdminModal>
    </div>
  )
}
