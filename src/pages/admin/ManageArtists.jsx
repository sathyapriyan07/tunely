import { useState } from 'react'
import { useArtists } from '../../hooks/useArtists'
import { useCreateArtist, useUpdateArtist, useDeleteArtist } from '../../hooks/useArtists'
import { AdminTable, AdminModal, AdminPageHeader, FormField, Input, Textarea, SubmitButton } from '../../components/admin/AdminUI'
import ImageInput from '../../components/admin/ImageInput'

const empty = { name: '', bio: '', profile_image: { url: '', file_path: '', source: 'url' } }

export default function ManageArtists() {
  const { data, isLoading } = useArtists({ limit: 100 })
  const createArtist = useCreateArtist()
  const updateArtist = useUpdateArtist()
  const deleteArtist = useDeleteArtist()

  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)

  const openAdd = () => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (artist) => { setForm({ name: artist.name, bio: artist.bio || '', profile_image: artist.profile_image || empty.profile_image }); setEditing(artist.id); setModal(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) await updateArtist.mutateAsync({ id: editing, ...form })
      else await createArtist.mutateAsync(form)
      setModal(false)
    } catch (err) { alert(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this artist?')) return
    await deleteArtist.mutateAsync(id)
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'bio', label: 'Bio', render: r => <span className="text-[#a0a0a0] truncate max-w-xs block">{r.bio || '—'}</span> },
  ]

  const isPending = createArtist.isPending || updateArtist.isPending

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Artists" onAdd={openAdd} />
      <div className="bg-[#161616] border border-white/[0.07] rounded-2xl overflow-hidden">
        <AdminTable columns={columns} data={data?.data || []} onEdit={openEdit} onDelete={handleDelete} loading={isLoading} />
      </div>

      <AdminModal title={editing ? 'Edit Artist' : 'Add Artist'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Name *">
            <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Artist name" />
          </FormField>
          <FormField label="Bio">
            <Textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} rows={3} placeholder="Artist biography..." />
          </FormField>
          <ImageInput value={form.profile_image} onChange={img => setForm(f => ({ ...f, profile_image: img }))} folder="artists" label="Profile Image" />
          <SubmitButton loading={isPending} />
        </form>
      </AdminModal>
    </div>
  )
}
