import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { albumsService } from '../services/albums'

export const useAlbums = (options = {}) =>
  useQuery({ queryKey: ['albums', options], queryFn: () => albumsService.getAll(options), staleTime: 60_000 })

export const useAlbum = (id) =>
  useQuery({ queryKey: ['album', id], queryFn: () => albumsService.getById(id), enabled: !!id })

export const useCreateAlbum = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: albumsService.create, onSuccess: () => qc.invalidateQueries({ queryKey: ['albums'] }) })
}

export const useUpdateAlbum = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...updates }) => albumsService.update(id, updates),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['albums'] })
      qc.invalidateQueries({ queryKey: ['album', id] })
    },
  })
}

export const useDeleteAlbum = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: albumsService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ['albums'] }) })
}
