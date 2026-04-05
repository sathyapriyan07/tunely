import { useState } from 'react'
import { useSections, useCreateSection, useUpdateSection, useDeleteSection } from '../../hooks/useSections'
import { sectionsService } from '../../services/sections'
import { useSongs } from '../../hooks/useSongs'
import { useAlbums } from '../../hooks/useAlbums'
import { useArtists } from '../../hooks/useArtists'
import { usePlaylists } from '../../hooks/usePlaylists'
import { AdminTable, AdminModal, AdminPageHeader, FormField, Input, Select, SubmitButton } from '../../components/admin/AdminUI'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { GripVertical, Plus, X, Eye, EyeOff } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'

const empty = { title: '', type: 'songs', is_active: true }

export default function ManageSections() {
  const { data: sections = [], isLoading } = useSections()
  const { data: songsData } = useSongs({ limit: 100 })
  const { data: albumsData } = useAlbums({ limit: 100 })
  const { data: artistsData } = useArtists({ limit: 100 })
  const { data: playlistsData } = usePlaylists({ limit: 100 })
  const createSection = useCreateSection()
  const updateSection = useUpdateSection()
  const deleteSection = useDeleteSection()
  const qc = useQueryClient()

  const [modal, setModal] = useState(false)
  const [itemsModal, setItemsModal] = useState(false)
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)
  const [sectionItems, setSectionItems] = useState([])
  const [editingSectionId, setEditingSectionId] = useState(null)
  const [editingSectionType, setEditingSectionType] = useState('songs')

  const openAdd = () => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (s) => { setForm({ title: s.title, type: s.type, is_active: s.is_active }); setEditing(s.id); setModal(true) }

  const openItems = (section) => {
    setSectionItems(section.section_items?.sort((a, b) => a.position - b.position).map(i => ({ id: i.item_id })) || [])
    setEditingSectionId(section.id)
    setEditingSectionType(section.type)
    setItemsModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) await updateSection.mutateAsync({ id: editing, ...form })
      else await createSection.mutateAsync(form)
      setModal(false)
    } catch (err) { alert(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this section?')) return
    await deleteSection.mutateAsync(id)
  }

  const handleDragEnd = ({ source, destination }) => {
    if (!destination) return
    const reordered = [...sectionItems]
    const [moved] = reordered.splice(source.index, 1)
    reordered.splice(destination.index, 0, moved)
    setSectionItems(reordered)
  }

  const saveItems = async () => {
    await sectionsService.upsertItems(editingSectionId, sectionItems)
    qc.invalidateQueries({ queryKey: ['sections'] })
    setItemsModal(false)
  }

  const getPool = () => {
    const map = { songs: songsData?.data, albums: albumsData?.data, artists: artistsData?.data, playlists: playlistsData?.data }
    return map[editingSectionType] || []
  }

  const addItem = (item) => {
    if (!sectionItems.find(i => i.id === item.id)) setSectionItems(si => [...si, { id: item.id, _label: item.title || item.name }])
  }

  const removeItem = (id) => setSectionItems(si => si.filter(i => i.id !== id))

  const getLabel = (id) => {
    const pool = getPool()
    const item = pool.find(i => i.id === id)
    return item?.title || item?.name || id.slice(0, 8) + '...'
  }

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'type', label: 'Type', render: r => <span className="capitalize text-[#8e8e93]">{r.type}</span> },
    { key: 'is_active', label: 'Status', render: r => (
      <span className={`text-xs px-2 py-0.5 rounded-full ${r.is_active ? 'bg-green-500/20 text-green-400' : 'bg-[#1a1a1a] text-[#555]'}`}>
        {r.is_active ? 'Active' : 'Hidden'}
      </span>
    )},
    { key: 'items', label: 'Items', render: r => (
      <button onClick={(e) => { e.stopPropagation(); openItems(r) }} className="text-xs text-[#fa2d55] hover:underline font-medium">
        {r.section_items?.length || 0} items
      </button>
    )},
  ]

  const isPending = createSection.isPending || updateSection.isPending

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Homepage Sections" onAdd={openAdd} />
      <div className="bg-[#161616] border border-white/[0.07] rounded-2xl overflow-hidden">
        <AdminTable columns={columns} data={sections} onEdit={openEdit} onDelete={handleDelete} loading={isLoading} />
      </div>

      <AdminModal title={editing ? 'Edit Section' : 'Add Section'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Title *">
            <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="e.g. Trending Now" />
          </FormField>
          <FormField label="Content Type">
            <Select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              <option value="songs">Songs</option>
              <option value="albums">Albums</option>
              <option value="artists">Artists</option>
              <option value="playlists">Playlists</option>
            </Select>
          </FormField>
          <FormField label="Visibility">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_active} onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))} className="w-4 h-4 accent-[#fa2d55]" />
              <span className="text-sm text-[#f5f5f5]">Show on homepage</span>
            </label>
          </FormField>
          <SubmitButton loading={isPending} />
        </form>
      </AdminModal>

      {/* Items Manager */}
      <AdminModal title="Manage Section Items" open={itemsModal} onClose={() => setItemsModal(false)}>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[#8e8e93] mb-2 block capitalize">Add {editingSectionType}</label>
            <div className="max-h-40 overflow-y-auto space-y-0.5 bg-white/4 rounded-xl p-2">
              {getPool().filter(i => !sectionItems.find(si => si.id === i.id)).map(item => (
                <button key={item.id} type="button" onClick={() => addItem(item)}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-white/8 text-left transition-colors">
                  <Plus size={12} className="text-[#fa2d55] flex-shrink-0" />
                  <span className="text-sm text-[#f2f2f7] truncate">{item.title || item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#8e8e93] mb-2 block">Order (drag to reorder)</label>
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="section-items">
                {(provided) => (
                  <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-1 min-h-8">
                    {sectionItems.map((item, i) => (
                      <Draggable key={item.id} draggableId={item.id} index={i}>
                        {(provided) => (
                          <div ref={provided.innerRef} {...provided.draggableProps} className="flex items-center gap-2 px-3 py-2 bg-white/4 rounded-xl">
                            <span {...provided.dragHandleProps} className="text-[#48484a] cursor-grab"><GripVertical size={14} /></span>
                            <span className="text-sm text-[#f2f2f7] flex-1 truncate">{getLabel(item.id)}</span>
                            <button type="button" onClick={() => removeItem(item.id)} className="text-[#8e8e93] hover:text-red-400 transition-colors">
                              <X size={14} />
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          </div>

          <button onClick={saveItems} className="w-full bg-[#fa2d55] hover:bg-[#e0193f] text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md shadow-[#fa2d55]/15">
            Save Items
          </button>
        </div>
      </AdminModal>
    </div>
  )
}
