import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { playlistsService } from '../services/playlists'

export const usePlaylists = (options = {}) =>
  useQuery({ queryKey: ['playlists', options], queryFn: () => playlistsService.getAll(options), staleTime: 60_000 })

export const usePlaylist = (id) =>
  useQuery({ queryKey: ['playlist', id], queryFn: () => playlistsService.getById(id), enabled: !!id })

export const usePlaylistSongs = (id) =>
  useQuery({ queryKey: ['playlist', id, 'songs'], queryFn: () => playlistsService.getSongs(id), enabled: !!id })

export const useCreatePlaylist = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: playlistsService.create, onSuccess: () => qc.invalidateQueries({ queryKey: ['playlists'] }) })
}

export const useUpdatePlaylist = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...updates }) => playlistsService.update(id, updates),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['playlists'] })
      qc.invalidateQueries({ queryKey: ['playlist', id] })
    },
  })
}

export const useDeletePlaylist = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: playlistsService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ['playlists'] }) })
}
