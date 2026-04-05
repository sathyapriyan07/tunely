import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { sectionsService } from '../services/sections'

export const useSections = () =>
  useQuery({ queryKey: ['sections'], queryFn: sectionsService.getAll, staleTime: 60_000 })

export const useActiveSections = () =>
  useQuery({ queryKey: ['sections', 'active'], queryFn: sectionsService.getActive, staleTime: 60_000 })

export const useCreateSection = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: sectionsService.create, onSuccess: () => qc.invalidateQueries({ queryKey: ['sections'] }) })
}

export const useUpdateSection = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...updates }) => sectionsService.update(id, updates),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['sections'] }),
  })
}

export const useDeleteSection = () => {
  const qc = useQueryClient()
  return useMutation({ mutationFn: sectionsService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ['sections'] }) })
}
