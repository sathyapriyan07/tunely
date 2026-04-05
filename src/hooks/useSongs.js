import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { songsService } from '../services/songs'

export const useSongs = (options = {}) =>
  useQuery({ queryKey: ['songs', options], queryFn: () => songsService.getAll(options), staleTime: 60_000 })

export const useSong = (id) =>
  useQuery({ queryKey: ['song', id], queryFn: () => songsService.getById(id), enabled: !!id })

export const useSongsByAlbum = (albumId) =>
  useQuery({ queryKey: ['songs', 'album', albumId], queryFn: () => songsService.getByAlbum(albumId), enabled: !!albumId })

export const useCreateSong = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ song, artists, links }) => {
      const created = await songsService.create(song)
      if (artists?.length) await songsService.upsertArtists(created.id, artists)
      if (links?.length) await songsService.upsertStreamingLinks(created.id, links)
      return created
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['songs'] }),
  })
}

export const useUpdateSong = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, song, artists, links }) => {
      const updated = await songsService.update(id, song)
      if (artists !== undefined) await songsService.upsertArtists(id, artists)
      if (links !== undefined) await songsService.upsertStreamingLinks(id, links)
      return updated
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['songs'] })
      qc.invalidateQueries({ queryKey: ['song', id] })
    },
  })
}

export const useDeleteSong = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: songsService.delete,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['songs'] }),
  })
}
