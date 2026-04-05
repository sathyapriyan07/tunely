import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { platformsService } from '../services/platforms'

export const usePlatforms = () =>
  useQuery({ queryKey: ['platforms'], queryFn: platformsService.getAll, staleTime: 300_000 })

export const useCreatePlatform = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: platformsService.create, onSuccess: () => qc.invalidateQueries({ queryKey: ['platforms'] }) })
}

export const useUpdatePlatform = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...updates }) => platformsService.update(id, updates),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['platforms'] }),
  })
}

export const useDeletePlatform = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: platformsService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ['platforms'] }) })
}
