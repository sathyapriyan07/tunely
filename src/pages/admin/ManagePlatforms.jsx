import { useState } from 'react'
import { usePlatforms, useCreatePlatform, useUpdatePlatform, useDeletePlatform } from '../../hooks/usePlatforms'
import { AdminTable, AdminModal, AdminPageHeader, FormField, Input, SubmitButton } from '../../components/admin/AdminUI'

const empty = { name: '', logo: '', color: '#000000' }

export default function ManagePlatforms() {
  const { data: platforms = [], isLoading } = usePlatforms()
  const createPlatform = useCreatePlatform()
  const updatePlatform = useUpdatePlatform()
  const deletePlatform = useDeletePlatform()

  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)

  const openAdd = () => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (p) => { setForm({ name: p.name, logo: p.logo || '', color: p.color || '#000000' }); setEditing(p.id); setModal(true) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) await updatePlatform.mutateAsync({ id: editing, ...form })
      else await createPlatform.mutateAsync(form)
      setModal(false)
    } catch (err) { alert(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this platform?')) return
    await deletePlatform.mutateAsync(id)
  }

  const columns = [
    { key: 'name', label: 'Name', render: r => (
      <div className="flex items-center gap-2">
        {r.logo && <img src={r.logo} alt={r.name} className="w-5 h-5 object-contain" />}
        <span>{r.name}</span>
      </div>
    )},
    { key: 'color', label: 'Color', render: r => (
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded-full border border-white/10" style={{ backgroundColor: r.color }} />
        <span className="text-[#8e8e93] text-xs">{r.color}</span>
      </div>
    )},
  ]

  const isPending = createPlatform.isPending || updatePlatform.isPending

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Platforms" onAdd={openAdd} />
      <div className="bg-[#161616] border border-white/[0.07] rounded-2xl overflow-hidden">
        <AdminTable columns={columns} data={platforms} onEdit={openEdit} onDelete={handleDelete} loading={isLoading} />
      </div>

      <AdminModal title={editing ? 'Edit Platform' : 'Add Platform'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Name *">
            <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="Spotify" />
          </FormField>
          <FormField label="Logo URL">
            <Input value={form.logo} onChange={e => setForm(f => ({ ...f, logo: e.target.value }))} placeholder="https://..." />
          </FormField>
          <FormField label="Brand Color">
            <div className="flex gap-2 items-center">
              <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0" />
              <Input value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} placeholder="#1DB954" className="flex-1" />
            </div>
          </FormField>
          <SubmitButton loading={isPending} />
        </form>
      </AdminModal>
    </div>
  )
}
