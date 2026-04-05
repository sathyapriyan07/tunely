import { storageService } from '../services/storage'

export function resolveImage(imageObj, fallback = '/placeholder.jpg') {
  if (!imageObj) return fallback
  if (imageObj.source === 'upload' && imageObj.file_path) {
    return storageService.getPublicUrl(imageObj.file_path)
  }
  if (imageObj.url) return imageObj.url
  return fallback
}

export function formatDuration(seconds) {
  if (!seconds) return '0:00'
  const total = Math.floor(Number(seconds))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function formatYear(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).getFullYear()
}

export function clsx(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function getArtistNames(songArtists = []) {
  return songArtists
    .filter(sa => sa.role === 'primary' || sa.role === 'featured')
    .map(sa => sa.artist?.name)
    .filter(Boolean)
    .join(', ')
}
