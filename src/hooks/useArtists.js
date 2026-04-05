import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { artistsService } from '../services/artists'

export const useArtists = (options = {}) =>
  useQuery({ queryKey: ['artists', options], queryFn: () => artistsService.getAll(options), staleTime: 60_000 })

export const useArtist = (id) =>
  useQuery({ queryKey: ['artist', id], queryFn: () => artistsService.getById(id), enabled: !!id })

export const useArtistTopSongs = (id) =>
  useQuery({ queryKey: ['artist', id, 'songs'], queryFn: () => artistsService.getTopSongs(id), enabled: !!id })

export const useArtistAlbums = (id) =>
  useQuery({ queryKey: ['artist', id, 'albums'], queryFn: () => artistsService.getAlbums(id), enabled: !!id })

export const useCreateArtist = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: artistsService.create, onSuccess: () => qc.invalidateQueries({ queryKey: ['artists'] }) })
}

export const useUpdateArtist = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...updates }) => artistsService.update(id, updates),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['artists'] })
      qc.invalidateQueries({ queryKey: ['artist', id] })
    },
  })
}

export const useDeleteArtist = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: artistsService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ['artists'] }) })
}
