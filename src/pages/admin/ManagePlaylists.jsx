import { useState } from 'react'
import { usePlaylists, useCreatePlaylist, useUpdatePlaylist, useDeletePlaylist } from '../../hooks/usePlaylists'
import { playlistsService } from '../../services/playlists'
import { useSongs } from '../../hooks/useSongs'
import { AdminTable, AdminModal, AdminPageHeader, FormField, Input, Textarea, SubmitButton } from '../../components/admin/AdminUI'
import ImageInput from '../../components/admin/ImageInput'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { GripVertical, Plus, X } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'

const empty = { title: '', description: '', cover_image: { url: '', file_path: '', source: 'url' } }

export default function ManagePlaylists() {
  const { data, isLoading } = usePlaylists({ limit: 100 })
  const { data: songsData } = useSongs({ limit: 100 })
  const createPlaylist = useCreatePlaylist()
  const updatePlaylist = useUpdatePlaylist()
  const deletePlaylist = useDeletePlaylist()
  const qc = useQueryClient()

  const [modal, setModal] = useState(false)
  const [songsModal, setSongsModal] = useState(false)
  const [form, setForm] = useState(empty)
  const [editing, setEditing] = useState(null)
  const [playlistSongs, setPlaylistSongs] = useState([])
  const [editingPlaylistId, setEditingPlaylistId] = useState(null)

  const openAdd = () => { setForm(empty); setEditing(null); setModal(true) }
  const openEdit = (pl) => {
    setForm({ title: pl.title, description: pl.description || '', cover_image: pl.cover_image || empty.cover_image })
    setEditing(pl.id); setModal(true)
  }

  const openSongs = async (pl) => {
    const songs = await playlistsService.getSongs(pl.id)
    setPlaylistSongs(songs)
    setEditingPlaylistId(pl.id)
    setSongsModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) await updatePlaylist.mutateAsync({ id: editing, ...form })
      else await createPlaylist.mutateAsync(form)
      setModal(false)
    } catch (err) { alert(err.message) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this playlist?')) return
    await deletePlaylist.mutateAsync(id)
  }

  const handleDragEnd = ({ source, destination }) => {
    if (!destination) return
    const reordered = [...playlistSongs]
    const [moved] = reordered.splice(source.index, 1)
    reordered.splice(destination.index, 0, moved)
    setPlaylistSongs(reordered)
  }

  const saveSongs = async () => {
    await playlistsService.upsertSongs(editingPlaylistId, playlistSongs)
    qc.invalidateQueries({ queryKey: ['playlist', editingPlaylistId, 'songs'] })
    setSongsModal(false)
  }

  const addSong = (song) => {
    if (!playlistSongs.find(s => s.id === song.id)) setPlaylistSongs(ps => [...ps, song])
  }

  const removeSong = (id) => setPlaylistSongs(ps => ps.filter(s => s.id !== id))

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'description', label: 'Description', render: r => <span className="text-[#8e8e93] truncate max-w-xs block">{r.description || '—'}</span> },
    { key: 'songs', label: 'Songs', render: r => (
      <button onClick={(e) => { e.stopPropagation(); openSongs(r) }} className="text-xs text-[#fa2d55] hover:underline font-medium">Manage Songs</button>
    )},
  ]

  const isPending = createPlaylist.isPending || updatePlaylist.isPending

  return (
    <div className="p-6 md:p-8">
      <AdminPageHeader title="Playlists" onAdd={openAdd} />
      <div className="bg-[#161616] border border-white/[0.07] rounded-2xl overflow-hidden">
        <AdminTable columns={columns} data={data?.data || []} onEdit={openEdit} onDelete={handleDelete} loading={isLoading} />
      </div>

      <AdminModal title={editing ? 'Edit Playlist' : 'Add Playlist'} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Title *">
            <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required placeholder="Playlist title" />
          </FormField>
          <FormField label="Description">
            <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2} placeholder="Playlist description..." />
          </FormField>
          <ImageInput value={form.cover_image} onChange={img => setForm(f => ({ ...f, cover_image: img }))} folder="playlists" label="Cover Image" />
          <SubmitButton loading={isPending} />
        </form>
      </AdminModal>

      {/* Songs Manager */}
      <AdminModal title="Manage Playlist Songs" open={songsModal} onClose={() => setSongsModal(false)}>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[#8e8e93] mb-2 block">Add songs</label>
            <div className="max-h-40 overflow-y-auto space-y-0.5 bg-white/4 rounded-xl p-2">
              {songsData?.data?.filter(s => !playlistSongs.find(ps => ps.id === s.id)).map(song => (
                <button key={song.id} type="button" onClick={() => addSong(song)}
                  className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-white/8 text-left transition-colors">
                  <Plus size={12} className="text-[#fa2d55] flex-shrink-0" />
                  <span className="text-sm text-[#f2f2f7] truncate">{song.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#8e8e93] mb-2 block">Song order (drag to reorder)</label>
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="playlist-songs">
                {(provided) => (
                  <div ref={provided.innerRef} {...provided.droppableProps} className="space-y-1 min-h-8">
                    {playlistSongs.map((song, i) => (
                      <Draggable key={song.id} draggableId={song.id} index={i}>
                        {(provided) => (
                          <div ref={provided.innerRef} {...provided.draggableProps} className="flex items-center gap-2 px-3 py-2 bg-white/4 rounded-xl">
                            <span {...provided.dragHandleProps} className="text-[#48484a] cursor-grab"><GripVertical size={14} /></span>
                            <span className="text-sm text-[#f2f2f7] flex-1 truncate">{song.title}</span>
                            <button type="button" onClick={() => removeSong(song.id)} className="text-[#8e8e93] hover:text-red-400 transition-colors">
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

          <button onClick={saveSongs} className="w-full bg-[#fa2d55] hover:bg-[#e0193f] text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md shadow-[#fa2d55]/15">
            Save Order
          </button>
        </div>
      </AdminModal>
    </div>
  )
}
