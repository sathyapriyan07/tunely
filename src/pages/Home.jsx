import { useActiveSections } from '../hooks/useSections'
import { useAlbums } from '../hooks/useAlbums'
import { useSongs } from '../hooks/useSongs'
import { usePlaylists } from '../hooks/usePlaylists'
import { useArtists } from '../hooks/useArtists'
import HeroBanner from '../components/ui/HeroBanner'
import RowSection from '../components/ui/RowSection'
import { SkeletonRow } from '../components/ui/Skeleton'
import ErrorState from '../components/ui/ErrorState'
import { supabase } from '../services/supabase'
import { useQuery } from '@tanstack/react-query'

function useSectionItems(section) {
  const ids = section?.section_items?.map(i => i.item_id) || []
  return useQuery({
    queryKey: ['section-items', section?.id],
    queryFn: async () => {
      if (!ids.length) return []
      const table = { songs: 'songs', albums: 'albums', artists: 'artists', playlists: 'playlists' }[section.type]
      const select = section.type === 'songs'
        ? '*, album:albums(id,title,cover_image), song_artists(role, artist:artists(id,name))'
        : section.type === 'albums'
        ? '*, artist:artists(id,name,profile_image)'
        : '*'
      const { data, error } = await supabase.from(table).select(select).in('id', ids)
      if (error) throw error
      return ids.map(id => data.find(d => d.id === id)).filter(Boolean)
    },
    enabled: ids.length > 0,
    staleTime: 60_000,
  })
}

function SectionRow({ section }) {
  const { data: items = [], isLoading } = useSectionItems(section)
  if (isLoading) return <SkeletonRow />
  return <RowSection title={section.title} items={items} type={section.type.replace(/s$/, '')} />
}

export default function Home() {
  const { data: sections = [], isLoading: sectionsLoading, error } = useActiveSections()
  const { data: albumsData } = useAlbums({ limit: 1 })
  const { data: songsData } = useSongs({ limit: 20 })
  const { data: playlistsData } = usePlaylists({ limit: 20 })
  const { data: artistsData } = useArtists({ limit: 20 })

  const heroAlbum = albumsData?.data?.[0]

  if (error) return <ErrorState message="Failed to load homepage" />

  return (
    <div className="pt-6">
      {heroAlbum && <HeroBanner item={heroAlbum} type="album" subtitle="Featured Album" />}

      {sectionsLoading ? (
        <><SkeletonRow /><SkeletonRow /><SkeletonRow /></>
      ) : sections.length > 0 ? (
        sections.map(section => <SectionRow key={section.id} section={section} />)
      ) : (
        <>
          {songsData?.data?.length > 0 && <RowSection title="Latest Songs" items={songsData.data} type="song" />}
          {albumsData?.data?.length > 0 && <RowSection title="New Releases" items={albumsData.data} type="album" />}
          {artistsData?.data?.length > 0 && <RowSection title="Artists" items={artistsData.data} type="artist" />}
          {playlistsData?.data?.length > 0 && <RowSection title="Playlists" items={playlistsData.data} type="playlist" />}
        </>
      )}
    </div>
  )
}
